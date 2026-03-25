form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (name.value.trim() === "" || email.value.trim() === "" || password.value.trim() === "") {
        alert("Please fill in all fields!");
        return;
    }

    fetch("http://127.0.0.1:3000/users")
        .then(res => res.json())
        .then(users => {
    
            const user = users.find(u =>
                u.name === name.value.trim() &&
                u.email === email.value.trim() &&
                u.password === password.value.trim()
            );

            if (user) {
                alert("Login successful!");
                window.location.href = "index.html"; 
            } else {
                alert("Invalid name, email or password!");
            }
        })
        .catch(err => console.error(err));
});
