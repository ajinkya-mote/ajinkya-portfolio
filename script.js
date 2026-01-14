// Mobile click for projects
const projectBtn = document.querySelector(".projects-btn");
projectBtn.addEventListener("click", () => {
  projectBtn.classList.toggle("open");
});

// Copy phone & email
document.querySelectorAll(".contact-icons a").forEach(icon => {
  icon.addEventListener("click", () => {
    const type = icon.getAttribute("data-tooltip");

    if (type === "Call") {
      navigator.clipboard.writeText("+919422814244");
    }
    if (type === "Email") {
      navigator.clipboard.writeText("ajinkyamote3@gmail.com");
    }
  });
});
