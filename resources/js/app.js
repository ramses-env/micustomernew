function n() {
  console.log("click");
  const e = document.getElementById("tablaAreas"),
    t = document.getElementById("tablaLugares");
  e.style.display === "none"
    ? ((e.style.display = "block"), (t.style.display = "none"))
    : ((e.style.display = "none"), (t.style.display = "block"));
}
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("tablaAreas"),
    t = document.getElementById("tablaLugares"),
    l = document.querySelectorAll(".switch-button");
  (e.style.display === "none"
    ? ((e.style.display = "block"), (t.style.display = "none"))
    : ((e.style.display = "none"), (t.style.display = "block")),
    l.forEach((a) => a.addEventListener("click", n)));
});
