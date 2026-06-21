function saveUser() {
    const user = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        goal: document.getElementById("goal").value
    };

    fetch("http://localhost:5000/user", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error);
    });
}