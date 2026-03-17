document.addEventListener("DOMContentLoaded", () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const today = `${yyyy}-${mm}-${dd}`;
  const ids = [
    "llegadaHuespedTicket",
    "salidaHuespedTicket",
    "llegadaHuesped",
    "salidaHuesped",
    "fecha_programada",
  ];
  const enforce = (el) => {
    if (el && el.value && el.value < today) {
      el.value = today;
      el.reportValidity && el.reportValidity();
    }
  };
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("min", today);
    el.addEventListener("input", () => enforce(el));
    el.addEventListener("change", () => enforce(el));
  });
});
