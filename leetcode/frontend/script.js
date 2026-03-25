function runCode() {
    const outputDiv = document.getElementById('output'); 
    const userCode = document.getElementById('userCode').value; 

    try {
        const createFunction = new Function(userCode + "; return twoSum"); 
        const userFunction = createFunction(); 

        const nums = [2, 7, 11, 15]; 
        const target = 9; 

        const result = userFunction(nums, target);

        if (JSON.stringify(result) === JSON.stringify([0, 1])) {
            outputDiv.style.color = "green"; 
            outputDiv.innerText = "Accepted! Output:" + JSON.stringify(result);
        } else {
            outputDiv.style.color = "red"; 
            outputDiv.innerText = "Wrong Answer. Output: " + JSON.stringify(result);
        }
    } catch (e) {
        outputDiv.style.color = "red"; 
        outputDiv.innerText = "Error: " + e.message;
    }
};


function registerUser(event) {
    event.preventDefault(); 

    const username = document.getElementById('username').value; 
    localStorage.setItem('currentUser', username); 
    window.location.href = "index.html"; 
}

function socialLogin(provider) {
    alert("Connecting to " + provider + "..."); 
    localStorage.setItem("currentUser", "User from" + provider);
    window.location.href = "index.html";
}; 



const params = new URLSearchParams(window.location.search);
const courseTitle = params.get('course') || "LeetCode Premium";
document.querySelector('#course-display span').innerText = courseTitle;


const cardInput = document.getElementById('card-num');
cardInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let parts = value.match(/.{1,4}/g);
    if (parts) e.target.value = parts.join(' ');
});


function startFakePayment() {
    const btn = document.querySelector('.pay-btn');
    const form = document.getElementById('payment-form');
    const success = document.getElementById('success-screen');


    btn.disabled = true;
    btn.innerText = "Connecting to Bank...";
    btn.style.opacity = "0.7";


    setTimeout(() => {
        form.style.display = "none";
        success.style.display = "block";
        

        console.log("💰 Text is payment is full complate!");
    }, 2000);
}
