document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute("href"));
    if (t) t.scrollIntoView({ behavior: "smooth" });
  });
});
document.querySelectorAll(".btn").forEach(b => {
  if (b.textContent === "Add to Cart") {
    b.addEventListener("click", () => alert("Item added to cart!"));
  }
});