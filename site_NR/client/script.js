const name = document.getElementById("name"); 
const email = document.getElementById("email");
const password = document.getElementById("password");

const button = document.getElementById("button"); 


button.addEventListener("click", function() {
    if (name === "" || email === "" || password === "") {
        alert("Enter your data!");
        window.location.href = "about.html";
    };
});