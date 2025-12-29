document.addEventListener("DOMContentLoaded", function () {
  var e = document.querySelector(".menu-hamburguesa"),
    t = document.querySelector(".modulos");
  e &&
    t &&
    e.addEventListener("click", function () {
      t.classList.toggle("active");
    });
});
