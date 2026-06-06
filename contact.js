const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    msg.textContent = "Message envoyé avec succès ✅";
    msg.style.color = "green";

    form.reset();

    setTimeout(() => {
        msg.textContent = "";
    }, 3000);
});