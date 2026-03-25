const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

const button = document.getElementById("send");

button.addEventListener("click", function()  {
    if (name.value === "" || email.value === "" || password.value === "") {
        alert("Enter your data!");
    } else {
        alert("Success if full complete./nWelcome" + email + "!\nData is full complete.")
    }
});