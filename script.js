const elements = document.querySelectorAll(
'.k1,.k2,.k3,.j1,.j2,.h,.h1'
);
const btn = document.getElementById("topBtn");

elements.forEach(el => {
    el.classList.add('hidden');
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

elements.forEach(el => {
    observer.observe(el);
});



window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

btn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

// animation simple sur les cartes livres
let cards = document.querySelectorAll(".j1, .j2");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});