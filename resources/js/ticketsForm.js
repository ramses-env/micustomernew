document.addEventListener("DOMContentLoaded", L);
function L() {
  const l = document.getElementById("toggleSwitch"),
    t = document.getElementById("eventoProgramado"),
    c = document.getElementById("fecha_programada"),
    i = document.getElementById("hora_programada"),
    d = document.getElementById("minuto"),
    n = document.getElementById("unidadesCheckboxes"),
    p = document.getElementById("activeAccess"),
    u = document.getElementById("rol"),
    f = () => {
      const o = new Date(),
        E = {
          timeZone: "America/Mexico_City",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        },
        m = new Intl.DateTimeFormat("es-MX", E)
          .format(o)
          .slice(0, 10)
          .split("/"),
        g = m[2] + "-" + m[1] + "-" + m[0],
        v = o.getHours(),
        h = o.getMinutes();
      ((i.innerHTML = ""), (d.innerHTML = ""));
      for (let a = 0; a < 24; a++) {
        const e = document.createElement("option");
        ((e.value = a),
          (e.textContent = String(a).padStart(2, "0")),
          c.value === g && a < v && (e.disabled = !0),
          i.appendChild(e));
      }
      const y = () => {
        d.innerHTML = "";
        const a = parseInt(i.value, 10);
        for (let e = 0; e < 60; e++) {
          const r = document.createElement("option");
          ((r.value = e),
            (r.textContent = String(e).padStart(2, "0")),
            c.value === g && a === v && e < h && (r.disabled = !0),
            d.appendChild(r));
        }
      };
      (c.value === g && i.addEventListener("change", y),
        (i.value = v),
        y(),
        (d.value = h));
    };
  if ((c && c.addEventListener("change", f), u)) {
    const o = document.getElementById("accesos"),
      s = () => {
        u.value === "1"
          ? (o.style.display = "none")
          : (o.style.display = "block");
      };
    (s(), u.addEventListener("change", s));
  }
  (p &&
    p.value === "1" &&
    ((l.checked = !0),
    t &&
      t.classList.contains("hidden-event-programated") &&
      t.classList.remove("hidden-event-programated"),
    n && (n.style.display = "block")),
    l &&
      l.addEventListener("change", () => {
        l.checked
          ? (t &&
              t.classList.contains("hidden-event-programated") &&
              t.classList.remove("hidden-event-programated"),
            n && (n.style.display = "block"))
          : (t &&
              !t.classList.contains("hidden-event-programated") &&
              (t.classList.add("hidden-event-programated"),
              (c.value = ""),
              (i.value = ""),
              (d.value = "")),
            n &&
              (n.querySelectorAll("input[type='checkbox']").forEach((s) => {
                s.checked = !1;
              }),
              (n.style.display = "none")));
      }));
}
