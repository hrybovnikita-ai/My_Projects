import json
from models import Task

FILE_NAME = "tasks.json"


def load_tasks() -> list[Task]:
    try:
        with open(FILE_NAME, "r", encoding="utf-8") as file:
            data = json.load(file)
            return [Task.from_dict(item) for item in data]
    except FileNotFoundError:
        return []


def save_tasks(tasks: list[Task]) -> None:
    with open(FILE_NAME, "w", encoding="utf-8") as file:
        json.dump(
            [task.to_dict() for task in tasks],
            file,
            indent=2,
            ensure_ascii=False
        )
