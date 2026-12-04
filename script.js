const header = document.querySelector("#main-header");
const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", () => {
    header.classList.toggle("dark-theme");

    if (header.classList.contains("dark-theme")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});

const jokeBtn = document.querySelector('#joke-btn');
const jokeText = document.querySelector('#joke-text');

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

// ------------------------------
// BUTTON CHANGES CONTENT
// ------------------------------
const changeBtn = document.querySelector('#change-btn');
const message = document.querySelector('#message');

changeBtn.addEventListener('click', () => {
    message.textContent = "You clicked the button! The content changed.";
});


// ------------------------------
// STYLE CHANGES ON INPUT
// ------------------------------
const colorInput = document.querySelector('#color-input');
const colorBox = document.querySelector('#color-box');

colorInput.addEventListener('input', () => {
    const color = colorInput.value.toLowerCase();
    colorBox.style.backgroundColor = color;
});

// ------------------------------
// DYNAMIC LIST (ADD + REMOVE)
// ------------------------------
const itemInput = document.querySelector('#item-input');
const addItemBtn = document.querySelector('#add-item-btn');
const itemList = document.querySelector('#item-list');

addItemBtn.addEventListener('click', () => {
    const text = itemInput.value.trim();
    if (text === "") return;

    const li = document.createElement('li');
    li.textContent = text;

    // Bonus: click item to remove it
    li.addEventListener('click', () => {
        li.remove();
    });

    itemList.appendChild(li);
    itemInput.value = "";
});
