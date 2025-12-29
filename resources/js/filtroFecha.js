document.addEventListener("DOMContentLoaded", function () {
  function n() {
    const e = document.getElementById("filtroFecha");
    e.style.display === "none" || e.style.display === ""
      ? (e.style.display = "block")
      : (e.style.display = "none");
  }
  document.querySelector(".filtroticket").addEventListener("click", n);
  var t = document.getElementById("filtroFecha");
  t && (t.style.display = "none");
});
