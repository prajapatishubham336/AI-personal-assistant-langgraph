from langchain_core.messages import HumanMessage, SystemMessage

from app.memory.pinecone_memory import save_memory, search_memory
from app.services.llm import get_llm
from app.tools.file_tools import create_text_file
from app.tools.research import web_search


def latest_user_text(messages: list) -> str:
    for message in reversed(messages):
        if getattr(message, "type", "") == "human":
            return str(message.content)
    return ""


def _invoke(system: str, question: str) -> str:
    result = get_llm().invoke([SystemMessage(content=system), HumanMessage(content=question)])
    return str(result.content).strip()


def supervisor_node(state: dict) -> dict:
    question = latest_user_text(state.get("messages", []))
    prompt = (
        "Classify the request into exactly one category: chat, research, coding, file. "
        "Use research for current facts/news/web lookups; coding for programming or project "
        "implementation; file for creating a report/document; otherwise chat. "
        "Return only the category word.\nRequest: " + question
    )
    raw = _invoke("You are a precise task router. Return one category only.", prompt)
    intent = raw.lower().split()[0].strip(".,:;`") if raw else "chat"
    if intent not in {"chat", "research", "coding", "file"}:
        intent = "chat"
    return {"intent": intent}


def _language_rule(question: str) -> str:
    return (
        "Reply in the same language and style as the user's request. Use English for English, "
        "Hindi for Hindi, and natural Hinglish when the user uses Hinglish. Do not switch "
        "languages unless requested. Keep the on-screen answer complete and useful. "
        "Also produce a separate spoken_response of at most two short sentences. "
        "The spoken_response must only be a brief status/notification, never read a full "
        "report, code block, or long document aloud. Format exactly as:\n"
        "SCREEN_ANSWER:\n<complete answer>\n\nSPOKEN_RESPONSE:\n<short notification>"
    )


def _split_output(raw: str, fallback: str) -> tuple[str, str]:
    marker = "SPOKEN_RESPONSE:"
    if "SCREEN_ANSWER:" in raw and marker in raw:
        screen = raw.split("SCREEN_ANSWER:", 1)[1].split(marker, 1)[0].strip()
        spoken = raw.split(marker, 1)[1].strip()
        return screen or fallback, spoken or "Your result is ready."
    return raw.strip() or fallback, "Your result is ready."


def chat_node(state: dict) -> dict:
    question = latest_user_text(state.get("messages", []))
    memories = search_memory(question)
    context = "\n".join(memories) if memories else "No relevant saved memories."
    raw = _invoke(
        "You are a capable general-purpose personal assistant created by Shubham. "
        "Understand the user's goal, ask a concise clarification only when essential, "
        "be honest about tool limitations, and never claim an action happened unless it did. "
        + _language_rule(question) + "\nRelevant memory:\n" + context,
        question,
    )
    answer, spoken = _split_output(raw, "I could not prepare a response.")
    save_memory(f"User: {question}\nAssistant: {answer}", {"kind": "conversation"})
    return {"answer": answer, "spoken_response": spoken}


def research_node(state: dict) -> dict:
    question = latest_user_text(state.get("messages", []))
    evidence = web_search(question)
    raw = _invoke(
        "You are a careful web research assistant. Use only the search material below; "
        "clearly distinguish sourced facts from uncertainty. Include source titles/URLs when "
        "provided. Never invent sources. " + _language_rule(question),
        f"User request: {question}\n\nWeb search material:\n{evidence}",
    )
    answer, spoken = _split_output(raw, "Research could not be completed.")
    return {"answer": answer, "spoken_response": spoken}


def coding_node(state: dict) -> dict:
    question = latest_user_text(state.get("messages", []))
    raw = _invoke(
        "You are a senior software engineer. Provide complete, readable, properly formatted "
        "code with exact file paths, setup steps, and validation commands. Never claim code "
        "was executed unless a tool actually executed it. " + _language_rule(question),
        question,
    )
    answer, spoken = _split_output(raw, "I prepared a coding response.")
    return {"answer": answer, "spoken_response": spoken}


def file_node(state: dict) -> dict:
    question = latest_user_text(state.get("messages", []))
    raw = _invoke(
        "Create a complete, well-structured Markdown document based on the user's request. "
        "Return the first line exactly as FILENAME: a-safe-name.md, then a blank line, "
        "then the full document. Match the user's language. Do not wrap the whole document "
        "in a code fence.",
        question,
    )
    lines = raw.splitlines()
    filename = "assistant_report.md"
    if lines and lines[0].strip().upper().startswith("FILENAME:"):
        filename = lines.pop(0).split(":", 1)[1].strip()
    content = "\n".join(lines).strip()
    if not content:
        content = raw
    path = create_text_file(filename, content)
    return {
        "answer": f"Your document has been created.\n\n**File:** `{path}`\n\n{content}",
        "spoken_response": "Your document is ready. You can open it from the backend outputs folder.",
    }
