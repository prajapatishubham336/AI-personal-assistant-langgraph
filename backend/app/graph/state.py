from typing import Annotated, TypedDict
from langgraph.graph.message import add_messages


class AssistantState(TypedDict, total=False):
    messages: Annotated[list, add_messages]
    user_name: str
    intent: str
    answer: str
    spoken_response: str
    thread_id: str
