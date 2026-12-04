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
