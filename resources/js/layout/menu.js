document.addEventListener("DOMContentLoaded", function () {
  const o = window.location.origin + window.location.pathname;
  document.querySelectorAll(".modulo-individual").forEach((t) => {
    const n = t.getAttribute("data-href");
    (t.addEventListener("click", function () {
      window.location.href = n;
    }),
      n === o && t.classList.add("activo"));
  });
});
