const counter = document.querySelector('#counter');
counter.textContent = 0

const addButton = document.querySelector('#plus-btn');
const resetButton = document.querySelector('#reset-btn');

addButton.addEventListener('click', () => {
    counter.textContent++;
});

resetButton.addEventListener('click', () => {
    counter.textContent = 0;
});