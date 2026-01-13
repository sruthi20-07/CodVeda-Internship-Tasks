const container = document.getElementById("users-container");

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(user => {
            const userDiv = document.createElement("div");
            userDiv.classList.add("user-card");

            userDiv.innerHTML = `
                <h3>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>City: ${user.address.city}</p>
            `;

            container.appendChild(userDiv);
        });
    })
    .catch(error => {
        console.error("Error fetching data:", error);
        container.innerHTML = "<p>Failed to load data</p>";
    });
