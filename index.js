// Handle contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
      msg.textContent = "⚠️ Please enter your name and a valid email.";
      msg.style.color = "red";
      return;
    }

    msg.textContent = "⏳ Sending...";
    msg.style.color = "gray";

    setTimeout(() => {
      msg.textContent = "✅ Thanks! Your message has been received.";
      msg.style.color = "green";
      form.reset();
    }, 1000);
  });
});
