import json
import os
from datetime import datetime

HISTORY_FILE = os.getenv("HISTORY_FILE", "./chat_history.json")


def load_history() -> list:
    if not os.path.exists(HISTORY_FILE):
        return []
    with open(HISTORY_FILE, "r") as f:
        return json.load(f)


def save_message(prompt: str, response: str):
    history = load_history()
    history.append({
        "id": len(history) + 1,
        "prompt": prompt,
        "response": response,
        "timestamp": datetime.now().isoformat(),
    })
    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=2)


def clear_history():
    with open(HISTORY_FILE, "w") as f:
        json.dump([], f)