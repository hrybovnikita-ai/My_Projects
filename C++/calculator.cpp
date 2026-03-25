#include <iostream> 
using namespace std; 

int add(int a, int b) {
    return a + b;
} 

int subtract(int a, int b) {
    return a - b; 
}

int multiply(int a, int b) {
    return a * b; 
}

int divide(int a, int b) {
    if (b == 0) {
        cout << "Error: division by zero!" << endl; 
        return 0;
    }
    return a / b;
}

int main() {
    int a, b;
    char operation; 

    cout << "Enter first number: ";
    cin >> a;

    cout << "Enter second number: ";
    cin >> b;

    cout << "Select your operation: +, -, *, /: "; 
    cin >> operation; 

    switch(operation) {
        case '+':
          cout << "Result: " << add(a, b) << endl;
          break;
        
        case '-': 
           cout << "Result: " << subtract(a, b) << endl; 
           break;
        
        case '*': 
          cout << "Result: " << multiply(a, b) << endl; 
          break;
        
        case '/': 
          cout << "Result: " << divide(a, b) << endl;
          break;
        
        default: 
          cout << "Error: Invalid operation selected!" << endl; 
          break;
    }

    return 0;
}