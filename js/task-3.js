const input = document.querySelector(`#name-input`);
const output = document.querySelector(`#name-output`);

input.addEventListener(`input`, () => {
    const cleanValue = input.value.trim();

    if (cleanValue === ``) {
        output.textContent = `Anonymous`;
    } else {
        output.textContent = cleanValue;
    }
})