from models import Task, Status
from storage import load_tasks, save_tasks


class TaskService:
    def __init__(self):
        self.tasks = load_tasks()
        self.next_id = self._get_next_id()

    def _get_next_id(self) -> int:
        if not self.tasks:
            return 1
        return max(task.id for task in self.tasks) + 1

    def add_task(self, title: str):
        task = Task(self.next_id, title)
        self.tasks.append(task)
        self.next_id += 1
        save_tasks(self.tasks)

    def list_tasks(self):
        return self.tasks

    def mark_done(self, task_id: int):
        for task in self.tasks:
            if task.id == task_id:
                task.status = Status.DONE
                save_tasks(self.tasks)
                return True
        return False

    def delete_task(self, task_id: int):
        self.tasks = [t for t in self.tasks if t.id != task_id]
        save_tasks(self.tasks)
