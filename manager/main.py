from service import TaskService


def print_menu():
    print("\n1. Add task")
    print("2. Show tasks")
    print("3. Mark task as done")
    print("4. Delete task")
    print("0. Exit")


def main():
    service = TaskService()

    while True:
        print_menu()
        choice = input("Choose option: ")

        if choice == "1":
            title = input("Task title: ")
            service.add_task(title)
            print("Task added!")

        elif choice == "2":
            tasks = service.list_tasks()
            if not tasks:
                print("No tasks.")
            for task in tasks:
                print(f"[{task.id}] {task.title} — {task.status.value}")

        elif choice == "3":
            task_id = int(input("Task id: "))
            if service.mark_done(task_id):
                print("Task completed!")
            else:
                print("Task not found.")

        elif choice == "4":
            task_id = int(input("Task id: "))
            service.delete_task(task_id)
            print("Task deleted.")

        elif choice == "0":
            break

        else:
            print("Invalid option")


if __name__ == "__main__":
    main()
