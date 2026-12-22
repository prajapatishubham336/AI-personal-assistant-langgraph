from langchain_community.tools import DuckDuckGoSearchRun


def web_search(query: str) -> str:
    """Fetch current web search snippets. Search availability depends on network access."""
    try:
        return DuckDuckGoSearchRun().run(query)
    except Exception as exc:
        return f"Web search unavailable: {type(exc).__name__}: {exc}"
