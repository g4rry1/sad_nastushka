const noButton = document.getElementById("noButton");
const yesButton = document.getElementById("yesButton");
const heartStage = document.getElementById("heartStage");
const heartResult = document.getElementById("heartResult");
const yesMessage = document.getElementById("yesMessage");
const scroller = document.querySelector(".scroller");
const pages = Array.from(document.querySelectorAll(".page"));
const dots = Array.from(document.querySelectorAll(".dot"));

const pageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      dots.forEach((dot) => {
        dot.classList.toggle("is-active", dot.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { root: scroller, threshold: 0.55 },
);

pages.forEach((page) => pageObserver.observe(page));

function scrollToPage(target, behavior = "smooth") {
  scroller.scrollTo({
    top: target.offsetTop,
    behavior,
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;
    event.preventDefault();
    scrollToPage(target);
  });
});

if (window.location.hash) {
  const scrollToHash = () => {
    const target = document.querySelector(window.location.hash);
    if (target) scrollToPage(target, "auto");
  };

  window.addEventListener("load", () => {
    scrollToHash();
    requestAnimationFrame(scrollToHash);
    window.setTimeout(scrollToHash, 350);
    window.setTimeout(scrollToHash, 900);
  });
}

function showHeart(type) {
  heartStage.classList.remove("is-yes", "is-no");
  void heartStage.offsetWidth;
  heartResult.textContent = type === "yes" ? "❤" : "💔";
  heartStage.classList.add(type === "yes" ? "is-yes" : "is-no");
}

yesButton.addEventListener("click", () => {
  showHeart("yes");
  yesMessage.textContent = "Ура. Тогда я бронирую столик, а ты просто будь рядом.";
});

noButton.addEventListener("click", () => {
  showHeart("no");
  yesMessage.textContent = "Ай, сердечко разбилось. Но я все равно буду ждать твое да.";
});
