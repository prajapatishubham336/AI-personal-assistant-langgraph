from langgraph.graph import END, START, StateGraph

from app.agents.nodes import chat_node, coding_node, file_node, research_node, supervisor_node
from app.graph.state import AssistantState


def route_request(state: AssistantState) -> str:
    return state.get("intent", "chat")


def build_graph():
    graph = StateGraph(AssistantState)
    graph.add_node("supervisor", supervisor_node)
    graph.add_node("chat", chat_node)
    graph.add_node("research", research_node)
    graph.add_node("coding", coding_node)
    graph.add_node("file", file_node)
    graph.add_edge(START, "supervisor")
    graph.add_conditional_edges(
        "supervisor", route_request,
        {"chat": "chat", "research": "research", "coding": "coding", "file": "file"},
    )
    for node_name in ("chat", "research", "coding", "file"):
        graph.add_edge(node_name, END)
    return graph.compile()


assistant_graph = build_graph()
