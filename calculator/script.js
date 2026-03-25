const input = document.querySelector('input');
const buttons = document.querySelectorAll('button');


let a = '';       
let b = '';      
let sign = '';    
let finish = false; 


const digit = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'];
const action = ['-', '+', '*', '/', '%'];


input.value = '';

buttons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        const key = event.target.textContent;


        if (digit.includes(key)) {
            if (b === '' && sign === '') {
                a += key;
                input.value = a;
            }
            else if (a !== '' && b !== '' && finish) {
                b = finish = '';
                a = key;
                finish = false;
                input.value = a;
            }
            else {
                b += key;
                input.value = b;
            }
            return;
        }


        if (action.includes(key)) {
            sign = key;
            input.value = sign;
            return;
        }

       
        if (key === 'Result') {
            if (b === '') b = a; 
            
            switch (sign) {
                case "+":
                    a = (+a) + (+b); 
                    break;
                case "-":
                    a = a - b;
                    break;
                case "*":
                    a = a * b;
                    break;
                case "/":
                    if (b === '0') {
                        input.value = 'Error';
                        a = '';
                        b = '';
                        sign = '';
                        return;
                    }
                    a = a / b;
                    break;
                case "%":
                    a = a / 100 * b; 
                    break;
            }
            finish = true;
            input.value = a;
        }
    });
});