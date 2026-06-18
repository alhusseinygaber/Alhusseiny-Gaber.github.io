const bars = document.querySelectorAll(".progress-bar");
const themeToggle = document.getElementById("themeToggle");
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("load", () => {
  bars.forEach(bar => {
    bar.style.width = bar.dataset.width;
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "Dark Theme";
  } else {
    themeToggle.textContent = "Light Theme";
  }

  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      el.classList.add("visible");
    }
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "Dark Theme";
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "Light Theme";
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(el => observer.observe(el));