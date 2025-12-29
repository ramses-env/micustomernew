function a(e, o, n) {
  const r = e.getAttribute("data-id");
  if (!r) {
    console.error("No se encontró el ID del elemento.");
    return;
  }
  fetch(`/api/${o}/${r}/visualizar`)
    .then((t) => {
      if (!t.ok) throw new Error(`Error ${t.status}: ${t.statusText}`);
      return t.json();
    })
    .then((t) => {
      (n(t), modalContainer.classList.add("mostrarModal"));
    })
    .catch((t) =>
      console.error("Error al cargar los detalles del elemento:", t),
    );
}
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("modalContainer"),
    o = document.querySelector(".close-button");
  if (e && o) {
    let n = function () {
      e.classList.remove("mostrarModal");
    };
    (o.addEventListener("click", n),
      e.addEventListener("click", function (r) {
        r.target === e && n();
      }),
      (window.openModal = a));
  }
});
export { a as o };
