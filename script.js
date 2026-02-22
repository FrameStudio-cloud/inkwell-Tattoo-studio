// Cursor
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
});
function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animRing);
}
animRing();

// Nav scroll
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 60);
});

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Gallery filter
function filterGallery(btn, style) {
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".gitem").forEach((item) => {
    const s = item.dataset.style;
    item.style.opacity = style === "all" || s === style ? "1" : "0.15";
    item.style.transition = "opacity 0.4s ease";
  });
}

// Form
function handleBook(e) {
  e.preventDefault();
  const btn = e.target.querySelector(".bsubmit");
  btn.textContent = "✓ Request Sent — We'll be in touch within 24hrs";
  btn.style.background = "#1a6b3a";
  setTimeout(() => {
    btn.textContent = "Send Request — Let's Make Art →";
    btn.style.background = "";
  }, 5000);
}
