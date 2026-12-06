const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

async function loadProjects() {
  const grid = document.getElementById("projectsGrid");
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("Could not load projects");
    const projects = await response.json();
    grid.innerHTML = projects.map((project, index) => `
      <article class="project-card">
        <span class="project-number">PROJECT 0${index + 1}</span>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <span class="tech">${escapeHTML(project.tech)}</span>
      </article>
    `).join("");
  } catch (error) {
    grid.innerHTML = '<p class="loading">Projects could not be loaded. Please refresh the page.</p>';
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

document.getElementById("contactForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  const button = form.querySelector("button");
  const data = Object.fromEntries(new FormData(form).entries());
  button.disabled = true;
  button.textContent = "Sending...";
  status.textContent = "";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to send message.");
    status.textContent = result.message;
    form.reset();
  } catch (error) {
    status.textContent = error.message || "Something went wrong. Please try again.";
    status.style.color = "#ff9d9d";
  } finally {
    button.disabled = false;
    button.innerHTML = 'Send message <span>↗</span>';
  }
});

loadProjects();
