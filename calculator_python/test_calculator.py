import calculator 

def test_add(): 
    assert calculator.add(10, 2) == 12 


def test_subtract(): 
    assert calculator.subtract(10, 2) == 8 


def test_multiply(): 
    assert calculator.multiply(10, 2) == 20


def test_divide(): 
    assert calculator.divide(10, 2) == 5
    assert calculator.divide(10, 0) == "Cannot divide by zero!"