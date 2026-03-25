import calculator 

choice = input("Enter your operation: +, -, *, /")

num1 = int(input("Enter first number: ")) 
num2 = int(input("Enter your second number: "))

if choice == "+": 
    print(calculator.add(num1, num2))
elif choice == "-": 
    print(calculator.subtract(num1, num2))
elif choice == "*": 
    print(calculator.multiply(num1, num2))
elif choice == "/": 
    print(calculator.divide(num1, num2))
else: 
    print("Unknown operation")