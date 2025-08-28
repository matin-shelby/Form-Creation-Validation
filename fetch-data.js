document.addEventListener('DOMContentLoaded', fetchUserData);

async function fetchUserData() {
        const apiUrl = 'https://jsonplaceholder.typicode.com/users';
        const dataContainer = document.getElementById('api-data');

        try {
            const response = await fetch(apiUrl);
            const users = await response.json();
            console.log(users);
            dataContainer.innerHTML = '';
            const userList = document.createElement('ul');
            
            users.forEach(i => {
                const userName = document.createElement('li');
                userList.appendChild(userName);
                userName.textContent = i.name;
            });
            dataContainer.appendChild(userList);
        } catch (error) {
            dataContainer.innerHTML = '';
            dataContainer.textContent = "Failed to load user data.";
        }
    }