console.log("Restaurant website JS working");

/* Dark Mode Button */
const btn = document.createElement("button");
btn.textContent = "Toggle Dark Mode";
btn.style.marginTop = "10px";
document.querySelector("header").appendChild(btn);

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

/* Contact Form Validation */
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields");
            return;
        }

        alert("Message sent successfully!");
        form.reset();
    });
}
