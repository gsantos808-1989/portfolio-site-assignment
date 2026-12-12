const header = document.querySelector("#main-header");
const themeBtn = document.querySelector("#theme-btn");

if (themeBtn && header) {
    themeBtn.addEventListener("click", () => {
        header.classList.toggle("dark-theme");

        if (header.classList.contains("dark-theme")) {
            themeBtn.textContent = "Light Mode";
        } else {
            themeBtn.textContent = "Dark Mode";
        }
    });
}

const jokeBtn = document.querySelector('#joke-btn');
const jokeText = document.querySelector('#joke-text');

if (jokeBtn && jokeText) {
    jokeBtn.addEventListener('click', () => {
        fetch('https://official-joke-api.appspot.com/random_joke')
            .then(response => response.json())
            .then(data => {
                jokeText.textContent = `${data.setup} — ${data.punchline}`;
            })
            .catch(error => {
                jokeText.textContent = 'Oops! Could not load a joke.';
                console.error(error);
            });
    });
}

// ------------------------------
// BUTTON CHANGES CONTENT
// ------------------------------
const changeBtn = document.querySelector('#change-btn');
const message = document.querySelector('#message');

if (changeBtn && message) {
    changeBtn.addEventListener('click', () => {
        message.textContent =
            "You clicked the button! The content changed.";
    });
}

// ------------------------------
// STYLE CHANGES ON INPUT
// ------------------------------
const colorInput = document.querySelector('#color-input');
const colorBox = document.querySelector('#color-box');

if (colorInput && colorBox) {
    colorInput.addEventListener('input', () => {
        const color = colorInput.value.trim().toLowerCase();
        colorBox.style.backgroundColor = color;
    });
}

// ------------------------------
// DYNAMIC LIST (ADD + REMOVE)
// ------------------------------
const itemInput = document.querySelector('#item-input');
const addItemBtn = document.querySelector('#add-item-btn');
const itemList = document.querySelector('#item-list');

if (addItemBtn && itemInput && itemList) {
    addItemBtn.addEventListener('click', () => {
        const text = itemInput.value.trim();

        if (text === "") {
            alert("Please enter an item.");
            return;
        }
        
        const li = document.createElement('li');
        li.textContent = text;

        li.addEventListener('click', () => {
            li.remove();
        });

        itemList.appendChild(li);
        itemInput.value = "";
    });
}
