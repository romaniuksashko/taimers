// Перше завдання

// Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину.
// При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те,
// що залишилось менше половини часу.

const firstBtn = document.querySelector(".first-start");
const firstTime = document.querySelector(".first-time");

firstBtn.addEventListener("click", () => {
  let firstTimeTotal = 1 * 60;
  firstBtn.disabled = true;
  
  const firstInterval = setInterval(() => {
    const hours = String(Math.floor(firstTimeTotal / 60)).padStart(2, "0");
    const minutes = String(firstTimeTotal % 60).padStart(2, "0");

    firstTime.textContent = `${hours}:${minutes}`;

    if (firstTimeTotal === 30) {
      alert("Залишилося менше половини часу!");
    }

    if (firstTimeTotal === 0) {
      clearInterval(firstInterval);
      firstBtn.disabled = false;
    }

    firstTimeTotal -= 1;
  }, 60000);
});

// Друге завдання

// Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду.
// При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію,
// а при досягненні 0 секунд — виконувати певну дію, наприклад, робити кнопку почати знову активною.

const secondBtn = document.querySelector(".second-start");
const secondTime = document.querySelector(".second-time");

secondBtn.addEventListener("click", () => {
  let secondTimeTotal = 30 * 100;
  secondBtn.disabled = true;

  const secondInterval = setInterval(() => {
    const seconds = String(Math.floor(secondTimeTotal / 100)).padStart(2, "0");
    const milliseconds = String(secondTimeTotal % 100).padStart(2, "0");

    secondTime.textContent = `${seconds}:${milliseconds}`;

    if (secondTimeTotal <= 1000) {
      secondTime.style.color = "red";
      secondTime.style.transform = `translateX(${10000 / secondTimeTotal}%)`;
    }

    if (secondTimeTotal === 0) {
      clearInterval(secondInterval);
      secondBtn.disabled = false;
      secondTime.style.color = "currentColor";
      secondTime.style.transform = `translateX(${0}%)`;
    }

    secondTimeTotal -= 1;
  }, 1)
})