const form = document.getElementById("form"); 

form.addEventListener("submit", async function(event) {
    event.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim(); 

    if (name === "") {
        alert("Enter your name!");
        return;
    }

    if (email === "") {
        alert("Enter your email!");
        return;
    };

    if (password === "") {
        alert("Enter your password!");
        return;
    };

    const UserData = {
        name: name, 
        email: email, 
        password: password
    };

    try {
        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
           
            body: JSON.stringify(UserData)
        });

        const result = await response.json(); 

        if (result.success) {
            alert(result.message); 
            window.location.href = "welcome.html";
        } else {
            alert("Error server:" + result.message);
        }
        
    } catch (error) { 
        console.error(error);
        alert("Error connecting server!");
    }

}); 