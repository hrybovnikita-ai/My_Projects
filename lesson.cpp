#include <iostream>
using namespace std; 

void greet() {
    cout << "Hello, world!" << endl; 
}


int main() {
    cout << "Enter your age: " << endl;

    int age = 20; 

    if (age < 13) {
        cout << "You are a child" << endl;
    } else if (age < 20) {
        cout << "You are a teenager" << endl;
    } else {
        cout << "You are a adult" << endl;
    }


    cout << "Hello, world!" << endl;

    for (int i = 0; i < 5; i++) {
        cout << i << endl;
    }

    greet();
    
    return 0;
}