const r = () => {
    const t = new Date(),
      o = t.getTimezoneOffset() * 6e4,
      e = new Date(t.getTime() - o),
      a = new Date(e.getFullYear(), e.getMonth(), 1);
    return new Date(a.getTime() - o).toISOString().split("T")[0];
  },
  l = (t, o) => {
    if (!t) return null;
    const e = new Date(t),
      a = e.getTimezoneOffset() * 6e4,
      n = new Date(e.getTime() - a),
      s = n.getDate(),
      i = n.getMonth() + 1,
      c = n.getFullYear();
    return `${s}/${i}/${c}`;
  },
  d = (t) =>
    new Date(t).toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
function f() {
  const t = document.getElementById("loader");
  ((t.style.visibility = "visible"), (t.style.opacity = "1"));
}
function m() {
  const t = document.getElementById("loader");
  ((t.style.opacity = "0"),
    setTimeout(() => {
      t.style.visibility = "hidden";
    }, 300));
}
export { l as a, d as b, r as f, m as h, f as s };
