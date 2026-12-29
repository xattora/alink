const pages = [...document.querySelectorAll(".book-page")];
const previousButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");
const pageNumber = document.querySelector("#page-number");
const progressFill = document.querySelector("#progress-fill");
const turnHint = document.querySelector("#turn-hint");
let currentPage = 0;
let isTurningPage = false;

function showPage(nextPage) {
  if (isTurningPage || nextPage < 0 || nextPage >= pages.length || nextPage === currentPage) return;

  isTurningPage = true;
  previousButton.disabled = true;
  nextButton.disabled = true;
  const oldPage = pages[currentPage];
  oldPage.classList.add("page-leaving");

  window.setTimeout(() => {
    oldPage.hidden = true;
    oldPage.classList.remove("is-active", "page-leaving");
    currentPage = nextPage;
    pages[currentPage].hidden = false;
    pages[currentPage].classList.add("is-active");

    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;
    isTurningPage = false;
    pageNumber.textContent = String(currentPage + 1).padStart(2, "0");
    progressFill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
    turnHint.textContent = currentPage === pages.length - 1
      ? "The beginning of so many more memories ♡"
      : "A little more of our story awaits ♡";
  }, 180);
}

previousButton.addEventListener("click", () => showPage(currentPage - 1));
nextButton.addEventListener("click", () => showPage(currentPage + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPage(currentPage - 1);
  if (event.key === "ArrowRight") showPage(currentPage + 1);
});

const bookElement = document.querySelector(".book");
let swipeStart = null;

bookElement.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse") return;
  swipeStart = { x: event.clientX, y: event.clientY };
});

bookElement.addEventListener("pointerup", (event) => {
  if (!swipeStart) return;

  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;

  if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
    showPage(currentPage + (deltaX < 0 ? 1 : -1));
  }
});

bookElement.addEventListener("pointercancel", () => {
  swipeStart = null;
});