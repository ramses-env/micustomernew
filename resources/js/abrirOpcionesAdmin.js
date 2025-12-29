document.addEventListener("DOMContentLoaded", function () {
  const n = document.getElementById("gear-icon"),
    e = document.getElementById("menudesplegable-menu");
  (n.addEventListener("click", function () {
    e.style.display = e.style.display === "block" ? "none" : "block";
  }),
    document.addEventListener("click", function (t) {
      !n.contains(t.target) &&
        !e.contains(t.target) &&
        (e.style.display = "none");
    }));
});
