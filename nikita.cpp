#include <iostream> 
using namespace std; 

int add(int a, int b) { 
    return a + b; 
}

int subtract(int a, int b) { 
    return a - b; 
}

int multyply(int a, int b) { 
    return a * b; 
}

int divide(int a, int b) { 
    if (b == 0) {
        return "Cannot divide by zero!";
    }
    return a / b;
}


