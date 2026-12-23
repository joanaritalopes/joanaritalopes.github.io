const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const quizLaunch = document.querySelector(".quiz-launch");
const quizPanel = document.querySelector(".quiz-panel");
const quizFrame = document.querySelector(".quiz-frame");
const quizClose = document.querySelector(".quiz-close");
const smallScreen = window.matchMedia("(max-width: 768px)");

function setQuiz(open) {
  quizPanel.hidden = !open;
  quizLaunch.hidden = open;
  (open ? quizClose : quizLaunch).focus();
}

quizLaunch.addEventListener("click", (event) => {
  if (smallScreen.matches || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();

  if (!quizFrame.firstChild) {
    const iframe = document.createElement("iframe");
    iframe.src = quizLaunch.href;
    iframe.title = "Travel recommender quiz";
    quizFrame.append(iframe);
  }
  setQuiz(true);
});

quizClose.addEventListener("click", () => setQuiz(false));