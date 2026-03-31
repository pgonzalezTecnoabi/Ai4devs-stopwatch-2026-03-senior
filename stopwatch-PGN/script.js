let interval = null;

const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');

const startBtn = document.getElementById('start');
const clearBtn = document.getElementById('clear');

function formatInput(input, max) {
    let value = input.value.replace(/\D/g, '');
    if (value === '') value = '0';
    value = parseInt(value, 10);
    if (value > max) value = max;
    input.value = value.toString().padStart(2, '0');
}

function validateInputs() {
    formatInput(hoursInput, 99);
    formatInput(minutesInput, 59);
    formatInput(secondsInput, 59);
}

function disableInputs(disabled) {
    hoursInput.disabled = disabled;
    minutesInput.disabled = disabled;
    secondsInput.disabled = disabled;
}

function countdown() {
    let h = parseInt(hoursInput.value);
    let m = parseInt(minutesInput.value);
    let s = parseInt(secondsInput.value);

    if (h === 0 && m === 0 && s === 0) {
        clearInterval(interval);
        interval = null;
        alert('⏰ ¡Tiempo terminado!');
        disableInputs(false);
        return;
    }

    if (s > 0) {
        s--;
    } else if (m > 0) {
        m--;
        s = 59;
    } else if (h > 0) {
        h--;
        m = 59;
        s = 59;
    }

    hoursInput.value = h.toString().padStart(2, '0');
    minutesInput.value = m.toString().padStart(2, '0');
    secondsInput.value = s.toString().padStart(2, '0');
}

startBtn.addEventListener('click', () => {
    if (interval !== null) return;
    validateInputs();
    disableInputs(true);
    interval = setInterval(countdown, 1000);
});

clearBtn.addEventListener('click', () => {
    clearInterval(interval);
    interval = null;
    hoursInput.value = '00';
    minutesInput.value = '00';
    secondsInput.value = '00';
    disableInputs(false);
});

[hoursInput, minutesInput, secondsInput].forEach(input => {
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '').slice(0, 2);
    });
    input.addEventListener('blur', () => validateInputs());
});
