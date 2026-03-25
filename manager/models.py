from enum import Enum 

class Status(Enum): 
    TODO = "ToDo"  
    DONE = "Done"


class Task: 
    def __init__(self, task_id: int, title: str, status: Status = Status.TODO): 
        self.id = title
        self.title = title
        self.status = status 

    
    def do_dict(self): 
        return {
            "id": self.id, 
            "title": self.title, 
            "status": self.status.value
        }
    
    @staticmethod 
    def from_dict(data: dict): 
        return Task(
            task_id=data["id"], 
            title=data["title"], 
            status=Status(data["status"])
        )
  