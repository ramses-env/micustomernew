function a(e, n, r) {
  const o = e.getAttribute("data-id");
  if (!o) {
    console.error("No se encontró el ID del elemento.");
    return;
  }
  fetch(`/api/${n}/${o}/visualizar`)
    .then((t) => {
      if (!t.ok) throw new Error(`Error ${t.status}: ${t.statusText}`);
      return t.json();
    })
    .then((t) => {
      (r(t), modalContainer.classList.add("mostrarModal"));
    })
    .catch((t) =>
      console.error("Error al cargar los detalles del elemento:", t),
    );
}
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("modalContainer"),
    n = document.querySelector(".close-button");
  if (e && n) {
    let o = function () {
      e.classList.remove("mostrarModal");
    };
    var r = o;
    (n.addEventListener("click", o),
      e.addEventListener("click", function (t) {
        t.target === e && o();
      }),
      (window.openModal = a));
  }
});
