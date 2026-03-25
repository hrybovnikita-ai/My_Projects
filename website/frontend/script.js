function btn2() {
    const ageInput = document.getElementById("age-input");
    const ageResult = document.getElementById("age-result");

    const age = ageInput.value;

    if (age === "") {
        ageResult.textContent = "Please enter your age";
        ageResult.style.color = "red";
        return;
    }

    if (age < 0) {
        ageResult.textContent = "Age cannot be negative";
        ageResult.style.color = "red";
        return;
    }

    ageResult.textContent = `Your age is ${age}`;
    ageResult.style.color = "green";
}


let isDark = false;

function changeTheme() {
    const body = document.body;
    const button = document.querySelector("footer button");

    if (!isDark) {
        body.style.backgroundColor = "#121212";
        body.style.color = "#ffffff";
        button.textContent = "Light Theme";
        isDark = true;
    } else {
        body.style.backgroundColor = "#ffffff";
        body.style.color = "#000000";
        button.textContent = "Dark Theme";
        isDark = false;
    }
}


const form = document.querySelector(".main-form");

form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    alert(`Welcome ${name}! Your data was sent successfully 🚀`);

    form.reset();
});
