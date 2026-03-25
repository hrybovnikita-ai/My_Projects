def add(a, b) -> int: 
    return a + b 


def subtract(a, b) -> int: 
    return a - b

def multiply(a, b) -> int: 
    return a * b 


def divide(a, b) -> float: 
    try: 
        result = a / b 
        return result 
    except ZeroDivisionError: 
        return "Cannot divide by zero!"

   # if b == 0: 
    #    return ZeroDivisionError 
   # else: 
     #   print("You cannot divide by zero!")
     #   return a / b 


