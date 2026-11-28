"use strict";

const deadline = Date.parse("2026-12-02T16:00:00+03:00");
const countdown = document.querySelector("#countdown");
const numbers = countdown.querySelectorAll(".countdown__number");
let nextTick;

function updateCountdown() {
  clearTimeout(nextTick);

  const remaining = deadline - Date.now();
  const secondsLeft = Math.max(0, Math.ceil(remaining / 1000));
  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor(secondsLeft / 60) % 60;
  const seconds = secondsLeft % 60;

  [hours, minutes, seconds].forEach((number, index) => {
    numbers[index].textContent = String(number).padStart(2, "0");
  });
  countdown.setAttribute("aria-label", `${hours} ч ${minutes} мин ${seconds} с`);

  if (remaining > 0) {
    nextTick = setTimeout(updateCountdown, (remaining % 1000 || 1000) + 8);
  }
}

updateCountdown();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateCountdown();
});

const openButton = document.querySelector(".open");
const images = document.querySelector("#images");

openButton.addEventListener("click", () => {
  images.hidden = false;
  openButton.hidden = true;
  images.focus({ preventScroll: true });
}, { once: true });

openButton.disabled = false;
