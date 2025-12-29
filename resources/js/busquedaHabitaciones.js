var Wi =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
      ? window
      : typeof global < "u"
        ? global
        : typeof self < "u"
          ? self
          : {};
function Bi(be) {
  return be &&
    be.__esModule &&
    Object.prototype.hasOwnProperty.call(be, "default")
    ? be.default
    : be;
}
var gn = { exports: {} };
/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */ var Jn;
function vn() {
  return (
    Jn ||
      ((Jn = 1),
      (function (be) {
        (function (B, xe) {
          be.exports = B.document
            ? xe(B, !0)
            : function (ce) {
                if (!ce.document)
                  throw new Error("jQuery requires a window with a document");
                return xe(ce);
              };
        })(typeof window < "u" ? window : Wi, function (B, xe) {
          var ce = [],
            ke = Object.getPrototypeOf,
            pe = ce.slice,
            nt = ce.flat
              ? function (e) {
                  return ce.flat.call(e);
                }
              : function (e) {
                  return ce.concat.apply([], e);
                },
            je = ce.push,
            Se = ce.indexOf,
            qe = {},
            ge = qe.toString,
            Ae = qe.hasOwnProperty,
            $e = Ae.toString,
            ct = $e.call(Object),
            V = {},
            X = function (t) {
              return (
                typeof t == "function" &&
                typeof t.nodeType != "number" &&
                typeof t.item != "function"
              );
            },
            Me = function (t) {
              return t != null && t === t.window;
            },
            U = B.document,
            Re = { type: !0, src: !0, nonce: !0, noModule: !0 };
          function it(e, t, n) {
            n = n || U;
            var i,
              a,
              u = n.createElement("script");
            if (((u.text = e), t))
              for (i in Re)
                ((a = t[i] || (t.getAttribute && t.getAttribute(i))),
                  a && u.setAttribute(i, a));
            n.head.appendChild(u).parentNode.removeChild(u);
          }
          function Ge(e) {
            return e == null
              ? e + ""
              : typeof e == "object" || typeof e == "function"
                ? qe[ge.call(e)] || "object"
                : typeof e;
          }
          var rt = "3.7.1",
            _t = /HTML$/i,
            r = function (e, t) {
              return new r.fn.init(e, t);
            };
          ((r.fn = r.prototype =
            {
              jquery: rt,
              constructor: r,
              length: 0,
              toArray: function () {
                return pe.call(this);
              },
              get: function (e) {
                return e == null
                  ? pe.call(this)
                  : e < 0
                    ? this[e + this.length]
                    : this[e];
              },
              pushStack: function (e) {
                var t = r.merge(this.constructor(), e);
                return ((t.prevObject = this), t);
              },
              each: function (e) {
                return r.each(this, e);
              },
              map: function (e) {
                return this.pushStack(
                  r.map(this, function (t, n) {
                    return e.call(t, n, t);
                  }),
                );
              },
              slice: function () {
                return this.pushStack(pe.apply(this, arguments));
              },
              first: function () {
                return this.eq(0);
              },
              last: function () {
                return this.eq(-1);
              },
              even: function () {
                return this.pushStack(
                  r.grep(this, function (e, t) {
                    return (t + 1) % 2;
                  }),
                );
              },
              odd: function () {
                return this.pushStack(
                  r.grep(this, function (e, t) {
                    return t % 2;
                  }),
                );
              },
              eq: function (e) {
                var t = this.length,
                  n = +e + (e < 0 ? t : 0);
                return this.pushStack(n >= 0 && n < t ? [this[n]] : []);
              },
              end: function () {
                return this.prevObject || this.constructor();
              },
              push: je,
              sort: ce.sort,
              splice: ce.splice,
            }),
            (r.extend = r.fn.extend =
              function () {
                var e,
                  t,
                  n,
                  i,
                  a,
                  u,
                  c = arguments[0] || {},
                  m = 1,
                  y = arguments.length,
                  _ = !1;
                for (
                  typeof c == "boolean" &&
                    ((_ = c), (c = arguments[m] || {}), m++),
                    typeof c != "object" && !X(c) && (c = {}),
                    m === y && ((c = this), m--);
                  m < y;
                  m++
                )
                  if ((e = arguments[m]) != null)
                    for (t in e)
                      ((i = e[t]),
                        !(t === "__proto__" || c === i) &&
                          (_ &&
                          i &&
                          (r.isPlainObject(i) || (a = Array.isArray(i)))
                            ? ((n = c[t]),
                              a && !Array.isArray(n)
                                ? (u = [])
                                : !a && !r.isPlainObject(n)
                                  ? (u = {})
                                  : (u = n),
                              (a = !1),
                              (c[t] = r.extend(_, u, i)))
                            : i !== void 0 && (c[t] = i)));
                return c;
              }),
            r.extend({
              expando: "jQuery" + (rt + Math.random()).replace(/\D/g, ""),
              isReady: !0,
              error: function (e) {
                throw new Error(e);
              },
              noop: function () {},
              isPlainObject: function (e) {
                var t, n;
                return !e || ge.call(e) !== "[object Object]"
                  ? !1
                  : ((t = ke(e)),
                    t
                      ? ((n = Ae.call(t, "constructor") && t.constructor),
                        typeof n == "function" && $e.call(n) === ct)
                      : !0);
              },
              isEmptyObject: function (e) {
                var t;
                for (t in e) return !1;
                return !0;
              },
              globalEval: function (e, t, n) {
                it(e, { nonce: t && t.nonce }, n);
              },
              each: function (e, t) {
                var n,
                  i = 0;
                if (M(e))
                  for (
                    n = e.length;
                    i < n && t.call(e[i], i, e[i]) !== !1;
                    i++
                  );
                else for (i in e) if (t.call(e[i], i, e[i]) === !1) break;
                return e;
              },
              text: function (e) {
                var t,
                  n = "",
                  i = 0,
                  a = e.nodeType;
                if (!a) for (; (t = e[i++]); ) n += r.text(t);
                return a === 1 || a === 11
                  ? e.textContent
                  : a === 9
                    ? e.documentElement.textContent
                    : a === 3 || a === 4
                      ? e.nodeValue
                      : n;
              },
              makeArray: function (e, t) {
                var n = t || [];
                return (
                  e != null &&
                    (M(Object(e))
                      ? r.merge(n, typeof e == "string" ? [e] : e)
                      : je.call(n, e)),
                  n
                );
              },
              inArray: function (e, t, n) {
                return t == null ? -1 : Se.call(t, e, n);
              },
              isXMLDoc: function (e) {
                var t = e && e.namespaceURI,
                  n = e && (e.ownerDocument || e).documentElement;
                return !_t.test(t || (n && n.nodeName) || "HTML");
              },
              merge: function (e, t) {
                for (var n = +t.length, i = 0, a = e.length; i < n; i++)
                  e[a++] = t[i];
                return ((e.length = a), e);
              },
              grep: function (e, t, n) {
                for (var i, a = [], u = 0, c = e.length, m = !n; u < c; u++)
                  ((i = !t(e[u], u)), i !== m && a.push(e[u]));
                return a;
              },
              map: function (e, t, n) {
                var i,
                  a,
                  u = 0,
                  c = [];
                if (M(e))
                  for (i = e.length; u < i; u++)
                    ((a = t(e[u], u, n)), a != null && c.push(a));
                else for (u in e) ((a = t(e[u], u, n)), a != null && c.push(a));
                return nt(c);
              },
              guid: 1,
              support: V,
            }),
            typeof Symbol == "function" &&
              (r.fn[Symbol.iterator] = ce[Symbol.iterator]),
            r.each(
              "Boolean Number String Function Array Date RegExp Object Error Symbol".split(
                " ",
              ),
              function (e, t) {
                qe["[object " + t + "]"] = t.toLowerCase();
              },
            ));
          function M(e) {
            var t = !!e && "length" in e && e.length,
              n = Ge(e);
            return X(e) || Me(e)
              ? !1
              : n === "array" ||
                  t === 0 ||
                  (typeof t == "number" && t > 0 && t - 1 in e);
          }
          function h(e, t) {
            return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase();
          }
          var v = ce.pop,
            p = ce.sort,
            l = ce.splice,
            s = "[\\x20\\t\\r\\n\\f]",
            o = new RegExp(
              "^" + s + "+|((?:^|[^\\\\])(?:\\\\.)*)" + s + "+$",
              "g",
            );
          r.contains = function (e, t) {
            var n = t && t.parentNode;
            return (
              e === n ||
              !!(
                n &&
                n.nodeType === 1 &&
                (e.contains
                  ? e.contains(n)
                  : e.compareDocumentPosition &&
                    e.compareDocumentPosition(n) & 16)
              )
            );
          };
          var f = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;
          function d(e, t) {
            return t
              ? e === "\0"
                ? "�"
                : e.slice(0, -1) +
                  "\\" +
                  e.charCodeAt(e.length - 1).toString(16) +
                  " "
              : "\\" + e;
          }
          r.escapeSelector = function (e) {
            return (e + "").replace(f, d);
          };
          var x = U,
            w = je;
          (function () {
            var e,
              t,
              n,
              i,
              a,
              u = w,
              c,
              m,
              y,
              _,
              A,
              L = r.expando,
              T = 0,
              k = 0,
              G = zt(),
              ne = zt(),
              K = zt(),
              ve = zt(),
              ye = function (g, b) {
                return (g === b && (a = !0), 0);
              },
              ze =
                "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
              Ue =
                "(?:\\\\[\\da-fA-F]{1,6}" +
                s +
                "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",
              ee =
                "\\[" +
                s +
                "*(" +
                Ue +
                ")(?:" +
                s +
                "*([*^$|!~]?=)" +
                s +
                `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` +
                Ue +
                "))|)" +
                s +
                "*\\]",
              ut =
                ":(" +
                Ue +
                `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` +
                ee +
                ")*)|.*)\\)|)",
              ie = new RegExp(s + "+", "g"),
              de = new RegExp("^" + s + "*," + s + "*"),
              Lt = new RegExp("^" + s + "*([>+~]|" + s + ")" + s + "*"),
              un = new RegExp(s + "|>"),
              Fe = new RegExp(ut),
              Ot = new RegExp("^" + Ue + "$"),
              We = {
                ID: new RegExp("^#(" + Ue + ")"),
                CLASS: new RegExp("^\\.(" + Ue + ")"),
                TAG: new RegExp("^(" + Ue + "|[*])"),
                ATTR: new RegExp("^" + ee),
                PSEUDO: new RegExp("^" + ut),
                CHILD: new RegExp(
                  "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
                    s +
                    "*(even|odd|(([+-]|)(\\d*)n|)" +
                    s +
                    "*(?:([+-]|)" +
                    s +
                    "*(\\d+)|))" +
                    s +
                    "*\\)|)",
                  "i",
                ),
                bool: new RegExp("^(?:" + ze + ")$", "i"),
                needsContext: new RegExp(
                  "^" +
                    s +
                    "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" +
                    s +
                    "*((?:-\\d)?\\d*)" +
                    s +
                    "*\\)|)(?=[^-]|$)",
                  "i",
                ),
              },
              Je = /^(?:input|select|textarea|button)$/i,
              et = /^h\d$/i,
              Le = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
              ln = /[+~]/,
              Xe = new RegExp(
                "\\\\[\\da-fA-F]{1,6}" + s + "?|\\\\([^\\r\\n\\f])",
                "g",
              ),
              Ke = function (g, b) {
                var C = "0x" + g.slice(1) - 65536;
                return (
                  b ||
                  (C < 0
                    ? String.fromCharCode(C + 65536)
                    : String.fromCharCode(
                        (C >> 10) | 55296,
                        (C & 1023) | 56320,
                      ))
                );
              },
              Hi = function () {
                tt();
              },
              Ii = Ft(
                function (g) {
                  return g.disabled === !0 && h(g, "fieldset");
                },
                { dir: "parentNode", next: "legend" },
              );
            function Mi() {
              try {
                return c.activeElement;
              } catch {}
            }
            try {
              (u.apply((ce = pe.call(x.childNodes)), x.childNodes),
                ce[x.childNodes.length].nodeType);
            } catch {
              u = {
                apply: function (b, C) {
                  w.apply(b, pe.call(C));
                },
                call: function (b) {
                  w.apply(b, pe.call(arguments, 1));
                },
              };
            }
            function oe(g, b, C, S) {
              var E,
                N,
                H,
                z,
                I,
                Q,
                W,
                Y = b && b.ownerDocument,
                Z = b ? b.nodeType : 9;
              if (
                ((C = C || []),
                typeof g != "string" || !g || (Z !== 1 && Z !== 9 && Z !== 11))
              )
                return C;
              if (!S && (tt(b), (b = b || c), y)) {
                if (Z !== 11 && (I = Le.exec(g)))
                  if ((E = I[1])) {
                    if (Z === 9)
                      if ((H = b.getElementById(E))) {
                        if (H.id === E) return (u.call(C, H), C);
                      } else return C;
                    else if (
                      Y &&
                      (H = Y.getElementById(E)) &&
                      oe.contains(b, H) &&
                      H.id === E
                    )
                      return (u.call(C, H), C);
                  } else {
                    if (I[2]) return (u.apply(C, b.getElementsByTagName(g)), C);
                    if ((E = I[3]) && b.getElementsByClassName)
                      return (u.apply(C, b.getElementsByClassName(E)), C);
                  }
                if (!ve[g + " "] && (!_ || !_.test(g))) {
                  if (
                    ((W = g), (Y = b), Z === 1 && (un.test(g) || Lt.test(g)))
                  ) {
                    for (
                      Y = (ln.test(g) && cn(b.parentNode)) || b,
                        (Y != b || !V.scope) &&
                          ((z = b.getAttribute("id"))
                            ? (z = r.escapeSelector(z))
                            : b.setAttribute("id", (z = L))),
                        Q = kt(g),
                        N = Q.length;
                      N--;
                    )
                      Q[N] = (z ? "#" + z : ":scope") + " " + Ut(Q[N]);
                    W = Q.join(",");
                  }
                  try {
                    return (u.apply(C, Y.querySelectorAll(W)), C);
                  } catch {
                    ve(g, !0);
                  } finally {
                    z === L && b.removeAttribute("id");
                  }
                }
              }
              return Zn(g.replace(o, "$1"), b, C, S);
            }
            function zt() {
              var g = [];
              function b(C, S) {
                return (
                  g.push(C + " ") > t.cacheLength && delete b[g.shift()],
                  (b[C + " "] = S)
                );
              }
              return b;
            }
            function Ie(g) {
              return ((g[L] = !0), g);
            }
            function xt(g) {
              var b = c.createElement("fieldset");
              try {
                return !!g(b);
              } catch {
                return !1;
              } finally {
                (b.parentNode && b.parentNode.removeChild(b), (b = null));
              }
            }
            function Ri(g) {
              return function (b) {
                return h(b, "input") && b.type === g;
              };
            }
            function zi(g) {
              return function (b) {
                return (h(b, "input") || h(b, "button")) && b.type === g;
              };
            }
            function Kn(g) {
              return function (b) {
                return "form" in b
                  ? b.parentNode && b.disabled === !1
                    ? "label" in b
                      ? "label" in b.parentNode
                        ? b.parentNode.disabled === g
                        : b.disabled === g
                      : b.isDisabled === g ||
                        (b.isDisabled !== !g && Ii(b) === g)
                    : b.disabled === g
                  : "label" in b
                    ? b.disabled === g
                    : !1;
              };
            }
            function lt(g) {
              return Ie(function (b) {
                return (
                  (b = +b),
                  Ie(function (C, S) {
                    for (var E, N = g([], C.length, b), H = N.length; H--; )
                      C[(E = N[H])] && (C[E] = !(S[E] = C[E]));
                  })
                );
              });
            }
            function cn(g) {
              return g && typeof g.getElementsByTagName < "u" && g;
            }
            function tt(g) {
              var b,
                C = g ? g.ownerDocument || g : x;
              return (
                C == c ||
                  C.nodeType !== 9 ||
                  !C.documentElement ||
                  ((c = C),
                  (m = c.documentElement),
                  (y = !r.isXMLDoc(c)),
                  (A =
                    m.matches ||
                    m.webkitMatchesSelector ||
                    m.msMatchesSelector),
                  m.msMatchesSelector &&
                    x != c &&
                    (b = c.defaultView) &&
                    b.top !== b &&
                    b.addEventListener("unload", Hi),
                  (V.getById = xt(function (S) {
                    return (
                      (m.appendChild(S).id = r.expando),
                      !c.getElementsByName ||
                        !c.getElementsByName(r.expando).length
                    );
                  })),
                  (V.disconnectedMatch = xt(function (S) {
                    return A.call(S, "*");
                  })),
                  (V.scope = xt(function () {
                    return c.querySelectorAll(":scope");
                  })),
                  (V.cssHas = xt(function () {
                    try {
                      return (c.querySelector(":has(*,:jqfake)"), !1);
                    } catch {
                      return !0;
                    }
                  })),
                  V.getById
                    ? ((t.filter.ID = function (S) {
                        var E = S.replace(Xe, Ke);
                        return function (N) {
                          return N.getAttribute("id") === E;
                        };
                      }),
                      (t.find.ID = function (S, E) {
                        if (typeof E.getElementById < "u" && y) {
                          var N = E.getElementById(S);
                          return N ? [N] : [];
                        }
                      }))
                    : ((t.filter.ID = function (S) {
                        var E = S.replace(Xe, Ke);
                        return function (N) {
                          var H =
                            typeof N.getAttributeNode < "u" &&
                            N.getAttributeNode("id");
                          return H && H.value === E;
                        };
                      }),
                      (t.find.ID = function (S, E) {
                        if (typeof E.getElementById < "u" && y) {
                          var N,
                            H,
                            z,
                            I = E.getElementById(S);
                          if (I) {
                            if (
                              ((N = I.getAttributeNode("id")),
                              N && N.value === S)
                            )
                              return [I];
                            for (
                              z = E.getElementsByName(S), H = 0;
                              (I = z[H++]);
                            )
                              if (
                                ((N = I.getAttributeNode("id")),
                                N && N.value === S)
                              )
                                return [I];
                          }
                          return [];
                        }
                      })),
                  (t.find.TAG = function (S, E) {
                    return typeof E.getElementsByTagName < "u"
                      ? E.getElementsByTagName(S)
                      : E.querySelectorAll(S);
                  }),
                  (t.find.CLASS = function (S, E) {
                    if (typeof E.getElementsByClassName < "u" && y)
                      return E.getElementsByClassName(S);
                  }),
                  (_ = []),
                  xt(function (S) {
                    var E;
                    ((m.appendChild(S).innerHTML =
                      "<a id='" +
                      L +
                      "' href='' disabled='disabled'></a><select id='" +
                      L +
                      "-\r\\' disabled='disabled'><option selected=''></option></select>"),
                      S.querySelectorAll("[selected]").length ||
                        _.push("\\[" + s + "*(?:value|" + ze + ")"),
                      S.querySelectorAll("[id~=" + L + "-]").length ||
                        _.push("~="),
                      S.querySelectorAll("a#" + L + "+*").length ||
                        _.push(".#.+[+~]"),
                      S.querySelectorAll(":checked").length ||
                        _.push(":checked"),
                      (E = c.createElement("input")),
                      E.setAttribute("type", "hidden"),
                      S.appendChild(E).setAttribute("name", "D"),
                      (m.appendChild(S).disabled = !0),
                      S.querySelectorAll(":disabled").length !== 2 &&
                        _.push(":enabled", ":disabled"),
                      (E = c.createElement("input")),
                      E.setAttribute("name", ""),
                      S.appendChild(E),
                      S.querySelectorAll("[name='']").length ||
                        _.push(
                          "\\[" + s + "*name" + s + "*=" + s + `*(?:''|"")`,
                        ));
                  }),
                  V.cssHas || _.push(":has"),
                  (_ = _.length && new RegExp(_.join("|"))),
                  (ye = function (S, E) {
                    if (S === E) return ((a = !0), 0);
                    var N =
                      !S.compareDocumentPosition - !E.compareDocumentPosition;
                    return (
                      N ||
                      ((N =
                        (S.ownerDocument || S) == (E.ownerDocument || E)
                          ? S.compareDocumentPosition(E)
                          : 1),
                      N & 1 ||
                      (!V.sortDetached && E.compareDocumentPosition(S) === N)
                        ? S === c || (S.ownerDocument == x && oe.contains(x, S))
                          ? -1
                          : E === c ||
                              (E.ownerDocument == x && oe.contains(x, E))
                            ? 1
                            : i
                              ? Se.call(i, S) - Se.call(i, E)
                              : 0
                        : N & 4
                          ? -1
                          : 1)
                    );
                  })),
                c
              );
            }
            ((oe.matches = function (g, b) {
              return oe(g, null, null, b);
            }),
              (oe.matchesSelector = function (g, b) {
                if ((tt(g), y && !ve[b + " "] && (!_ || !_.test(b))))
                  try {
                    var C = A.call(g, b);
                    if (
                      C ||
                      V.disconnectedMatch ||
                      (g.document && g.document.nodeType !== 11)
                    )
                      return C;
                  } catch {
                    ve(b, !0);
                  }
                return oe(b, c, null, [g]).length > 0;
              }),
              (oe.contains = function (g, b) {
                return ((g.ownerDocument || g) != c && tt(g), r.contains(g, b));
              }),
              (oe.attr = function (g, b) {
                (g.ownerDocument || g) != c && tt(g);
                var C = t.attrHandle[b.toLowerCase()],
                  S =
                    C && Ae.call(t.attrHandle, b.toLowerCase())
                      ? C(g, b, !y)
                      : void 0;
                return S !== void 0 ? S : g.getAttribute(b);
              }),
              (oe.error = function (g) {
                throw new Error("Syntax error, unrecognized expression: " + g);
              }),
              (r.uniqueSort = function (g) {
                var b,
                  C = [],
                  S = 0,
                  E = 0;
                if (
                  ((a = !V.sortStable),
                  (i = !V.sortStable && pe.call(g, 0)),
                  p.call(g, ye),
                  a)
                ) {
                  for (; (b = g[E++]); ) b === g[E] && (S = C.push(E));
                  for (; S--; ) l.call(g, C[S], 1);
                }
                return ((i = null), g);
              }),
              (r.fn.uniqueSort = function () {
                return this.pushStack(r.uniqueSort(pe.apply(this)));
              }),
              (t = r.expr =
                {
                  cacheLength: 50,
                  createPseudo: Ie,
                  match: We,
                  attrHandle: {},
                  find: {},
                  relative: {
                    ">": { dir: "parentNode", first: !0 },
                    " ": { dir: "parentNode" },
                    "+": { dir: "previousSibling", first: !0 },
                    "~": { dir: "previousSibling" },
                  },
                  preFilter: {
                    ATTR: function (g) {
                      return (
                        (g[1] = g[1].replace(Xe, Ke)),
                        (g[3] = (g[3] || g[4] || g[5] || "").replace(Xe, Ke)),
                        g[2] === "~=" && (g[3] = " " + g[3] + " "),
                        g.slice(0, 4)
                      );
                    },
                    CHILD: function (g) {
                      return (
                        (g[1] = g[1].toLowerCase()),
                        g[1].slice(0, 3) === "nth"
                          ? (g[3] || oe.error(g[0]),
                            (g[4] = +(g[4]
                              ? g[5] + (g[6] || 1)
                              : 2 * (g[3] === "even" || g[3] === "odd"))),
                            (g[5] = +(g[7] + g[8] || g[3] === "odd")))
                          : g[3] && oe.error(g[0]),
                        g
                      );
                    },
                    PSEUDO: function (g) {
                      var b,
                        C = !g[6] && g[2];
                      return We.CHILD.test(g[0])
                        ? null
                        : (g[3]
                            ? (g[2] = g[4] || g[5] || "")
                            : C &&
                              Fe.test(C) &&
                              (b = kt(C, !0)) &&
                              (b = C.indexOf(")", C.length - b) - C.length) &&
                              ((g[0] = g[0].slice(0, b)),
                              (g[2] = C.slice(0, b))),
                          g.slice(0, 3));
                    },
                  },
                  filter: {
                    TAG: function (g) {
                      var b = g.replace(Xe, Ke).toLowerCase();
                      return g === "*"
                        ? function () {
                            return !0;
                          }
                        : function (C) {
                            return h(C, b);
                          };
                    },
                    CLASS: function (g) {
                      var b = G[g + " "];
                      return (
                        b ||
                        ((b = new RegExp(
                          "(^|" + s + ")" + g + "(" + s + "|$)",
                        )) &&
                          G(g, function (C) {
                            return b.test(
                              (typeof C.className == "string" && C.className) ||
                                (typeof C.getAttribute < "u" &&
                                  C.getAttribute("class")) ||
                                "",
                            );
                          }))
                      );
                    },
                    ATTR: function (g, b, C) {
                      return function (S) {
                        var E = oe.attr(S, g);
                        return E == null
                          ? b === "!="
                          : b
                            ? ((E += ""),
                              b === "="
                                ? E === C
                                : b === "!="
                                  ? E !== C
                                  : b === "^="
                                    ? C && E.indexOf(C) === 0
                                    : b === "*="
                                      ? C && E.indexOf(C) > -1
                                      : b === "$="
                                        ? C && E.slice(-C.length) === C
                                        : b === "~="
                                          ? (
                                              " " +
                                              E.replace(ie, " ") +
                                              " "
                                            ).indexOf(C) > -1
                                          : b === "|="
                                            ? E === C ||
                                              E.slice(0, C.length + 1) ===
                                                C + "-"
                                            : !1)
                            : !0;
                      };
                    },
                    CHILD: function (g, b, C, S, E) {
                      var N = g.slice(0, 3) !== "nth",
                        H = g.slice(-4) !== "last",
                        z = b === "of-type";
                      return S === 1 && E === 0
                        ? function (I) {
                            return !!I.parentNode;
                          }
                        : function (I, Q, W) {
                            var Y,
                              Z,
                              F,
                              ae,
                              Te,
                              me = N !== H ? "nextSibling" : "previousSibling",
                              Oe = I.parentNode,
                              Be = z && I.nodeName.toLowerCase(),
                              wt = !W && !z,
                              we = !1;
                            if (Oe) {
                              if (N) {
                                for (; me; ) {
                                  for (F = I; (F = F[me]); )
                                    if (z ? h(F, Be) : F.nodeType === 1)
                                      return !1;
                                  Te = me =
                                    g === "only" && !Te && "nextSibling";
                                }
                                return !0;
                              }
                              if (
                                ((Te = [H ? Oe.firstChild : Oe.lastChild]),
                                H && wt)
                              ) {
                                for (
                                  Z = Oe[L] || (Oe[L] = {}),
                                    Y = Z[g] || [],
                                    ae = Y[0] === T && Y[1],
                                    we = ae && Y[2],
                                    F = ae && Oe.childNodes[ae];
                                  (F =
                                    (++ae && F && F[me]) ||
                                    (we = ae = 0) ||
                                    Te.pop());
                                )
                                  if (F.nodeType === 1 && ++we && F === I) {
                                    Z[g] = [T, ae, we];
                                    break;
                                  }
                              } else if (
                                (wt &&
                                  ((Z = I[L] || (I[L] = {})),
                                  (Y = Z[g] || []),
                                  (ae = Y[0] === T && Y[1]),
                                  (we = ae)),
                                we === !1)
                              )
                                for (
                                  ;
                                  (F =
                                    (++ae && F && F[me]) ||
                                    (we = ae = 0) ||
                                    Te.pop()) &&
                                  !(
                                    (z ? h(F, Be) : F.nodeType === 1) &&
                                    ++we &&
                                    (wt &&
                                      ((Z = F[L] || (F[L] = {})),
                                      (Z[g] = [T, we])),
                                    F === I)
                                  );
                                );
                              return (
                                (we -= E),
                                we === S || (we % S === 0 && we / S >= 0)
                              );
                            }
                          };
                    },
                    PSEUDO: function (g, b) {
                      var C,
                        S =
                          t.pseudos[g] ||
                          t.setFilters[g.toLowerCase()] ||
                          oe.error("unsupported pseudo: " + g);
                      return S[L]
                        ? S(b)
                        : S.length > 1
                          ? ((C = [g, g, "", b]),
                            t.setFilters.hasOwnProperty(g.toLowerCase())
                              ? Ie(function (E, N) {
                                  for (var H, z = S(E, b), I = z.length; I--; )
                                    ((H = Se.call(E, z[I])),
                                      (E[H] = !(N[H] = z[I])));
                                })
                              : function (E) {
                                  return S(E, 0, C);
                                })
                          : S;
                    },
                  },
                  pseudos: {
                    not: Ie(function (g) {
                      var b = [],
                        C = [],
                        S = hn(g.replace(o, "$1"));
                      return S[L]
                        ? Ie(function (E, N, H, z) {
                            for (
                              var I, Q = S(E, null, z, []), W = E.length;
                              W--;
                            )
                              (I = Q[W]) && (E[W] = !(N[W] = I));
                          })
                        : function (E, N, H) {
                            return (
                              (b[0] = E),
                              S(b, null, H, C),
                              (b[0] = null),
                              !C.pop()
                            );
                          };
                    }),
                    has: Ie(function (g) {
                      return function (b) {
                        return oe(g, b).length > 0;
                      };
                    }),
                    contains: Ie(function (g) {
                      return (
                        (g = g.replace(Xe, Ke)),
                        function (b) {
                          return (b.textContent || r.text(b)).indexOf(g) > -1;
                        }
                      );
                    }),
                    lang: Ie(function (g) {
                      return (
                        Ot.test(g || "") || oe.error("unsupported lang: " + g),
                        (g = g.replace(Xe, Ke).toLowerCase()),
                        function (b) {
                          var C;
                          do
                            if (
                              (C = y
                                ? b.lang
                                : b.getAttribute("xml:lang") ||
                                  b.getAttribute("lang"))
                            )
                              return (
                                (C = C.toLowerCase()),
                                C === g || C.indexOf(g + "-") === 0
                              );
                          while ((b = b.parentNode) && b.nodeType === 1);
                          return !1;
                        }
                      );
                    }),
                    target: function (g) {
                      var b = B.location && B.location.hash;
                      return b && b.slice(1) === g.id;
                    },
                    root: function (g) {
                      return g === m;
                    },
                    focus: function (g) {
                      return (
                        g === Mi() &&
                        c.hasFocus() &&
                        !!(g.type || g.href || ~g.tabIndex)
                      );
                    },
                    enabled: Kn(!1),
                    disabled: Kn(!0),
                    checked: function (g) {
                      return (
                        (h(g, "input") && !!g.checked) ||
                        (h(g, "option") && !!g.selected)
                      );
                    },
                    selected: function (g) {
                      return (
                        g.parentNode && g.parentNode.selectedIndex,
                        g.selected === !0
                      );
                    },
                    empty: function (g) {
                      for (g = g.firstChild; g; g = g.nextSibling)
                        if (g.nodeType < 6) return !1;
                      return !0;
                    },
                    parent: function (g) {
                      return !t.pseudos.empty(g);
                    },
                    header: function (g) {
                      return et.test(g.nodeName);
                    },
                    input: function (g) {
                      return Je.test(g.nodeName);
                    },
                    button: function (g) {
                      return (
                        (h(g, "input") && g.type === "button") || h(g, "button")
                      );
                    },
                    text: function (g) {
                      var b;
                      return (
                        h(g, "input") &&
                        g.type === "text" &&
                        ((b = g.getAttribute("type")) == null ||
                          b.toLowerCase() === "text")
                      );
                    },
                    first: lt(function () {
                      return [0];
                    }),
                    last: lt(function (g, b) {
                      return [b - 1];
                    }),
                    eq: lt(function (g, b, C) {
                      return [C < 0 ? C + b : C];
                    }),
                    even: lt(function (g, b) {
                      for (var C = 0; C < b; C += 2) g.push(C);
                      return g;
                    }),
                    odd: lt(function (g, b) {
                      for (var C = 1; C < b; C += 2) g.push(C);
                      return g;
                    }),
                    lt: lt(function (g, b, C) {
                      var S;
                      for (
                        C < 0 ? (S = C + b) : C > b ? (S = b) : (S = C);
                        --S >= 0;
                      )
                        g.push(S);
                      return g;
                    }),
                    gt: lt(function (g, b, C) {
                      for (var S = C < 0 ? C + b : C; ++S < b; ) g.push(S);
                      return g;
                    }),
                  },
                }),
              (t.pseudos.nth = t.pseudos.eq));
            for (e in {
              radio: !0,
              checkbox: !0,
              file: !0,
              password: !0,
              image: !0,
            })
              t.pseudos[e] = Ri(e);
            for (e in { submit: !0, reset: !0 }) t.pseudos[e] = zi(e);
            function Qn() {}
            ((Qn.prototype = t.filters = t.pseudos), (t.setFilters = new Qn()));
            function kt(g, b) {
              var C,
                S,
                E,
                N,
                H,
                z,
                I,
                Q = ne[g + " "];
              if (Q) return b ? 0 : Q.slice(0);
              for (H = g, z = [], I = t.preFilter; H; ) {
                ((!C || (S = de.exec(H))) &&
                  (S && (H = H.slice(S[0].length) || H), z.push((E = []))),
                  (C = !1),
                  (S = Lt.exec(H)) &&
                    ((C = S.shift()),
                    E.push({ value: C, type: S[0].replace(o, " ") }),
                    (H = H.slice(C.length))));
                for (N in t.filter)
                  (S = We[N].exec(H)) &&
                    (!I[N] || (S = I[N](S))) &&
                    ((C = S.shift()),
                    E.push({ value: C, type: N, matches: S }),
                    (H = H.slice(C.length)));
                if (!C) break;
              }
              return b ? H.length : H ? oe.error(g) : ne(g, z).slice(0);
            }
            function Ut(g) {
              for (var b = 0, C = g.length, S = ""; b < C; b++) S += g[b].value;
              return S;
            }
            function Ft(g, b, C) {
              var S = b.dir,
                E = b.next,
                N = E || S,
                H = C && N === "parentNode",
                z = k++;
              return b.first
                ? function (I, Q, W) {
                    for (; (I = I[S]); )
                      if (I.nodeType === 1 || H) return g(I, Q, W);
                    return !1;
                  }
                : function (I, Q, W) {
                    var Y,
                      Z,
                      F = [T, z];
                    if (W) {
                      for (; (I = I[S]); )
                        if ((I.nodeType === 1 || H) && g(I, Q, W)) return !0;
                    } else
                      for (; (I = I[S]); )
                        if (I.nodeType === 1 || H)
                          if (((Z = I[L] || (I[L] = {})), E && h(I, E)))
                            I = I[S] || I;
                          else {
                            if ((Y = Z[N]) && Y[0] === T && Y[1] === z)
                              return (F[2] = Y[2]);
                            if (((Z[N] = F), (F[2] = g(I, Q, W)))) return !0;
                          }
                    return !1;
                  };
            }
            function fn(g) {
              return g.length > 1
                ? function (b, C, S) {
                    for (var E = g.length; E--; ) if (!g[E](b, C, S)) return !1;
                    return !0;
                  }
                : g[0];
            }
            function Ui(g, b, C) {
              for (var S = 0, E = b.length; S < E; S++) oe(g, b[S], C);
              return C;
            }
            function Wt(g, b, C, S, E) {
              for (
                var N, H = [], z = 0, I = g.length, Q = b != null;
                z < I;
                z++
              )
                (N = g[z]) && (!C || C(N, S, E)) && (H.push(N), Q && b.push(z));
              return H;
            }
            function dn(g, b, C, S, E, N) {
              return (
                S && !S[L] && (S = dn(S)),
                E && !E[L] && (E = dn(E, N)),
                Ie(function (H, z, I, Q) {
                  var W,
                    Y,
                    Z,
                    F,
                    ae = [],
                    Te = [],
                    me = z.length,
                    Oe = H || Ui(b || "*", I.nodeType ? [I] : I, []),
                    Be = g && (H || !b) ? Wt(Oe, ae, g, I, Q) : Oe;
                  if (
                    (C
                      ? ((F = E || (H ? g : me || S) ? [] : z), C(Be, F, I, Q))
                      : (F = Be),
                    S)
                  )
                    for (W = Wt(F, Te), S(W, [], I, Q), Y = W.length; Y--; )
                      (Z = W[Y]) && (F[Te[Y]] = !(Be[Te[Y]] = Z));
                  if (H) {
                    if (E || g) {
                      if (E) {
                        for (W = [], Y = F.length; Y--; )
                          (Z = F[Y]) && W.push((Be[Y] = Z));
                        E(null, (F = []), W, Q);
                      }
                      for (Y = F.length; Y--; )
                        (Z = F[Y]) &&
                          (W = E ? Se.call(H, Z) : ae[Y]) > -1 &&
                          (H[W] = !(z[W] = Z));
                    }
                  } else
                    ((F = Wt(F === z ? F.splice(me, F.length) : F)),
                      E ? E(null, z, F, Q) : u.apply(z, F));
                })
              );
            }
            function pn(g) {
              for (
                var b,
                  C,
                  S,
                  E = g.length,
                  N = t.relative[g[0].type],
                  H = N || t.relative[" "],
                  z = N ? 1 : 0,
                  I = Ft(
                    function (Y) {
                      return Y === b;
                    },
                    H,
                    !0,
                  ),
                  Q = Ft(
                    function (Y) {
                      return Se.call(b, Y) > -1;
                    },
                    H,
                    !0,
                  ),
                  W = [
                    function (Y, Z, F) {
                      var ae =
                        (!N && (F || Z != n)) ||
                        ((b = Z).nodeType ? I(Y, Z, F) : Q(Y, Z, F));
                      return ((b = null), ae);
                    },
                  ];
                z < E;
                z++
              )
                if ((C = t.relative[g[z].type])) W = [Ft(fn(W), C)];
                else {
                  if (
                    ((C = t.filter[g[z].type].apply(null, g[z].matches)), C[L])
                  ) {
                    for (S = ++z; S < E && !t.relative[g[S].type]; S++);
                    return dn(
                      z > 1 && fn(W),
                      z > 1 &&
                        Ut(
                          g
                            .slice(0, z - 1)
                            .concat({
                              value: g[z - 2].type === " " ? "*" : "",
                            }),
                        ).replace(o, "$1"),
                      C,
                      z < S && pn(g.slice(z, S)),
                      S < E && pn((g = g.slice(S))),
                      S < E && Ut(g),
                    );
                  }
                  W.push(C);
                }
              return fn(W);
            }
            function Fi(g, b) {
              var C = b.length > 0,
                S = g.length > 0,
                E = function (N, H, z, I, Q) {
                  var W,
                    Y,
                    Z,
                    F = 0,
                    ae = "0",
                    Te = N && [],
                    me = [],
                    Oe = n,
                    Be = N || (S && t.find.TAG("*", Q)),
                    wt = (T += Oe == null ? 1 : Math.random() || 0.1),
                    we = Be.length;
                  for (
                    Q && (n = H == c || H || Q);
                    ae !== we && (W = Be[ae]) != null;
                    ae++
                  ) {
                    if (S && W) {
                      for (
                        Y = 0, !H && W.ownerDocument != c && (tt(W), (z = !y));
                        (Z = g[Y++]);
                      )
                        if (Z(W, H || c, z)) {
                          u.call(I, W);
                          break;
                        }
                      Q && (T = wt);
                    }
                    C && ((W = !Z && W) && F--, N && Te.push(W));
                  }
                  if (((F += ae), C && ae !== F)) {
                    for (Y = 0; (Z = b[Y++]); ) Z(Te, me, H, z);
                    if (N) {
                      if (F > 0)
                        for (; ae--; ) Te[ae] || me[ae] || (me[ae] = v.call(I));
                      me = Wt(me);
                    }
                    (u.apply(I, me),
                      Q &&
                        !N &&
                        me.length > 0 &&
                        F + b.length > 1 &&
                        r.uniqueSort(I));
                  }
                  return (Q && ((T = wt), (n = Oe)), Te);
                };
              return C ? Ie(E) : E;
            }
            function hn(g, b) {
              var C,
                S = [],
                E = [],
                N = K[g + " "];
              if (!N) {
                for (b || (b = kt(g)), C = b.length; C--; )
                  ((N = pn(b[C])), N[L] ? S.push(N) : E.push(N));
                ((N = K(g, Fi(E, S))), (N.selector = g));
              }
              return N;
            }
            function Zn(g, b, C, S) {
              var E,
                N,
                H,
                z,
                I,
                Q = typeof g == "function" && g,
                W = !S && kt((g = Q.selector || g));
              if (((C = C || []), W.length === 1)) {
                if (
                  ((N = W[0] = W[0].slice(0)),
                  N.length > 2 &&
                    (H = N[0]).type === "ID" &&
                    b.nodeType === 9 &&
                    y &&
                    t.relative[N[1].type])
                ) {
                  if (
                    ((b = (t.find.ID(H.matches[0].replace(Xe, Ke), b) ||
                      [])[0]),
                    b)
                  )
                    Q && (b = b.parentNode);
                  else return C;
                  g = g.slice(N.shift().value.length);
                }
                for (
                  E = We.needsContext.test(g) ? 0 : N.length;
                  E-- && ((H = N[E]), !t.relative[(z = H.type)]);
                )
                  if (
                    (I = t.find[z]) &&
                    (S = I(
                      H.matches[0].replace(Xe, Ke),
                      (ln.test(N[0].type) && cn(b.parentNode)) || b,
                    ))
                  ) {
                    if ((N.splice(E, 1), (g = S.length && Ut(N)), !g))
                      return (u.apply(C, S), C);
                    break;
                  }
              }
              return (
                (Q || hn(g, W))(
                  S,
                  b,
                  !y,
                  C,
                  !b || (ln.test(g) && cn(b.parentNode)) || b,
                ),
                C
              );
            }
            ((V.sortStable = L.split("").sort(ye).join("") === L),
              tt(),
              (V.sortDetached = xt(function (g) {
                return (
                  g.compareDocumentPosition(c.createElement("fieldset")) & 1
                );
              })),
              (r.find = oe),
              (r.expr[":"] = r.expr.pseudos),
              (r.unique = r.uniqueSort),
              (oe.compile = hn),
              (oe.select = Zn),
              (oe.setDocument = tt),
              (oe.tokenize = kt),
              (oe.escape = r.escapeSelector),
              (oe.getText = r.text),
              (oe.isXML = r.isXMLDoc),
              (oe.selectors = r.expr),
              (oe.support = r.support),
              (oe.uniqueSort = r.uniqueSort));
          })();
          var D = function (e, t, n) {
              for (
                var i = [], a = n !== void 0;
                (e = e[t]) && e.nodeType !== 9;
              )
                if (e.nodeType === 1) {
                  if (a && r(e).is(n)) break;
                  i.push(e);
                }
              return i;
            },
            q = function (e, t) {
              for (var n = []; e; e = e.nextSibling)
                e.nodeType === 1 && e !== t && n.push(e);
              return n;
            },
            j = r.expr.match.needsContext,
            R =
              /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
          function ue(e, t, n) {
            return X(t)
              ? r.grep(e, function (i, a) {
                  return !!t.call(i, a, i) !== n;
                })
              : t.nodeType
                ? r.grep(e, function (i) {
                    return (i === t) !== n;
                  })
                : typeof t != "string"
                  ? r.grep(e, function (i) {
                      return Se.call(t, i) > -1 !== n;
                    })
                  : r.filter(t, e, n);
          }
          ((r.filter = function (e, t, n) {
            var i = t[0];
            return (
              n && (e = ":not(" + e + ")"),
              t.length === 1 && i.nodeType === 1
                ? r.find.matchesSelector(i, e)
                  ? [i]
                  : []
                : r.find.matches(
                    e,
                    r.grep(t, function (a) {
                      return a.nodeType === 1;
                    }),
                  )
            );
          }),
            r.fn.extend({
              find: function (e) {
                var t,
                  n,
                  i = this.length,
                  a = this;
                if (typeof e != "string")
                  return this.pushStack(
                    r(e).filter(function () {
                      for (t = 0; t < i; t++)
                        if (r.contains(a[t], this)) return !0;
                    }),
                  );
                for (n = this.pushStack([]), t = 0; t < i; t++)
                  r.find(e, a[t], n);
                return i > 1 ? r.uniqueSort(n) : n;
              },
              filter: function (e) {
                return this.pushStack(ue(this, e || [], !1));
              },
              not: function (e) {
                return this.pushStack(ue(this, e || [], !0));
              },
              is: function (e) {
                return !!ue(
                  this,
                  typeof e == "string" && j.test(e) ? r(e) : e || [],
                  !1,
                ).length;
              },
            }));
          var he,
            le = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,
            fe = (r.fn.init = function (e, t, n) {
              var i, a;
              if (!e) return this;
              if (((n = n || he), typeof e == "string"))
                if (
                  (e[0] === "<" && e[e.length - 1] === ">" && e.length >= 3
                    ? (i = [null, e, null])
                    : (i = le.exec(e)),
                  i && (i[1] || !t))
                )
                  if (i[1]) {
                    if (
                      ((t = t instanceof r ? t[0] : t),
                      r.merge(
                        this,
                        r.parseHTML(
                          i[1],
                          t && t.nodeType ? t.ownerDocument || t : U,
                          !0,
                        ),
                      ),
                      R.test(i[1]) && r.isPlainObject(t))
                    )
                      for (i in t)
                        X(this[i]) ? this[i](t[i]) : this.attr(i, t[i]);
                    return this;
                  } else
                    return (
                      (a = U.getElementById(i[2])),
                      a && ((this[0] = a), (this.length = 1)),
                      this
                    );
                else
                  return !t || t.jquery
                    ? (t || n).find(e)
                    : this.constructor(t).find(e);
              else {
                if (e.nodeType) return ((this[0] = e), (this.length = 1), this);
                if (X(e)) return n.ready !== void 0 ? n.ready(e) : e(r);
              }
              return r.makeArray(e, this);
            });
          ((fe.prototype = r.fn), (he = r(U)));
          var Ne = /^(?:parents|prev(?:Until|All))/,
            ft = { children: !0, contents: !0, next: !0, prev: !0 };
          r.fn.extend({
            has: function (e) {
              var t = r(e, this),
                n = t.length;
              return this.filter(function () {
                for (var i = 0; i < n; i++)
                  if (r.contains(this, t[i])) return !0;
              });
            },
            closest: function (e, t) {
              var n,
                i = 0,
                a = this.length,
                u = [],
                c = typeof e != "string" && r(e);
              if (!j.test(e)) {
                for (; i < a; i++)
                  for (n = this[i]; n && n !== t; n = n.parentNode)
                    if (
                      n.nodeType < 11 &&
                      (c
                        ? c.index(n) > -1
                        : n.nodeType === 1 && r.find.matchesSelector(n, e))
                    ) {
                      u.push(n);
                      break;
                    }
              }
              return this.pushStack(u.length > 1 ? r.uniqueSort(u) : u);
            },
            index: function (e) {
              return e
                ? typeof e == "string"
                  ? Se.call(r(e), this[0])
                  : Se.call(this, e.jquery ? e[0] : e)
                : this[0] && this[0].parentNode
                  ? this.first().prevAll().length
                  : -1;
            },
            add: function (e, t) {
              return this.pushStack(r.uniqueSort(r.merge(this.get(), r(e, t))));
            },
            addBack: function (e) {
              return this.add(
                e == null ? this.prevObject : this.prevObject.filter(e),
              );
            },
          });
          function Qe(e, t) {
            for (; (e = e[t]) && e.nodeType !== 1; );
            return e;
          }
          r.each(
            {
              parent: function (e) {
                var t = e.parentNode;
                return t && t.nodeType !== 11 ? t : null;
              },
              parents: function (e) {
                return D(e, "parentNode");
              },
              parentsUntil: function (e, t, n) {
                return D(e, "parentNode", n);
              },
              next: function (e) {
                return Qe(e, "nextSibling");
              },
              prev: function (e) {
                return Qe(e, "previousSibling");
              },
              nextAll: function (e) {
                return D(e, "nextSibling");
              },
              prevAll: function (e) {
                return D(e, "previousSibling");
              },
              nextUntil: function (e, t, n) {
                return D(e, "nextSibling", n);
              },
              prevUntil: function (e, t, n) {
                return D(e, "previousSibling", n);
              },
              siblings: function (e) {
                return q((e.parentNode || {}).firstChild, e);
              },
              children: function (e) {
                return q(e.firstChild);
              },
              contents: function (e) {
                return e.contentDocument != null && ke(e.contentDocument)
                  ? e.contentDocument
                  : (h(e, "template") && (e = e.content || e),
                    r.merge([], e.childNodes));
              },
            },
            function (e, t) {
              r.fn[e] = function (n, i) {
                var a = r.map(this, t, n);
                return (
                  e.slice(-5) !== "Until" && (i = n),
                  i && typeof i == "string" && (a = r.filter(i, a)),
                  this.length > 1 &&
                    (ft[e] || r.uniqueSort(a), Ne.test(e) && a.reverse()),
                  this.pushStack(a)
                );
              };
            },
          );
          var De = /[^\x20\t\r\n\f]+/g;
          function Bt(e) {
            var t = {};
            return (
              r.each(e.match(De) || [], function (n, i) {
                t[i] = !0;
              }),
              t
            );
          }
          r.Callbacks = function (e) {
            e = typeof e == "string" ? Bt(e) : r.extend({}, e);
            var t,
              n,
              i,
              a,
              u = [],
              c = [],
              m = -1,
              y = function () {
                for (a = a || e.once, i = t = !0; c.length; m = -1)
                  for (n = c.shift(); ++m < u.length; )
                    u[m].apply(n[0], n[1]) === !1 &&
                      e.stopOnFalse &&
                      ((m = u.length), (n = !1));
                (e.memory || (n = !1),
                  (t = !1),
                  a && (n ? (u = []) : (u = "")));
              },
              _ = {
                add: function () {
                  return (
                    u &&
                      (n && !t && ((m = u.length - 1), c.push(n)),
                      (function A(L) {
                        r.each(L, function (T, k) {
                          X(k)
                            ? (!e.unique || !_.has(k)) && u.push(k)
                            : k && k.length && Ge(k) !== "string" && A(k);
                        });
                      })(arguments),
                      n && !t && y()),
                    this
                  );
                },
                remove: function () {
                  return (
                    r.each(arguments, function (A, L) {
                      for (var T; (T = r.inArray(L, u, T)) > -1; )
                        (u.splice(T, 1), T <= m && m--);
                    }),
                    this
                  );
                },
                has: function (A) {
                  return A ? r.inArray(A, u) > -1 : u.length > 0;
                },
                empty: function () {
                  return (u && (u = []), this);
                },
                disable: function () {
                  return ((a = c = []), (u = n = ""), this);
                },
                disabled: function () {
                  return !u;
                },
                lock: function () {
                  return ((a = c = []), !n && !t && (u = n = ""), this);
                },
                locked: function () {
                  return !!a;
                },
                fireWith: function (A, L) {
                  return (
                    a ||
                      ((L = L || []),
                      (L = [A, L.slice ? L.slice() : L]),
                      c.push(L),
                      t || y()),
                    this
                  );
                },
                fire: function () {
                  return (_.fireWith(this, arguments), this);
                },
                fired: function () {
                  return !!i;
                },
              };
            return _;
          };
          function Ze(e) {
            return e;
          }
          function dt(e) {
            throw e;
          }
          function jt(e, t, n, i) {
            var a;
            try {
              e && X((a = e.promise))
                ? a.call(e).done(t).fail(n)
                : e && X((a = e.then))
                  ? a.call(e, t, n)
                  : t.apply(void 0, [e].slice(i));
            } catch (u) {
              n.apply(void 0, [u]);
            }
          }
          r.extend({
            Deferred: function (e) {
              var t = [
                  [
                    "notify",
                    "progress",
                    r.Callbacks("memory"),
                    r.Callbacks("memory"),
                    2,
                  ],
                  [
                    "resolve",
                    "done",
                    r.Callbacks("once memory"),
                    r.Callbacks("once memory"),
                    0,
                    "resolved",
                  ],
                  [
                    "reject",
                    "fail",
                    r.Callbacks("once memory"),
                    r.Callbacks("once memory"),
                    1,
                    "rejected",
                  ],
                ],
                n = "pending",
                i = {
                  state: function () {
                    return n;
                  },
                  always: function () {
                    return (a.done(arguments).fail(arguments), this);
                  },
                  catch: function (u) {
                    return i.then(null, u);
                  },
                  pipe: function () {
                    var u = arguments;
                    return r
                      .Deferred(function (c) {
                        (r.each(t, function (m, y) {
                          var _ = X(u[y[4]]) && u[y[4]];
                          a[y[1]](function () {
                            var A = _ && _.apply(this, arguments);
                            A && X(A.promise)
                              ? A.promise()
                                  .progress(c.notify)
                                  .done(c.resolve)
                                  .fail(c.reject)
                              : c[y[0] + "With"](this, _ ? [A] : arguments);
                          });
                        }),
                          (u = null));
                      })
                      .promise();
                  },
                  then: function (u, c, m) {
                    var y = 0;
                    function _(A, L, T, k) {
                      return function () {
                        var G = this,
                          ne = arguments,
                          K = function () {
                            var ye, ze;
                            if (!(A < y)) {
                              if (((ye = T.apply(G, ne)), ye === L.promise()))
                                throw new TypeError("Thenable self-resolution");
                              ((ze =
                                ye &&
                                (typeof ye == "object" ||
                                  typeof ye == "function") &&
                                ye.then),
                                X(ze)
                                  ? k
                                    ? ze.call(
                                        ye,
                                        _(y, L, Ze, k),
                                        _(y, L, dt, k),
                                      )
                                    : (y++,
                                      ze.call(
                                        ye,
                                        _(y, L, Ze, k),
                                        _(y, L, dt, k),
                                        _(y, L, Ze, L.notifyWith),
                                      ))
                                  : (T !== Ze && ((G = void 0), (ne = [ye])),
                                    (k || L.resolveWith)(G, ne)));
                            }
                          },
                          ve = k
                            ? K
                            : function () {
                                try {
                                  K();
                                } catch (ye) {
                                  (r.Deferred.exceptionHook &&
                                    r.Deferred.exceptionHook(ye, ve.error),
                                    A + 1 >= y &&
                                      (T !== dt && ((G = void 0), (ne = [ye])),
                                      L.rejectWith(G, ne)));
                                }
                              };
                        A
                          ? ve()
                          : (r.Deferred.getErrorHook
                              ? (ve.error = r.Deferred.getErrorHook())
                              : r.Deferred.getStackHook &&
                                (ve.error = r.Deferred.getStackHook()),
                            B.setTimeout(ve));
                      };
                    }
                    return r
                      .Deferred(function (A) {
                        (t[0][3].add(_(0, A, X(m) ? m : Ze, A.notifyWith)),
                          t[1][3].add(_(0, A, X(u) ? u : Ze)),
                          t[2][3].add(_(0, A, X(c) ? c : dt)));
                      })
                      .promise();
                  },
                  promise: function (u) {
                    return u != null ? r.extend(u, i) : i;
                  },
                },
                a = {};
              return (
                r.each(t, function (u, c) {
                  var m = c[2],
                    y = c[5];
                  ((i[c[1]] = m.add),
                    y &&
                      m.add(
                        function () {
                          n = y;
                        },
                        t[3 - u][2].disable,
                        t[3 - u][3].disable,
                        t[0][2].lock,
                        t[0][3].lock,
                      ),
                    m.add(c[3].fire),
                    (a[c[0]] = function () {
                      return (
                        a[c[0] + "With"](this === a ? void 0 : this, arguments),
                        this
                      );
                    }),
                    (a[c[0] + "With"] = m.fireWith));
                }),
                i.promise(a),
                e && e.call(a, a),
                a
              );
            },
            when: function (e) {
              var t = arguments.length,
                n = t,
                i = Array(n),
                a = pe.call(arguments),
                u = r.Deferred(),
                c = function (m) {
                  return function (y) {
                    ((i[m] = this),
                      (a[m] = arguments.length > 1 ? pe.call(arguments) : y),
                      --t || u.resolveWith(i, a));
                  };
                };
              if (
                t <= 1 &&
                (jt(e, u.done(c(n)).resolve, u.reject, !t),
                u.state() === "pending" || X(a[n] && a[n].then))
              )
                return u.then();
              for (; n--; ) jt(a[n], c(n), u.reject);
              return u.promise();
            },
          });
          var Gt = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
          ((r.Deferred.exceptionHook = function (e, t) {
            B.console &&
              B.console.warn &&
              e &&
              Gt.test(e.name) &&
              B.console.warn(
                "jQuery.Deferred exception: " + e.message,
                e.stack,
                t,
              );
          }),
            (r.readyException = function (e) {
              B.setTimeout(function () {
                throw e;
              });
            }));
          var Ct = r.Deferred();
          ((r.fn.ready = function (e) {
            return (
              Ct.then(e).catch(function (t) {
                r.readyException(t);
              }),
              this
            );
          }),
            r.extend({
              isReady: !1,
              readyWait: 1,
              ready: function (e) {
                (e === !0 ? --r.readyWait : r.isReady) ||
                  ((r.isReady = !0),
                  !(e !== !0 && --r.readyWait > 0) && Ct.resolveWith(U, [r]));
              },
            }),
            (r.ready.then = Ct.then));
          function pt() {
            (U.removeEventListener("DOMContentLoaded", pt),
              B.removeEventListener("load", pt),
              r.ready());
          }
          U.readyState === "complete" ||
          (U.readyState !== "loading" && !U.documentElement.doScroll)
            ? B.setTimeout(r.ready)
            : (U.addEventListener("DOMContentLoaded", pt),
              B.addEventListener("load", pt));
          var Pe = function (e, t, n, i, a, u, c) {
              var m = 0,
                y = e.length,
                _ = n == null;
              if (Ge(n) === "object") {
                a = !0;
                for (m in n) Pe(e, t, m, n[m], !0, u, c);
              } else if (
                i !== void 0 &&
                ((a = !0),
                X(i) || (c = !0),
                _ &&
                  (c
                    ? (t.call(e, i), (t = null))
                    : ((_ = t),
                      (t = function (A, L, T) {
                        return _.call(r(A), T);
                      }))),
                t)
              )
                for (; m < y; m++)
                  t(e[m], n, c ? i : i.call(e[m], m, t(e[m], n)));
              return a ? e : _ ? t.call(e) : y ? t(e[0], n) : u;
            },
            mn = /^-ms-/,
            Ye = /-([a-z])/g;
          function O(e, t) {
            return t.toUpperCase();
          }
          function re(e) {
            return e.replace(mn, "ms-").replace(Ye, O);
          }
          var te = function (e) {
            return e.nodeType === 1 || e.nodeType === 9 || !+e.nodeType;
          };
          function se() {
            this.expando = r.expando + se.uid++;
          }
          ((se.uid = 1),
            (se.prototype = {
              cache: function (e) {
                var t = e[this.expando];
                return (
                  t ||
                    ((t = {}),
                    te(e) &&
                      (e.nodeType
                        ? (e[this.expando] = t)
                        : Object.defineProperty(e, this.expando, {
                            value: t,
                            configurable: !0,
                          }))),
                  t
                );
              },
              set: function (e, t, n) {
                var i,
                  a = this.cache(e);
                if (typeof t == "string") a[re(t)] = n;
                else for (i in t) a[re(i)] = t[i];
                return a;
              },
              get: function (e, t) {
                return t === void 0
                  ? this.cache(e)
                  : e[this.expando] && e[this.expando][re(t)];
              },
              access: function (e, t, n) {
                return t === void 0 ||
                  (t && typeof t == "string" && n === void 0)
                  ? this.get(e, t)
                  : (this.set(e, t, n), n !== void 0 ? n : t);
              },
              remove: function (e, t) {
                var n,
                  i = e[this.expando];
                if (i !== void 0) {
                  if (t !== void 0)
                    for (
                      Array.isArray(t)
                        ? (t = t.map(re))
                        : ((t = re(t)),
                          (t = (t in i) ? [t] : t.match(De) || [])),
                        n = t.length;
                      n--;
                    )
                      delete i[t[n]];
                  (t === void 0 || r.isEmptyObject(i)) &&
                    (e.nodeType
                      ? (e[this.expando] = void 0)
                      : delete e[this.expando]);
                }
              },
              hasData: function (e) {
                var t = e[this.expando];
                return t !== void 0 && !r.isEmptyObject(t);
              },
            }));
          var P = new se(),
            J = new se(),
            qt = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
            Nt = /[A-Z]/g;
          function ei(e) {
            return e === "true"
              ? !0
              : e === "false"
                ? !1
                : e === "null"
                  ? null
                  : e === +e + ""
                    ? +e
                    : qt.test(e)
                      ? JSON.parse(e)
                      : e;
          }
          function bn(e, t, n) {
            var i;
            if (n === void 0 && e.nodeType === 1)
              if (
                ((i = "data-" + t.replace(Nt, "-$&").toLowerCase()),
                (n = e.getAttribute(i)),
                typeof n == "string")
              ) {
                try {
                  n = ei(n);
                } catch {}
                J.set(e, t, n);
              } else n = void 0;
            return n;
          }
          (r.extend({
            hasData: function (e) {
              return J.hasData(e) || P.hasData(e);
            },
            data: function (e, t, n) {
              return J.access(e, t, n);
            },
            removeData: function (e, t) {
              J.remove(e, t);
            },
            _data: function (e, t, n) {
              return P.access(e, t, n);
            },
            _removeData: function (e, t) {
              P.remove(e, t);
            },
          }),
            r.fn.extend({
              data: function (e, t) {
                var n,
                  i,
                  a,
                  u = this[0],
                  c = u && u.attributes;
                if (e === void 0) {
                  if (
                    this.length &&
                    ((a = J.get(u)),
                    u.nodeType === 1 && !P.get(u, "hasDataAttrs"))
                  ) {
                    for (n = c.length; n--; )
                      c[n] &&
                        ((i = c[n].name),
                        i.indexOf("data-") === 0 &&
                          ((i = re(i.slice(5))), bn(u, i, a[i])));
                    P.set(u, "hasDataAttrs", !0);
                  }
                  return a;
                }
                return typeof e == "object"
                  ? this.each(function () {
                      J.set(this, e);
                    })
                  : Pe(
                      this,
                      function (m) {
                        var y;
                        if (u && m === void 0)
                          return (
                            (y = J.get(u, e)),
                            y !== void 0 || ((y = bn(u, e)), y !== void 0)
                              ? y
                              : void 0
                          );
                        this.each(function () {
                          J.set(this, e, m);
                        });
                      },
                      null,
                      t,
                      arguments.length > 1,
                      null,
                      !0,
                    );
              },
              removeData: function (e) {
                return this.each(function () {
                  J.remove(this, e);
                });
              },
            }),
            r.extend({
              queue: function (e, t, n) {
                var i;
                if (e)
                  return (
                    (t = (t || "fx") + "queue"),
                    (i = P.get(e, t)),
                    n &&
                      (!i || Array.isArray(n)
                        ? (i = P.access(e, t, r.makeArray(n)))
                        : i.push(n)),
                    i || []
                  );
              },
              dequeue: function (e, t) {
                t = t || "fx";
                var n = r.queue(e, t),
                  i = n.length,
                  a = n.shift(),
                  u = r._queueHooks(e, t),
                  c = function () {
                    r.dequeue(e, t);
                  };
                (a === "inprogress" && ((a = n.shift()), i--),
                  a &&
                    (t === "fx" && n.unshift("inprogress"),
                    delete u.stop,
                    a.call(e, c, u)),
                  !i && u && u.empty.fire());
              },
              _queueHooks: function (e, t) {
                var n = t + "queueHooks";
                return (
                  P.get(e, n) ||
                  P.access(e, n, {
                    empty: r.Callbacks("once memory").add(function () {
                      P.remove(e, [t + "queue", n]);
                    }),
                  })
                );
              },
            }),
            r.fn.extend({
              queue: function (e, t) {
                var n = 2;
                return (
                  typeof e != "string" && ((t = e), (e = "fx"), n--),
                  arguments.length < n
                    ? r.queue(this[0], e)
                    : t === void 0
                      ? this
                      : this.each(function () {
                          var i = r.queue(this, e, t);
                          (r._queueHooks(this, e),
                            e === "fx" &&
                              i[0] !== "inprogress" &&
                              r.dequeue(this, e));
                        })
                );
              },
              dequeue: function (e) {
                return this.each(function () {
                  r.dequeue(this, e);
                });
              },
              clearQueue: function (e) {
                return this.queue(e || "fx", []);
              },
              promise: function (e, t) {
                var n,
                  i = 1,
                  a = r.Deferred(),
                  u = this,
                  c = this.length,
                  m = function () {
                    --i || a.resolveWith(u, [u]);
                  };
                for (
                  typeof e != "string" && ((t = e), (e = void 0)),
                    e = e || "fx";
                  c--;
                )
                  ((n = P.get(u[c], e + "queueHooks")),
                    n && n.empty && (i++, n.empty.add(m)));
                return (m(), a.promise(t));
              },
            }));
          var xn = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
            Tt = new RegExp("^(?:([+-])=|)(" + xn + ")([a-z%]*)$", "i"),
            Ve = ["Top", "Right", "Bottom", "Left"],
            ot = U.documentElement,
            ht = function (e) {
              return r.contains(e.ownerDocument, e);
            },
            ti = { composed: !0 };
          ot.getRootNode &&
            (ht = function (e) {
              return (
                r.contains(e.ownerDocument, e) ||
                e.getRootNode(ti) === e.ownerDocument
              );
            });
          var Pt = function (e, t) {
            return (
              (e = t || e),
              e.style.display === "none" ||
                (e.style.display === "" &&
                  ht(e) &&
                  r.css(e, "display") === "none")
            );
          };
          function wn(e, t, n, i) {
            var a,
              u,
              c = 20,
              m = i
                ? function () {
                    return i.cur();
                  }
                : function () {
                    return r.css(e, t, "");
                  },
              y = m(),
              _ = (n && n[3]) || (r.cssNumber[t] ? "" : "px"),
              A =
                e.nodeType &&
                (r.cssNumber[t] || (_ !== "px" && +y)) &&
                Tt.exec(r.css(e, t));
            if (A && A[3] !== _) {
              for (y = y / 2, _ = _ || A[3], A = +y || 1; c--; )
                (r.style(e, t, A + _),
                  (1 - u) * (1 - (u = m() / y || 0.5)) <= 0 && (c = 0),
                  (A = A / u));
              ((A = A * 2), r.style(e, t, A + _), (n = n || []));
            }
            return (
              n &&
                ((A = +A || +y || 0),
                (a = n[1] ? A + (n[1] + 1) * n[2] : +n[2]),
                i && ((i.unit = _), (i.start = A), (i.end = a))),
              a
            );
          }
          var _n = {};
          function ni(e) {
            var t,
              n = e.ownerDocument,
              i = e.nodeName,
              a = _n[i];
            return (
              a ||
              ((t = n.body.appendChild(n.createElement(i))),
              (a = r.css(t, "display")),
              t.parentNode.removeChild(t),
              a === "none" && (a = "block"),
              (_n[i] = a),
              a)
            );
          }
          function gt(e, t) {
            for (var n, i, a = [], u = 0, c = e.length; u < c; u++)
              ((i = e[u]),
                i.style &&
                  ((n = i.style.display),
                  t
                    ? (n === "none" &&
                        ((a[u] = P.get(i, "display") || null),
                        a[u] || (i.style.display = "")),
                      i.style.display === "" && Pt(i) && (a[u] = ni(i)))
                    : n !== "none" &&
                      ((a[u] = "none"), P.set(i, "display", n))));
            for (u = 0; u < c; u++) a[u] != null && (e[u].style.display = a[u]);
            return e;
          }
          r.fn.extend({
            show: function () {
              return gt(this, !0);
            },
            hide: function () {
              return gt(this);
            },
            toggle: function (e) {
              return typeof e == "boolean"
                ? e
                  ? this.show()
                  : this.hide()
                : this.each(function () {
                    Pt(this) ? r(this).show() : r(this).hide();
                  });
            },
          });
          var St = /^(?:checkbox|radio)$/i,
            Cn = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
            Tn = /^$|^module$|\/(?:java|ecma)script/i;
          (function () {
            var e = U.createDocumentFragment(),
              t = e.appendChild(U.createElement("div")),
              n = U.createElement("input");
            (n.setAttribute("type", "radio"),
              n.setAttribute("checked", "checked"),
              n.setAttribute("name", "t"),
              t.appendChild(n),
              (V.checkClone = t.cloneNode(!0).cloneNode(!0).lastChild.checked),
              (t.innerHTML = "<textarea>x</textarea>"),
              (V.noCloneChecked = !!t.cloneNode(!0).lastChild.defaultValue),
              (t.innerHTML = "<option></option>"),
              (V.option = !!t.lastChild));
          })();
          var Ee = {
            thead: [1, "<table>", "</table>"],
            col: [2, "<table><colgroup>", "</colgroup></table>"],
            tr: [2, "<table><tbody>", "</tbody></table>"],
            td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
            _default: [0, "", ""],
          };
          ((Ee.tbody = Ee.tfoot = Ee.colgroup = Ee.caption = Ee.thead),
            (Ee.th = Ee.td),
            V.option ||
              (Ee.optgroup = Ee.option =
                [1, "<select multiple='multiple'>", "</select>"]));
          function _e(e, t) {
            var n;
            return (
              typeof e.getElementsByTagName < "u"
                ? (n = e.getElementsByTagName(t || "*"))
                : typeof e.querySelectorAll < "u"
                  ? (n = e.querySelectorAll(t || "*"))
                  : (n = []),
              t === void 0 || (t && h(e, t)) ? r.merge([e], n) : n
            );
          }
          function Yt(e, t) {
            for (var n = 0, i = e.length; n < i; n++)
              P.set(e[n], "globalEval", !t || P.get(t[n], "globalEval"));
          }
          var ii = /<|&#?\w+;/;
          function Sn(e, t, n, i, a) {
            for (
              var u,
                c,
                m,
                y,
                _,
                A,
                L = t.createDocumentFragment(),
                T = [],
                k = 0,
                G = e.length;
              k < G;
              k++
            )
              if (((u = e[k]), u || u === 0))
                if (Ge(u) === "object") r.merge(T, u.nodeType ? [u] : u);
                else if (!ii.test(u)) T.push(t.createTextNode(u));
                else {
                  for (
                    c = c || L.appendChild(t.createElement("div")),
                      m = (Cn.exec(u) || ["", ""])[1].toLowerCase(),
                      y = Ee[m] || Ee._default,
                      c.innerHTML = y[1] + r.htmlPrefilter(u) + y[2],
                      A = y[0];
                    A--;
                  )
                    c = c.lastChild;
                  (r.merge(T, c.childNodes),
                    (c = L.firstChild),
                    (c.textContent = ""));
                }
            for (L.textContent = "", k = 0; (u = T[k++]); ) {
              if (i && r.inArray(u, i) > -1) {
                a && a.push(u);
                continue;
              }
              if (
                ((_ = ht(u)),
                (c = _e(L.appendChild(u), "script")),
                _ && Yt(c),
                n)
              )
                for (A = 0; (u = c[A++]); ) Tn.test(u.type || "") && n.push(u);
            }
            return L;
          }
          var An = /^([^.]*)(?:\.(.+)|)/;
          function yt() {
            return !0;
          }
          function vt() {
            return !1;
          }
          function Vt(e, t, n, i, a, u) {
            var c, m;
            if (typeof t == "object") {
              typeof n != "string" && ((i = i || n), (n = void 0));
              for (m in t) Vt(e, m, n, i, t[m], u);
              return e;
            }
            if (
              (i == null && a == null
                ? ((a = n), (i = n = void 0))
                : a == null &&
                  (typeof n == "string"
                    ? ((a = i), (i = void 0))
                    : ((a = i), (i = n), (n = void 0))),
              a === !1)
            )
              a = vt;
            else if (!a) return e;
            return (
              u === 1 &&
                ((c = a),
                (a = function (y) {
                  return (r().off(y), c.apply(this, arguments));
                }),
                (a.guid = c.guid || (c.guid = r.guid++))),
              e.each(function () {
                r.event.add(this, t, a, i, n);
              })
            );
          }
          r.event = {
            global: {},
            add: function (e, t, n, i, a) {
              var u,
                c,
                m,
                y,
                _,
                A,
                L,
                T,
                k,
                G,
                ne,
                K = P.get(e);
              if (te(e))
                for (
                  n.handler && ((u = n), (n = u.handler), (a = u.selector)),
                    a && r.find.matchesSelector(ot, a),
                    n.guid || (n.guid = r.guid++),
                    (y = K.events) || (y = K.events = Object.create(null)),
                    (c = K.handle) ||
                      (c = K.handle =
                        function (ve) {
                          return typeof r < "u" && r.event.triggered !== ve.type
                            ? r.event.dispatch.apply(e, arguments)
                            : void 0;
                        }),
                    t = (t || "").match(De) || [""],
                    _ = t.length;
                  _--;
                )
                  ((m = An.exec(t[_]) || []),
                    (k = ne = m[1]),
                    (G = (m[2] || "").split(".").sort()),
                    k &&
                      ((L = r.event.special[k] || {}),
                      (k = (a ? L.delegateType : L.bindType) || k),
                      (L = r.event.special[k] || {}),
                      (A = r.extend(
                        {
                          type: k,
                          origType: ne,
                          data: i,
                          handler: n,
                          guid: n.guid,
                          selector: a,
                          needsContext: a && r.expr.match.needsContext.test(a),
                          namespace: G.join("."),
                        },
                        u,
                      )),
                      (T = y[k]) ||
                        ((T = y[k] = []),
                        (T.delegateCount = 0),
                        (!L.setup || L.setup.call(e, i, G, c) === !1) &&
                          e.addEventListener &&
                          e.addEventListener(k, c)),
                      L.add &&
                        (L.add.call(e, A),
                        A.handler.guid || (A.handler.guid = n.guid)),
                      a ? T.splice(T.delegateCount++, 0, A) : T.push(A),
                      (r.event.global[k] = !0)));
            },
            remove: function (e, t, n, i, a) {
              var u,
                c,
                m,
                y,
                _,
                A,
                L,
                T,
                k,
                G,
                ne,
                K = P.hasData(e) && P.get(e);
              if (!(!K || !(y = K.events))) {
                for (t = (t || "").match(De) || [""], _ = t.length; _--; ) {
                  if (
                    ((m = An.exec(t[_]) || []),
                    (k = ne = m[1]),
                    (G = (m[2] || "").split(".").sort()),
                    !k)
                  ) {
                    for (k in y) r.event.remove(e, k + t[_], n, i, !0);
                    continue;
                  }
                  for (
                    L = r.event.special[k] || {},
                      k = (i ? L.delegateType : L.bindType) || k,
                      T = y[k] || [],
                      m =
                        m[2] &&
                        new RegExp(
                          "(^|\\.)" + G.join("\\.(?:.*\\.|)") + "(\\.|$)",
                        ),
                      c = u = T.length;
                    u--;
                  )
                    ((A = T[u]),
                      (a || ne === A.origType) &&
                        (!n || n.guid === A.guid) &&
                        (!m || m.test(A.namespace)) &&
                        (!i ||
                          i === A.selector ||
                          (i === "**" && A.selector)) &&
                        (T.splice(u, 1),
                        A.selector && T.delegateCount--,
                        L.remove && L.remove.call(e, A)));
                  c &&
                    !T.length &&
                    ((!L.teardown || L.teardown.call(e, G, K.handle) === !1) &&
                      r.removeEvent(e, k, K.handle),
                    delete y[k]);
                }
                r.isEmptyObject(y) && P.remove(e, "handle events");
              }
            },
            dispatch: function (e) {
              var t,
                n,
                i,
                a,
                u,
                c,
                m = new Array(arguments.length),
                y = r.event.fix(e),
                _ =
                  (P.get(this, "events") || Object.create(null))[y.type] || [],
                A = r.event.special[y.type] || {};
              for (m[0] = y, t = 1; t < arguments.length; t++)
                m[t] = arguments[t];
              if (
                ((y.delegateTarget = this),
                !(A.preDispatch && A.preDispatch.call(this, y) === !1))
              ) {
                for (
                  c = r.event.handlers.call(this, y, _), t = 0;
                  (a = c[t++]) && !y.isPropagationStopped();
                )
                  for (
                    y.currentTarget = a.elem, n = 0;
                    (u = a.handlers[n++]) && !y.isImmediatePropagationStopped();
                  )
                    (!y.rnamespace ||
                      u.namespace === !1 ||
                      y.rnamespace.test(u.namespace)) &&
                      ((y.handleObj = u),
                      (y.data = u.data),
                      (i = (
                        (r.event.special[u.origType] || {}).handle || u.handler
                      ).apply(a.elem, m)),
                      i !== void 0 &&
                        (y.result = i) === !1 &&
                        (y.preventDefault(), y.stopPropagation()));
                return (
                  A.postDispatch && A.postDispatch.call(this, y),
                  y.result
                );
              }
            },
            handlers: function (e, t) {
              var n,
                i,
                a,
                u,
                c,
                m = [],
                y = t.delegateCount,
                _ = e.target;
              if (y && _.nodeType && !(e.type === "click" && e.button >= 1)) {
                for (; _ !== this; _ = _.parentNode || this)
                  if (
                    _.nodeType === 1 &&
                    !(e.type === "click" && _.disabled === !0)
                  ) {
                    for (u = [], c = {}, n = 0; n < y; n++)
                      ((i = t[n]),
                        (a = i.selector + " "),
                        c[a] === void 0 &&
                          (c[a] = i.needsContext
                            ? r(a, this).index(_) > -1
                            : r.find(a, this, null, [_]).length),
                        c[a] && u.push(i));
                    u.length && m.push({ elem: _, handlers: u });
                  }
              }
              return (
                (_ = this),
                y < t.length && m.push({ elem: _, handlers: t.slice(y) }),
                m
              );
            },
            addProp: function (e, t) {
              Object.defineProperty(r.Event.prototype, e, {
                enumerable: !0,
                configurable: !0,
                get: X(t)
                  ? function () {
                      if (this.originalEvent) return t(this.originalEvent);
                    }
                  : function () {
                      if (this.originalEvent) return this.originalEvent[e];
                    },
                set: function (n) {
                  Object.defineProperty(this, e, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: n,
                  });
                },
              });
            },
            fix: function (e) {
              return e[r.expando] ? e : new r.Event(e);
            },
            special: {
              load: { noBubble: !0 },
              click: {
                setup: function (e) {
                  var t = this || e;
                  return (
                    St.test(t.type) &&
                      t.click &&
                      h(t, "input") &&
                      Ht(t, "click", !0),
                    !1
                  );
                },
                trigger: function (e) {
                  var t = this || e;
                  return (
                    St.test(t.type) &&
                      t.click &&
                      h(t, "input") &&
                      Ht(t, "click"),
                    !0
                  );
                },
                _default: function (e) {
                  var t = e.target;
                  return (
                    (St.test(t.type) &&
                      t.click &&
                      h(t, "input") &&
                      P.get(t, "click")) ||
                    h(t, "a")
                  );
                },
              },
              beforeunload: {
                postDispatch: function (e) {
                  e.result !== void 0 &&
                    e.originalEvent &&
                    (e.originalEvent.returnValue = e.result);
                },
              },
            },
          };
          function Ht(e, t, n) {
            if (!n) {
              P.get(e, t) === void 0 && r.event.add(e, t, yt);
              return;
            }
            (P.set(e, t, !1),
              r.event.add(e, t, {
                namespace: !1,
                handler: function (i) {
                  var a,
                    u = P.get(this, t);
                  if (i.isTrigger & 1 && this[t]) {
                    if (u)
                      (r.event.special[t] || {}).delegateType &&
                        i.stopPropagation();
                    else if (
                      ((u = pe.call(arguments)),
                      P.set(this, t, u),
                      this[t](),
                      (a = P.get(this, t)),
                      P.set(this, t, !1),
                      u !== a)
                    )
                      return (
                        i.stopImmediatePropagation(),
                        i.preventDefault(),
                        a
                      );
                  } else
                    u &&
                      (P.set(this, t, r.event.trigger(u[0], u.slice(1), this)),
                      i.stopPropagation(),
                      (i.isImmediatePropagationStopped = yt));
                },
              }));
          }
          ((r.removeEvent = function (e, t, n) {
            e.removeEventListener && e.removeEventListener(t, n);
          }),
            (r.Event = function (e, t) {
              if (!(this instanceof r.Event)) return new r.Event(e, t);
              (e && e.type
                ? ((this.originalEvent = e),
                  (this.type = e.type),
                  (this.isDefaultPrevented =
                    e.defaultPrevented ||
                    (e.defaultPrevented === void 0 && e.returnValue === !1)
                      ? yt
                      : vt),
                  (this.target =
                    e.target && e.target.nodeType === 3
                      ? e.target.parentNode
                      : e.target),
                  (this.currentTarget = e.currentTarget),
                  (this.relatedTarget = e.relatedTarget))
                : (this.type = e),
                t && r.extend(this, t),
                (this.timeStamp = (e && e.timeStamp) || Date.now()),
                (this[r.expando] = !0));
            }),
            (r.Event.prototype = {
              constructor: r.Event,
              isDefaultPrevented: vt,
              isPropagationStopped: vt,
              isImmediatePropagationStopped: vt,
              isSimulated: !1,
              preventDefault: function () {
                var e = this.originalEvent;
                ((this.isDefaultPrevented = yt),
                  e && !this.isSimulated && e.preventDefault());
              },
              stopPropagation: function () {
                var e = this.originalEvent;
                ((this.isPropagationStopped = yt),
                  e && !this.isSimulated && e.stopPropagation());
              },
              stopImmediatePropagation: function () {
                var e = this.originalEvent;
                ((this.isImmediatePropagationStopped = yt),
                  e && !this.isSimulated && e.stopImmediatePropagation(),
                  this.stopPropagation());
              },
            }),
            r.each(
              {
                altKey: !0,
                bubbles: !0,
                cancelable: !0,
                changedTouches: !0,
                ctrlKey: !0,
                detail: !0,
                eventPhase: !0,
                metaKey: !0,
                pageX: !0,
                pageY: !0,
                shiftKey: !0,
                view: !0,
                char: !0,
                code: !0,
                charCode: !0,
                key: !0,
                keyCode: !0,
                button: !0,
                buttons: !0,
                clientX: !0,
                clientY: !0,
                offsetX: !0,
                offsetY: !0,
                pointerId: !0,
                pointerType: !0,
                screenX: !0,
                screenY: !0,
                targetTouches: !0,
                toElement: !0,
                touches: !0,
                which: !0,
              },
              r.event.addProp,
            ),
            r.each({ focus: "focusin", blur: "focusout" }, function (e, t) {
              function n(i) {
                if (U.documentMode) {
                  var a = P.get(this, "handle"),
                    u = r.event.fix(i);
                  ((u.type = i.type === "focusin" ? "focus" : "blur"),
                    (u.isSimulated = !0),
                    a(i),
                    u.target === u.currentTarget && a(u));
                } else r.event.simulate(t, i.target, r.event.fix(i));
              }
              ((r.event.special[e] = {
                setup: function () {
                  var i;
                  if ((Ht(this, e, !0), U.documentMode))
                    ((i = P.get(this, t)),
                      i || this.addEventListener(t, n),
                      P.set(this, t, (i || 0) + 1));
                  else return !1;
                },
                trigger: function () {
                  return (Ht(this, e), !0);
                },
                teardown: function () {
                  var i;
                  if (U.documentMode)
                    ((i = P.get(this, t) - 1),
                      i
                        ? P.set(this, t, i)
                        : (this.removeEventListener(t, n), P.remove(this, t)));
                  else return !1;
                },
                _default: function (i) {
                  return P.get(i.target, e);
                },
                delegateType: t,
              }),
                (r.event.special[t] = {
                  setup: function () {
                    var i = this.ownerDocument || this.document || this,
                      a = U.documentMode ? this : i,
                      u = P.get(a, t);
                    (u ||
                      (U.documentMode
                        ? this.addEventListener(t, n)
                        : i.addEventListener(e, n, !0)),
                      P.set(a, t, (u || 0) + 1));
                  },
                  teardown: function () {
                    var i = this.ownerDocument || this.document || this,
                      a = U.documentMode ? this : i,
                      u = P.get(a, t) - 1;
                    u
                      ? P.set(a, t, u)
                      : (U.documentMode
                          ? this.removeEventListener(t, n)
                          : i.removeEventListener(e, n, !0),
                        P.remove(a, t));
                  },
                }));
            }),
            r.each(
              {
                mouseenter: "mouseover",
                mouseleave: "mouseout",
                pointerenter: "pointerover",
                pointerleave: "pointerout",
              },
              function (e, t) {
                r.event.special[e] = {
                  delegateType: t,
                  bindType: t,
                  handle: function (n) {
                    var i,
                      a = this,
                      u = n.relatedTarget,
                      c = n.handleObj;
                    return (
                      (!u || (u !== a && !r.contains(a, u))) &&
                        ((n.type = c.origType),
                        (i = c.handler.apply(this, arguments)),
                        (n.type = t)),
                      i
                    );
                  },
                };
              },
            ),
            r.fn.extend({
              on: function (e, t, n, i) {
                return Vt(this, e, t, n, i);
              },
              one: function (e, t, n, i) {
                return Vt(this, e, t, n, i, 1);
              },
              off: function (e, t, n) {
                var i, a;
                if (e && e.preventDefault && e.handleObj)
                  return (
                    (i = e.handleObj),
                    r(e.delegateTarget).off(
                      i.namespace ? i.origType + "." + i.namespace : i.origType,
                      i.selector,
                      i.handler,
                    ),
                    this
                  );
                if (typeof e == "object") {
                  for (a in e) this.off(a, t, e[a]);
                  return this;
                }
                return (
                  (t === !1 || typeof t == "function") &&
                    ((n = t), (t = void 0)),
                  n === !1 && (n = vt),
                  this.each(function () {
                    r.event.remove(this, e, n, t);
                  })
                );
              },
            }));
          var ri = /<script|<style|<link/i,
            oi = /checked\s*(?:[^=]|=\s*.checked.)/i,
            si = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
          function $n(e, t) {
            return (
              (h(e, "table") &&
                h(t.nodeType !== 11 ? t : t.firstChild, "tr") &&
                r(e).children("tbody")[0]) ||
              e
            );
          }
          function ai(e) {
            return (
              (e.type = (e.getAttribute("type") !== null) + "/" + e.type),
              e
            );
          }
          function ui(e) {
            return (
              (e.type || "").slice(0, 5) === "true/"
                ? (e.type = e.type.slice(5))
                : e.removeAttribute("type"),
              e
            );
          }
          function Dn(e, t) {
            var n, i, a, u, c, m, y;
            if (t.nodeType === 1) {
              if (P.hasData(e) && ((u = P.get(e)), (y = u.events), y)) {
                P.remove(t, "handle events");
                for (a in y)
                  for (n = 0, i = y[a].length; n < i; n++)
                    r.event.add(t, a, y[a][n]);
              }
              J.hasData(e) &&
                ((c = J.access(e)), (m = r.extend({}, c)), J.set(t, m));
            }
          }
          function li(e, t) {
            var n = t.nodeName.toLowerCase();
            n === "input" && St.test(e.type)
              ? (t.checked = e.checked)
              : (n === "input" || n === "textarea") &&
                (t.defaultValue = e.defaultValue);
          }
          function mt(e, t, n, i) {
            t = nt(t);
            var a,
              u,
              c,
              m,
              y,
              _,
              A = 0,
              L = e.length,
              T = L - 1,
              k = t[0],
              G = X(k);
            if (
              G ||
              (L > 1 && typeof k == "string" && !V.checkClone && oi.test(k))
            )
              return e.each(function (ne) {
                var K = e.eq(ne);
                (G && (t[0] = k.call(this, ne, K.html())), mt(K, t, n, i));
              });
            if (
              L &&
              ((a = Sn(t, e[0].ownerDocument, !1, e, i)),
              (u = a.firstChild),
              a.childNodes.length === 1 && (a = u),
              u || i)
            ) {
              for (c = r.map(_e(a, "script"), ai), m = c.length; A < L; A++)
                ((y = a),
                  A !== T &&
                    ((y = r.clone(y, !0, !0)),
                    m && r.merge(c, _e(y, "script"))),
                  n.call(e[A], y, A));
              if (m)
                for (
                  _ = c[c.length - 1].ownerDocument, r.map(c, ui), A = 0;
                  A < m;
                  A++
                )
                  ((y = c[A]),
                    Tn.test(y.type || "") &&
                      !P.access(y, "globalEval") &&
                      r.contains(_, y) &&
                      (y.src && (y.type || "").toLowerCase() !== "module"
                        ? r._evalUrl &&
                          !y.noModule &&
                          r._evalUrl(
                            y.src,
                            { nonce: y.nonce || y.getAttribute("nonce") },
                            _,
                          )
                        : it(y.textContent.replace(si, ""), y, _)));
            }
            return e;
          }
          function En(e, t, n) {
            for (
              var i, a = t ? r.filter(t, e) : e, u = 0;
              (i = a[u]) != null;
              u++
            )
              (!n && i.nodeType === 1 && r.cleanData(_e(i)),
                i.parentNode &&
                  (n && ht(i) && Yt(_e(i, "script")),
                  i.parentNode.removeChild(i)));
            return e;
          }
          (r.extend({
            htmlPrefilter: function (e) {
              return e;
            },
            clone: function (e, t, n) {
              var i,
                a,
                u,
                c,
                m = e.cloneNode(!0),
                y = ht(e);
              if (
                !V.noCloneChecked &&
                (e.nodeType === 1 || e.nodeType === 11) &&
                !r.isXMLDoc(e)
              )
                for (c = _e(m), u = _e(e), i = 0, a = u.length; i < a; i++)
                  li(u[i], c[i]);
              if (t)
                if (n)
                  for (
                    u = u || _e(e), c = c || _e(m), i = 0, a = u.length;
                    i < a;
                    i++
                  )
                    Dn(u[i], c[i]);
                else Dn(e, m);
              return (
                (c = _e(m, "script")),
                c.length > 0 && Yt(c, !y && _e(e, "script")),
                m
              );
            },
            cleanData: function (e) {
              for (
                var t, n, i, a = r.event.special, u = 0;
                (n = e[u]) !== void 0;
                u++
              )
                if (te(n)) {
                  if ((t = n[P.expando])) {
                    if (t.events)
                      for (i in t.events)
                        a[i]
                          ? r.event.remove(n, i)
                          : r.removeEvent(n, i, t.handle);
                    n[P.expando] = void 0;
                  }
                  n[J.expando] && (n[J.expando] = void 0);
                }
            },
          }),
            r.fn.extend({
              detach: function (e) {
                return En(this, e, !0);
              },
              remove: function (e) {
                return En(this, e);
              },
              text: function (e) {
                return Pe(
                  this,
                  function (t) {
                    return t === void 0
                      ? r.text(this)
                      : this.empty().each(function () {
                          (this.nodeType === 1 ||
                            this.nodeType === 11 ||
                            this.nodeType === 9) &&
                            (this.textContent = t);
                        });
                  },
                  null,
                  e,
                  arguments.length,
                );
              },
              append: function () {
                return mt(this, arguments, function (e) {
                  if (
                    this.nodeType === 1 ||
                    this.nodeType === 11 ||
                    this.nodeType === 9
                  ) {
                    var t = $n(this, e);
                    t.appendChild(e);
                  }
                });
              },
              prepend: function () {
                return mt(this, arguments, function (e) {
                  if (
                    this.nodeType === 1 ||
                    this.nodeType === 11 ||
                    this.nodeType === 9
                  ) {
                    var t = $n(this, e);
                    t.insertBefore(e, t.firstChild);
                  }
                });
              },
              before: function () {
                return mt(this, arguments, function (e) {
                  this.parentNode && this.parentNode.insertBefore(e, this);
                });
              },
              after: function () {
                return mt(this, arguments, function (e) {
                  this.parentNode &&
                    this.parentNode.insertBefore(e, this.nextSibling);
                });
              },
              empty: function () {
                for (var e, t = 0; (e = this[t]) != null; t++)
                  e.nodeType === 1 &&
                    (r.cleanData(_e(e, !1)), (e.textContent = ""));
                return this;
              },
              clone: function (e, t) {
                return (
                  (e = e ?? !1),
                  (t = t ?? e),
                  this.map(function () {
                    return r.clone(this, e, t);
                  })
                );
              },
              html: function (e) {
                return Pe(
                  this,
                  function (t) {
                    var n = this[0] || {},
                      i = 0,
                      a = this.length;
                    if (t === void 0 && n.nodeType === 1) return n.innerHTML;
                    if (
                      typeof t == "string" &&
                      !ri.test(t) &&
                      !Ee[(Cn.exec(t) || ["", ""])[1].toLowerCase()]
                    ) {
                      t = r.htmlPrefilter(t);
                      try {
                        for (; i < a; i++)
                          ((n = this[i] || {}),
                            n.nodeType === 1 &&
                              (r.cleanData(_e(n, !1)), (n.innerHTML = t)));
                        n = 0;
                      } catch {}
                    }
                    n && this.empty().append(t);
                  },
                  null,
                  e,
                  arguments.length,
                );
              },
              replaceWith: function () {
                var e = [];
                return mt(
                  this,
                  arguments,
                  function (t) {
                    var n = this.parentNode;
                    r.inArray(this, e) < 0 &&
                      (r.cleanData(_e(this)), n && n.replaceChild(t, this));
                  },
                  e,
                );
              },
            }),
            r.each(
              {
                appendTo: "append",
                prependTo: "prepend",
                insertBefore: "before",
                insertAfter: "after",
                replaceAll: "replaceWith",
              },
              function (e, t) {
                r.fn[e] = function (n) {
                  for (
                    var i, a = [], u = r(n), c = u.length - 1, m = 0;
                    m <= c;
                    m++
                  )
                    ((i = m === c ? this : this.clone(!0)),
                      r(u[m])[t](i),
                      je.apply(a, i.get()));
                  return this.pushStack(a);
                };
              },
            ));
          var Xt = new RegExp("^(" + xn + ")(?!px)[a-z%]+$", "i"),
            Kt = /^--/,
            It = function (e) {
              var t = e.ownerDocument.defaultView;
              return ((!t || !t.opener) && (t = B), t.getComputedStyle(e));
            },
            Ln = function (e, t, n) {
              var i,
                a,
                u = {};
              for (a in t) ((u[a] = e.style[a]), (e.style[a] = t[a]));
              i = n.call(e);
              for (a in t) e.style[a] = u[a];
              return i;
            },
            ci = new RegExp(Ve.join("|"), "i");
          (function () {
            function e() {
              if (_) {
                ((y.style.cssText =
                  "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0"),
                  (_.style.cssText =
                    "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%"),
                  ot.appendChild(y).appendChild(_));
                var A = B.getComputedStyle(_);
                ((n = A.top !== "1%"),
                  (m = t(A.marginLeft) === 12),
                  (_.style.right = "60%"),
                  (u = t(A.right) === 36),
                  (i = t(A.width) === 36),
                  (_.style.position = "absolute"),
                  (a = t(_.offsetWidth / 3) === 12),
                  ot.removeChild(y),
                  (_ = null));
              }
            }
            function t(A) {
              return Math.round(parseFloat(A));
            }
            var n,
              i,
              a,
              u,
              c,
              m,
              y = U.createElement("div"),
              _ = U.createElement("div");
            _.style &&
              ((_.style.backgroundClip = "content-box"),
              (_.cloneNode(!0).style.backgroundClip = ""),
              (V.clearCloneStyle = _.style.backgroundClip === "content-box"),
              r.extend(V, {
                boxSizingReliable: function () {
                  return (e(), i);
                },
                pixelBoxStyles: function () {
                  return (e(), u);
                },
                pixelPosition: function () {
                  return (e(), n);
                },
                reliableMarginLeft: function () {
                  return (e(), m);
                },
                scrollboxSize: function () {
                  return (e(), a);
                },
                reliableTrDimensions: function () {
                  var A, L, T, k;
                  return (
                    c == null &&
                      ((A = U.createElement("table")),
                      (L = U.createElement("tr")),
                      (T = U.createElement("div")),
                      (A.style.cssText =
                        "position:absolute;left:-11111px;border-collapse:separate"),
                      (L.style.cssText =
                        "box-sizing:content-box;border:1px solid"),
                      (L.style.height = "1px"),
                      (T.style.height = "9px"),
                      (T.style.display = "block"),
                      ot.appendChild(A).appendChild(L).appendChild(T),
                      (k = B.getComputedStyle(L)),
                      (c =
                        parseInt(k.height, 10) +
                          parseInt(k.borderTopWidth, 10) +
                          parseInt(k.borderBottomWidth, 10) ===
                        L.offsetHeight),
                      ot.removeChild(A)),
                    c
                  );
                },
              }));
          })();
          function At(e, t, n) {
            var i,
              a,
              u,
              c,
              m = Kt.test(t),
              y = e.style;
            return (
              (n = n || It(e)),
              n &&
                ((c = n.getPropertyValue(t) || n[t]),
                m && c && (c = c.replace(o, "$1") || void 0),
                c === "" && !ht(e) && (c = r.style(e, t)),
                !V.pixelBoxStyles() &&
                  Xt.test(c) &&
                  ci.test(t) &&
                  ((i = y.width),
                  (a = y.minWidth),
                  (u = y.maxWidth),
                  (y.minWidth = y.maxWidth = y.width = c),
                  (c = n.width),
                  (y.width = i),
                  (y.minWidth = a),
                  (y.maxWidth = u))),
              c !== void 0 ? c + "" : c
            );
          }
          function On(e, t) {
            return {
              get: function () {
                if (e()) {
                  delete this.get;
                  return;
                }
                return (this.get = t).apply(this, arguments);
              },
            };
          }
          var kn = ["Webkit", "Moz", "ms"],
            jn = U.createElement("div").style,
            qn = {};
          function fi(e) {
            for (var t = e[0].toUpperCase() + e.slice(1), n = kn.length; n--; )
              if (((e = kn[n] + t), e in jn)) return e;
          }
          function Qt(e) {
            var t = r.cssProps[e] || qn[e];
            return t || (e in jn ? e : (qn[e] = fi(e) || e));
          }
          var di = /^(none|table(?!-c[ea]).+)/,
            pi = {
              position: "absolute",
              visibility: "hidden",
              display: "block",
            },
            Nn = { letterSpacing: "0", fontWeight: "400" };
          function Pn(e, t, n) {
            var i = Tt.exec(t);
            return i ? Math.max(0, i[2] - (n || 0)) + (i[3] || "px") : t;
          }
          function Zt(e, t, n, i, a, u) {
            var c = t === "width" ? 1 : 0,
              m = 0,
              y = 0,
              _ = 0;
            if (n === (i ? "border" : "content")) return 0;
            for (; c < 4; c += 2)
              (n === "margin" && (_ += r.css(e, n + Ve[c], !0, a)),
                i
                  ? (n === "content" &&
                      (y -= r.css(e, "padding" + Ve[c], !0, a)),
                    n !== "margin" &&
                      (y -= r.css(e, "border" + Ve[c] + "Width", !0, a)))
                  : ((y += r.css(e, "padding" + Ve[c], !0, a)),
                    n !== "padding"
                      ? (y += r.css(e, "border" + Ve[c] + "Width", !0, a))
                      : (m += r.css(e, "border" + Ve[c] + "Width", !0, a))));
            return (
              !i &&
                u >= 0 &&
                (y +=
                  Math.max(
                    0,
                    Math.ceil(
                      e["offset" + t[0].toUpperCase() + t.slice(1)] -
                        u -
                        y -
                        m -
                        0.5,
                    ),
                  ) || 0),
              y + _
            );
          }
          function Hn(e, t, n) {
            var i = It(e),
              a = !V.boxSizingReliable() || n,
              u = a && r.css(e, "boxSizing", !1, i) === "border-box",
              c = u,
              m = At(e, t, i),
              y = "offset" + t[0].toUpperCase() + t.slice(1);
            if (Xt.test(m)) {
              if (!n) return m;
              m = "auto";
            }
            return (
              ((!V.boxSizingReliable() && u) ||
                (!V.reliableTrDimensions() && h(e, "tr")) ||
                m === "auto" ||
                (!parseFloat(m) && r.css(e, "display", !1, i) === "inline")) &&
                e.getClientRects().length &&
                ((u = r.css(e, "boxSizing", !1, i) === "border-box"),
                (c = y in e),
                c && (m = e[y])),
              (m = parseFloat(m) || 0),
              m + Zt(e, t, n || (u ? "border" : "content"), c, i, m) + "px"
            );
          }
          (r.extend({
            cssHooks: {
              opacity: {
                get: function (e, t) {
                  if (t) {
                    var n = At(e, "opacity");
                    return n === "" ? "1" : n;
                  }
                },
              },
            },
            cssNumber: {
              animationIterationCount: !0,
              aspectRatio: !0,
              borderImageSlice: !0,
              columnCount: !0,
              flexGrow: !0,
              flexShrink: !0,
              fontWeight: !0,
              gridArea: !0,
              gridColumn: !0,
              gridColumnEnd: !0,
              gridColumnStart: !0,
              gridRow: !0,
              gridRowEnd: !0,
              gridRowStart: !0,
              lineHeight: !0,
              opacity: !0,
              order: !0,
              orphans: !0,
              scale: !0,
              widows: !0,
              zIndex: !0,
              zoom: !0,
              fillOpacity: !0,
              floodOpacity: !0,
              stopOpacity: !0,
              strokeMiterlimit: !0,
              strokeOpacity: !0,
            },
            cssProps: {},
            style: function (e, t, n, i) {
              if (!(!e || e.nodeType === 3 || e.nodeType === 8 || !e.style)) {
                var a,
                  u,
                  c,
                  m = re(t),
                  y = Kt.test(t),
                  _ = e.style;
                if (
                  (y || (t = Qt(m)),
                  (c = r.cssHooks[t] || r.cssHooks[m]),
                  n !== void 0)
                ) {
                  if (
                    ((u = typeof n),
                    u === "string" &&
                      (a = Tt.exec(n)) &&
                      a[1] &&
                      ((n = wn(e, t, a)), (u = "number")),
                    n == null || n !== n)
                  )
                    return;
                  (u === "number" &&
                    !y &&
                    (n += (a && a[3]) || (r.cssNumber[m] ? "" : "px")),
                    !V.clearCloneStyle &&
                      n === "" &&
                      t.indexOf("background") === 0 &&
                      (_[t] = "inherit"),
                    (!c || !("set" in c) || (n = c.set(e, n, i)) !== void 0) &&
                      (y ? _.setProperty(t, n) : (_[t] = n)));
                } else
                  return c && "get" in c && (a = c.get(e, !1, i)) !== void 0
                    ? a
                    : _[t];
              }
            },
            css: function (e, t, n, i) {
              var a,
                u,
                c,
                m = re(t),
                y = Kt.test(t);
              return (
                y || (t = Qt(m)),
                (c = r.cssHooks[t] || r.cssHooks[m]),
                c && "get" in c && (a = c.get(e, !0, n)),
                a === void 0 && (a = At(e, t, i)),
                a === "normal" && t in Nn && (a = Nn[t]),
                n === "" || n
                  ? ((u = parseFloat(a)), n === !0 || isFinite(u) ? u || 0 : a)
                  : a
              );
            },
          }),
            r.each(["height", "width"], function (e, t) {
              r.cssHooks[t] = {
                get: function (n, i, a) {
                  if (i)
                    return di.test(r.css(n, "display")) &&
                      (!n.getClientRects().length ||
                        !n.getBoundingClientRect().width)
                      ? Ln(n, pi, function () {
                          return Hn(n, t, a);
                        })
                      : Hn(n, t, a);
                },
                set: function (n, i, a) {
                  var u,
                    c = It(n),
                    m = !V.scrollboxSize() && c.position === "absolute",
                    y = m || a,
                    _ = y && r.css(n, "boxSizing", !1, c) === "border-box",
                    A = a ? Zt(n, t, a, _, c) : 0;
                  return (
                    _ &&
                      m &&
                      (A -= Math.ceil(
                        n["offset" + t[0].toUpperCase() + t.slice(1)] -
                          parseFloat(c[t]) -
                          Zt(n, t, "border", !1, c) -
                          0.5,
                      )),
                    A &&
                      (u = Tt.exec(i)) &&
                      (u[3] || "px") !== "px" &&
                      ((n.style[t] = i), (i = r.css(n, t))),
                    Pn(n, i, A)
                  );
                },
              };
            }),
            (r.cssHooks.marginLeft = On(V.reliableMarginLeft, function (e, t) {
              if (t)
                return (
                  (parseFloat(At(e, "marginLeft")) ||
                    e.getBoundingClientRect().left -
                      Ln(e, { marginLeft: 0 }, function () {
                        return e.getBoundingClientRect().left;
                      })) + "px"
                );
            })),
            r.each(
              { margin: "", padding: "", border: "Width" },
              function (e, t) {
                ((r.cssHooks[e + t] = {
                  expand: function (n) {
                    for (
                      var i = 0,
                        a = {},
                        u = typeof n == "string" ? n.split(" ") : [n];
                      i < 4;
                      i++
                    )
                      a[e + Ve[i] + t] = u[i] || u[i - 2] || u[0];
                    return a;
                  },
                }),
                  e !== "margin" && (r.cssHooks[e + t].set = Pn));
              },
            ),
            r.fn.extend({
              css: function (e, t) {
                return Pe(
                  this,
                  function (n, i, a) {
                    var u,
                      c,
                      m = {},
                      y = 0;
                    if (Array.isArray(i)) {
                      for (u = It(n), c = i.length; y < c; y++)
                        m[i[y]] = r.css(n, i[y], !1, u);
                      return m;
                    }
                    return a !== void 0 ? r.style(n, i, a) : r.css(n, i);
                  },
                  e,
                  t,
                  arguments.length > 1,
                );
              },
            }));
          function Ce(e, t, n, i, a) {
            return new Ce.prototype.init(e, t, n, i, a);
          }
          ((r.Tween = Ce),
            (Ce.prototype = {
              constructor: Ce,
              init: function (e, t, n, i, a, u) {
                ((this.elem = e),
                  (this.prop = n),
                  (this.easing = a || r.easing._default),
                  (this.options = t),
                  (this.start = this.now = this.cur()),
                  (this.end = i),
                  (this.unit = u || (r.cssNumber[n] ? "" : "px")));
              },
              cur: function () {
                var e = Ce.propHooks[this.prop];
                return e && e.get
                  ? e.get(this)
                  : Ce.propHooks._default.get(this);
              },
              run: function (e) {
                var t,
                  n = Ce.propHooks[this.prop];
                return (
                  this.options.duration
                    ? (this.pos = t =
                        r.easing[this.easing](
                          e,
                          this.options.duration * e,
                          0,
                          1,
                          this.options.duration,
                        ))
                    : (this.pos = t = e),
                  (this.now = (this.end - this.start) * t + this.start),
                  this.options.step &&
                    this.options.step.call(this.elem, this.now, this),
                  n && n.set ? n.set(this) : Ce.propHooks._default.set(this),
                  this
                );
              },
            }),
            (Ce.prototype.init.prototype = Ce.prototype),
            (Ce.propHooks = {
              _default: {
                get: function (e) {
                  var t;
                  return e.elem.nodeType !== 1 ||
                    (e.elem[e.prop] != null && e.elem.style[e.prop] == null)
                    ? e.elem[e.prop]
                    : ((t = r.css(e.elem, e.prop, "")),
                      !t || t === "auto" ? 0 : t);
                },
                set: function (e) {
                  r.fx.step[e.prop]
                    ? r.fx.step[e.prop](e)
                    : e.elem.nodeType === 1 &&
                        (r.cssHooks[e.prop] || e.elem.style[Qt(e.prop)] != null)
                      ? r.style(e.elem, e.prop, e.now + e.unit)
                      : (e.elem[e.prop] = e.now);
                },
              },
            }),
            (Ce.propHooks.scrollTop = Ce.propHooks.scrollLeft =
              {
                set: function (e) {
                  e.elem.nodeType &&
                    e.elem.parentNode &&
                    (e.elem[e.prop] = e.now);
                },
              }),
            (r.easing = {
              linear: function (e) {
                return e;
              },
              swing: function (e) {
                return 0.5 - Math.cos(e * Math.PI) / 2;
              },
              _default: "swing",
            }),
            (r.fx = Ce.prototype.init),
            (r.fx.step = {}));
          var bt,
            Mt,
            hi = /^(?:toggle|show|hide)$/,
            gi = /queueHooks$/;
          function Jt() {
            Mt &&
              (U.hidden === !1 && B.requestAnimationFrame
                ? B.requestAnimationFrame(Jt)
                : B.setTimeout(Jt, r.fx.interval),
              r.fx.tick());
          }
          function In() {
            return (
              B.setTimeout(function () {
                bt = void 0;
              }),
              (bt = Date.now())
            );
          }
          function Rt(e, t) {
            var n,
              i = 0,
              a = { height: e };
            for (t = t ? 1 : 0; i < 4; i += 2 - t)
              ((n = Ve[i]), (a["margin" + n] = a["padding" + n] = e));
            return (t && (a.opacity = a.width = e), a);
          }
          function Mn(e, t, n) {
            for (
              var i,
                a = (He.tweeners[t] || []).concat(He.tweeners["*"]),
                u = 0,
                c = a.length;
              u < c;
              u++
            )
              if ((i = a[u].call(n, t, e))) return i;
          }
          function yi(e, t, n) {
            var i,
              a,
              u,
              c,
              m,
              y,
              _,
              A,
              L = "width" in t || "height" in t,
              T = this,
              k = {},
              G = e.style,
              ne = e.nodeType && Pt(e),
              K = P.get(e, "fxshow");
            n.queue ||
              ((c = r._queueHooks(e, "fx")),
              c.unqueued == null &&
                ((c.unqueued = 0),
                (m = c.empty.fire),
                (c.empty.fire = function () {
                  c.unqueued || m();
                })),
              c.unqueued++,
              T.always(function () {
                T.always(function () {
                  (c.unqueued--, r.queue(e, "fx").length || c.empty.fire());
                });
              }));
            for (i in t)
              if (((a = t[i]), hi.test(a))) {
                if (
                  (delete t[i],
                  (u = u || a === "toggle"),
                  a === (ne ? "hide" : "show"))
                )
                  if (a === "show" && K && K[i] !== void 0) ne = !0;
                  else continue;
                k[i] = (K && K[i]) || r.style(e, i);
              }
            if (((y = !r.isEmptyObject(t)), !(!y && r.isEmptyObject(k)))) {
              (L &&
                e.nodeType === 1 &&
                ((n.overflow = [G.overflow, G.overflowX, G.overflowY]),
                (_ = K && K.display),
                _ == null && (_ = P.get(e, "display")),
                (A = r.css(e, "display")),
                A === "none" &&
                  (_
                    ? (A = _)
                    : (gt([e], !0),
                      (_ = e.style.display || _),
                      (A = r.css(e, "display")),
                      gt([e]))),
                (A === "inline" || (A === "inline-block" && _ != null)) &&
                  r.css(e, "float") === "none" &&
                  (y ||
                    (T.done(function () {
                      G.display = _;
                    }),
                    _ == null &&
                      ((A = G.display), (_ = A === "none" ? "" : A))),
                  (G.display = "inline-block"))),
                n.overflow &&
                  ((G.overflow = "hidden"),
                  T.always(function () {
                    ((G.overflow = n.overflow[0]),
                      (G.overflowX = n.overflow[1]),
                      (G.overflowY = n.overflow[2]));
                  })),
                (y = !1));
              for (i in k)
                (y ||
                  (K
                    ? "hidden" in K && (ne = K.hidden)
                    : (K = P.access(e, "fxshow", { display: _ })),
                  u && (K.hidden = !ne),
                  ne && gt([e], !0),
                  T.done(function () {
                    (ne || gt([e]), P.remove(e, "fxshow"));
                    for (i in k) r.style(e, i, k[i]);
                  })),
                  (y = Mn(ne ? K[i] : 0, i, T)),
                  i in K ||
                    ((K[i] = y.start),
                    ne && ((y.end = y.start), (y.start = 0))));
            }
          }
          function vi(e, t) {
            var n, i, a, u, c;
            for (n in e)
              if (
                ((i = re(n)),
                (a = t[i]),
                (u = e[n]),
                Array.isArray(u) && ((a = u[1]), (u = e[n] = u[0])),
                n !== i && ((e[i] = u), delete e[n]),
                (c = r.cssHooks[i]),
                c && "expand" in c)
              ) {
                ((u = c.expand(u)), delete e[i]);
                for (n in u) n in e || ((e[n] = u[n]), (t[n] = a));
              } else t[i] = a;
          }
          function He(e, t, n) {
            var i,
              a,
              u = 0,
              c = He.prefilters.length,
              m = r.Deferred().always(function () {
                delete y.elem;
              }),
              y = function () {
                if (a) return !1;
                for (
                  var L = bt || In(),
                    T = Math.max(0, _.startTime + _.duration - L),
                    k = T / _.duration || 0,
                    G = 1 - k,
                    ne = 0,
                    K = _.tweens.length;
                  ne < K;
                  ne++
                )
                  _.tweens[ne].run(G);
                return (
                  m.notifyWith(e, [_, G, T]),
                  G < 1 && K
                    ? T
                    : (K || m.notifyWith(e, [_, 1, 0]),
                      m.resolveWith(e, [_]),
                      !1)
                );
              },
              _ = m.promise({
                elem: e,
                props: r.extend({}, t),
                opts: r.extend(
                  !0,
                  { specialEasing: {}, easing: r.easing._default },
                  n,
                ),
                originalProperties: t,
                originalOptions: n,
                startTime: bt || In(),
                duration: n.duration,
                tweens: [],
                createTween: function (L, T) {
                  var k = r.Tween(
                    e,
                    _.opts,
                    L,
                    T,
                    _.opts.specialEasing[L] || _.opts.easing,
                  );
                  return (_.tweens.push(k), k);
                },
                stop: function (L) {
                  var T = 0,
                    k = L ? _.tweens.length : 0;
                  if (a) return this;
                  for (a = !0; T < k; T++) _.tweens[T].run(1);
                  return (
                    L
                      ? (m.notifyWith(e, [_, 1, 0]), m.resolveWith(e, [_, L]))
                      : m.rejectWith(e, [_, L]),
                    this
                  );
                },
              }),
              A = _.props;
            for (vi(A, _.opts.specialEasing); u < c; u++)
              if (((i = He.prefilters[u].call(_, e, A, _.opts)), i))
                return (
                  X(i.stop) &&
                    (r._queueHooks(_.elem, _.opts.queue).stop = i.stop.bind(i)),
                  i
                );
            return (
              r.map(A, Mn, _),
              X(_.opts.start) && _.opts.start.call(e, _),
              _.progress(_.opts.progress)
                .done(_.opts.done, _.opts.complete)
                .fail(_.opts.fail)
                .always(_.opts.always),
              r.fx.timer(
                r.extend(y, { elem: e, anim: _, queue: _.opts.queue }),
              ),
              _
            );
          }
          ((r.Animation = r.extend(He, {
            tweeners: {
              "*": [
                function (e, t) {
                  var n = this.createTween(e, t);
                  return (wn(n.elem, e, Tt.exec(t), n), n);
                },
              ],
            },
            tweener: function (e, t) {
              X(e) ? ((t = e), (e = ["*"])) : (e = e.match(De));
              for (var n, i = 0, a = e.length; i < a; i++)
                ((n = e[i]),
                  (He.tweeners[n] = He.tweeners[n] || []),
                  He.tweeners[n].unshift(t));
            },
            prefilters: [yi],
            prefilter: function (e, t) {
              t ? He.prefilters.unshift(e) : He.prefilters.push(e);
            },
          })),
            (r.speed = function (e, t, n) {
              var i =
                e && typeof e == "object"
                  ? r.extend({}, e)
                  : {
                      complete: n || (!n && t) || (X(e) && e),
                      duration: e,
                      easing: (n && t) || (t && !X(t) && t),
                    };
              return (
                r.fx.off
                  ? (i.duration = 0)
                  : typeof i.duration != "number" &&
                    (i.duration in r.fx.speeds
                      ? (i.duration = r.fx.speeds[i.duration])
                      : (i.duration = r.fx.speeds._default)),
                (i.queue == null || i.queue === !0) && (i.queue = "fx"),
                (i.old = i.complete),
                (i.complete = function () {
                  (X(i.old) && i.old.call(this),
                    i.queue && r.dequeue(this, i.queue));
                }),
                i
              );
            }),
            r.fn.extend({
              fadeTo: function (e, t, n, i) {
                return this.filter(Pt)
                  .css("opacity", 0)
                  .show()
                  .end()
                  .animate({ opacity: t }, e, n, i);
              },
              animate: function (e, t, n, i) {
                var a = r.isEmptyObject(e),
                  u = r.speed(t, n, i),
                  c = function () {
                    var m = He(this, r.extend({}, e), u);
                    (a || P.get(this, "finish")) && m.stop(!0);
                  };
                return (
                  (c.finish = c),
                  a || u.queue === !1 ? this.each(c) : this.queue(u.queue, c)
                );
              },
              stop: function (e, t, n) {
                var i = function (a) {
                  var u = a.stop;
                  (delete a.stop, u(n));
                };
                return (
                  typeof e != "string" && ((n = t), (t = e), (e = void 0)),
                  t && this.queue(e || "fx", []),
                  this.each(function () {
                    var a = !0,
                      u = e != null && e + "queueHooks",
                      c = r.timers,
                      m = P.get(this);
                    if (u) m[u] && m[u].stop && i(m[u]);
                    else
                      for (u in m) m[u] && m[u].stop && gi.test(u) && i(m[u]);
                    for (u = c.length; u--; )
                      c[u].elem === this &&
                        (e == null || c[u].queue === e) &&
                        (c[u].anim.stop(n), (a = !1), c.splice(u, 1));
                    (a || !n) && r.dequeue(this, e);
                  })
                );
              },
              finish: function (e) {
                return (
                  e !== !1 && (e = e || "fx"),
                  this.each(function () {
                    var t,
                      n = P.get(this),
                      i = n[e + "queue"],
                      a = n[e + "queueHooks"],
                      u = r.timers,
                      c = i ? i.length : 0;
                    for (
                      n.finish = !0,
                        r.queue(this, e, []),
                        a && a.stop && a.stop.call(this, !0),
                        t = u.length;
                      t--;
                    )
                      u[t].elem === this &&
                        u[t].queue === e &&
                        (u[t].anim.stop(!0), u.splice(t, 1));
                    for (t = 0; t < c; t++)
                      i[t] && i[t].finish && i[t].finish.call(this);
                    delete n.finish;
                  })
                );
              },
            }),
            r.each(["toggle", "show", "hide"], function (e, t) {
              var n = r.fn[t];
              r.fn[t] = function (i, a, u) {
                return i == null || typeof i == "boolean"
                  ? n.apply(this, arguments)
                  : this.animate(Rt(t, !0), i, a, u);
              };
            }),
            r.each(
              {
                slideDown: Rt("show"),
                slideUp: Rt("hide"),
                slideToggle: Rt("toggle"),
                fadeIn: { opacity: "show" },
                fadeOut: { opacity: "hide" },
                fadeToggle: { opacity: "toggle" },
              },
              function (e, t) {
                r.fn[e] = function (n, i, a) {
                  return this.animate(t, n, i, a);
                };
              },
            ),
            (r.timers = []),
            (r.fx.tick = function () {
              var e,
                t = 0,
                n = r.timers;
              for (bt = Date.now(); t < n.length; t++)
                ((e = n[t]), !e() && n[t] === e && n.splice(t--, 1));
              (n.length || r.fx.stop(), (bt = void 0));
            }),
            (r.fx.timer = function (e) {
              (r.timers.push(e), r.fx.start());
            }),
            (r.fx.interval = 13),
            (r.fx.start = function () {
              Mt || ((Mt = !0), Jt());
            }),
            (r.fx.stop = function () {
              Mt = null;
            }),
            (r.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
            (r.fn.delay = function (e, t) {
              return (
                (e = (r.fx && r.fx.speeds[e]) || e),
                (t = t || "fx"),
                this.queue(t, function (n, i) {
                  var a = B.setTimeout(n, e);
                  i.stop = function () {
                    B.clearTimeout(a);
                  };
                })
              );
            }),
            (function () {
              var e = U.createElement("input"),
                t = U.createElement("select"),
                n = t.appendChild(U.createElement("option"));
              ((e.type = "checkbox"),
                (V.checkOn = e.value !== ""),
                (V.optSelected = n.selected),
                (e = U.createElement("input")),
                (e.value = "t"),
                (e.type = "radio"),
                (V.radioValue = e.value === "t"));
            })());
          var Rn,
            $t = r.expr.attrHandle;
          (r.fn.extend({
            attr: function (e, t) {
              return Pe(this, r.attr, e, t, arguments.length > 1);
            },
            removeAttr: function (e) {
              return this.each(function () {
                r.removeAttr(this, e);
              });
            },
          }),
            r.extend({
              attr: function (e, t, n) {
                var i,
                  a,
                  u = e.nodeType;
                if (!(u === 3 || u === 8 || u === 2)) {
                  if (typeof e.getAttribute > "u") return r.prop(e, t, n);
                  if (
                    ((u !== 1 || !r.isXMLDoc(e)) &&
                      (a =
                        r.attrHooks[t.toLowerCase()] ||
                        (r.expr.match.bool.test(t) ? Rn : void 0)),
                    n !== void 0)
                  ) {
                    if (n === null) {
                      r.removeAttr(e, t);
                      return;
                    }
                    return a && "set" in a && (i = a.set(e, n, t)) !== void 0
                      ? i
                      : (e.setAttribute(t, n + ""), n);
                  }
                  return a && "get" in a && (i = a.get(e, t)) !== null
                    ? i
                    : ((i = r.find.attr(e, t)), i ?? void 0);
                }
              },
              attrHooks: {
                type: {
                  set: function (e, t) {
                    if (!V.radioValue && t === "radio" && h(e, "input")) {
                      var n = e.value;
                      return (e.setAttribute("type", t), n && (e.value = n), t);
                    }
                  },
                },
              },
              removeAttr: function (e, t) {
                var n,
                  i = 0,
                  a = t && t.match(De);
                if (a && e.nodeType === 1)
                  for (; (n = a[i++]); ) e.removeAttribute(n);
              },
            }),
            (Rn = {
              set: function (e, t, n) {
                return (
                  t === !1 ? r.removeAttr(e, n) : e.setAttribute(n, n),
                  n
                );
              },
            }),
            r.each(r.expr.match.bool.source.match(/\w+/g), function (e, t) {
              var n = $t[t] || r.find.attr;
              $t[t] = function (i, a, u) {
                var c,
                  m,
                  y = a.toLowerCase();
                return (
                  u ||
                    ((m = $t[y]),
                    ($t[y] = c),
                    (c = n(i, a, u) != null ? y : null),
                    ($t[y] = m)),
                  c
                );
              };
            }));
          var mi = /^(?:input|select|textarea|button)$/i,
            bi = /^(?:a|area)$/i;
          (r.fn.extend({
            prop: function (e, t) {
              return Pe(this, r.prop, e, t, arguments.length > 1);
            },
            removeProp: function (e) {
              return this.each(function () {
                delete this[r.propFix[e] || e];
              });
            },
          }),
            r.extend({
              prop: function (e, t, n) {
                var i,
                  a,
                  u = e.nodeType;
                if (!(u === 3 || u === 8 || u === 2))
                  return (
                    (u !== 1 || !r.isXMLDoc(e)) &&
                      ((t = r.propFix[t] || t), (a = r.propHooks[t])),
                    n !== void 0
                      ? a && "set" in a && (i = a.set(e, n, t)) !== void 0
                        ? i
                        : (e[t] = n)
                      : a && "get" in a && (i = a.get(e, t)) !== null
                        ? i
                        : e[t]
                  );
              },
              propHooks: {
                tabIndex: {
                  get: function (e) {
                    var t = r.find.attr(e, "tabindex");
                    return t
                      ? parseInt(t, 10)
                      : mi.test(e.nodeName) || (bi.test(e.nodeName) && e.href)
                        ? 0
                        : -1;
                  },
                },
              },
              propFix: { for: "htmlFor", class: "className" },
            }),
            V.optSelected ||
              (r.propHooks.selected = {
                get: function (e) {
                  var t = e.parentNode;
                  return (
                    t && t.parentNode && t.parentNode.selectedIndex,
                    null
                  );
                },
                set: function (e) {
                  var t = e.parentNode;
                  t &&
                    (t.selectedIndex,
                    t.parentNode && t.parentNode.selectedIndex);
                },
              }),
            r.each(
              [
                "tabIndex",
                "readOnly",
                "maxLength",
                "cellSpacing",
                "cellPadding",
                "rowSpan",
                "colSpan",
                "useMap",
                "frameBorder",
                "contentEditable",
              ],
              function () {
                r.propFix[this.toLowerCase()] = this;
              },
            ));
          function st(e) {
            var t = e.match(De) || [];
            return t.join(" ");
          }
          function at(e) {
            return (e.getAttribute && e.getAttribute("class")) || "";
          }
          function en(e) {
            return Array.isArray(e)
              ? e
              : typeof e == "string"
                ? e.match(De) || []
                : [];
          }
          r.fn.extend({
            addClass: function (e) {
              var t, n, i, a, u, c;
              return X(e)
                ? this.each(function (m) {
                    r(this).addClass(e.call(this, m, at(this)));
                  })
                : ((t = en(e)),
                  t.length
                    ? this.each(function () {
                        if (
                          ((i = at(this)),
                          (n = this.nodeType === 1 && " " + st(i) + " "),
                          n)
                        ) {
                          for (u = 0; u < t.length; u++)
                            ((a = t[u]),
                              n.indexOf(" " + a + " ") < 0 && (n += a + " "));
                          ((c = st(n)),
                            i !== c && this.setAttribute("class", c));
                        }
                      })
                    : this);
            },
            removeClass: function (e) {
              var t, n, i, a, u, c;
              return X(e)
                ? this.each(function (m) {
                    r(this).removeClass(e.call(this, m, at(this)));
                  })
                : arguments.length
                  ? ((t = en(e)),
                    t.length
                      ? this.each(function () {
                          if (
                            ((i = at(this)),
                            (n = this.nodeType === 1 && " " + st(i) + " "),
                            n)
                          ) {
                            for (u = 0; u < t.length; u++)
                              for (a = t[u]; n.indexOf(" " + a + " ") > -1; )
                                n = n.replace(" " + a + " ", " ");
                            ((c = st(n)),
                              i !== c && this.setAttribute("class", c));
                          }
                        })
                      : this)
                  : this.attr("class", "");
            },
            toggleClass: function (e, t) {
              var n,
                i,
                a,
                u,
                c = typeof e,
                m = c === "string" || Array.isArray(e);
              return X(e)
                ? this.each(function (y) {
                    r(this).toggleClass(e.call(this, y, at(this), t), t);
                  })
                : typeof t == "boolean" && m
                  ? t
                    ? this.addClass(e)
                    : this.removeClass(e)
                  : ((n = en(e)),
                    this.each(function () {
                      if (m)
                        for (u = r(this), a = 0; a < n.length; a++)
                          ((i = n[a]),
                            u.hasClass(i) ? u.removeClass(i) : u.addClass(i));
                      else
                        (e === void 0 || c === "boolean") &&
                          ((i = at(this)),
                          i && P.set(this, "__className__", i),
                          this.setAttribute &&
                            this.setAttribute(
                              "class",
                              i || e === !1
                                ? ""
                                : P.get(this, "__className__") || "",
                            ));
                    }));
            },
            hasClass: function (e) {
              var t,
                n,
                i = 0;
              for (t = " " + e + " "; (n = this[i++]); )
                if (n.nodeType === 1 && (" " + st(at(n)) + " ").indexOf(t) > -1)
                  return !0;
              return !1;
            },
          });
          var xi = /\r/g;
          (r.fn.extend({
            val: function (e) {
              var t,
                n,
                i,
                a = this[0];
              return arguments.length
                ? ((i = X(e)),
                  this.each(function (u) {
                    var c;
                    this.nodeType === 1 &&
                      (i ? (c = e.call(this, u, r(this).val())) : (c = e),
                      c == null
                        ? (c = "")
                        : typeof c == "number"
                          ? (c += "")
                          : Array.isArray(c) &&
                            (c = r.map(c, function (m) {
                              return m == null ? "" : m + "";
                            })),
                      (t =
                        r.valHooks[this.type] ||
                        r.valHooks[this.nodeName.toLowerCase()]),
                      (!t ||
                        !("set" in t) ||
                        t.set(this, c, "value") === void 0) &&
                        (this.value = c));
                  }))
                : a
                  ? ((t =
                      r.valHooks[a.type] ||
                      r.valHooks[a.nodeName.toLowerCase()]),
                    t && "get" in t && (n = t.get(a, "value")) !== void 0
                      ? n
                      : ((n = a.value),
                        typeof n == "string" ? n.replace(xi, "") : (n ?? "")))
                  : void 0;
            },
          }),
            r.extend({
              valHooks: {
                option: {
                  get: function (e) {
                    var t = r.find.attr(e, "value");
                    return t ?? st(r.text(e));
                  },
                },
                select: {
                  get: function (e) {
                    var t,
                      n,
                      i,
                      a = e.options,
                      u = e.selectedIndex,
                      c = e.type === "select-one",
                      m = c ? null : [],
                      y = c ? u + 1 : a.length;
                    for (u < 0 ? (i = y) : (i = c ? u : 0); i < y; i++)
                      if (
                        ((n = a[i]),
                        (n.selected || i === u) &&
                          !n.disabled &&
                          (!n.parentNode.disabled ||
                            !h(n.parentNode, "optgroup")))
                      ) {
                        if (((t = r(n).val()), c)) return t;
                        m.push(t);
                      }
                    return m;
                  },
                  set: function (e, t) {
                    for (
                      var n, i, a = e.options, u = r.makeArray(t), c = a.length;
                      c--;
                    )
                      ((i = a[c]),
                        (i.selected =
                          r.inArray(r.valHooks.option.get(i), u) > -1) &&
                          (n = !0));
                    return (n || (e.selectedIndex = -1), u);
                  },
                },
              },
            }),
            r.each(["radio", "checkbox"], function () {
              ((r.valHooks[this] = {
                set: function (e, t) {
                  if (Array.isArray(t))
                    return (e.checked = r.inArray(r(e).val(), t) > -1);
                },
              }),
                V.checkOn ||
                  (r.valHooks[this].get = function (e) {
                    return e.getAttribute("value") === null ? "on" : e.value;
                  }));
            }));
          var Dt = B.location,
            zn = { guid: Date.now() },
            tn = /\?/;
          r.parseXML = function (e) {
            var t, n;
            if (!e || typeof e != "string") return null;
            try {
              t = new B.DOMParser().parseFromString(e, "text/xml");
            } catch {}
            return (
              (n = t && t.getElementsByTagName("parsererror")[0]),
              (!t || n) &&
                r.error(
                  "Invalid XML: " +
                    (n
                      ? r.map(n.childNodes, function (i) {
                          return i.textContent;
                        }).join(`
`)
                      : e),
                ),
              t
            );
          };
          var Un = /^(?:focusinfocus|focusoutblur)$/,
            Fn = function (e) {
              e.stopPropagation();
            };
          (r.extend(r.event, {
            trigger: function (e, t, n, i) {
              var a,
                u,
                c,
                m,
                y,
                _,
                A,
                L,
                T = [n || U],
                k = Ae.call(e, "type") ? e.type : e,
                G = Ae.call(e, "namespace") ? e.namespace.split(".") : [];
              if (
                ((u = L = c = n = n || U),
                !(n.nodeType === 3 || n.nodeType === 8) &&
                  !Un.test(k + r.event.triggered) &&
                  (k.indexOf(".") > -1 &&
                    ((G = k.split(".")), (k = G.shift()), G.sort()),
                  (y = k.indexOf(":") < 0 && "on" + k),
                  (e = e[r.expando]
                    ? e
                    : new r.Event(k, typeof e == "object" && e)),
                  (e.isTrigger = i ? 2 : 3),
                  (e.namespace = G.join(".")),
                  (e.rnamespace = e.namespace
                    ? new RegExp(
                        "(^|\\.)" + G.join("\\.(?:.*\\.|)") + "(\\.|$)",
                      )
                    : null),
                  (e.result = void 0),
                  e.target || (e.target = n),
                  (t = t == null ? [e] : r.makeArray(t, [e])),
                  (A = r.event.special[k] || {}),
                  !(!i && A.trigger && A.trigger.apply(n, t) === !1)))
              ) {
                if (!i && !A.noBubble && !Me(n)) {
                  for (
                    m = A.delegateType || k,
                      Un.test(m + k) || (u = u.parentNode);
                    u;
                    u = u.parentNode
                  )
                    (T.push(u), (c = u));
                  c === (n.ownerDocument || U) &&
                    T.push(c.defaultView || c.parentWindow || B);
                }
                for (a = 0; (u = T[a++]) && !e.isPropagationStopped(); )
                  ((L = u),
                    (e.type = a > 1 ? m : A.bindType || k),
                    (_ =
                      (P.get(u, "events") || Object.create(null))[e.type] &&
                      P.get(u, "handle")),
                    _ && _.apply(u, t),
                    (_ = y && u[y]),
                    _ &&
                      _.apply &&
                      te(u) &&
                      ((e.result = _.apply(u, t)),
                      e.result === !1 && e.preventDefault()));
                return (
                  (e.type = k),
                  !i &&
                    !e.isDefaultPrevented() &&
                    (!A._default || A._default.apply(T.pop(), t) === !1) &&
                    te(n) &&
                    y &&
                    X(n[k]) &&
                    !Me(n) &&
                    ((c = n[y]),
                    c && (n[y] = null),
                    (r.event.triggered = k),
                    e.isPropagationStopped() && L.addEventListener(k, Fn),
                    n[k](),
                    e.isPropagationStopped() && L.removeEventListener(k, Fn),
                    (r.event.triggered = void 0),
                    c && (n[y] = c)),
                  e.result
                );
              }
            },
            simulate: function (e, t, n) {
              var i = r.extend(new r.Event(), n, { type: e, isSimulated: !0 });
              r.event.trigger(i, null, t);
            },
          }),
            r.fn.extend({
              trigger: function (e, t) {
                return this.each(function () {
                  r.event.trigger(e, t, this);
                });
              },
              triggerHandler: function (e, t) {
                var n = this[0];
                if (n) return r.event.trigger(e, t, n, !0);
              },
            }));
          var wi = /\[\]$/,
            Wn = /\r?\n/g,
            _i = /^(?:submit|button|image|reset|file)$/i,
            Ci = /^(?:input|select|textarea|keygen)/i;
          function nn(e, t, n, i) {
            var a;
            if (Array.isArray(t))
              r.each(t, function (u, c) {
                n || wi.test(e)
                  ? i(e, c)
                  : nn(
                      e +
                        "[" +
                        (typeof c == "object" && c != null ? u : "") +
                        "]",
                      c,
                      n,
                      i,
                    );
              });
            else if (!n && Ge(t) === "object")
              for (a in t) nn(e + "[" + a + "]", t[a], n, i);
            else i(e, t);
          }
          ((r.param = function (e, t) {
            var n,
              i = [],
              a = function (u, c) {
                var m = X(c) ? c() : c;
                i[i.length] =
                  encodeURIComponent(u) + "=" + encodeURIComponent(m ?? "");
              };
            if (e == null) return "";
            if (Array.isArray(e) || (e.jquery && !r.isPlainObject(e)))
              r.each(e, function () {
                a(this.name, this.value);
              });
            else for (n in e) nn(n, e[n], t, a);
            return i.join("&");
          }),
            r.fn.extend({
              serialize: function () {
                return r.param(this.serializeArray());
              },
              serializeArray: function () {
                return this.map(function () {
                  var e = r.prop(this, "elements");
                  return e ? r.makeArray(e) : this;
                })
                  .filter(function () {
                    var e = this.type;
                    return (
                      this.name &&
                      !r(this).is(":disabled") &&
                      Ci.test(this.nodeName) &&
                      !_i.test(e) &&
                      (this.checked || !St.test(e))
                    );
                  })
                  .map(function (e, t) {
                    var n = r(this).val();
                    return n == null
                      ? null
                      : Array.isArray(n)
                        ? r.map(n, function (i) {
                            return {
                              name: t.name,
                              value: i.replace(
                                Wn,
                                `\r
`,
                              ),
                            };
                          })
                        : {
                            name: t.name,
                            value: n.replace(
                              Wn,
                              `\r
`,
                            ),
                          };
                  })
                  .get();
              },
            }));
          var Ti = /%20/g,
            Si = /#.*$/,
            Ai = /([?&])_=[^&]*/,
            $i = /^(.*?):[ \t]*([^\r\n]*)$/gm,
            Di = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
            Ei = /^(?:GET|HEAD)$/,
            Li = /^\/\//,
            Bn = {},
            rn = {},
            Gn = "*/".concat("*"),
            on = U.createElement("a");
          on.href = Dt.href;
          function Yn(e) {
            return function (t, n) {
              typeof t != "string" && ((n = t), (t = "*"));
              var i,
                a = 0,
                u = t.toLowerCase().match(De) || [];
              if (X(n))
                for (; (i = u[a++]); )
                  i[0] === "+"
                    ? ((i = i.slice(1) || "*"), (e[i] = e[i] || []).unshift(n))
                    : (e[i] = e[i] || []).push(n);
            };
          }
          function Vn(e, t, n, i) {
            var a = {},
              u = e === rn;
            function c(m) {
              var y;
              return (
                (a[m] = !0),
                r.each(e[m] || [], function (_, A) {
                  var L = A(t, n, i);
                  if (typeof L == "string" && !u && !a[L])
                    return (t.dataTypes.unshift(L), c(L), !1);
                  if (u) return !(y = L);
                }),
                y
              );
            }
            return c(t.dataTypes[0]) || (!a["*"] && c("*"));
          }
          function sn(e, t) {
            var n,
              i,
              a = r.ajaxSettings.flatOptions || {};
            for (n in t)
              t[n] !== void 0 && ((a[n] ? e : i || (i = {}))[n] = t[n]);
            return (i && r.extend(!0, e, i), e);
          }
          function Oi(e, t, n) {
            for (
              var i, a, u, c, m = e.contents, y = e.dataTypes;
              y[0] === "*";
            )
              (y.shift(),
                i === void 0 &&
                  (i = e.mimeType || t.getResponseHeader("Content-Type")));
            if (i) {
              for (a in m)
                if (m[a] && m[a].test(i)) {
                  y.unshift(a);
                  break;
                }
            }
            if (y[0] in n) u = y[0];
            else {
              for (a in n) {
                if (!y[0] || e.converters[a + " " + y[0]]) {
                  u = a;
                  break;
                }
                c || (c = a);
              }
              u = u || c;
            }
            if (u) return (u !== y[0] && y.unshift(u), n[u]);
          }
          function ki(e, t, n, i) {
            var a,
              u,
              c,
              m,
              y,
              _ = {},
              A = e.dataTypes.slice();
            if (A[1])
              for (c in e.converters) _[c.toLowerCase()] = e.converters[c];
            for (u = A.shift(); u; )
              if (
                (e.responseFields[u] && (n[e.responseFields[u]] = t),
                !y && i && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
                (y = u),
                (u = A.shift()),
                u)
              ) {
                if (u === "*") u = y;
                else if (y !== "*" && y !== u) {
                  if (((c = _[y + " " + u] || _["* " + u]), !c)) {
                    for (a in _)
                      if (
                        ((m = a.split(" ")),
                        m[1] === u &&
                          ((c = _[y + " " + m[0]] || _["* " + m[0]]), c))
                      ) {
                        c === !0
                          ? (c = _[a])
                          : _[a] !== !0 && ((u = m[0]), A.unshift(m[1]));
                        break;
                      }
                  }
                  if (c !== !0)
                    if (c && e.throws) t = c(t);
                    else
                      try {
                        t = c(t);
                      } catch (L) {
                        return {
                          state: "parsererror",
                          error: c ? L : "No conversion from " + y + " to " + u,
                        };
                      }
                }
              }
            return { state: "success", data: t };
          }
          (r.extend({
            active: 0,
            lastModified: {},
            etag: {},
            ajaxSettings: {
              url: Dt.href,
              type: "GET",
              isLocal: Di.test(Dt.protocol),
              global: !0,
              processData: !0,
              async: !0,
              contentType: "application/x-www-form-urlencoded; charset=UTF-8",
              accepts: {
                "*": Gn,
                text: "text/plain",
                html: "text/html",
                xml: "application/xml, text/xml",
                json: "application/json, text/javascript",
              },
              contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
              responseFields: {
                xml: "responseXML",
                text: "responseText",
                json: "responseJSON",
              },
              converters: {
                "* text": String,
                "text html": !0,
                "text json": JSON.parse,
                "text xml": r.parseXML,
              },
              flatOptions: { url: !0, context: !0 },
            },
            ajaxSetup: function (e, t) {
              return t ? sn(sn(e, r.ajaxSettings), t) : sn(r.ajaxSettings, e);
            },
            ajaxPrefilter: Yn(Bn),
            ajaxTransport: Yn(rn),
            ajax: function (e, t) {
              (typeof e == "object" && ((t = e), (e = void 0)), (t = t || {}));
              var n,
                i,
                a,
                u,
                c,
                m,
                y,
                _,
                A,
                L,
                T = r.ajaxSetup({}, t),
                k = T.context || T,
                G = T.context && (k.nodeType || k.jquery) ? r(k) : r.event,
                ne = r.Deferred(),
                K = r.Callbacks("once memory"),
                ve = T.statusCode || {},
                ye = {},
                ze = {},
                Ue = "canceled",
                ee = {
                  readyState: 0,
                  getResponseHeader: function (ie) {
                    var de;
                    if (y) {
                      if (!u)
                        for (u = {}; (de = $i.exec(a)); )
                          u[de[1].toLowerCase() + " "] = (
                            u[de[1].toLowerCase() + " "] || []
                          ).concat(de[2]);
                      de = u[ie.toLowerCase() + " "];
                    }
                    return de == null ? null : de.join(", ");
                  },
                  getAllResponseHeaders: function () {
                    return y ? a : null;
                  },
                  setRequestHeader: function (ie, de) {
                    return (
                      y == null &&
                        ((ie = ze[ie.toLowerCase()] =
                          ze[ie.toLowerCase()] || ie),
                        (ye[ie] = de)),
                      this
                    );
                  },
                  overrideMimeType: function (ie) {
                    return (y == null && (T.mimeType = ie), this);
                  },
                  statusCode: function (ie) {
                    var de;
                    if (ie)
                      if (y) ee.always(ie[ee.status]);
                      else for (de in ie) ve[de] = [ve[de], ie[de]];
                    return this;
                  },
                  abort: function (ie) {
                    var de = ie || Ue;
                    return (n && n.abort(de), ut(0, de), this);
                  },
                };
              if (
                (ne.promise(ee),
                (T.url = ((e || T.url || Dt.href) + "").replace(
                  Li,
                  Dt.protocol + "//",
                )),
                (T.type = t.method || t.type || T.method || T.type),
                (T.dataTypes = (T.dataType || "*").toLowerCase().match(De) || [
                  "",
                ]),
                T.crossDomain == null)
              ) {
                m = U.createElement("a");
                try {
                  ((m.href = T.url),
                    (m.href = m.href),
                    (T.crossDomain =
                      on.protocol + "//" + on.host !=
                      m.protocol + "//" + m.host));
                } catch {
                  T.crossDomain = !0;
                }
              }
              if (
                (T.data &&
                  T.processData &&
                  typeof T.data != "string" &&
                  (T.data = r.param(T.data, T.traditional)),
                Vn(Bn, T, t, ee),
                y)
              )
                return ee;
              ((_ = r.event && T.global),
                _ && r.active++ === 0 && r.event.trigger("ajaxStart"),
                (T.type = T.type.toUpperCase()),
                (T.hasContent = !Ei.test(T.type)),
                (i = T.url.replace(Si, "")),
                T.hasContent
                  ? T.data &&
                    T.processData &&
                    (T.contentType || "").indexOf(
                      "application/x-www-form-urlencoded",
                    ) === 0 &&
                    (T.data = T.data.replace(Ti, "+"))
                  : ((L = T.url.slice(i.length)),
                    T.data &&
                      (T.processData || typeof T.data == "string") &&
                      ((i += (tn.test(i) ? "&" : "?") + T.data), delete T.data),
                    T.cache === !1 &&
                      ((i = i.replace(Ai, "$1")),
                      (L = (tn.test(i) ? "&" : "?") + "_=" + zn.guid++ + L)),
                    (T.url = i + L)),
                T.ifModified &&
                  (r.lastModified[i] &&
                    ee.setRequestHeader("If-Modified-Since", r.lastModified[i]),
                  r.etag[i] && ee.setRequestHeader("If-None-Match", r.etag[i])),
                ((T.data && T.hasContent && T.contentType !== !1) ||
                  t.contentType) &&
                  ee.setRequestHeader("Content-Type", T.contentType),
                ee.setRequestHeader(
                  "Accept",
                  T.dataTypes[0] && T.accepts[T.dataTypes[0]]
                    ? T.accepts[T.dataTypes[0]] +
                        (T.dataTypes[0] !== "*" ? ", " + Gn + "; q=0.01" : "")
                    : T.accepts["*"],
                ));
              for (A in T.headers) ee.setRequestHeader(A, T.headers[A]);
              if (T.beforeSend && (T.beforeSend.call(k, ee, T) === !1 || y))
                return ee.abort();
              if (
                ((Ue = "abort"),
                K.add(T.complete),
                ee.done(T.success),
                ee.fail(T.error),
                (n = Vn(rn, T, t, ee)),
                !n)
              )
                ut(-1, "No Transport");
              else {
                if (
                  ((ee.readyState = 1), _ && G.trigger("ajaxSend", [ee, T]), y)
                )
                  return ee;
                T.async &&
                  T.timeout > 0 &&
                  (c = B.setTimeout(function () {
                    ee.abort("timeout");
                  }, T.timeout));
                try {
                  ((y = !1), n.send(ye, ut));
                } catch (ie) {
                  if (y) throw ie;
                  ut(-1, ie);
                }
              }
              function ut(ie, de, Lt, un) {
                var Fe,
                  Ot,
                  We,
                  Je,
                  et,
                  Le = de;
                y ||
                  ((y = !0),
                  c && B.clearTimeout(c),
                  (n = void 0),
                  (a = un || ""),
                  (ee.readyState = ie > 0 ? 4 : 0),
                  (Fe = (ie >= 200 && ie < 300) || ie === 304),
                  Lt && (Je = Oi(T, ee, Lt)),
                  !Fe &&
                    r.inArray("script", T.dataTypes) > -1 &&
                    r.inArray("json", T.dataTypes) < 0 &&
                    (T.converters["text script"] = function () {}),
                  (Je = ki(T, Je, ee, Fe)),
                  Fe
                    ? (T.ifModified &&
                        ((et = ee.getResponseHeader("Last-Modified")),
                        et && (r.lastModified[i] = et),
                        (et = ee.getResponseHeader("etag")),
                        et && (r.etag[i] = et)),
                      ie === 204 || T.type === "HEAD"
                        ? (Le = "nocontent")
                        : ie === 304
                          ? (Le = "notmodified")
                          : ((Le = Je.state),
                            (Ot = Je.data),
                            (We = Je.error),
                            (Fe = !We)))
                    : ((We = Le),
                      (ie || !Le) && ((Le = "error"), ie < 0 && (ie = 0))),
                  (ee.status = ie),
                  (ee.statusText = (de || Le) + ""),
                  Fe
                    ? ne.resolveWith(k, [Ot, Le, ee])
                    : ne.rejectWith(k, [ee, Le, We]),
                  ee.statusCode(ve),
                  (ve = void 0),
                  _ &&
                    G.trigger(Fe ? "ajaxSuccess" : "ajaxError", [
                      ee,
                      T,
                      Fe ? Ot : We,
                    ]),
                  K.fireWith(k, [ee, Le]),
                  _ &&
                    (G.trigger("ajaxComplete", [ee, T]),
                    --r.active || r.event.trigger("ajaxStop")));
              }
              return ee;
            },
            getJSON: function (e, t, n) {
              return r.get(e, t, n, "json");
            },
            getScript: function (e, t) {
              return r.get(e, void 0, t, "script");
            },
          }),
            r.each(["get", "post"], function (e, t) {
              r[t] = function (n, i, a, u) {
                return (
                  X(i) && ((u = u || a), (a = i), (i = void 0)),
                  r.ajax(
                    r.extend(
                      { url: n, type: t, dataType: u, data: i, success: a },
                      r.isPlainObject(n) && n,
                    ),
                  )
                );
              };
            }),
            r.ajaxPrefilter(function (e) {
              var t;
              for (t in e.headers)
                t.toLowerCase() === "content-type" &&
                  (e.contentType = e.headers[t] || "");
            }),
            (r._evalUrl = function (e, t, n) {
              return r.ajax({
                url: e,
                type: "GET",
                dataType: "script",
                cache: !0,
                async: !1,
                global: !1,
                converters: { "text script": function () {} },
                dataFilter: function (i) {
                  r.globalEval(i, t, n);
                },
              });
            }),
            r.fn.extend({
              wrapAll: function (e) {
                var t;
                return (
                  this[0] &&
                    (X(e) && (e = e.call(this[0])),
                    (t = r(e, this[0].ownerDocument).eq(0).clone(!0)),
                    this[0].parentNode && t.insertBefore(this[0]),
                    t
                      .map(function () {
                        for (var n = this; n.firstElementChild; )
                          n = n.firstElementChild;
                        return n;
                      })
                      .append(this)),
                  this
                );
              },
              wrapInner: function (e) {
                return X(e)
                  ? this.each(function (t) {
                      r(this).wrapInner(e.call(this, t));
                    })
                  : this.each(function () {
                      var t = r(this),
                        n = t.contents();
                      n.length ? n.wrapAll(e) : t.append(e);
                    });
              },
              wrap: function (e) {
                var t = X(e);
                return this.each(function (n) {
                  r(this).wrapAll(t ? e.call(this, n) : e);
                });
              },
              unwrap: function (e) {
                return (
                  this.parent(e)
                    .not("body")
                    .each(function () {
                      r(this).replaceWith(this.childNodes);
                    }),
                  this
                );
              },
            }),
            (r.expr.pseudos.hidden = function (e) {
              return !r.expr.pseudos.visible(e);
            }),
            (r.expr.pseudos.visible = function (e) {
              return !!(
                e.offsetWidth ||
                e.offsetHeight ||
                e.getClientRects().length
              );
            }),
            (r.ajaxSettings.xhr = function () {
              try {
                return new B.XMLHttpRequest();
              } catch {}
            }));
          var ji = { 0: 200, 1223: 204 },
            Et = r.ajaxSettings.xhr();
          ((V.cors = !!Et && "withCredentials" in Et),
            (V.ajax = Et = !!Et),
            r.ajaxTransport(function (e) {
              var t, n;
              if (V.cors || (Et && !e.crossDomain))
                return {
                  send: function (i, a) {
                    var u,
                      c = e.xhr();
                    if (
                      (c.open(e.type, e.url, e.async, e.username, e.password),
                      e.xhrFields)
                    )
                      for (u in e.xhrFields) c[u] = e.xhrFields[u];
                    (e.mimeType &&
                      c.overrideMimeType &&
                      c.overrideMimeType(e.mimeType),
                      !e.crossDomain &&
                        !i["X-Requested-With"] &&
                        (i["X-Requested-With"] = "XMLHttpRequest"));
                    for (u in i) c.setRequestHeader(u, i[u]);
                    ((t = function (m) {
                      return function () {
                        t &&
                          ((t =
                            n =
                            c.onload =
                            c.onerror =
                            c.onabort =
                            c.ontimeout =
                            c.onreadystatechange =
                              null),
                          m === "abort"
                            ? c.abort()
                            : m === "error"
                              ? typeof c.status != "number"
                                ? a(0, "error")
                                : a(c.status, c.statusText)
                              : a(
                                  ji[c.status] || c.status,
                                  c.statusText,
                                  (c.responseType || "text") !== "text" ||
                                    typeof c.responseText != "string"
                                    ? { binary: c.response }
                                    : { text: c.responseText },
                                  c.getAllResponseHeaders(),
                                ));
                      };
                    }),
                      (c.onload = t()),
                      (n = c.onerror = c.ontimeout = t("error")),
                      c.onabort !== void 0
                        ? (c.onabort = n)
                        : (c.onreadystatechange = function () {
                            c.readyState === 4 &&
                              B.setTimeout(function () {
                                t && n();
                              });
                          }),
                      (t = t("abort")));
                    try {
                      c.send((e.hasContent && e.data) || null);
                    } catch (m) {
                      if (t) throw m;
                    }
                  },
                  abort: function () {
                    t && t();
                  },
                };
            }),
            r.ajaxPrefilter(function (e) {
              e.crossDomain && (e.contents.script = !1);
            }),
            r.ajaxSetup({
              accepts: {
                script:
                  "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
              },
              contents: { script: /\b(?:java|ecma)script\b/ },
              converters: {
                "text script": function (e) {
                  return (r.globalEval(e), e);
                },
              },
            }),
            r.ajaxPrefilter("script", function (e) {
              (e.cache === void 0 && (e.cache = !1),
                e.crossDomain && (e.type = "GET"));
            }),
            r.ajaxTransport("script", function (e) {
              if (e.crossDomain || e.scriptAttrs) {
                var t, n;
                return {
                  send: function (i, a) {
                    ((t = r("<script>")
                      .attr(e.scriptAttrs || {})
                      .prop({ charset: e.scriptCharset, src: e.url })
                      .on(
                        "load error",
                        (n = function (u) {
                          (t.remove(),
                            (n = null),
                            u && a(u.type === "error" ? 404 : 200, u.type));
                        }),
                      )),
                      U.head.appendChild(t[0]));
                  },
                  abort: function () {
                    n && n();
                  },
                };
              }
            }));
          var Xn = [],
            an = /(=)\?(?=&|$)|\?\?/;
          (r.ajaxSetup({
            jsonp: "callback",
            jsonpCallback: function () {
              var e = Xn.pop() || r.expando + "_" + zn.guid++;
              return ((this[e] = !0), e);
            },
          }),
            r.ajaxPrefilter("json jsonp", function (e, t, n) {
              var i,
                a,
                u,
                c =
                  e.jsonp !== !1 &&
                  (an.test(e.url)
                    ? "url"
                    : typeof e.data == "string" &&
                      (e.contentType || "").indexOf(
                        "application/x-www-form-urlencoded",
                      ) === 0 &&
                      an.test(e.data) &&
                      "data");
              if (c || e.dataTypes[0] === "jsonp")
                return (
                  (i = e.jsonpCallback =
                    X(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback),
                  c
                    ? (e[c] = e[c].replace(an, "$1" + i))
                    : e.jsonp !== !1 &&
                      (e.url +=
                        (tn.test(e.url) ? "&" : "?") + e.jsonp + "=" + i),
                  (e.converters["script json"] = function () {
                    return (u || r.error(i + " was not called"), u[0]);
                  }),
                  (e.dataTypes[0] = "json"),
                  (a = B[i]),
                  (B[i] = function () {
                    u = arguments;
                  }),
                  n.always(function () {
                    (a === void 0 ? r(B).removeProp(i) : (B[i] = a),
                      e[i] && ((e.jsonpCallback = t.jsonpCallback), Xn.push(i)),
                      u && X(a) && a(u[0]),
                      (u = a = void 0));
                  }),
                  "script"
                );
            }),
            (V.createHTMLDocument = (function () {
              var e = U.implementation.createHTMLDocument("").body;
              return (
                (e.innerHTML = "<form></form><form></form>"),
                e.childNodes.length === 2
              );
            })()),
            (r.parseHTML = function (e, t, n) {
              if (typeof e != "string") return [];
              typeof t == "boolean" && ((n = t), (t = !1));
              var i, a, u;
              return (
                t ||
                  (V.createHTMLDocument
                    ? ((t = U.implementation.createHTMLDocument("")),
                      (i = t.createElement("base")),
                      (i.href = U.location.href),
                      t.head.appendChild(i))
                    : (t = U)),
                (a = R.exec(e)),
                (u = !n && []),
                a
                  ? [t.createElement(a[1])]
                  : ((a = Sn([e], t, u)),
                    u && u.length && r(u).remove(),
                    r.merge([], a.childNodes))
              );
            }),
            (r.fn.load = function (e, t, n) {
              var i,
                a,
                u,
                c = this,
                m = e.indexOf(" ");
              return (
                m > -1 && ((i = st(e.slice(m))), (e = e.slice(0, m))),
                X(t)
                  ? ((n = t), (t = void 0))
                  : t && typeof t == "object" && (a = "POST"),
                c.length > 0 &&
                  r
                    .ajax({
                      url: e,
                      type: a || "GET",
                      dataType: "html",
                      data: t,
                    })
                    .done(function (y) {
                      ((u = arguments),
                        c.html(
                          i ? r("<div>").append(r.parseHTML(y)).find(i) : y,
                        ));
                    })
                    .always(
                      n &&
                        function (y, _) {
                          c.each(function () {
                            n.apply(this, u || [y.responseText, _, y]);
                          });
                        },
                    ),
                this
              );
            }),
            (r.expr.pseudos.animated = function (e) {
              return r.grep(r.timers, function (t) {
                return e === t.elem;
              }).length;
            }),
            (r.offset = {
              setOffset: function (e, t, n) {
                var i,
                  a,
                  u,
                  c,
                  m,
                  y,
                  _,
                  A = r.css(e, "position"),
                  L = r(e),
                  T = {};
                (A === "static" && (e.style.position = "relative"),
                  (m = L.offset()),
                  (u = r.css(e, "top")),
                  (y = r.css(e, "left")),
                  (_ =
                    (A === "absolute" || A === "fixed") &&
                    (u + y).indexOf("auto") > -1),
                  _
                    ? ((i = L.position()), (c = i.top), (a = i.left))
                    : ((c = parseFloat(u) || 0), (a = parseFloat(y) || 0)),
                  X(t) && (t = t.call(e, n, r.extend({}, m))),
                  t.top != null && (T.top = t.top - m.top + c),
                  t.left != null && (T.left = t.left - m.left + a),
                  "using" in t ? t.using.call(e, T) : L.css(T));
              },
            }),
            r.fn.extend({
              offset: function (e) {
                if (arguments.length)
                  return e === void 0
                    ? this
                    : this.each(function (a) {
                        r.offset.setOffset(this, e, a);
                      });
                var t,
                  n,
                  i = this[0];
                if (i)
                  return i.getClientRects().length
                    ? ((t = i.getBoundingClientRect()),
                      (n = i.ownerDocument.defaultView),
                      {
                        top: t.top + n.pageYOffset,
                        left: t.left + n.pageXOffset,
                      })
                    : { top: 0, left: 0 };
              },
              position: function () {
                if (this[0]) {
                  var e,
                    t,
                    n,
                    i = this[0],
                    a = { top: 0, left: 0 };
                  if (r.css(i, "position") === "fixed")
                    t = i.getBoundingClientRect();
                  else {
                    for (
                      t = this.offset(),
                        n = i.ownerDocument,
                        e = i.offsetParent || n.documentElement;
                      e &&
                      (e === n.body || e === n.documentElement) &&
                      r.css(e, "position") === "static";
                    )
                      e = e.parentNode;
                    e &&
                      e !== i &&
                      e.nodeType === 1 &&
                      ((a = r(e).offset()),
                      (a.top += r.css(e, "borderTopWidth", !0)),
                      (a.left += r.css(e, "borderLeftWidth", !0)));
                  }
                  return {
                    top: t.top - a.top - r.css(i, "marginTop", !0),
                    left: t.left - a.left - r.css(i, "marginLeft", !0),
                  };
                }
              },
              offsetParent: function () {
                return this.map(function () {
                  for (
                    var e = this.offsetParent;
                    e && r.css(e, "position") === "static";
                  )
                    e = e.offsetParent;
                  return e || ot;
                });
              },
            }),
            r.each(
              { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" },
              function (e, t) {
                var n = t === "pageYOffset";
                r.fn[e] = function (i) {
                  return Pe(
                    this,
                    function (a, u, c) {
                      var m;
                      if (
                        (Me(a)
                          ? (m = a)
                          : a.nodeType === 9 && (m = a.defaultView),
                        c === void 0)
                      )
                        return m ? m[t] : a[u];
                      m
                        ? m.scrollTo(
                            n ? m.pageXOffset : c,
                            n ? c : m.pageYOffset,
                          )
                        : (a[u] = c);
                    },
                    e,
                    i,
                    arguments.length,
                  );
                };
              },
            ),
            r.each(["top", "left"], function (e, t) {
              r.cssHooks[t] = On(V.pixelPosition, function (n, i) {
                if (i)
                  return (
                    (i = At(n, t)),
                    Xt.test(i) ? r(n).position()[t] + "px" : i
                  );
              });
            }),
            r.each({ Height: "height", Width: "width" }, function (e, t) {
              r.each(
                { padding: "inner" + e, content: t, "": "outer" + e },
                function (n, i) {
                  r.fn[i] = function (a, u) {
                    var c = arguments.length && (n || typeof a != "boolean"),
                      m = n || (a === !0 || u === !0 ? "margin" : "border");
                    return Pe(
                      this,
                      function (y, _, A) {
                        var L;
                        return Me(y)
                          ? i.indexOf("outer") === 0
                            ? y["inner" + e]
                            : y.document.documentElement["client" + e]
                          : y.nodeType === 9
                            ? ((L = y.documentElement),
                              Math.max(
                                y.body["scroll" + e],
                                L["scroll" + e],
                                y.body["offset" + e],
                                L["offset" + e],
                                L["client" + e],
                              ))
                            : A === void 0
                              ? r.css(y, _, m)
                              : r.style(y, _, A, m);
                      },
                      t,
                      c ? a : void 0,
                      c,
                    );
                  };
                },
              );
            }),
            r.each(
              [
                "ajaxStart",
                "ajaxStop",
                "ajaxComplete",
                "ajaxError",
                "ajaxSuccess",
                "ajaxSend",
              ],
              function (e, t) {
                r.fn[t] = function (n) {
                  return this.on(t, n);
                };
              },
            ),
            r.fn.extend({
              bind: function (e, t, n) {
                return this.on(e, null, t, n);
              },
              unbind: function (e, t) {
                return this.off(e, null, t);
              },
              delegate: function (e, t, n, i) {
                return this.on(t, e, n, i);
              },
              undelegate: function (e, t, n) {
                return arguments.length === 1
                  ? this.off(e, "**")
                  : this.off(t, e || "**", n);
              },
              hover: function (e, t) {
                return this.on("mouseenter", e).on("mouseleave", t || e);
              },
            }),
            r.each(
              "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
                " ",
              ),
              function (e, t) {
                r.fn[t] = function (n, i) {
                  return arguments.length > 0
                    ? this.on(t, null, n, i)
                    : this.trigger(t);
                };
              },
            ));
          var qi = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
          ((r.proxy = function (e, t) {
            var n, i, a;
            if (
              (typeof t == "string" && ((n = e[t]), (t = e), (e = n)), !!X(e))
            )
              return (
                (i = pe.call(arguments, 2)),
                (a = function () {
                  return e.apply(t || this, i.concat(pe.call(arguments)));
                }),
                (a.guid = e.guid = e.guid || r.guid++),
                a
              );
          }),
            (r.holdReady = function (e) {
              e ? r.readyWait++ : r.ready(!0);
            }),
            (r.isArray = Array.isArray),
            (r.parseJSON = JSON.parse),
            (r.nodeName = h),
            (r.isFunction = X),
            (r.isWindow = Me),
            (r.camelCase = re),
            (r.type = Ge),
            (r.now = Date.now),
            (r.isNumeric = function (e) {
              var t = r.type(e);
              return (
                (t === "number" || t === "string") && !isNaN(e - parseFloat(e))
              );
            }),
            (r.trim = function (e) {
              return e == null ? "" : (e + "").replace(qi, "$1");
            }));
          var Ni = B.jQuery,
            Pi = B.$;
          return (
            (r.noConflict = function (e) {
              return (
                B.$ === r && (B.$ = Pi),
                e && B.jQuery === r && (B.jQuery = Ni),
                r
              );
            }),
            typeof xe > "u" && (B.jQuery = B.$ = r),
            r
          );
        });
      })(gn)),
    gn.exports
  );
}
var Gi = vn();
const yn = Bi(Gi);
var Yi = { exports: {} };
/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */ (function (
  be,
  B,
) {
  (function (xe) {
    be.exports
      ? (be.exports = function (ce, ke) {
          return (
            ke === void 0 && (ke = typeof window < "u" ? vn() : vn()(ce)),
            xe(ke),
            ke
          );
        })
      : xe(jQuery);
  })(function (xe) {
    var ce,
      ke,
      pe,
      nt,
      je,
      Se,
      qe,
      ge,
      Ae,
      $e,
      ct,
      V,
      X,
      Me,
      U,
      U =
        (((M =
          xe && xe.fn && xe.fn.select2 && xe.fn.select2.amd
            ? xe.fn.select2.amd
            : M) &&
          M.requirejs) ||
          (M ? (ke = M) : (M = {}),
          (ge = {}),
          (Ae = {}),
          ($e = {}),
          (ct = {}),
          (V = Object.prototype.hasOwnProperty),
          (X = [].slice),
          (Me = /\.js$/),
          (Se = function (h, f) {
            var p,
              l,
              s = _t(h),
              o = s[0],
              f = f[1];
            return (
              (h = s[1]),
              o && (p = rt((o = it(o, f)))),
              o
                ? (h =
                    p && p.normalize
                      ? p.normalize(
                          h,
                          ((l = f),
                          function (d) {
                            return it(d, l);
                          }),
                        )
                      : it(h, f))
                : ((o = (s = _t((h = it(h, f))))[0]),
                  (h = s[1]),
                  o && (p = rt(o))),
              { f: o ? o + "!" + h : h, n: h, pr: o, p }
            );
          }),
          (qe = {
            require: function (h) {
              return Ge(h);
            },
            exports: function (h) {
              var v = ge[h];
              return v !== void 0 ? v : (ge[h] = {});
            },
            module: function (h) {
              return {
                id: h,
                uri: "",
                exports: ge[h],
                config:
                  ((v = h),
                  function () {
                    return ($e && $e.config && $e.config[v]) || {};
                  }),
              };
              var v;
            },
          }),
          (nt = function (h, v, p, l) {
            var s,
              o,
              f,
              d,
              x,
              w = [],
              D = typeof p,
              q = r((l = l || h));
            if (D == "undefined" || D == "function") {
              for (
                v =
                  !v.length && p.length ? ["require", "exports", "module"] : v,
                  d = 0;
                d < v.length;
                d += 1
              )
                if ((o = (f = Se(v[d], q)).f) === "require")
                  w[d] = qe.require(h);
                else if (o === "exports") ((w[d] = qe.exports(h)), (x = !0));
                else if (o === "module") s = w[d] = qe.module(h);
                else if (Re(ge, o) || Re(Ae, o) || Re(ct, o)) w[d] = rt(o);
                else {
                  if (!f.p) throw new Error(h + " missing " + o);
                  (f.p.load(
                    f.n,
                    Ge(l, !0),
                    (function (j) {
                      return function (R) {
                        ge[j] = R;
                      };
                    })(o),
                    {},
                  ),
                    (w[d] = ge[o]));
                }
              ((D = p ? p.apply(ge[h], w) : void 0),
                h &&
                  (s && s.exports !== pe && s.exports !== ge[h]
                    ? (ge[h] = s.exports)
                    : (D === pe && x) || (ge[h] = D)));
            } else h && (ge[h] = p);
          }),
          (ce =
            ke =
            je =
              function (h, v, p, l, s) {
                if (typeof h == "string")
                  return qe[h] ? qe[h](v) : rt(Se(h, r(v)).f);
                if (!h.splice) {
                  if ((($e = h).deps && je($e.deps, $e.callback), !v)) return;
                  v.splice ? ((h = v), (v = p), (p = null)) : (h = pe);
                }
                return (
                  (v = v || function () {}),
                  typeof p == "function" && ((p = l), (l = s)),
                  l
                    ? nt(pe, h, v, p)
                    : setTimeout(function () {
                        nt(pe, h, v, p);
                      }, 4),
                  je
                );
              }),
          (je.config = function (h) {
            return je(h);
          }),
          (ce._defined = ge),
          ((U = function (h, v, p) {
            if (typeof h != "string")
              throw new Error(
                "See almond README: incorrect module build, no module name",
              );
            (v.splice || ((p = v), (v = [])),
              Re(ge, h) || Re(Ae, h) || (Ae[h] = [h, v, p]));
          }).amd = { jQuery: !0 }),
          (M.requirejs = ce),
          (M.require = ke),
          (M.define = U)),
        M.define("almond", function () {}),
        M.define("jquery", [], function () {
          var h = xe || $;
          return (
            h == null &&
              console &&
              console.error &&
              console.error(
                "Select2: An instance of jQuery or a jQuery-compatible library was not found. Make sure that you are including jQuery before Select2 on your web page.",
              ),
            h
          );
        }),
        M.define("select2/utils", ["jquery"], function (h) {
          var v = {};
          function p(o) {
            var f,
              d = o.prototype,
              x = [];
            for (f in d)
              typeof d[f] == "function" && f !== "constructor" && x.push(f);
            return x;
          }
          ((v.Extend = function (o, f) {
            var d,
              x = {}.hasOwnProperty;
            function w() {
              this.constructor = o;
            }
            for (d in f) x.call(f, d) && (o[d] = f[d]);
            return (
              (w.prototype = f.prototype),
              (o.prototype = new w()),
              (o.__super__ = f.prototype),
              o
            );
          }),
            (v.Decorate = function (o, f) {
              var d = p(f),
                x = p(o);
              function w() {
                var ue = Array.prototype.unshift,
                  he = f.prototype.constructor.length,
                  le = o.prototype.constructor;
                (0 < he &&
                  (ue.call(arguments, o.prototype.constructor),
                  (le = f.prototype.constructor)),
                  le.apply(this, arguments));
              }
              ((f.displayName = o.displayName),
                (w.prototype = new (function () {
                  this.constructor = w;
                })()));
              for (var D = 0; D < x.length; D++) {
                var q = x[D];
                w.prototype[q] = o.prototype[q];
              }
              for (var j = 0; j < d.length; j++) {
                var R = d[j];
                w.prototype[R] = (function (ue) {
                  var he = function () {};
                  ue in w.prototype && (he = w.prototype[ue]);
                  var le = f.prototype[ue];
                  return function () {
                    return (
                      Array.prototype.unshift.call(arguments, he),
                      le.apply(this, arguments)
                    );
                  };
                })(R);
              }
              return w;
            }));
          function l() {
            this.listeners = {};
          }
          ((l.prototype.on = function (o, f) {
            ((this.listeners = this.listeners || {}),
              o in this.listeners
                ? this.listeners[o].push(f)
                : (this.listeners[o] = [f]));
          }),
            (l.prototype.trigger = function (o) {
              var f = Array.prototype.slice,
                d = f.call(arguments, 1);
              ((this.listeners = this.listeners || {}),
                (d = d ?? []).length === 0 && d.push({}),
                (d[0]._type = o) in this.listeners &&
                  this.invoke(this.listeners[o], f.call(arguments, 1)),
                "*" in this.listeners &&
                  this.invoke(this.listeners["*"], arguments));
            }),
            (l.prototype.invoke = function (o, f) {
              for (var d = 0, x = o.length; d < x; d++) o[d].apply(this, f);
            }),
            (v.Observable = l),
            (v.generateChars = function (o) {
              for (var f = "", d = 0; d < o; d++)
                f += Math.floor(36 * Math.random()).toString(36);
              return f;
            }),
            (v.bind = function (o, f) {
              return function () {
                o.apply(f, arguments);
              };
            }),
            (v._convertData = function (o) {
              for (var f in o) {
                var d = f.split("-"),
                  x = o;
                if (d.length !== 1) {
                  for (var w = 0; w < d.length; w++) {
                    var D = d[w];
                    ((D = D.substring(0, 1).toLowerCase() + D.substring(1)) in
                      x || (x[D] = {}),
                      w == d.length - 1 && (x[D] = o[f]),
                      (x = x[D]));
                  }
                  delete o[f];
                }
              }
              return o;
            }),
            (v.hasScroll = function (o, f) {
              var d = h(f),
                x = f.style.overflowX,
                w = f.style.overflowY;
              return (
                (x !== w || (w !== "hidden" && w !== "visible")) &&
                (x === "scroll" ||
                  w === "scroll" ||
                  d.innerHeight() < f.scrollHeight ||
                  d.innerWidth() < f.scrollWidth)
              );
            }),
            (v.escapeMarkup = function (o) {
              var f = {
                "\\": "&#92;",
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
                "/": "&#47;",
              };
              return typeof o != "string"
                ? o
                : String(o).replace(/[&<>"'\/\\]/g, function (d) {
                    return f[d];
                  });
            }),
            (v.__cache = {}));
          var s = 0;
          return (
            (v.GetUniqueElementId = function (o) {
              var f = o.getAttribute("data-select2-id");
              return (
                f != null ||
                  ((f = o.id
                    ? "select2-data-" + o.id
                    : "select2-data-" +
                      (++s).toString() +
                      "-" +
                      v.generateChars(4)),
                  o.setAttribute("data-select2-id", f)),
                f
              );
            }),
            (v.StoreData = function (o, f, d) {
              ((o = v.GetUniqueElementId(o)),
                v.__cache[o] || (v.__cache[o] = {}),
                (v.__cache[o][f] = d));
            }),
            (v.GetData = function (o, f) {
              var d = v.GetUniqueElementId(o);
              return f
                ? v.__cache[d] && v.__cache[d][f] != null
                  ? v.__cache[d][f]
                  : h(o).data(f)
                : v.__cache[d];
            }),
            (v.RemoveData = function (o) {
              var f = v.GetUniqueElementId(o);
              (v.__cache[f] != null && delete v.__cache[f],
                o.removeAttribute("data-select2-id"));
            }),
            (v.copyNonInternalCssClasses = function (o, x) {
              var d = (d = o.getAttribute("class").trim().split(/\s+/)).filter(
                  function (w) {
                    return w.indexOf("select2-") === 0;
                  },
                ),
                x = (x = x.getAttribute("class").trim().split(/\s+/)).filter(
                  function (w) {
                    return w.indexOf("select2-") !== 0;
                  },
                ),
                x = d.concat(x);
              o.setAttribute("class", x.join(" "));
            }),
            v
          );
        }),
        M.define("select2/results", ["jquery", "./utils"], function (h, v) {
          function p(l, s, o) {
            ((this.$element = l),
              (this.data = o),
              (this.options = s),
              p.__super__.constructor.call(this));
          }
          return (
            v.Extend(p, v.Observable),
            (p.prototype.render = function () {
              var l = h(
                '<ul class="select2-results__options" role="listbox"></ul>',
              );
              return (
                this.options.get("multiple") &&
                  l.attr("aria-multiselectable", "true"),
                (this.$results = l)
              );
            }),
            (p.prototype.clear = function () {
              this.$results.empty();
            }),
            (p.prototype.displayMessage = function (l) {
              var s = this.options.get("escapeMarkup");
              (this.clear(), this.hideLoading());
              var o = h(
                  '<li role="alert" aria-live="assertive" class="select2-results__option"></li>',
                ),
                f = this.options.get("translations").get(l.message);
              (o.append(s(f(l.args))),
                (o[0].className += " select2-results__message"),
                this.$results.append(o));
            }),
            (p.prototype.hideMessages = function () {
              this.$results.find(".select2-results__message").remove();
            }),
            (p.prototype.append = function (l) {
              this.hideLoading();
              var s = [];
              if (l.results != null && l.results.length !== 0) {
                l.results = this.sort(l.results);
                for (var o = 0; o < l.results.length; o++) {
                  var f = l.results[o],
                    f = this.option(f);
                  s.push(f);
                }
                this.$results.append(s);
              } else
                this.$results.children().length === 0 &&
                  this.trigger("results:message", { message: "noResults" });
            }),
            (p.prototype.position = function (l, s) {
              s.find(".select2-results").append(l);
            }),
            (p.prototype.sort = function (l) {
              return this.options.get("sorter")(l);
            }),
            (p.prototype.highlightFirstItem = function () {
              var l = this.$results.find(
                  ".select2-results__option--selectable",
                ),
                s = l.filter(".select2-results__option--selected");
              ((0 < s.length ? s : l).first().trigger("mouseenter"),
                this.ensureHighlightVisible());
            }),
            (p.prototype.setClasses = function () {
              var l = this;
              this.data.current(function (s) {
                var o = s.map(function (f) {
                  return f.id.toString();
                });
                l.$results
                  .find(".select2-results__option--selectable")
                  .each(function () {
                    var f = h(this),
                      d = v.GetData(this, "data"),
                      x = "" + d.id;
                    (d.element != null && d.element.selected) ||
                    (d.element == null && -1 < o.indexOf(x))
                      ? (this.classList.add(
                          "select2-results__option--selected",
                        ),
                        f.attr("aria-selected", "true"))
                      : (this.classList.remove(
                          "select2-results__option--selected",
                        ),
                        f.attr("aria-selected", "false"));
                  });
              });
            }),
            (p.prototype.showLoading = function (l) {
              (this.hideLoading(),
                (l = {
                  disabled: !0,
                  loading: !0,
                  text: this.options.get("translations").get("searching")(l),
                }),
                (l = this.option(l)),
                (l.className += " loading-results"),
                this.$results.prepend(l));
            }),
            (p.prototype.hideLoading = function () {
              this.$results.find(".loading-results").remove();
            }),
            (p.prototype.option = function (l) {
              var s = document.createElement("li");
              (s.classList.add("select2-results__option"),
                s.classList.add("select2-results__option--selectable"));
              var o,
                f = { role: "option" },
                d =
                  window.Element.prototype.matches ||
                  window.Element.prototype.msMatchesSelector ||
                  window.Element.prototype.webkitMatchesSelector;
              for (o in (((l.element != null &&
                d.call(l.element, ":disabled")) ||
                (l.element == null && l.disabled)) &&
                ((f["aria-disabled"] = "true"),
                s.classList.remove("select2-results__option--selectable"),
                s.classList.add("select2-results__option--disabled")),
              l.id == null &&
                s.classList.remove("select2-results__option--selectable"),
              l._resultId != null && (s.id = l._resultId),
              l.title && (s.title = l.title),
              l.children &&
                ((f.role = "group"),
                (f["aria-label"] = l.text),
                s.classList.remove("select2-results__option--selectable"),
                s.classList.add("select2-results__option--group")),
              f)) {
                var x = f[o];
                s.setAttribute(o, x);
              }
              if (l.children) {
                var w = h(s),
                  D = document.createElement("strong");
                ((D.className = "select2-results__group"), this.template(l, D));
                for (var q = [], j = 0; j < l.children.length; j++) {
                  var R = l.children[j],
                    R = this.option(R);
                  q.push(R);
                }
                ((d = h("<ul></ul>", {
                  class:
                    "select2-results__options select2-results__options--nested",
                  role: "none",
                })),
                  d.append(q),
                  w.append(D),
                  w.append(d));
              } else this.template(l, s);
              return (v.StoreData(s, "data", l), s);
            }),
            (p.prototype.bind = function (l, s) {
              var o = this,
                f = l.id + "-results";
              (this.$results.attr("id", f),
                l.on("results:all", function (d) {
                  (o.clear(),
                    o.append(d.data),
                    l.isOpen() && (o.setClasses(), o.highlightFirstItem()));
                }),
                l.on("results:append", function (d) {
                  (o.append(d.data), l.isOpen() && o.setClasses());
                }),
                l.on("query", function (d) {
                  (o.hideMessages(), o.showLoading(d));
                }),
                l.on("select", function () {
                  l.isOpen() &&
                    (o.setClasses(),
                    o.options.get("scrollAfterSelect") &&
                      o.highlightFirstItem());
                }),
                l.on("unselect", function () {
                  l.isOpen() &&
                    (o.setClasses(),
                    o.options.get("scrollAfterSelect") &&
                      o.highlightFirstItem());
                }),
                l.on("open", function () {
                  (o.$results.attr("aria-expanded", "true"),
                    o.$results.attr("aria-hidden", "false"),
                    o.setClasses(),
                    o.ensureHighlightVisible());
                }),
                l.on("close", function () {
                  (o.$results.attr("aria-expanded", "false"),
                    o.$results.attr("aria-hidden", "true"),
                    o.$results.removeAttr("aria-activedescendant"));
                }),
                l.on("results:toggle", function () {
                  var d = o.getHighlightedResults();
                  d.length !== 0 && d.trigger("mouseup");
                }),
                l.on("results:select", function () {
                  var d,
                    x = o.getHighlightedResults();
                  x.length !== 0 &&
                    ((d = v.GetData(x[0], "data")),
                    x.hasClass("select2-results__option--selected")
                      ? o.trigger("close", {})
                      : o.trigger("select", { data: d }));
                }),
                l.on("results:previous", function () {
                  var d,
                    x = o.getHighlightedResults(),
                    w = o.$results.find(".select2-results__option--selectable"),
                    D = w.index(x);
                  D <= 0 ||
                    ((d = D - 1),
                    x.length === 0 && (d = 0),
                    (D = w.eq(d)).trigger("mouseenter"),
                    (x = o.$results.offset().top),
                    (w = D.offset().top),
                    (D = o.$results.scrollTop() + (w - x)),
                    d === 0
                      ? o.$results.scrollTop(0)
                      : w - x < 0 && o.$results.scrollTop(D));
                }),
                l.on("results:next", function () {
                  var d,
                    x = o.getHighlightedResults(),
                    w = o.$results.find(".select2-results__option--selectable"),
                    D = w.index(x) + 1;
                  D >= w.length ||
                    ((d = w.eq(D)).trigger("mouseenter"),
                    (x = o.$results.offset().top + o.$results.outerHeight(!1)),
                    (w = d.offset().top + d.outerHeight(!1)),
                    (d = o.$results.scrollTop() + w - x),
                    D === 0
                      ? o.$results.scrollTop(0)
                      : x < w && o.$results.scrollTop(d));
                }),
                l.on("results:focus", function (d) {
                  (d.element[0].classList.add(
                    "select2-results__option--highlighted",
                  ),
                    d.element[0].setAttribute("aria-selected", "true"));
                }),
                l.on("results:message", function (d) {
                  o.displayMessage(d);
                }),
                h.fn.mousewheel &&
                  this.$results.on("mousewheel", function (d) {
                    var x = o.$results.scrollTop(),
                      w = o.$results.get(0).scrollHeight - x + d.deltaY,
                      x = 0 < d.deltaY && x - d.deltaY <= 0,
                      w = d.deltaY < 0 && w <= o.$results.height();
                    x
                      ? (o.$results.scrollTop(0),
                        d.preventDefault(),
                        d.stopPropagation())
                      : w &&
                        (o.$results.scrollTop(
                          o.$results.get(0).scrollHeight - o.$results.height(),
                        ),
                        d.preventDefault(),
                        d.stopPropagation());
                  }),
                this.$results.on(
                  "mouseup",
                  ".select2-results__option--selectable",
                  function (d) {
                    var x = h(this),
                      w = v.GetData(this, "data");
                    x.hasClass("select2-results__option--selected")
                      ? o.options.get("multiple")
                        ? o.trigger("unselect", { originalEvent: d, data: w })
                        : o.trigger("close", {})
                      : o.trigger("select", { originalEvent: d, data: w });
                  },
                ),
                this.$results.on(
                  "mouseenter",
                  ".select2-results__option--selectable",
                  function (d) {
                    var x = v.GetData(this, "data");
                    (o
                      .getHighlightedResults()
                      .removeClass("select2-results__option--highlighted")
                      .attr("aria-selected", "false"),
                      o.trigger("results:focus", {
                        data: x,
                        element: h(this),
                      }));
                  },
                ));
            }),
            (p.prototype.getHighlightedResults = function () {
              return this.$results.find(
                ".select2-results__option--highlighted",
              );
            }),
            (p.prototype.destroy = function () {
              this.$results.remove();
            }),
            (p.prototype.ensureHighlightVisible = function () {
              var l,
                s,
                o,
                f,
                d = this.getHighlightedResults();
              d.length !== 0 &&
                ((l = this.$results
                  .find(".select2-results__option--selectable")
                  .index(d)),
                (f = this.$results.offset().top),
                (s = d.offset().top),
                (o = this.$results.scrollTop() + (s - f)),
                (f = s - f),
                (o -= 2 * d.outerHeight(!1)),
                l <= 2
                  ? this.$results.scrollTop(0)
                  : (f > this.$results.outerHeight() || f < 0) &&
                    this.$results.scrollTop(o));
            }),
            (p.prototype.template = function (d, s) {
              var o = this.options.get("templateResult"),
                f = this.options.get("escapeMarkup"),
                d = o(d, s);
              d == null
                ? (s.style.display = "none")
                : typeof d == "string"
                  ? (s.innerHTML = f(d))
                  : h(s).append(d);
            }),
            p
          );
        }),
        M.define("select2/keys", [], function () {
          return {
            BACKSPACE: 8,
            TAB: 9,
            ENTER: 13,
            SHIFT: 16,
            CTRL: 17,
            ALT: 18,
            ESC: 27,
            SPACE: 32,
            PAGE_UP: 33,
            PAGE_DOWN: 34,
            END: 35,
            HOME: 36,
            LEFT: 37,
            UP: 38,
            RIGHT: 39,
            DOWN: 40,
            DELETE: 46,
          };
        }),
        M.define(
          "select2/selection/base",
          ["jquery", "../utils", "../keys"],
          function (h, v, p) {
            function l(s, o) {
              ((this.$element = s),
                (this.options = o),
                l.__super__.constructor.call(this));
            }
            return (
              v.Extend(l, v.Observable),
              (l.prototype.render = function () {
                var s = h(
                  '<span class="select2-selection" role="combobox"  aria-haspopup="true" aria-expanded="false"></span>',
                );
                return (
                  (this._tabindex = 0),
                  v.GetData(this.$element[0], "old-tabindex") != null
                    ? (this._tabindex = v.GetData(
                        this.$element[0],
                        "old-tabindex",
                      ))
                    : this.$element.attr("tabindex") != null &&
                      (this._tabindex = this.$element.attr("tabindex")),
                  s.attr("title", this.$element.attr("title")),
                  s.attr("tabindex", this._tabindex),
                  s.attr("aria-disabled", "false"),
                  (this.$selection = s)
                );
              }),
              (l.prototype.bind = function (s, o) {
                var f = this,
                  d = s.id + "-results";
                ((this.container = s),
                  this.$selection.on("focus", function (x) {
                    f.trigger("focus", x);
                  }),
                  this.$selection.on("blur", function (x) {
                    f._handleBlur(x);
                  }),
                  this.$selection.on("keydown", function (x) {
                    (f.trigger("keypress", x),
                      x.which === p.SPACE && x.preventDefault());
                  }),
                  s.on("results:focus", function (x) {
                    f.$selection.attr(
                      "aria-activedescendant",
                      x.data._resultId,
                    );
                  }),
                  s.on("selection:update", function (x) {
                    f.update(x.data);
                  }),
                  s.on("open", function () {
                    (f.$selection.attr("aria-expanded", "true"),
                      f.$selection.attr("aria-owns", d),
                      f._attachCloseHandler(s));
                  }),
                  s.on("close", function () {
                    (f.$selection.attr("aria-expanded", "false"),
                      f.$selection.removeAttr("aria-activedescendant"),
                      f.$selection.removeAttr("aria-owns"),
                      f.$selection.trigger("focus"),
                      f._detachCloseHandler(s));
                  }),
                  s.on("enable", function () {
                    (f.$selection.attr("tabindex", f._tabindex),
                      f.$selection.attr("aria-disabled", "false"));
                  }),
                  s.on("disable", function () {
                    (f.$selection.attr("tabindex", "-1"),
                      f.$selection.attr("aria-disabled", "true"));
                  }));
              }),
              (l.prototype._handleBlur = function (s) {
                var o = this;
                window.setTimeout(function () {
                  document.activeElement == o.$selection[0] ||
                    h.contains(o.$selection[0], document.activeElement) ||
                    o.trigger("blur", s);
                }, 1);
              }),
              (l.prototype._attachCloseHandler = function (s) {
                h(document.body).on("mousedown.select2." + s.id, function (o) {
                  var f = h(o.target).closest(".select2");
                  h(".select2.select2-container--open").each(function () {
                    this != f[0] && v.GetData(this, "element").select2("close");
                  });
                });
              }),
              (l.prototype._detachCloseHandler = function (s) {
                h(document.body).off("mousedown.select2." + s.id);
              }),
              (l.prototype.position = function (s, o) {
                o.find(".selection").append(s);
              }),
              (l.prototype.destroy = function () {
                this._detachCloseHandler(this.container);
              }),
              (l.prototype.update = function (s) {
                throw new Error(
                  "The `update` method must be defined in child classes.",
                );
              }),
              (l.prototype.isEnabled = function () {
                return !this.isDisabled();
              }),
              (l.prototype.isDisabled = function () {
                return this.options.get("disabled");
              }),
              l
            );
          },
        ),
        M.define(
          "select2/selection/single",
          ["jquery", "./base", "../utils", "../keys"],
          function (h, v, p, l) {
            function s() {
              s.__super__.constructor.apply(this, arguments);
            }
            return (
              p.Extend(s, v),
              (s.prototype.render = function () {
                var o = s.__super__.render.call(this);
                return (
                  o[0].classList.add("select2-selection--single"),
                  o.html(
                    '<span class="select2-selection__rendered"></span><span class="select2-selection__arrow" role="presentation"><b role="presentation"></b></span>',
                  ),
                  o
                );
              }),
              (s.prototype.bind = function (o, f) {
                var d = this;
                s.__super__.bind.apply(this, arguments);
                var x = o.id + "-container";
                (this.$selection
                  .find(".select2-selection__rendered")
                  .attr("id", x)
                  .attr("role", "textbox")
                  .attr("aria-readonly", "true"),
                  this.$selection.attr("aria-labelledby", x),
                  this.$selection.attr("aria-controls", x),
                  this.$selection.on("mousedown", function (w) {
                    w.which === 1 && d.trigger("toggle", { originalEvent: w });
                  }),
                  this.$selection.on("focus", function (w) {}),
                  this.$selection.on("blur", function (w) {}),
                  o.on("focus", function (w) {
                    o.isOpen() || d.$selection.trigger("focus");
                  }));
              }),
              (s.prototype.clear = function () {
                var o = this.$selection.find(".select2-selection__rendered");
                (o.empty(), o.removeAttr("title"));
              }),
              (s.prototype.display = function (o, f) {
                var d = this.options.get("templateSelection");
                return this.options.get("escapeMarkup")(d(o, f));
              }),
              (s.prototype.selectionContainer = function () {
                return h("<span></span>");
              }),
              (s.prototype.update = function (o) {
                var f, d;
                o.length !== 0
                  ? ((d = o[0]),
                    (f = this.$selection.find(".select2-selection__rendered")),
                    (o = this.display(d, f)),
                    f.empty().append(o),
                    (d = d.title || d.text)
                      ? f.attr("title", d)
                      : f.removeAttr("title"))
                  : this.clear();
              }),
              s
            );
          },
        ),
        M.define(
          "select2/selection/multiple",
          ["jquery", "./base", "../utils"],
          function (h, v, p) {
            function l(s, o) {
              l.__super__.constructor.apply(this, arguments);
            }
            return (
              p.Extend(l, v),
              (l.prototype.render = function () {
                var s = l.__super__.render.call(this);
                return (
                  s[0].classList.add("select2-selection--multiple"),
                  s.html('<ul class="select2-selection__rendered"></ul>'),
                  s
                );
              }),
              (l.prototype.bind = function (s, o) {
                var f = this;
                l.__super__.bind.apply(this, arguments);
                var d = s.id + "-container";
                (this.$selection
                  .find(".select2-selection__rendered")
                  .attr("id", d),
                  this.$selection.on("click", function (x) {
                    f.trigger("toggle", { originalEvent: x });
                  }),
                  this.$selection.on(
                    "click",
                    ".select2-selection__choice__remove",
                    function (x) {
                      var w;
                      f.isDisabled() ||
                        ((w = h(this).parent()),
                        (w = p.GetData(w[0], "data")),
                        f.trigger("unselect", { originalEvent: x, data: w }));
                    },
                  ),
                  this.$selection.on(
                    "keydown",
                    ".select2-selection__choice__remove",
                    function (x) {
                      f.isDisabled() || x.stopPropagation();
                    },
                  ));
              }),
              (l.prototype.clear = function () {
                var s = this.$selection.find(".select2-selection__rendered");
                (s.empty(), s.removeAttr("title"));
              }),
              (l.prototype.display = function (s, o) {
                var f = this.options.get("templateSelection");
                return this.options.get("escapeMarkup")(f(s, o));
              }),
              (l.prototype.selectionContainer = function () {
                return h(
                  '<li class="select2-selection__choice"><button type="button" class="select2-selection__choice__remove" tabindex="-1"><span aria-hidden="true">&times;</span></button><span class="select2-selection__choice__display"></span></li>',
                );
              }),
              (l.prototype.update = function (s) {
                if ((this.clear(), s.length !== 0)) {
                  for (
                    var o = [],
                      f =
                        this.$selection
                          .find(".select2-selection__rendered")
                          .attr("id") + "-choice-",
                      d = 0;
                    d < s.length;
                    d++
                  ) {
                    var x = s[d],
                      w = this.selectionContainer(),
                      D = this.display(x, w),
                      q = f + p.generateChars(4) + "-";
                    (x.id ? (q += x.id) : (q += p.generateChars(4)),
                      w
                        .find(".select2-selection__choice__display")
                        .append(D)
                        .attr("id", q));
                    var j = x.title || x.text;
                    (j && w.attr("title", j),
                      (D = this.options.get("translations").get("removeItem")),
                      (j = w.find(".select2-selection__choice__remove")),
                      j.attr("title", D()),
                      j.attr("aria-label", D()),
                      j.attr("aria-describedby", q),
                      p.StoreData(w[0], "data", x),
                      o.push(w));
                  }
                  this.$selection
                    .find(".select2-selection__rendered")
                    .append(o);
                }
              }),
              l
            );
          },
        ),
        M.define("select2/selection/placeholder", [], function () {
          function h(v, p, l) {
            ((this.placeholder = this.normalizePlaceholder(
              l.get("placeholder"),
            )),
              v.call(this, p, l));
          }
          return (
            (h.prototype.normalizePlaceholder = function (v, p) {
              return (p = typeof p == "string" ? { id: "", text: p } : p);
            }),
            (h.prototype.createPlaceholder = function (v, p) {
              var l = this.selectionContainer();
              return (
                l.html(this.display(p)),
                l[0].classList.add("select2-selection__placeholder"),
                l[0].classList.remove("select2-selection__choice"),
                (p = p.title || p.text || l.text()),
                this.$selection
                  .find(".select2-selection__rendered")
                  .attr("title", p),
                l
              );
            }),
            (h.prototype.update = function (v, p) {
              var l = p.length == 1 && p[0].id != this.placeholder.id;
              if (1 < p.length || l) return v.call(this, p);
              (this.clear(),
                (p = this.createPlaceholder(this.placeholder)),
                this.$selection.find(".select2-selection__rendered").append(p));
            }),
            h
          );
        }),
        M.define(
          "select2/selection/allowClear",
          ["jquery", "../keys", "../utils"],
          function (h, v, p) {
            function l() {}
            return (
              (l.prototype.bind = function (s, o, f) {
                var d = this;
                (s.call(this, o, f),
                  this.placeholder == null &&
                    this.options.get("debug") &&
                    window.console &&
                    console.error &&
                    console.error(
                      "Select2: The `allowClear` option should be used in combination with the `placeholder` option.",
                    ),
                  this.$selection.on(
                    "mousedown",
                    ".select2-selection__clear",
                    function (x) {
                      d._handleClear(x);
                    },
                  ),
                  o.on("keypress", function (x) {
                    d._handleKeyboardClear(x, o);
                  }));
              }),
              (l.prototype._handleClear = function (s, o) {
                if (!this.isDisabled()) {
                  var f = this.$selection.find(".select2-selection__clear");
                  if (f.length !== 0) {
                    o.stopPropagation();
                    var d = p.GetData(f[0], "data"),
                      x = this.$element.val();
                    this.$element.val(this.placeholder.id);
                    var w = { data: d };
                    if ((this.trigger("clear", w), w.prevented))
                      this.$element.val(x);
                    else {
                      for (var D = 0; D < d.length; D++)
                        if (
                          ((w = { data: d[D] }),
                          this.trigger("unselect", w),
                          w.prevented)
                        )
                          return void this.$element.val(x);
                      (this.$element.trigger("input").trigger("change"),
                        this.trigger("toggle", {}));
                    }
                  }
                }
              }),
              (l.prototype._handleKeyboardClear = function (s, o, f) {
                f.isOpen() ||
                  (o.which != v.DELETE && o.which != v.BACKSPACE) ||
                  this._handleClear(o);
              }),
              (l.prototype.update = function (s, o) {
                var f, d;
                (s.call(this, o),
                  this.$selection.find(".select2-selection__clear").remove(),
                  this.$selection[0].classList.remove(
                    "select2-selection--clearable",
                  ),
                  0 <
                    this.$selection.find(".select2-selection__placeholder")
                      .length ||
                    o.length === 0 ||
                    ((f = this.$selection
                      .find(".select2-selection__rendered")
                      .attr("id")),
                    (d = this.options
                      .get("translations")
                      .get("removeAllItems")),
                    (s = h(
                      '<button type="button" class="select2-selection__clear" tabindex="-1"><span aria-hidden="true">&times;</span></button>',
                    )).attr("title", d()),
                    s.attr("aria-label", d()),
                    s.attr("aria-describedby", f),
                    p.StoreData(s[0], "data", o),
                    this.$selection.prepend(s),
                    this.$selection[0].classList.add(
                      "select2-selection--clearable",
                    )));
              }),
              l
            );
          },
        ),
        M.define(
          "select2/selection/search",
          ["jquery", "../utils", "../keys"],
          function (h, v, p) {
            function l(s, o, f) {
              s.call(this, o, f);
            }
            return (
              (l.prototype.render = function (s) {
                var o = this.options.get("translations").get("search"),
                  f = h(
                    '<span class="select2-search select2-search--inline"><textarea class="select2-search__field" type="search" tabindex="-1" autocorrect="off" autocapitalize="none" spellcheck="false" role="searchbox" aria-autocomplete="list" ></textarea></span>',
                  );
                return (
                  (this.$searchContainer = f),
                  (this.$search = f.find("textarea")),
                  this.$search.prop(
                    "autocomplete",
                    this.options.get("autocomplete"),
                  ),
                  this.$search.attr("aria-label", o()),
                  (s = s.call(this)),
                  this._transferTabIndex(),
                  s.append(this.$searchContainer),
                  s
                );
              }),
              (l.prototype.bind = function (s, D, f) {
                var d = this,
                  x = D.id + "-results",
                  w = D.id + "-container";
                (s.call(this, D, f),
                  d.$search.attr("aria-describedby", w),
                  D.on("open", function () {
                    (d.$search.attr("aria-controls", x),
                      d.$search.trigger("focus"));
                  }),
                  D.on("close", function () {
                    (d.$search.val(""),
                      d.resizeSearch(),
                      d.$search.removeAttr("aria-controls"),
                      d.$search.removeAttr("aria-activedescendant"),
                      d.$search.trigger("focus"));
                  }),
                  D.on("enable", function () {
                    (d.$search.prop("disabled", !1), d._transferTabIndex());
                  }),
                  D.on("disable", function () {
                    d.$search.prop("disabled", !0);
                  }),
                  D.on("focus", function (j) {
                    d.$search.trigger("focus");
                  }),
                  D.on("results:focus", function (j) {
                    j.data._resultId
                      ? d.$search.attr(
                          "aria-activedescendant",
                          j.data._resultId,
                        )
                      : d.$search.removeAttr("aria-activedescendant");
                  }),
                  this.$selection.on(
                    "focusin",
                    ".select2-search--inline",
                    function (j) {
                      d.trigger("focus", j);
                    },
                  ),
                  this.$selection.on(
                    "focusout",
                    ".select2-search--inline",
                    function (j) {
                      d._handleBlur(j);
                    },
                  ),
                  this.$selection.on(
                    "keydown",
                    ".select2-search--inline",
                    function (j) {
                      var R;
                      (j.stopPropagation(),
                        d.trigger("keypress", j),
                        (d._keyUpPrevented = j.isDefaultPrevented()),
                        j.which !== p.BACKSPACE ||
                          d.$search.val() !== "" ||
                          (0 <
                            (R = d.$selection
                              .find(".select2-selection__choice")
                              .last()).length &&
                            ((R = v.GetData(R[0], "data")),
                            d.searchRemoveChoice(R),
                            j.preventDefault())));
                    },
                  ),
                  this.$selection.on(
                    "click",
                    ".select2-search--inline",
                    function (j) {
                      d.$search.val() && j.stopPropagation();
                    },
                  ));
                var D = document.documentMode,
                  q = D && D <= 11;
                (this.$selection.on(
                  "input.searchcheck",
                  ".select2-search--inline",
                  function (j) {
                    q
                      ? d.$selection.off("input.search input.searchcheck")
                      : d.$selection.off("keyup.search");
                  },
                ),
                  this.$selection.on(
                    "keyup.search input.search",
                    ".select2-search--inline",
                    function (j) {
                      var R;
                      q && j.type === "input"
                        ? d.$selection.off("input.search input.searchcheck")
                        : (R = j.which) != p.SHIFT &&
                          R != p.CTRL &&
                          R != p.ALT &&
                          R != p.TAB &&
                          d.handleSearch(j);
                    },
                  ));
              }),
              (l.prototype._transferTabIndex = function (s) {
                (this.$search.attr(
                  "tabindex",
                  this.$selection.attr("tabindex"),
                ),
                  this.$selection.attr("tabindex", "-1"));
              }),
              (l.prototype.createPlaceholder = function (s, o) {
                this.$search.attr("placeholder", o.text);
              }),
              (l.prototype.update = function (s, o) {
                var f = this.$search[0] == document.activeElement;
                (this.$search.attr("placeholder", ""),
                  s.call(this, o),
                  this.resizeSearch(),
                  f && this.$search.trigger("focus"));
              }),
              (l.prototype.handleSearch = function () {
                var s;
                (this.resizeSearch(),
                  this._keyUpPrevented ||
                    ((s = this.$search.val()),
                    this.trigger("query", { term: s })),
                  (this._keyUpPrevented = !1));
              }),
              (l.prototype.searchRemoveChoice = function (s, o) {
                (this.trigger("unselect", { data: o }),
                  this.$search.val(o.text),
                  this.handleSearch());
              }),
              (l.prototype.resizeSearch = function () {
                this.$search.css("width", "25px");
                var s = "100%";
                (this.$search.attr("placeholder") === "" &&
                  (s = 0.75 * (this.$search.val().length + 1) + "em"),
                  this.$search.css("width", s));
              }),
              l
            );
          },
        ),
        M.define("select2/selection/selectionCss", ["../utils"], function (h) {
          function v() {}
          return (
            (v.prototype.render = function (s) {
              var l = s.call(this),
                s = this.options.get("selectionCssClass") || "";
              return (
                s.indexOf(":all:") !== -1 &&
                  ((s = s.replace(":all:", "")),
                  h.copyNonInternalCssClasses(l[0], this.$element[0])),
                l.addClass(s),
                l
              );
            }),
            v
          );
        }),
        M.define("select2/selection/eventRelay", ["jquery"], function (h) {
          function v() {}
          return (
            (v.prototype.bind = function (p, l, s) {
              var o = this,
                f = [
                  "open",
                  "opening",
                  "close",
                  "closing",
                  "select",
                  "selecting",
                  "unselect",
                  "unselecting",
                  "clear",
                  "clearing",
                ],
                d = [
                  "opening",
                  "closing",
                  "selecting",
                  "unselecting",
                  "clearing",
                ];
              (p.call(this, l, s),
                l.on("*", function (x, w) {
                  var D;
                  f.indexOf(x) !== -1 &&
                    ((w = w || {}),
                    (D = h.Event("select2:" + x, { params: w })),
                    o.$element.trigger(D),
                    d.indexOf(x) !== -1 &&
                      (w.prevented = D.isDefaultPrevented()));
                }));
            }),
            v
          );
        }),
        M.define("select2/translation", ["jquery", "require"], function (h, v) {
          function p(l) {
            this.dict = l || {};
          }
          return (
            (p.prototype.all = function () {
              return this.dict;
            }),
            (p.prototype.get = function (l) {
              return this.dict[l];
            }),
            (p.prototype.extend = function (l) {
              this.dict = h.extend({}, l.all(), this.dict);
            }),
            (p._cache = {}),
            (p.loadPath = function (l) {
              var s;
              return (
                l in p._cache || ((s = v(l)), (p._cache[l] = s)),
                new p(p._cache[l])
              );
            }),
            p
          );
        }),
        M.define("select2/diacritics", [], function () {
          return {
            "Ⓐ": "A",
            Ａ: "A",
            À: "A",
            Á: "A",
            Â: "A",
            Ầ: "A",
            Ấ: "A",
            Ẫ: "A",
            Ẩ: "A",
            Ã: "A",
            Ā: "A",
            Ă: "A",
            Ằ: "A",
            Ắ: "A",
            Ẵ: "A",
            Ẳ: "A",
            Ȧ: "A",
            Ǡ: "A",
            Ä: "A",
            Ǟ: "A",
            Ả: "A",
            Å: "A",
            Ǻ: "A",
            Ǎ: "A",
            Ȁ: "A",
            Ȃ: "A",
            Ạ: "A",
            Ậ: "A",
            Ặ: "A",
            Ḁ: "A",
            Ą: "A",
            Ⱥ: "A",
            Ɐ: "A",
            Ꜳ: "AA",
            Æ: "AE",
            Ǽ: "AE",
            Ǣ: "AE",
            Ꜵ: "AO",
            Ꜷ: "AU",
            Ꜹ: "AV",
            Ꜻ: "AV",
            Ꜽ: "AY",
            "Ⓑ": "B",
            Ｂ: "B",
            Ḃ: "B",
            Ḅ: "B",
            Ḇ: "B",
            Ƀ: "B",
            Ƃ: "B",
            Ɓ: "B",
            "Ⓒ": "C",
            Ｃ: "C",
            Ć: "C",
            Ĉ: "C",
            Ċ: "C",
            Č: "C",
            Ç: "C",
            Ḉ: "C",
            Ƈ: "C",
            Ȼ: "C",
            Ꜿ: "C",
            "Ⓓ": "D",
            Ｄ: "D",
            Ḋ: "D",
            Ď: "D",
            Ḍ: "D",
            Ḑ: "D",
            Ḓ: "D",
            Ḏ: "D",
            Đ: "D",
            Ƌ: "D",
            Ɗ: "D",
            Ɖ: "D",
            Ꝺ: "D",
            Ǳ: "DZ",
            Ǆ: "DZ",
            ǲ: "Dz",
            ǅ: "Dz",
            "Ⓔ": "E",
            Ｅ: "E",
            È: "E",
            É: "E",
            Ê: "E",
            Ề: "E",
            Ế: "E",
            Ễ: "E",
            Ể: "E",
            Ẽ: "E",
            Ē: "E",
            Ḕ: "E",
            Ḗ: "E",
            Ĕ: "E",
            Ė: "E",
            Ë: "E",
            Ẻ: "E",
            Ě: "E",
            Ȅ: "E",
            Ȇ: "E",
            Ẹ: "E",
            Ệ: "E",
            Ȩ: "E",
            Ḝ: "E",
            Ę: "E",
            Ḙ: "E",
            Ḛ: "E",
            Ɛ: "E",
            Ǝ: "E",
            "Ⓕ": "F",
            Ｆ: "F",
            Ḟ: "F",
            Ƒ: "F",
            Ꝼ: "F",
            "Ⓖ": "G",
            Ｇ: "G",
            Ǵ: "G",
            Ĝ: "G",
            Ḡ: "G",
            Ğ: "G",
            Ġ: "G",
            Ǧ: "G",
            Ģ: "G",
            Ǥ: "G",
            Ɠ: "G",
            Ꞡ: "G",
            Ᵹ: "G",
            Ꝿ: "G",
            "Ⓗ": "H",
            Ｈ: "H",
            Ĥ: "H",
            Ḣ: "H",
            Ḧ: "H",
            Ȟ: "H",
            Ḥ: "H",
            Ḩ: "H",
            Ḫ: "H",
            Ħ: "H",
            Ⱨ: "H",
            Ⱶ: "H",
            Ɥ: "H",
            "Ⓘ": "I",
            Ｉ: "I",
            Ì: "I",
            Í: "I",
            Î: "I",
            Ĩ: "I",
            Ī: "I",
            Ĭ: "I",
            İ: "I",
            Ï: "I",
            Ḯ: "I",
            Ỉ: "I",
            Ǐ: "I",
            Ȉ: "I",
            Ȋ: "I",
            Ị: "I",
            Į: "I",
            Ḭ: "I",
            Ɨ: "I",
            "Ⓙ": "J",
            Ｊ: "J",
            Ĵ: "J",
            Ɉ: "J",
            "Ⓚ": "K",
            Ｋ: "K",
            Ḱ: "K",
            Ǩ: "K",
            Ḳ: "K",
            Ķ: "K",
            Ḵ: "K",
            Ƙ: "K",
            Ⱪ: "K",
            Ꝁ: "K",
            Ꝃ: "K",
            Ꝅ: "K",
            Ꞣ: "K",
            "Ⓛ": "L",
            Ｌ: "L",
            Ŀ: "L",
            Ĺ: "L",
            Ľ: "L",
            Ḷ: "L",
            Ḹ: "L",
            Ļ: "L",
            Ḽ: "L",
            Ḻ: "L",
            Ł: "L",
            Ƚ: "L",
            Ɫ: "L",
            Ⱡ: "L",
            Ꝉ: "L",
            Ꝇ: "L",
            Ꞁ: "L",
            Ǉ: "LJ",
            ǈ: "Lj",
            "Ⓜ": "M",
            Ｍ: "M",
            Ḿ: "M",
            Ṁ: "M",
            Ṃ: "M",
            Ɱ: "M",
            Ɯ: "M",
            "Ⓝ": "N",
            Ｎ: "N",
            Ǹ: "N",
            Ń: "N",
            Ñ: "N",
            Ṅ: "N",
            Ň: "N",
            Ṇ: "N",
            Ņ: "N",
            Ṋ: "N",
            Ṉ: "N",
            Ƞ: "N",
            Ɲ: "N",
            Ꞑ: "N",
            Ꞥ: "N",
            Ǌ: "NJ",
            ǋ: "Nj",
            "Ⓞ": "O",
            Ｏ: "O",
            Ò: "O",
            Ó: "O",
            Ô: "O",
            Ồ: "O",
            Ố: "O",
            Ỗ: "O",
            Ổ: "O",
            Õ: "O",
            Ṍ: "O",
            Ȭ: "O",
            Ṏ: "O",
            Ō: "O",
            Ṑ: "O",
            Ṓ: "O",
            Ŏ: "O",
            Ȯ: "O",
            Ȱ: "O",
            Ö: "O",
            Ȫ: "O",
            Ỏ: "O",
            Ő: "O",
            Ǒ: "O",
            Ȍ: "O",
            Ȏ: "O",
            Ơ: "O",
            Ờ: "O",
            Ớ: "O",
            Ỡ: "O",
            Ở: "O",
            Ợ: "O",
            Ọ: "O",
            Ộ: "O",
            Ǫ: "O",
            Ǭ: "O",
            Ø: "O",
            Ǿ: "O",
            Ɔ: "O",
            Ɵ: "O",
            Ꝋ: "O",
            Ꝍ: "O",
            Œ: "OE",
            Ƣ: "OI",
            Ꝏ: "OO",
            Ȣ: "OU",
            "Ⓟ": "P",
            Ｐ: "P",
            Ṕ: "P",
            Ṗ: "P",
            Ƥ: "P",
            Ᵽ: "P",
            Ꝑ: "P",
            Ꝓ: "P",
            Ꝕ: "P",
            "Ⓠ": "Q",
            Ｑ: "Q",
            Ꝗ: "Q",
            Ꝙ: "Q",
            Ɋ: "Q",
            "Ⓡ": "R",
            Ｒ: "R",
            Ŕ: "R",
            Ṙ: "R",
            Ř: "R",
            Ȑ: "R",
            Ȓ: "R",
            Ṛ: "R",
            Ṝ: "R",
            Ŗ: "R",
            Ṟ: "R",
            Ɍ: "R",
            Ɽ: "R",
            Ꝛ: "R",
            Ꞧ: "R",
            Ꞃ: "R",
            "Ⓢ": "S",
            Ｓ: "S",
            ẞ: "S",
            Ś: "S",
            Ṥ: "S",
            Ŝ: "S",
            Ṡ: "S",
            Š: "S",
            Ṧ: "S",
            Ṣ: "S",
            Ṩ: "S",
            Ș: "S",
            Ş: "S",
            Ȿ: "S",
            Ꞩ: "S",
            Ꞅ: "S",
            "Ⓣ": "T",
            Ｔ: "T",
            Ṫ: "T",
            Ť: "T",
            Ṭ: "T",
            Ț: "T",
            Ţ: "T",
            Ṱ: "T",
            Ṯ: "T",
            Ŧ: "T",
            Ƭ: "T",
            Ʈ: "T",
            Ⱦ: "T",
            Ꞇ: "T",
            Ꜩ: "TZ",
            "Ⓤ": "U",
            Ｕ: "U",
            Ù: "U",
            Ú: "U",
            Û: "U",
            Ũ: "U",
            Ṹ: "U",
            Ū: "U",
            Ṻ: "U",
            Ŭ: "U",
            Ü: "U",
            Ǜ: "U",
            Ǘ: "U",
            Ǖ: "U",
            Ǚ: "U",
            Ủ: "U",
            Ů: "U",
            Ű: "U",
            Ǔ: "U",
            Ȕ: "U",
            Ȗ: "U",
            Ư: "U",
            Ừ: "U",
            Ứ: "U",
            Ữ: "U",
            Ử: "U",
            Ự: "U",
            Ụ: "U",
            Ṳ: "U",
            Ų: "U",
            Ṷ: "U",
            Ṵ: "U",
            Ʉ: "U",
            "Ⓥ": "V",
            Ｖ: "V",
            Ṽ: "V",
            Ṿ: "V",
            Ʋ: "V",
            Ꝟ: "V",
            Ʌ: "V",
            Ꝡ: "VY",
            "Ⓦ": "W",
            Ｗ: "W",
            Ẁ: "W",
            Ẃ: "W",
            Ŵ: "W",
            Ẇ: "W",
            Ẅ: "W",
            Ẉ: "W",
            Ⱳ: "W",
            "Ⓧ": "X",
            Ｘ: "X",
            Ẋ: "X",
            Ẍ: "X",
            "Ⓨ": "Y",
            Ｙ: "Y",
            Ỳ: "Y",
            Ý: "Y",
            Ŷ: "Y",
            Ỹ: "Y",
            Ȳ: "Y",
            Ẏ: "Y",
            Ÿ: "Y",
            Ỷ: "Y",
            Ỵ: "Y",
            Ƴ: "Y",
            Ɏ: "Y",
            Ỿ: "Y",
            "Ⓩ": "Z",
            Ｚ: "Z",
            Ź: "Z",
            Ẑ: "Z",
            Ż: "Z",
            Ž: "Z",
            Ẓ: "Z",
            Ẕ: "Z",
            Ƶ: "Z",
            Ȥ: "Z",
            Ɀ: "Z",
            Ⱬ: "Z",
            Ꝣ: "Z",
            "ⓐ": "a",
            ａ: "a",
            ẚ: "a",
            à: "a",
            á: "a",
            â: "a",
            ầ: "a",
            ấ: "a",
            ẫ: "a",
            ẩ: "a",
            ã: "a",
            ā: "a",
            ă: "a",
            ằ: "a",
            ắ: "a",
            ẵ: "a",
            ẳ: "a",
            ȧ: "a",
            ǡ: "a",
            ä: "a",
            ǟ: "a",
            ả: "a",
            å: "a",
            ǻ: "a",
            ǎ: "a",
            ȁ: "a",
            ȃ: "a",
            ạ: "a",
            ậ: "a",
            ặ: "a",
            ḁ: "a",
            ą: "a",
            ⱥ: "a",
            ɐ: "a",
            ꜳ: "aa",
            æ: "ae",
            ǽ: "ae",
            ǣ: "ae",
            ꜵ: "ao",
            ꜷ: "au",
            ꜹ: "av",
            ꜻ: "av",
            ꜽ: "ay",
            "ⓑ": "b",
            ｂ: "b",
            ḃ: "b",
            ḅ: "b",
            ḇ: "b",
            ƀ: "b",
            ƃ: "b",
            ɓ: "b",
            "ⓒ": "c",
            ｃ: "c",
            ć: "c",
            ĉ: "c",
            ċ: "c",
            č: "c",
            ç: "c",
            ḉ: "c",
            ƈ: "c",
            ȼ: "c",
            ꜿ: "c",
            ↄ: "c",
            "ⓓ": "d",
            ｄ: "d",
            ḋ: "d",
            ď: "d",
            ḍ: "d",
            ḑ: "d",
            ḓ: "d",
            ḏ: "d",
            đ: "d",
            ƌ: "d",
            ɖ: "d",
            ɗ: "d",
            ꝺ: "d",
            ǳ: "dz",
            ǆ: "dz",
            "ⓔ": "e",
            ｅ: "e",
            è: "e",
            é: "e",
            ê: "e",
            ề: "e",
            ế: "e",
            ễ: "e",
            ể: "e",
            ẽ: "e",
            ē: "e",
            ḕ: "e",
            ḗ: "e",
            ĕ: "e",
            ė: "e",
            ë: "e",
            ẻ: "e",
            ě: "e",
            ȅ: "e",
            ȇ: "e",
            ẹ: "e",
            ệ: "e",
            ȩ: "e",
            ḝ: "e",
            ę: "e",
            ḙ: "e",
            ḛ: "e",
            ɇ: "e",
            ɛ: "e",
            ǝ: "e",
            "ⓕ": "f",
            ｆ: "f",
            ḟ: "f",
            ƒ: "f",
            ꝼ: "f",
            "ⓖ": "g",
            ｇ: "g",
            ǵ: "g",
            ĝ: "g",
            ḡ: "g",
            ğ: "g",
            ġ: "g",
            ǧ: "g",
            ģ: "g",
            ǥ: "g",
            ɠ: "g",
            ꞡ: "g",
            ᵹ: "g",
            ꝿ: "g",
            "ⓗ": "h",
            ｈ: "h",
            ĥ: "h",
            ḣ: "h",
            ḧ: "h",
            ȟ: "h",
            ḥ: "h",
            ḩ: "h",
            ḫ: "h",
            ẖ: "h",
            ħ: "h",
            ⱨ: "h",
            ⱶ: "h",
            ɥ: "h",
            ƕ: "hv",
            "ⓘ": "i",
            ｉ: "i",
            ì: "i",
            í: "i",
            î: "i",
            ĩ: "i",
            ī: "i",
            ĭ: "i",
            ï: "i",
            ḯ: "i",
            ỉ: "i",
            ǐ: "i",
            ȉ: "i",
            ȋ: "i",
            ị: "i",
            į: "i",
            ḭ: "i",
            ɨ: "i",
            ı: "i",
            "ⓙ": "j",
            ｊ: "j",
            ĵ: "j",
            ǰ: "j",
            ɉ: "j",
            "ⓚ": "k",
            ｋ: "k",
            ḱ: "k",
            ǩ: "k",
            ḳ: "k",
            ķ: "k",
            ḵ: "k",
            ƙ: "k",
            ⱪ: "k",
            ꝁ: "k",
            ꝃ: "k",
            ꝅ: "k",
            ꞣ: "k",
            "ⓛ": "l",
            ｌ: "l",
            ŀ: "l",
            ĺ: "l",
            ľ: "l",
            ḷ: "l",
            ḹ: "l",
            ļ: "l",
            ḽ: "l",
            ḻ: "l",
            ſ: "l",
            ł: "l",
            ƚ: "l",
            ɫ: "l",
            ⱡ: "l",
            ꝉ: "l",
            ꞁ: "l",
            ꝇ: "l",
            ǉ: "lj",
            "ⓜ": "m",
            ｍ: "m",
            ḿ: "m",
            ṁ: "m",
            ṃ: "m",
            ɱ: "m",
            ɯ: "m",
            "ⓝ": "n",
            ｎ: "n",
            ǹ: "n",
            ń: "n",
            ñ: "n",
            ṅ: "n",
            ň: "n",
            ṇ: "n",
            ņ: "n",
            ṋ: "n",
            ṉ: "n",
            ƞ: "n",
            ɲ: "n",
            ŉ: "n",
            ꞑ: "n",
            ꞥ: "n",
            ǌ: "nj",
            "ⓞ": "o",
            ｏ: "o",
            ò: "o",
            ó: "o",
            ô: "o",
            ồ: "o",
            ố: "o",
            ỗ: "o",
            ổ: "o",
            õ: "o",
            ṍ: "o",
            ȭ: "o",
            ṏ: "o",
            ō: "o",
            ṑ: "o",
            ṓ: "o",
            ŏ: "o",
            ȯ: "o",
            ȱ: "o",
            ö: "o",
            ȫ: "o",
            ỏ: "o",
            ő: "o",
            ǒ: "o",
            ȍ: "o",
            ȏ: "o",
            ơ: "o",
            ờ: "o",
            ớ: "o",
            ỡ: "o",
            ở: "o",
            ợ: "o",
            ọ: "o",
            ộ: "o",
            ǫ: "o",
            ǭ: "o",
            ø: "o",
            ǿ: "o",
            ɔ: "o",
            ꝋ: "o",
            ꝍ: "o",
            ɵ: "o",
            œ: "oe",
            ƣ: "oi",
            ȣ: "ou",
            ꝏ: "oo",
            "ⓟ": "p",
            ｐ: "p",
            ṕ: "p",
            ṗ: "p",
            ƥ: "p",
            ᵽ: "p",
            ꝑ: "p",
            ꝓ: "p",
            ꝕ: "p",
            "ⓠ": "q",
            ｑ: "q",
            ɋ: "q",
            ꝗ: "q",
            ꝙ: "q",
            "ⓡ": "r",
            ｒ: "r",
            ŕ: "r",
            ṙ: "r",
            ř: "r",
            ȑ: "r",
            ȓ: "r",
            ṛ: "r",
            ṝ: "r",
            ŗ: "r",
            ṟ: "r",
            ɍ: "r",
            ɽ: "r",
            ꝛ: "r",
            ꞧ: "r",
            ꞃ: "r",
            "ⓢ": "s",
            ｓ: "s",
            ß: "s",
            ś: "s",
            ṥ: "s",
            ŝ: "s",
            ṡ: "s",
            š: "s",
            ṧ: "s",
            ṣ: "s",
            ṩ: "s",
            ș: "s",
            ş: "s",
            ȿ: "s",
            ꞩ: "s",
            ꞅ: "s",
            ẛ: "s",
            "ⓣ": "t",
            ｔ: "t",
            ṫ: "t",
            ẗ: "t",
            ť: "t",
            ṭ: "t",
            ț: "t",
            ţ: "t",
            ṱ: "t",
            ṯ: "t",
            ŧ: "t",
            ƭ: "t",
            ʈ: "t",
            ⱦ: "t",
            ꞇ: "t",
            ꜩ: "tz",
            "ⓤ": "u",
            ｕ: "u",
            ù: "u",
            ú: "u",
            û: "u",
            ũ: "u",
            ṹ: "u",
            ū: "u",
            ṻ: "u",
            ŭ: "u",
            ü: "u",
            ǜ: "u",
            ǘ: "u",
            ǖ: "u",
            ǚ: "u",
            ủ: "u",
            ů: "u",
            ű: "u",
            ǔ: "u",
            ȕ: "u",
            ȗ: "u",
            ư: "u",
            ừ: "u",
            ứ: "u",
            ữ: "u",
            ử: "u",
            ự: "u",
            ụ: "u",
            ṳ: "u",
            ų: "u",
            ṷ: "u",
            ṵ: "u",
            ʉ: "u",
            "ⓥ": "v",
            ｖ: "v",
            ṽ: "v",
            ṿ: "v",
            ʋ: "v",
            ꝟ: "v",
            ʌ: "v",
            ꝡ: "vy",
            "ⓦ": "w",
            ｗ: "w",
            ẁ: "w",
            ẃ: "w",
            ŵ: "w",
            ẇ: "w",
            ẅ: "w",
            ẘ: "w",
            ẉ: "w",
            ⱳ: "w",
            "ⓧ": "x",
            ｘ: "x",
            ẋ: "x",
            ẍ: "x",
            "ⓨ": "y",
            ｙ: "y",
            ỳ: "y",
            ý: "y",
            ŷ: "y",
            ỹ: "y",
            ȳ: "y",
            ẏ: "y",
            ÿ: "y",
            ỷ: "y",
            ẙ: "y",
            ỵ: "y",
            ƴ: "y",
            ɏ: "y",
            ỿ: "y",
            "ⓩ": "z",
            ｚ: "z",
            ź: "z",
            ẑ: "z",
            ż: "z",
            ž: "z",
            ẓ: "z",
            ẕ: "z",
            ƶ: "z",
            ȥ: "z",
            ɀ: "z",
            ⱬ: "z",
            ꝣ: "z",
            Ά: "Α",
            Έ: "Ε",
            Ή: "Η",
            Ί: "Ι",
            Ϊ: "Ι",
            Ό: "Ο",
            Ύ: "Υ",
            Ϋ: "Υ",
            Ώ: "Ω",
            ά: "α",
            έ: "ε",
            ή: "η",
            ί: "ι",
            ϊ: "ι",
            ΐ: "ι",
            ό: "ο",
            ύ: "υ",
            ϋ: "υ",
            ΰ: "υ",
            ώ: "ω",
            ς: "σ",
            "’": "'",
          };
        }),
        M.define("select2/data/base", ["../utils"], function (h) {
          function v(p, l) {
            v.__super__.constructor.call(this);
          }
          return (
            h.Extend(v, h.Observable),
            (v.prototype.current = function (p) {
              throw new Error(
                "The `current` method must be defined in child classes.",
              );
            }),
            (v.prototype.query = function (p, l) {
              throw new Error(
                "The `query` method must be defined in child classes.",
              );
            }),
            (v.prototype.bind = function (p, l) {}),
            (v.prototype.destroy = function () {}),
            (v.prototype.generateResultId = function (p, l) {
              return (
                (p = p.id + "-result-"),
                (p += h.generateChars(4)),
                l.id != null
                  ? (p += "-" + l.id.toString())
                  : (p += "-" + h.generateChars(4)),
                p
              );
            }),
            v
          );
        }),
        M.define(
          "select2/data/select",
          ["./base", "../utils", "jquery"],
          function (h, v, p) {
            function l(s, o) {
              ((this.$element = s),
                (this.options = o),
                l.__super__.constructor.call(this));
            }
            return (
              v.Extend(l, h),
              (l.prototype.current = function (s) {
                var o = this;
                s(
                  Array.prototype.map.call(
                    this.$element[0].querySelectorAll(":checked"),
                    function (f) {
                      return o.item(p(f));
                    },
                  ),
                );
              }),
              (l.prototype.select = function (s) {
                var o,
                  f = this;
                if (
                  ((s.selected = !0),
                  s.element != null &&
                    s.element.tagName.toLowerCase() === "option")
                )
                  return (
                    (s.element.selected = !0),
                    void this.$element.trigger("input").trigger("change")
                  );
                this.$element.prop("multiple")
                  ? this.current(function (d) {
                      var x = [];
                      (s = [s]).push.apply(s, d);
                      for (var w = 0; w < s.length; w++) {
                        var D = s[w].id;
                        x.indexOf(D) === -1 && x.push(D);
                      }
                      (f.$element.val(x),
                        f.$element.trigger("input").trigger("change"));
                    })
                  : ((o = s.id),
                    this.$element.val(o),
                    this.$element.trigger("input").trigger("change"));
              }),
              (l.prototype.unselect = function (s) {
                var o = this;
                if (this.$element.prop("multiple")) {
                  if (
                    ((s.selected = !1),
                    s.element != null &&
                      s.element.tagName.toLowerCase() === "option")
                  )
                    return (
                      (s.element.selected = !1),
                      void this.$element.trigger("input").trigger("change")
                    );
                  this.current(function (f) {
                    for (var d = [], x = 0; x < f.length; x++) {
                      var w = f[x].id;
                      w !== s.id && d.indexOf(w) === -1 && d.push(w);
                    }
                    (o.$element.val(d),
                      o.$element.trigger("input").trigger("change"));
                  });
                }
              }),
              (l.prototype.bind = function (s, o) {
                var f = this;
                ((this.container = s).on("select", function (d) {
                  f.select(d.data);
                }),
                  s.on("unselect", function (d) {
                    f.unselect(d.data);
                  }));
              }),
              (l.prototype.destroy = function () {
                this.$element.find("*").each(function () {
                  v.RemoveData(this);
                });
              }),
              (l.prototype.query = function (s, o) {
                var f = [],
                  d = this;
                (this.$element.children().each(function () {
                  var x;
                  (this.tagName.toLowerCase() !== "option" &&
                    this.tagName.toLowerCase() !== "optgroup") ||
                    ((x = p(this)),
                    (x = d.item(x)),
                    (x = d.matches(s, x)) !== null && f.push(x));
                }),
                  o({ results: f }));
              }),
              (l.prototype.addOptions = function (s) {
                this.$element.append(s);
              }),
              (l.prototype.option = function (s) {
                var o;
                return (
                  s.children
                    ? ((o = document.createElement("optgroup")).label = s.text)
                    : (o = document.createElement("option")).textContent !==
                        void 0
                      ? (o.textContent = s.text)
                      : (o.innerText = s.text),
                  s.id !== void 0 && (o.value = s.id),
                  s.disabled && (o.disabled = !0),
                  s.selected && (o.selected = !0),
                  s.title && (o.title = s.title),
                  (s = this._normalizeItem(s)),
                  (s.element = o),
                  v.StoreData(o, "data", s),
                  p(o)
                );
              }),
              (l.prototype.item = function (s) {
                var o = {};
                if ((o = v.GetData(s[0], "data")) != null) return o;
                var f = s[0];
                if (f.tagName.toLowerCase() === "option")
                  o = {
                    id: s.val(),
                    text: s.text(),
                    disabled: s.prop("disabled"),
                    selected: s.prop("selected"),
                    title: s.prop("title"),
                  };
                else if (f.tagName.toLowerCase() === "optgroup") {
                  o = {
                    text: s.prop("label"),
                    children: [],
                    title: s.prop("title"),
                  };
                  for (
                    var d = s.children("option"), x = [], w = 0;
                    w < d.length;
                    w++
                  ) {
                    var D = p(d[w]),
                      D = this.item(D);
                    x.push(D);
                  }
                  o.children = x;
                }
                return (
                  ((o = this._normalizeItem(o)).element = s[0]),
                  v.StoreData(s[0], "data", o),
                  o
                );
              }),
              (l.prototype._normalizeItem = function (s) {
                return (
                  s !== Object(s) && (s = { id: s, text: s }),
                  (s = p.extend({}, { text: "" }, s)).id != null &&
                    (s.id = s.id.toString()),
                  s.text != null && (s.text = s.text.toString()),
                  s._resultId == null &&
                    s.id &&
                    this.container != null &&
                    (s._resultId = this.generateResultId(this.container, s)),
                  p.extend({}, { selected: !1, disabled: !1 }, s)
                );
              }),
              (l.prototype.matches = function (s, o) {
                return this.options.get("matcher")(s, o);
              }),
              l
            );
          },
        ),
        M.define(
          "select2/data/array",
          ["./select", "../utils", "jquery"],
          function (h, v, p) {
            function l(s, o) {
              ((this._dataToConvert = o.get("data") || []),
                l.__super__.constructor.call(this, s, o));
            }
            return (
              v.Extend(l, h),
              (l.prototype.bind = function (s, o) {
                (l.__super__.bind.call(this, s, o),
                  this.addOptions(this.convertToOptions(this._dataToConvert)));
              }),
              (l.prototype.select = function (s) {
                var o = this.$element.find("option").filter(function (f, d) {
                  return d.value == s.id.toString();
                });
                (o.length === 0 && ((o = this.option(s)), this.addOptions(o)),
                  l.__super__.select.call(this, s));
              }),
              (l.prototype.convertToOptions = function (s) {
                for (
                  var o = this,
                    f = this.$element.find("option"),
                    d = f
                      .map(function () {
                        return o.item(p(this)).id;
                      })
                      .get(),
                    x = [],
                    w = 0;
                  w < s.length;
                  w++
                ) {
                  var D,
                    q,
                    j = this._normalizeItem(s[w]);
                  0 <= d.indexOf(j.id)
                    ? ((D = f.filter(
                        (function (R) {
                          return function () {
                            return p(this).val() == R.id;
                          };
                        })(j),
                      )),
                      (q = this.item(D)),
                      (q = p.extend(!0, {}, j, q)),
                      (q = this.option(q)),
                      D.replaceWith(q))
                    : ((q = this.option(j)),
                      j.children &&
                        ((j = this.convertToOptions(j.children)), q.append(j)),
                      x.push(q));
                }
                return x;
              }),
              l
            );
          },
        ),
        M.define(
          "select2/data/ajax",
          ["./array", "../utils", "jquery"],
          function (h, v, p) {
            function l(s, o) {
              ((this.ajaxOptions = this._applyDefaults(o.get("ajax"))),
                this.ajaxOptions.processResults != null &&
                  (this.processResults = this.ajaxOptions.processResults),
                l.__super__.constructor.call(this, s, o));
            }
            return (
              v.Extend(l, h),
              (l.prototype._applyDefaults = function (s) {
                var o = {
                  data: function (f) {
                    return p.extend({}, f, { q: f.term });
                  },
                  transport: function (f, d, x) {
                    return ((f = p.ajax(f)), f.then(d), f.fail(x), f);
                  },
                };
                return p.extend({}, o, s, !0);
              }),
              (l.prototype.processResults = function (s) {
                return s;
              }),
              (l.prototype.query = function (s, o) {
                var f = this;
                this._request != null &&
                  (typeof this._request.abort == "function" &&
                    this._request.abort(),
                  (this._request = null));
                var d = p.extend({ type: "GET" }, this.ajaxOptions);
                function x() {
                  var w = d.transport(
                    d,
                    function (D) {
                      ((D = f.processResults(D, s)),
                        f.options.get("debug") &&
                          window.console &&
                          console.error &&
                          ((D && D.results && Array.isArray(D.results)) ||
                            console.error(
                              "Select2: The AJAX results did not return an array in the `results` key of the response.",
                            )),
                        o(D));
                    },
                    function () {
                      ("status" in w && (w.status === 0 || w.status === "0")) ||
                        f.trigger("results:message", {
                          message: "errorLoading",
                        });
                    },
                  );
                  f._request = w;
                }
                (typeof d.url == "function" &&
                  (d.url = d.url.call(this.$element, s)),
                  typeof d.data == "function" &&
                    (d.data = d.data.call(this.$element, s)),
                  this.ajaxOptions.delay && s.term != null
                    ? (this._queryTimeout &&
                        window.clearTimeout(this._queryTimeout),
                      (this._queryTimeout = window.setTimeout(
                        x,
                        this.ajaxOptions.delay,
                      )))
                    : x());
              }),
              l
            );
          },
        ),
        M.define("select2/data/tags", ["jquery"], function (h) {
          function v(p, l, s) {
            var o = s.get("tags"),
              f = s.get("createTag");
            if (
              (f !== void 0 && (this.createTag = f),
              (f = s.get("insertTag")),
              f !== void 0 && (this.insertTag = f),
              p.call(this, l, s),
              Array.isArray(o))
            )
              for (var d = 0; d < o.length; d++) {
                var x = o[d],
                  x = this._normalizeItem(x),
                  x = this.option(x);
                this.$element.append(x);
              }
          }
          return (
            (v.prototype.query = function (p, l, s) {
              var o = this;
              (this._removeOldTags(),
                l.term != null && l.page == null
                  ? p.call(this, l, function f(d, x) {
                      for (var w = d.results, D = 0; D < w.length; D++) {
                        var q = w[D],
                          j =
                            q.children != null &&
                            !f({ results: q.children }, !0);
                        if (
                          (q.text || "").toUpperCase() ===
                            (l.term || "").toUpperCase() ||
                          j
                        )
                          return !x && ((d.data = w), void s(d));
                      }
                      if (x) return !0;
                      var R,
                        ue = o.createTag(l);
                      (ue != null &&
                        ((R = o.option(ue)).attr("data-select2-tag", "true"),
                        o.addOptions([R]),
                        o.insertTag(w, ue)),
                        (d.results = w),
                        s(d));
                    })
                  : p.call(this, l, s));
            }),
            (v.prototype.createTag = function (p, l) {
              return l.term == null
                ? null
                : ((l = l.term.trim()), l === "" ? null : { id: l, text: l });
            }),
            (v.prototype.insertTag = function (p, l, s) {
              l.unshift(s);
            }),
            (v.prototype._removeOldTags = function (p) {
              this.$element.find("option[data-select2-tag]").each(function () {
                this.selected || h(this).remove();
              });
            }),
            v
          );
        }),
        M.define("select2/data/tokenizer", ["jquery"], function (h) {
          function v(p, l, s) {
            var o = s.get("tokenizer");
            (o !== void 0 && (this.tokenizer = o), p.call(this, l, s));
          }
          return (
            (v.prototype.bind = function (p, l, s) {
              (p.call(this, l, s),
                (this.$search =
                  l.dropdown.$search ||
                  l.selection.$search ||
                  s.find(".select2-search__field")));
            }),
            (v.prototype.query = function (p, l, s) {
              var o = this;
              l.term = l.term || "";
              var f = this.tokenizer(l, this.options, function (d) {
                var x,
                  w = o._normalizeItem(d);
                (o.$element.find("option").filter(function () {
                  return h(this).val() === w.id;
                }).length ||
                  ((x = o.option(w)).attr("data-select2-tag", !0),
                  o._removeOldTags(),
                  o.addOptions([x])),
                  (x = w),
                  o.trigger("select", { data: x }));
              });
              (f.term !== l.term &&
                (this.$search.length &&
                  (this.$search.val(f.term), this.$search.trigger("focus")),
                (l.term = f.term)),
                p.call(this, l, s));
            }),
            (v.prototype.tokenizer = function (p, l, s, o) {
              for (
                var f = s.get("tokenSeparators") || [],
                  d = l.term,
                  x = 0,
                  w =
                    this.createTag ||
                    function (q) {
                      return { id: q.term, text: q.term };
                    };
                x < d.length;
              ) {
                var D = d[x];
                f.indexOf(D) !== -1
                  ? ((D = d.substr(0, x)),
                    (D = w(h.extend({}, l, { term: D }))) != null
                      ? (o(D), (d = d.substr(x + 1) || ""), (x = 0))
                      : x++)
                  : x++;
              }
              return { term: d };
            }),
            v
          );
        }),
        M.define("select2/data/minimumInputLength", [], function () {
          function h(v, p, l) {
            ((this.minimumInputLength = l.get("minimumInputLength")),
              v.call(this, p, l));
          }
          return (
            (h.prototype.query = function (v, p, l) {
              ((p.term = p.term || ""),
                p.term.length < this.minimumInputLength
                  ? this.trigger("results:message", {
                      message: "inputTooShort",
                      args: {
                        minimum: this.minimumInputLength,
                        input: p.term,
                        params: p,
                      },
                    })
                  : v.call(this, p, l));
            }),
            h
          );
        }),
        M.define("select2/data/maximumInputLength", [], function () {
          function h(v, p, l) {
            ((this.maximumInputLength = l.get("maximumInputLength")),
              v.call(this, p, l));
          }
          return (
            (h.prototype.query = function (v, p, l) {
              ((p.term = p.term || ""),
                0 < this.maximumInputLength &&
                p.term.length > this.maximumInputLength
                  ? this.trigger("results:message", {
                      message: "inputTooLong",
                      args: {
                        maximum: this.maximumInputLength,
                        input: p.term,
                        params: p,
                      },
                    })
                  : v.call(this, p, l));
            }),
            h
          );
        }),
        M.define("select2/data/maximumSelectionLength", [], function () {
          function h(v, p, l) {
            ((this.maximumSelectionLength = l.get("maximumSelectionLength")),
              v.call(this, p, l));
          }
          return (
            (h.prototype.bind = function (v, p, l) {
              var s = this;
              (v.call(this, p, l),
                p.on("select", function () {
                  s._checkIfMaximumSelected();
                }));
            }),
            (h.prototype.query = function (v, p, l) {
              var s = this;
              this._checkIfMaximumSelected(function () {
                v.call(s, p, l);
              });
            }),
            (h.prototype._checkIfMaximumSelected = function (v, p) {
              var l = this;
              this.current(function (s) {
                ((s = s != null ? s.length : 0),
                  0 < l.maximumSelectionLength && s >= l.maximumSelectionLength
                    ? l.trigger("results:message", {
                        message: "maximumSelected",
                        args: { maximum: l.maximumSelectionLength },
                      })
                    : p && p());
              });
            }),
            h
          );
        }),
        M.define("select2/dropdown", ["jquery", "./utils"], function (h, v) {
          function p(l, s) {
            ((this.$element = l),
              (this.options = s),
              p.__super__.constructor.call(this));
          }
          return (
            v.Extend(p, v.Observable),
            (p.prototype.render = function () {
              var l = h(
                '<span class="select2-dropdown"><span class="select2-results"></span></span>',
              );
              return (
                l.attr("dir", this.options.get("dir")),
                (this.$dropdown = l)
              );
            }),
            (p.prototype.bind = function () {}),
            (p.prototype.position = function (l, s) {}),
            (p.prototype.destroy = function () {
              this.$dropdown.remove();
            }),
            p
          );
        }),
        M.define("select2/dropdown/search", ["jquery"], function (h) {
          function v() {}
          return (
            (v.prototype.render = function (o) {
              var l = o.call(this),
                s = this.options.get("translations").get("search"),
                o = h(
                  '<span class="select2-search select2-search--dropdown"><input class="select2-search__field" type="search" tabindex="-1" autocorrect="off" autocapitalize="none" spellcheck="false" role="searchbox" aria-autocomplete="list" /></span>',
                );
              return (
                (this.$searchContainer = o),
                (this.$search = o.find("input")),
                this.$search.prop(
                  "autocomplete",
                  this.options.get("autocomplete"),
                ),
                this.$search.attr("aria-label", s()),
                l.prepend(o),
                l
              );
            }),
            (v.prototype.bind = function (p, l, s) {
              var o = this,
                f = l.id + "-results";
              (p.call(this, l, s),
                this.$search.on("keydown", function (d) {
                  (o.trigger("keypress", d),
                    (o._keyUpPrevented = d.isDefaultPrevented()));
                }),
                this.$search.on("input", function (d) {
                  h(this).off("keyup");
                }),
                this.$search.on("keyup input", function (d) {
                  o.handleSearch(d);
                }),
                l.on("open", function () {
                  (o.$search.attr("tabindex", 0),
                    o.$search.attr("aria-controls", f),
                    o.$search.trigger("focus"),
                    window.setTimeout(function () {
                      o.$search.trigger("focus");
                    }, 0));
                }),
                l.on("close", function () {
                  (o.$search.attr("tabindex", -1),
                    o.$search.removeAttr("aria-controls"),
                    o.$search.removeAttr("aria-activedescendant"),
                    o.$search.val(""),
                    o.$search.trigger("blur"));
                }),
                l.on("focus", function () {
                  l.isOpen() || o.$search.trigger("focus");
                }),
                l.on("results:all", function (d) {
                  (d.query.term != null && d.query.term !== "") ||
                    (o.showSearch(d)
                      ? o.$searchContainer[0].classList.remove(
                          "select2-search--hide",
                        )
                      : o.$searchContainer[0].classList.add(
                          "select2-search--hide",
                        ));
                }),
                l.on("results:focus", function (d) {
                  d.data._resultId
                    ? o.$search.attr("aria-activedescendant", d.data._resultId)
                    : o.$search.removeAttr("aria-activedescendant");
                }));
            }),
            (v.prototype.handleSearch = function (p) {
              var l;
              (this._keyUpPrevented ||
                ((l = this.$search.val()), this.trigger("query", { term: l })),
                (this._keyUpPrevented = !1));
            }),
            (v.prototype.showSearch = function (p, l) {
              return !0;
            }),
            v
          );
        }),
        M.define("select2/dropdown/hidePlaceholder", [], function () {
          function h(v, p, l, s) {
            ((this.placeholder = this.normalizePlaceholder(
              l.get("placeholder"),
            )),
              v.call(this, p, l, s));
          }
          return (
            (h.prototype.append = function (v, p) {
              ((p.results = this.removePlaceholder(p.results)),
                v.call(this, p));
            }),
            (h.prototype.normalizePlaceholder = function (v, p) {
              return (p = typeof p == "string" ? { id: "", text: p } : p);
            }),
            (h.prototype.removePlaceholder = function (v, p) {
              for (var l = p.slice(0), s = p.length - 1; 0 <= s; s--) {
                var o = p[s];
                this.placeholder.id === o.id && l.splice(s, 1);
              }
              return l;
            }),
            h
          );
        }),
        M.define("select2/dropdown/infiniteScroll", ["jquery"], function (h) {
          function v(p, l, s, o) {
            ((this.lastParams = {}),
              p.call(this, l, s, o),
              (this.$loadingMore = this.createLoadingMore()),
              (this.loading = !1));
          }
          return (
            (v.prototype.append = function (p, l) {
              (this.$loadingMore.remove(),
                (this.loading = !1),
                p.call(this, l),
                this.showLoadingMore(l) &&
                  (this.$results.append(this.$loadingMore),
                  this.loadMoreIfNeeded()));
            }),
            (v.prototype.bind = function (p, l, s) {
              var o = this;
              (p.call(this, l, s),
                l.on("query", function (f) {
                  ((o.lastParams = f), (o.loading = !0));
                }),
                l.on("query:append", function (f) {
                  ((o.lastParams = f), (o.loading = !0));
                }),
                this.$results.on("scroll", this.loadMoreIfNeeded.bind(this)));
            }),
            (v.prototype.loadMoreIfNeeded = function () {
              var p = h.contains(
                document.documentElement,
                this.$loadingMore[0],
              );
              !this.loading &&
                p &&
                ((p =
                  this.$results.offset().top + this.$results.outerHeight(!1)),
                this.$loadingMore.offset().top +
                  this.$loadingMore.outerHeight(!1) <=
                  p + 50 && this.loadMore());
            }),
            (v.prototype.loadMore = function () {
              this.loading = !0;
              var p = h.extend({}, { page: 1 }, this.lastParams);
              (p.page++, this.trigger("query:append", p));
            }),
            (v.prototype.showLoadingMore = function (p, l) {
              return l.pagination && l.pagination.more;
            }),
            (v.prototype.createLoadingMore = function () {
              var p = h(
                  '<li class="select2-results__option select2-results__option--load-more"role="option" aria-disabled="true"></li>',
                ),
                l = this.options.get("translations").get("loadingMore");
              return (p.html(l(this.lastParams)), p);
            }),
            v
          );
        }),
        M.define(
          "select2/dropdown/attachBody",
          ["jquery", "../utils"],
          function (h, v) {
            function p(l, s, o) {
              ((this.$dropdownParent = h(
                o.get("dropdownParent") || document.body,
              )),
                l.call(this, s, o));
            }
            return (
              (p.prototype.bind = function (l, s, o) {
                var f = this;
                (l.call(this, s, o),
                  s.on("open", function () {
                    (f._showDropdown(),
                      f._attachPositioningHandler(s),
                      f._bindContainerResultHandlers(s));
                  }),
                  s.on("close", function () {
                    (f._hideDropdown(), f._detachPositioningHandler(s));
                  }),
                  this.$dropdownContainer.on("mousedown", function (d) {
                    d.stopPropagation();
                  }));
              }),
              (p.prototype.destroy = function (l) {
                (l.call(this), this.$dropdownContainer.remove());
              }),
              (p.prototype.position = function (l, s, o) {
                (s.attr("class", o.attr("class")),
                  s[0].classList.remove("select2"),
                  s[0].classList.add("select2-container--open"),
                  s.css({ position: "absolute", top: -999999 }),
                  (this.$container = o));
              }),
              (p.prototype.render = function (o) {
                var s = h("<span></span>"),
                  o = o.call(this);
                return (s.append(o), (this.$dropdownContainer = s));
              }),
              (p.prototype._hideDropdown = function (l) {
                this.$dropdownContainer.detach();
              }),
              (p.prototype._bindContainerResultHandlers = function (l, s) {
                var o;
                this._containerResultsHandlersBound ||
                  ((o = this),
                  s.on("results:all", function () {
                    (o._positionDropdown(), o._resizeDropdown());
                  }),
                  s.on("results:append", function () {
                    (o._positionDropdown(), o._resizeDropdown());
                  }),
                  s.on("results:message", function () {
                    (o._positionDropdown(), o._resizeDropdown());
                  }),
                  s.on("select", function () {
                    (o._positionDropdown(), o._resizeDropdown());
                  }),
                  s.on("unselect", function () {
                    (o._positionDropdown(), o._resizeDropdown());
                  }),
                  (this._containerResultsHandlersBound = !0));
              }),
              (p.prototype._attachPositioningHandler = function (l, w) {
                var o = this,
                  f = "scroll.select2." + w.id,
                  d = "resize.select2." + w.id,
                  x = "orientationchange.select2." + w.id,
                  w = this.$container.parents().filter(v.hasScroll);
                (w.each(function () {
                  v.StoreData(this, "select2-scroll-position", {
                    x: h(this).scrollLeft(),
                    y: h(this).scrollTop(),
                  });
                }),
                  w.on(f, function (D) {
                    var q = v.GetData(this, "select2-scroll-position");
                    h(this).scrollTop(q.y);
                  }),
                  h(window).on(f + " " + d + " " + x, function (D) {
                    (o._positionDropdown(), o._resizeDropdown());
                  }));
              }),
              (p.prototype._detachPositioningHandler = function (l, d) {
                var o = "scroll.select2." + d.id,
                  f = "resize.select2." + d.id,
                  d = "orientationchange.select2." + d.id;
                (this.$container.parents().filter(v.hasScroll).off(o),
                  h(window).off(o + " " + f + " " + d));
              }),
              (p.prototype._positionDropdown = function () {
                var D = h(window),
                  l = this.$dropdown[0].classList.contains(
                    "select2-dropdown--above",
                  ),
                  s = this.$dropdown[0].classList.contains(
                    "select2-dropdown--below",
                  ),
                  o = null,
                  f = this.$container.offset();
                f.bottom = f.top + this.$container.outerHeight(!1);
                var d = { height: this.$container.outerHeight(!1) };
                ((d.top = f.top), (d.bottom = f.top + d.height));
                var x = this.$dropdown.outerHeight(!1),
                  q = D.scrollTop(),
                  j = D.scrollTop() + D.height(),
                  w = q < f.top - x,
                  D = j > f.bottom + x,
                  q = { left: f.left, top: d.bottom },
                  j = this.$dropdownParent;
                (j.css("position") === "static" && (j = j.offsetParent()),
                  (f = { top: 0, left: 0 }),
                  (h.contains(document.body, j[0]) || j[0].isConnected) &&
                    (f = j.offset()),
                  (q.top -= f.top),
                  (q.left -= f.left),
                  l || s || (o = "below"),
                  D || !w || l ? !w && D && l && (o = "below") : (o = "above"),
                  (o == "above" || (l && o !== "below")) &&
                    (q.top = d.top - f.top - x),
                  o != null &&
                    (this.$dropdown[0].classList.remove(
                      "select2-dropdown--below",
                    ),
                    this.$dropdown[0].classList.remove(
                      "select2-dropdown--above",
                    ),
                    this.$dropdown[0].classList.add("select2-dropdown--" + o),
                    this.$container[0].classList.remove(
                      "select2-container--below",
                    ),
                    this.$container[0].classList.remove(
                      "select2-container--above",
                    ),
                    this.$container[0].classList.add(
                      "select2-container--" + o,
                    )),
                  this.$dropdownContainer.css(q));
              }),
              (p.prototype._resizeDropdown = function () {
                var l = { width: this.$container.outerWidth(!1) + "px" };
                (this.options.get("dropdownAutoWidth") &&
                  ((l.minWidth = l.width),
                  (l.position = "relative"),
                  (l.width = "auto")),
                  this.$dropdown.css(l));
              }),
              (p.prototype._showDropdown = function (l) {
                (this.$dropdownContainer.appendTo(this.$dropdownParent),
                  this._positionDropdown(),
                  this._resizeDropdown());
              }),
              p
            );
          },
        ),
        M.define("select2/dropdown/minimumResultsForSearch", [], function () {
          function h(v, p, l, s) {
            ((this.minimumResultsForSearch = l.get("minimumResultsForSearch")),
              this.minimumResultsForSearch < 0 &&
                (this.minimumResultsForSearch = 1 / 0),
              v.call(this, p, l, s));
          }
          return (
            (h.prototype.showSearch = function (v, p) {
              return (
                !(
                  (function l(s) {
                    for (var o = 0, f = 0; f < s.length; f++) {
                      var d = s[f];
                      d.children ? (o += l(d.children)) : o++;
                    }
                    return o;
                  })(p.data.results) < this.minimumResultsForSearch
                ) && v.call(this, p)
              );
            }),
            h
          );
        }),
        M.define("select2/dropdown/selectOnClose", ["../utils"], function (h) {
          function v() {}
          return (
            (v.prototype.bind = function (p, l, s) {
              var o = this;
              (p.call(this, l, s),
                l.on("close", function (f) {
                  o._handleSelectOnClose(f);
                }));
            }),
            (v.prototype._handleSelectOnClose = function (p, l) {
              if (l && l.originalSelect2Event != null) {
                var s = l.originalSelect2Event;
                if (s._type === "select" || s._type === "unselect") return;
              }
              ((s = this.getHighlightedResults()),
                s.length < 1 ||
                  ((s = h.GetData(s[0], "data")).element != null &&
                    s.element.selected) ||
                  (s.element == null && s.selected) ||
                  this.trigger("select", { data: s }));
            }),
            v
          );
        }),
        M.define("select2/dropdown/closeOnSelect", [], function () {
          function h() {}
          return (
            (h.prototype.bind = function (v, p, l) {
              var s = this;
              (v.call(this, p, l),
                p.on("select", function (o) {
                  s._selectTriggered(o);
                }),
                p.on("unselect", function (o) {
                  s._selectTriggered(o);
                }));
            }),
            (h.prototype._selectTriggered = function (v, p) {
              var l = p.originalEvent;
              (l && (l.ctrlKey || l.metaKey)) ||
                this.trigger("close", {
                  originalEvent: l,
                  originalSelect2Event: p,
                });
            }),
            h
          );
        }),
        M.define("select2/dropdown/dropdownCss", ["../utils"], function (h) {
          function v() {}
          return (
            (v.prototype.render = function (s) {
              var l = s.call(this),
                s = this.options.get("dropdownCssClass") || "";
              return (
                s.indexOf(":all:") !== -1 &&
                  ((s = s.replace(":all:", "")),
                  h.copyNonInternalCssClasses(l[0], this.$element[0])),
                l.addClass(s),
                l
              );
            }),
            v
          );
        }),
        M.define(
          "select2/dropdown/tagsSearchHighlight",
          ["../utils"],
          function (h) {
            function v() {}
            return (
              (v.prototype.highlightFirstItem = function (p) {
                var l = this.$results.find(
                  ".select2-results__option--selectable:not(.select2-results__option--selected)",
                );
                if (0 < l.length) {
                  var s = l.first(),
                    l = h.GetData(s[0], "data").element;
                  if (
                    l &&
                    l.getAttribute &&
                    l.getAttribute("data-select2-tag") === "true"
                  )
                    return void s.trigger("mouseenter");
                }
                p.call(this);
              }),
              v
            );
          },
        ),
        M.define("select2/i18n/en", [], function () {
          return {
            errorLoading: function () {
              return "The results could not be loaded.";
            },
            inputTooLong: function (p) {
              var v = p.input.length - p.maximum,
                p = "Please delete " + v + " character";
              return (v != 1 && (p += "s"), p);
            },
            inputTooShort: function (h) {
              return (
                "Please enter " +
                (h.minimum - h.input.length) +
                " or more characters"
              );
            },
            loadingMore: function () {
              return "Loading more results…";
            },
            maximumSelected: function (h) {
              var v = "You can only select " + h.maximum + " item";
              return (h.maximum != 1 && (v += "s"), v);
            },
            noResults: function () {
              return "No results found";
            },
            searching: function () {
              return "Searching…";
            },
            removeAllItems: function () {
              return "Remove all items";
            },
            removeItem: function () {
              return "Remove item";
            },
            search: function () {
              return "Search";
            },
          };
        }),
        M.define(
          "select2/defaults",
          [
            "jquery",
            "./results",
            "./selection/single",
            "./selection/multiple",
            "./selection/placeholder",
            "./selection/allowClear",
            "./selection/search",
            "./selection/selectionCss",
            "./selection/eventRelay",
            "./utils",
            "./translation",
            "./diacritics",
            "./data/select",
            "./data/array",
            "./data/ajax",
            "./data/tags",
            "./data/tokenizer",
            "./data/minimumInputLength",
            "./data/maximumInputLength",
            "./data/maximumSelectionLength",
            "./dropdown",
            "./dropdown/search",
            "./dropdown/hidePlaceholder",
            "./dropdown/infiniteScroll",
            "./dropdown/attachBody",
            "./dropdown/minimumResultsForSearch",
            "./dropdown/selectOnClose",
            "./dropdown/closeOnSelect",
            "./dropdown/dropdownCss",
            "./dropdown/tagsSearchHighlight",
            "./i18n/en",
          ],
          function (
            h,
            v,
            p,
            l,
            s,
            o,
            f,
            d,
            x,
            w,
            D,
            q,
            j,
            R,
            ue,
            he,
            le,
            fe,
            Ne,
            ft,
            Qe,
            De,
            Bt,
            Ze,
            dt,
            jt,
            Gt,
            Ct,
            pt,
            Pe,
            mn,
          ) {
            function Ye() {
              this.reset();
            }
            return (
              (Ye.prototype.apply = function (O) {
                var re;
                ((O = h.extend(!0, {}, this.defaults, O)).dataAdapter == null &&
                  (O.ajax != null
                    ? (O.dataAdapter = ue)
                    : O.data != null
                      ? (O.dataAdapter = R)
                      : (O.dataAdapter = j),
                  0 < O.minimumInputLength &&
                    (O.dataAdapter = w.Decorate(O.dataAdapter, fe)),
                  0 < O.maximumInputLength &&
                    (O.dataAdapter = w.Decorate(O.dataAdapter, Ne)),
                  0 < O.maximumSelectionLength &&
                    (O.dataAdapter = w.Decorate(O.dataAdapter, ft)),
                  O.tags && (O.dataAdapter = w.Decorate(O.dataAdapter, he)),
                  (O.tokenSeparators == null && O.tokenizer == null) ||
                    (O.dataAdapter = w.Decorate(O.dataAdapter, le))),
                  O.resultsAdapter == null &&
                    ((O.resultsAdapter = v),
                    O.ajax != null &&
                      (O.resultsAdapter = w.Decorate(O.resultsAdapter, Ze)),
                    O.placeholder != null &&
                      (O.resultsAdapter = w.Decorate(O.resultsAdapter, Bt)),
                    O.selectOnClose &&
                      (O.resultsAdapter = w.Decorate(O.resultsAdapter, Gt)),
                    O.tags &&
                      (O.resultsAdapter = w.Decorate(O.resultsAdapter, Pe))),
                  O.dropdownAdapter == null &&
                    (O.multiple
                      ? (O.dropdownAdapter = Qe)
                      : ((re = w.Decorate(Qe, De)), (O.dropdownAdapter = re)),
                    O.minimumResultsForSearch !== 0 &&
                      (O.dropdownAdapter = w.Decorate(O.dropdownAdapter, jt)),
                    O.closeOnSelect &&
                      (O.dropdownAdapter = w.Decorate(O.dropdownAdapter, Ct)),
                    O.dropdownCssClass != null &&
                      (O.dropdownAdapter = w.Decorate(O.dropdownAdapter, pt)),
                    (O.dropdownAdapter = w.Decorate(O.dropdownAdapter, dt))),
                  O.selectionAdapter == null &&
                    (O.multiple
                      ? (O.selectionAdapter = l)
                      : (O.selectionAdapter = p),
                    O.placeholder != null &&
                      (O.selectionAdapter = w.Decorate(O.selectionAdapter, s)),
                    O.allowClear &&
                      (O.selectionAdapter = w.Decorate(O.selectionAdapter, o)),
                    O.multiple &&
                      (O.selectionAdapter = w.Decorate(O.selectionAdapter, f)),
                    O.selectionCssClass != null &&
                      (O.selectionAdapter = w.Decorate(O.selectionAdapter, d)),
                    (O.selectionAdapter = w.Decorate(O.selectionAdapter, x))),
                  (O.language = this._resolveLanguage(O.language)),
                  O.language.push("en"));
                for (var te = [], se = 0; se < O.language.length; se++) {
                  var P = O.language[se];
                  te.indexOf(P) === -1 && te.push(P);
                }
                return (
                  (O.language = te),
                  (O.translations = this._processTranslations(
                    O.language,
                    O.debug,
                  )),
                  O
                );
              }),
              (Ye.prototype.reset = function () {
                function O(re) {
                  return re.replace(/[^\u0000-\u007E]/g, function (te) {
                    return q[te] || te;
                  });
                }
                this.defaults = {
                  amdLanguageBase: "./i18n/",
                  autocomplete: "off",
                  closeOnSelect: !0,
                  debug: !1,
                  dropdownAutoWidth: !1,
                  escapeMarkup: w.escapeMarkup,
                  language: {},
                  matcher: function re(te, se) {
                    if (te.term == null || te.term.trim() === "") return se;
                    if (se.children && 0 < se.children.length) {
                      for (
                        var P = h.extend(!0, {}, se),
                          J = se.children.length - 1;
                        0 <= J;
                        J--
                      )
                        re(te, se.children[J]) == null &&
                          P.children.splice(J, 1);
                      return 0 < P.children.length ? P : re(te, P);
                    }
                    var qt = O(se.text).toUpperCase(),
                      Nt = O(te.term).toUpperCase();
                    return -1 < qt.indexOf(Nt) ? se : null;
                  },
                  minimumInputLength: 0,
                  maximumInputLength: 0,
                  maximumSelectionLength: 0,
                  minimumResultsForSearch: 0,
                  selectOnClose: !1,
                  scrollAfterSelect: !1,
                  sorter: function (re) {
                    return re;
                  },
                  templateResult: function (re) {
                    return re.text;
                  },
                  templateSelection: function (re) {
                    return re.text;
                  },
                  theme: "default",
                  width: "resolve",
                };
              }),
              (Ye.prototype.applyFromElement = function (O, J) {
                var te = O.language,
                  se = this.defaults.language,
                  P = J.prop("lang"),
                  J = J.closest("[lang]").prop("lang"),
                  J = Array.prototype.concat.call(
                    this._resolveLanguage(P),
                    this._resolveLanguage(te),
                    this._resolveLanguage(se),
                    this._resolveLanguage(J),
                  );
                return ((O.language = J), O);
              }),
              (Ye.prototype._resolveLanguage = function (O) {
                if (!O) return [];
                if (h.isEmptyObject(O)) return [];
                if (h.isPlainObject(O)) return [O];
                for (
                  var re, te = Array.isArray(O) ? O : [O], se = [], P = 0;
                  P < te.length;
                  P++
                )
                  (se.push(te[P]),
                    typeof te[P] == "string" &&
                      0 < te[P].indexOf("-") &&
                      ((re = te[P].split("-")[0]), se.push(re)));
                return se;
              }),
              (Ye.prototype._processTranslations = function (O, re) {
                for (var te = new D(), se = 0; se < O.length; se++) {
                  var P = new D(),
                    J = O[se];
                  if (typeof J == "string")
                    try {
                      P = D.loadPath(J);
                    } catch {
                      try {
                        ((J = this.defaults.amdLanguageBase + J),
                          (P = D.loadPath(J)));
                      } catch {
                        re &&
                          window.console &&
                          console.warn &&
                          console.warn(
                            'Select2: The language file for "' +
                              J +
                              '" could not be automatically loaded. A fallback will be used instead.',
                          );
                      }
                    }
                  else P = h.isPlainObject(J) ? new D(J) : J;
                  te.extend(P);
                }
                return te;
              }),
              (Ye.prototype.set = function (O, re) {
                var te = {};
                ((te[h.camelCase(O)] = re),
                  (te = w._convertData(te)),
                  h.extend(!0, this.defaults, te));
              }),
              new Ye()
            );
          },
        ),
        M.define(
          "select2/options",
          ["jquery", "./defaults", "./utils"],
          function (h, v, p) {
            function l(s, o) {
              ((this.options = s),
                o != null && this.fromElement(o),
                o != null &&
                  (this.options = v.applyFromElement(this.options, o)),
                (this.options = v.apply(this.options)));
            }
            return (
              (l.prototype.fromElement = function (s) {
                var o = ["select2"];
                (this.options.multiple == null &&
                  (this.options.multiple = s.prop("multiple")),
                  this.options.disabled == null &&
                    (this.options.disabled = s.prop("disabled")),
                  this.options.autocomplete == null &&
                    s.prop("autocomplete") &&
                    (this.options.autocomplete = s.prop("autocomplete")),
                  this.options.dir == null &&
                    (s.prop("dir")
                      ? (this.options.dir = s.prop("dir"))
                      : s.closest("[dir]").prop("dir")
                        ? (this.options.dir = s.closest("[dir]").prop("dir"))
                        : (this.options.dir = "ltr")),
                  s.prop("disabled", this.options.disabled),
                  s.prop("multiple", this.options.multiple),
                  p.GetData(s[0], "select2Tags") &&
                    (this.options.debug &&
                      window.console &&
                      console.warn &&
                      console.warn(
                        'Select2: The `data-select2-tags` attribute has been changed to use the `data-data` and `data-tags="true"` attributes and will be removed in future versions of Select2.',
                      ),
                    p.StoreData(s[0], "data", p.GetData(s[0], "select2Tags")),
                    p.StoreData(s[0], "tags", !0)),
                  p.GetData(s[0], "ajaxUrl") &&
                    (this.options.debug &&
                      window.console &&
                      console.warn &&
                      console.warn(
                        "Select2: The `data-ajax-url` attribute has been changed to `data-ajax--url` and support for the old attribute will be removed in future versions of Select2.",
                      ),
                    s.attr("ajax--url", p.GetData(s[0], "ajaxUrl")),
                    p.StoreData(s[0], "ajax-Url", p.GetData(s[0], "ajaxUrl"))));
                var f = {};
                function d(R, ue) {
                  return ue.toUpperCase();
                }
                for (var x = 0; x < s[0].attributes.length; x++) {
                  var w = s[0].attributes[x].name,
                    D = "data-";
                  w.substr(0, D.length) == D &&
                    ((w = w.substring(D.length)),
                    (D = p.GetData(s[0], w)),
                    (f[w.replace(/-([a-z])/g, d)] = D));
                }
                h.fn.jquery &&
                  h.fn.jquery.substr(0, 2) == "1." &&
                  s[0].dataset &&
                  (f = h.extend(!0, {}, s[0].dataset, f));
                var q,
                  j = h.extend(!0, {}, p.GetData(s[0]), f);
                for (q in (j = p._convertData(j)))
                  -1 < o.indexOf(q) ||
                    (h.isPlainObject(this.options[q])
                      ? h.extend(this.options[q], j[q])
                      : (this.options[q] = j[q]));
                return this;
              }),
              (l.prototype.get = function (s) {
                return this.options[s];
              }),
              (l.prototype.set = function (s, o) {
                this.options[s] = o;
              }),
              l
            );
          },
        ),
        M.define(
          "select2/core",
          ["jquery", "./options", "./utils", "./keys"],
          function (h, v, p, l) {
            var s = function (o, f) {
              (p.GetData(o[0], "select2") != null &&
                p.GetData(o[0], "select2").destroy(),
                (this.$element = o),
                (this.id = this._generateId(o)),
                (f = f || {}),
                (this.options = new v(f, o)),
                s.__super__.constructor.call(this));
              var d = o.attr("tabindex") || 0;
              (p.StoreData(o[0], "old-tabindex", d),
                o.attr("tabindex", "-1"),
                (f = this.options.get("dataAdapter")),
                (this.dataAdapter = new f(o, this.options)),
                (d = this.render()),
                this._placeContainer(d),
                (f = this.options.get("selectionAdapter")),
                (this.selection = new f(o, this.options)),
                (this.$selection = this.selection.render()),
                this.selection.position(this.$selection, d),
                (f = this.options.get("dropdownAdapter")),
                (this.dropdown = new f(o, this.options)),
                (this.$dropdown = this.dropdown.render()),
                this.dropdown.position(this.$dropdown, d),
                (d = this.options.get("resultsAdapter")),
                (this.results = new d(o, this.options, this.dataAdapter)),
                (this.$results = this.results.render()),
                this.results.position(this.$results, this.$dropdown));
              var x = this;
              (this._bindAdapters(),
                this._registerDomEvents(),
                this._registerDataEvents(),
                this._registerSelectionEvents(),
                this._registerDropdownEvents(),
                this._registerResultsEvents(),
                this._registerEvents(),
                this.dataAdapter.current(function (w) {
                  x.trigger("selection:update", { data: w });
                }),
                o[0].classList.add("select2-hidden-accessible"),
                o.attr("aria-hidden", "true"),
                this._syncAttributes(),
                p.StoreData(o[0], "select2", this),
                o.data("select2", this));
            };
            return (
              p.Extend(s, p.Observable),
              (s.prototype._generateId = function (o) {
                return (
                  "select2-" +
                  (o.attr("id") != null
                    ? o.attr("id")
                    : o.attr("name") != null
                      ? o.attr("name") + "-" + p.generateChars(2)
                      : p.generateChars(4)
                  ).replace(/(:|\.|\[|\]|,)/g, "")
                );
              }),
              (s.prototype._placeContainer = function (o) {
                o.insertAfter(this.$element);
                var f = this._resolveWidth(
                  this.$element,
                  this.options.get("width"),
                );
                f != null && o.css("width", f);
              }),
              (s.prototype._resolveWidth = function (o, f) {
                var d =
                  /^width:(([-+]?([0-9]*\.)?[0-9]+)(px|em|ex|%|in|cm|mm|pt|pc))/i;
                if (f == "resolve") {
                  var x = this._resolveWidth(o, "style");
                  return x ?? this._resolveWidth(o, "element");
                }
                if (f == "element")
                  return ((x = o.outerWidth(!1)), x <= 0 ? "auto" : x + "px");
                if (f != "style")
                  return f != "computedstyle"
                    ? f
                    : window.getComputedStyle(o[0]).width;
                if (((o = o.attr("style")), typeof o != "string")) return null;
                for (var w = o.split(";"), D = 0, q = w.length; D < q; D += 1) {
                  var j = w[D].replace(/\s/g, "").match(d);
                  if (j !== null && 1 <= j.length) return j[1];
                }
                return null;
              }),
              (s.prototype._bindAdapters = function () {
                (this.dataAdapter.bind(this, this.$container),
                  this.selection.bind(this, this.$container),
                  this.dropdown.bind(this, this.$container),
                  this.results.bind(this, this.$container));
              }),
              (s.prototype._registerDomEvents = function () {
                var o = this;
                (this.$element.on("change.select2", function () {
                  o.dataAdapter.current(function (f) {
                    o.trigger("selection:update", { data: f });
                  });
                }),
                  this.$element.on("focus.select2", function (f) {
                    o.trigger("focus", f);
                  }),
                  (this._syncA = p.bind(this._syncAttributes, this)),
                  (this._syncS = p.bind(this._syncSubtree, this)),
                  (this._observer = new window.MutationObserver(function (f) {
                    (o._syncA(), o._syncS(f));
                  })),
                  this._observer.observe(this.$element[0], {
                    attributes: !0,
                    childList: !0,
                    subtree: !1,
                  }));
              }),
              (s.prototype._registerDataEvents = function () {
                var o = this;
                this.dataAdapter.on("*", function (f, d) {
                  o.trigger(f, d);
                });
              }),
              (s.prototype._registerSelectionEvents = function () {
                var o = this,
                  f = ["toggle", "focus"];
                (this.selection.on("toggle", function () {
                  o.toggleDropdown();
                }),
                  this.selection.on("focus", function (d) {
                    o.focus(d);
                  }),
                  this.selection.on("*", function (d, x) {
                    f.indexOf(d) === -1 && o.trigger(d, x);
                  }));
              }),
              (s.prototype._registerDropdownEvents = function () {
                var o = this;
                this.dropdown.on("*", function (f, d) {
                  o.trigger(f, d);
                });
              }),
              (s.prototype._registerResultsEvents = function () {
                var o = this;
                this.results.on("*", function (f, d) {
                  o.trigger(f, d);
                });
              }),
              (s.prototype._registerEvents = function () {
                var o = this;
                (this.on("open", function () {
                  o.$container[0].classList.add("select2-container--open");
                }),
                  this.on("close", function () {
                    o.$container[0].classList.remove("select2-container--open");
                  }),
                  this.on("enable", function () {
                    o.$container[0].classList.remove(
                      "select2-container--disabled",
                    );
                  }),
                  this.on("disable", function () {
                    o.$container[0].classList.add(
                      "select2-container--disabled",
                    );
                  }),
                  this.on("blur", function () {
                    o.$container[0].classList.remove(
                      "select2-container--focus",
                    );
                  }),
                  this.on("query", function (f) {
                    (o.isOpen() || o.trigger("open", {}),
                      this.dataAdapter.query(f, function (d) {
                        o.trigger("results:all", { data: d, query: f });
                      }));
                  }),
                  this.on("query:append", function (f) {
                    this.dataAdapter.query(f, function (d) {
                      o.trigger("results:append", { data: d, query: f });
                    });
                  }),
                  this.on("keypress", function (f) {
                    var d = f.which;
                    o.isOpen()
                      ? d === l.ESC || (d === l.UP && f.altKey)
                        ? (o.close(f), f.preventDefault())
                        : d === l.ENTER || d === l.TAB
                          ? (o.trigger("results:select", {}),
                            f.preventDefault())
                          : d === l.SPACE && f.ctrlKey
                            ? (o.trigger("results:toggle", {}),
                              f.preventDefault())
                            : d === l.UP
                              ? (o.trigger("results:previous", {}),
                                f.preventDefault())
                              : d === l.DOWN &&
                                (o.trigger("results:next", {}),
                                f.preventDefault())
                      : (d === l.ENTER ||
                          d === l.SPACE ||
                          (d === l.DOWN && f.altKey)) &&
                        (o.open(), f.preventDefault());
                  }));
              }),
              (s.prototype._syncAttributes = function () {
                (this.options.set("disabled", this.$element.prop("disabled")),
                  this.isDisabled()
                    ? (this.isOpen() && this.close(),
                      this.trigger("disable", {}))
                    : this.trigger("enable", {}));
              }),
              (s.prototype._isChangeMutation = function (o) {
                var f = this;
                if (o.addedNodes && 0 < o.addedNodes.length) {
                  for (var d = 0; d < o.addedNodes.length; d++)
                    if (o.addedNodes[d].selected) return !0;
                } else {
                  if (o.removedNodes && 0 < o.removedNodes.length) return !0;
                  if (Array.isArray(o))
                    return o.some(function (x) {
                      return f._isChangeMutation(x);
                    });
                }
                return !1;
              }),
              (s.prototype._syncSubtree = function (f) {
                var f = this._isChangeMutation(f),
                  d = this;
                f &&
                  this.dataAdapter.current(function (x) {
                    d.trigger("selection:update", { data: x });
                  });
              }),
              (s.prototype.trigger = function (o, f) {
                var d = s.__super__.trigger,
                  x = {
                    open: "opening",
                    close: "closing",
                    select: "selecting",
                    unselect: "unselecting",
                    clear: "clearing",
                  };
                if ((f === void 0 && (f = {}), o in x)) {
                  var w = x[o],
                    x = { prevented: !1, name: o, args: f };
                  if ((d.call(this, w, x), x.prevented))
                    return void (f.prevented = !0);
                }
                d.call(this, o, f);
              }),
              (s.prototype.toggleDropdown = function () {
                this.isDisabled() ||
                  (this.isOpen() ? this.close() : this.open());
              }),
              (s.prototype.open = function () {
                this.isOpen() || this.isDisabled() || this.trigger("query", {});
              }),
              (s.prototype.close = function (o) {
                this.isOpen() && this.trigger("close", { originalEvent: o });
              }),
              (s.prototype.isEnabled = function () {
                return !this.isDisabled();
              }),
              (s.prototype.isDisabled = function () {
                return this.options.get("disabled");
              }),
              (s.prototype.isOpen = function () {
                return this.$container[0].classList.contains(
                  "select2-container--open",
                );
              }),
              (s.prototype.hasFocus = function () {
                return this.$container[0].classList.contains(
                  "select2-container--focus",
                );
              }),
              (s.prototype.focus = function (o) {
                this.hasFocus() ||
                  (this.$container[0].classList.add("select2-container--focus"),
                  this.trigger("focus", {}));
              }),
              (s.prototype.enable = function (o) {
                (this.options.get("debug") &&
                  window.console &&
                  console.warn &&
                  console.warn(
                    'Select2: The `select2("enable")` method has been deprecated and will be removed in later Select2 versions. Use $element.prop("disabled") instead.',
                  ),
                  (o = !(o = o == null || o.length === 0 ? [!0] : o)[0]),
                  this.$element.prop("disabled", o));
              }),
              (s.prototype.data = function () {
                this.options.get("debug") &&
                  0 < arguments.length &&
                  window.console &&
                  console.warn &&
                  console.warn(
                    'Select2: Data can no longer be set using `select2("data")`. You should consider setting the value instead using `$element.val()`.',
                  );
                var o = [];
                return (
                  this.dataAdapter.current(function (f) {
                    o = f;
                  }),
                  o
                );
              }),
              (s.prototype.val = function (o) {
                if (
                  (this.options.get("debug") &&
                    window.console &&
                    console.warn &&
                    console.warn(
                      'Select2: The `select2("val")` method has been deprecated and will be removed in later Select2 versions. Use $element.val() instead.',
                    ),
                  o == null || o.length === 0)
                )
                  return this.$element.val();
                ((o = o[0]),
                  Array.isArray(o) &&
                    (o = o.map(function (f) {
                      return f.toString();
                    })),
                  this.$element.val(o).trigger("input").trigger("change"));
              }),
              (s.prototype.destroy = function () {
                (p.RemoveData(this.$container[0]),
                  this.$container.remove(),
                  this._observer.disconnect(),
                  (this._observer = null),
                  (this._syncA = null),
                  (this._syncS = null),
                  this.$element.off(".select2"),
                  this.$element.attr(
                    "tabindex",
                    p.GetData(this.$element[0], "old-tabindex"),
                  ),
                  this.$element[0].classList.remove(
                    "select2-hidden-accessible",
                  ),
                  this.$element.attr("aria-hidden", "false"),
                  p.RemoveData(this.$element[0]),
                  this.$element.removeData("select2"),
                  this.dataAdapter.destroy(),
                  this.selection.destroy(),
                  this.dropdown.destroy(),
                  this.results.destroy(),
                  (this.dataAdapter = null),
                  (this.selection = null),
                  (this.dropdown = null),
                  (this.results = null));
              }),
              (s.prototype.render = function () {
                var o = h(
                  '<span class="select2 select2-container"><span class="selection"></span><span class="dropdown-wrapper" aria-hidden="true"></span></span>',
                );
                return (
                  o.attr("dir", this.options.get("dir")),
                  (this.$container = o),
                  this.$container[0].classList.add(
                    "select2-container--" + this.options.get("theme"),
                  ),
                  p.StoreData(o[0], "element", this.$element),
                  o
                );
              }),
              s
            );
          },
        ),
        M.define("select2/dropdown/attachContainer", [], function () {
          function h(v, p, l) {
            v.call(this, p, l);
          }
          return (
            (h.prototype.position = function (v, p, l) {
              (l.find(".dropdown-wrapper").append(p),
                p[0].classList.add("select2-dropdown--below"),
                l[0].classList.add("select2-container--below"));
            }),
            h
          );
        }),
        M.define("select2/dropdown/stopPropagation", [], function () {
          function h() {}
          return (
            (h.prototype.bind = function (v, p, l) {
              (v.call(this, p, l),
                this.$dropdown.on(
                  [
                    "blur",
                    "change",
                    "click",
                    "dblclick",
                    "focus",
                    "focusin",
                    "focusout",
                    "input",
                    "keydown",
                    "keyup",
                    "keypress",
                    "mousedown",
                    "mouseenter",
                    "mouseleave",
                    "mousemove",
                    "mouseover",
                    "mouseup",
                    "search",
                    "touchend",
                    "touchstart",
                  ].join(" "),
                  function (s) {
                    s.stopPropagation();
                  },
                ));
            }),
            h
          );
        }),
        M.define("select2/selection/stopPropagation", [], function () {
          function h() {}
          return (
            (h.prototype.bind = function (v, p, l) {
              (v.call(this, p, l),
                this.$selection.on(
                  [
                    "blur",
                    "change",
                    "click",
                    "dblclick",
                    "focus",
                    "focusin",
                    "focusout",
                    "input",
                    "keydown",
                    "keyup",
                    "keypress",
                    "mousedown",
                    "mouseenter",
                    "mouseleave",
                    "mousemove",
                    "mouseover",
                    "mouseup",
                    "search",
                    "touchend",
                    "touchstart",
                  ].join(" "),
                  function (s) {
                    s.stopPropagation();
                  },
                ));
            }),
            h
          );
        }),
        (U = function (h) {
          var v,
            p,
            l = [
              "wheel",
              "mousewheel",
              "DOMMouseScroll",
              "MozMousePixelScroll",
            ],
            s =
              "onwheel" in document || 9 <= document.documentMode
                ? ["wheel"]
                : ["mousewheel", "DomMouseScroll", "MozMousePixelScroll"],
            o = Array.prototype.slice;
          if (h.event.fixHooks)
            for (var f = l.length; f; )
              h.event.fixHooks[l[--f]] = h.event.mouseHooks;
          var d = (h.event.special.mousewheel = {
            version: "3.1.12",
            setup: function () {
              if (this.addEventListener)
                for (var q = s.length; q; )
                  this.addEventListener(s[--q], x, !1);
              else this.onmousewheel = x;
              (h.data(this, "mousewheel-line-height", d.getLineHeight(this)),
                h.data(this, "mousewheel-page-height", d.getPageHeight(this)));
            },
            teardown: function () {
              if (this.removeEventListener)
                for (var q = s.length; q; )
                  this.removeEventListener(s[--q], x, !1);
              else this.onmousewheel = null;
              (h.removeData(this, "mousewheel-line-height"),
                h.removeData(this, "mousewheel-page-height"));
            },
            getLineHeight: function (R) {
              var j = h(R),
                R = j["offsetParent" in h.fn ? "offsetParent" : "parent"]();
              return (
                R.length || (R = h("body")),
                parseInt(R.css("fontSize"), 10) ||
                  parseInt(j.css("fontSize"), 10) ||
                  16
              );
            },
            getPageHeight: function (q) {
              return h(q).height();
            },
            settings: { adjustOldDeltas: !0, normalizeOffset: !0 },
          });
          function x(q) {
            var j,
              R = q || window.event,
              ue = o.call(arguments, 1),
              he = 0,
              le = 0,
              fe = 0,
              Ne = 0,
              ft = 0,
              Qe = 0;
            if (
              ((q = h.event.fix(R)),
              (q.type = "mousewheel"),
              "detail" in R && (fe = -1 * R.detail),
              "wheelDelta" in R && (fe = R.wheelDelta),
              "wheelDeltaY" in R && (fe = R.wheelDeltaY),
              "wheelDeltaX" in R && (le = -1 * R.wheelDeltaX),
              "axis" in R &&
                R.axis === R.HORIZONTAL_AXIS &&
                ((le = -1 * fe), (fe = 0)),
              (he = fe === 0 ? le : fe),
              "deltaY" in R && (he = fe = -1 * R.deltaY),
              "deltaX" in R && ((le = R.deltaX), fe === 0 && (he = -1 * le)),
              fe !== 0 || le !== 0)
            )
              return (
                R.deltaMode === 1
                  ? ((he *= j = h.data(this, "mousewheel-line-height")),
                    (fe *= j),
                    (le *= j))
                  : R.deltaMode === 2 &&
                    ((he *= j = h.data(this, "mousewheel-page-height")),
                    (fe *= j),
                    (le *= j)),
                (Ne = Math.max(Math.abs(fe), Math.abs(le))),
                (!p || Ne < p) && D(R, (p = Ne)) && (p /= 40),
                D(R, Ne) && ((he /= 40), (le /= 40), (fe /= 40)),
                (he = Math[1 <= he ? "floor" : "ceil"](he / p)),
                (le = Math[1 <= le ? "floor" : "ceil"](le / p)),
                (fe = Math[1 <= fe ? "floor" : "ceil"](fe / p)),
                d.settings.normalizeOffset &&
                  this.getBoundingClientRect &&
                  ((Ne = this.getBoundingClientRect()),
                  (ft = q.clientX - Ne.left),
                  (Qe = q.clientY - Ne.top)),
                (q.deltaX = le),
                (q.deltaY = fe),
                (q.deltaFactor = p),
                (q.offsetX = ft),
                (q.offsetY = Qe),
                (q.deltaMode = 0),
                ue.unshift(q, he, le, fe),
                v && clearTimeout(v),
                (v = setTimeout(w, 200)),
                (h.event.dispatch || h.event.handle).apply(this, ue)
              );
          }
          function w() {
            p = null;
          }
          function D(q, j) {
            return (
              d.settings.adjustOldDeltas &&
              q.type === "mousewheel" &&
              j % 120 == 0
            );
          }
          h.fn.extend({
            mousewheel: function (q) {
              return q
                ? this.bind("mousewheel", q)
                : this.trigger("mousewheel");
            },
            unmousewheel: function (q) {
              return this.unbind("mousewheel", q);
            },
          });
        }),
        typeof M.define == "function" && M.define.amd
          ? M.define("jquery-mousewheel", ["jquery"], U)
          : (be.exports = U),
        M.define(
          "jquery.select2",
          [
            "jquery",
            "jquery-mousewheel",
            "./select2/core",
            "./select2/defaults",
            "./select2/utils",
          ],
          function (h, v, p, l, s) {
            var o;
            return (
              h.fn.select2 == null &&
                ((o = ["open", "close", "destroy"]),
                (h.fn.select2 = function (f) {
                  if (typeof (f = f || {}) == "object")
                    return (
                      this.each(function () {
                        var w = h.extend(!0, {}, f);
                        new p(h(this), w);
                      }),
                      this
                    );
                  if (typeof f != "string")
                    throw new Error("Invalid arguments for Select2: " + f);
                  var d,
                    x = Array.prototype.slice.call(arguments, 1);
                  return (
                    this.each(function () {
                      var w = s.GetData(this, "select2");
                      (w == null &&
                        window.console &&
                        console.error &&
                        console.error(
                          "The select2('" +
                            f +
                            "') method was called on an element that is not using Select2.",
                        ),
                        (d = w[f].apply(w, x)));
                    }),
                    -1 < o.indexOf(f) ? this : d
                  );
                })),
              h.fn.select2.defaults == null && (h.fn.select2.defaults = l),
              p
            );
          },
        ),
        { define: M.define, require: M.require });
    function Re(h, v) {
      return V.call(h, v);
    }
    function it(h, v) {
      var p,
        l,
        s,
        o,
        f,
        d,
        x,
        w,
        D,
        q,
        j = v && v.split("/"),
        R = $e.map,
        ue = (R && R["*"]) || {};
      if (h) {
        for (
          v = (h = h.split("/")).length - 1,
            $e.nodeIdCompat && Me.test(h[v]) && (h[v] = h[v].replace(Me, "")),
            h[0].charAt(0) === "." &&
              j &&
              (h = j.slice(0, j.length - 1).concat(h)),
            w = 0;
          w < h.length;
          w++
        )
          (q = h[w]) === "."
            ? (h.splice(w, 1), --w)
            : q === ".." &&
              (w === 0 ||
                (w === 1 && h[2] === "..") ||
                h[w - 1] === ".." ||
                (0 < w && (h.splice(w - 1, 2), (w -= 2))));
        h = h.join("/");
      }
      if ((j || ue) && R) {
        for (w = (p = h.split("/")).length; 0 < w; --w) {
          if (((l = p.slice(0, w).join("/")), j)) {
            for (D = j.length; 0 < D; --D)
              if (((s = R[j.slice(0, D).join("/")]), (s = s && s[l]))) {
                ((o = s), (f = w));
                break;
              }
          }
          if (o) break;
          !d && ue && ue[l] && ((d = ue[l]), (x = w));
        }
        (!o && d && ((o = d), (f = x)),
          o && (p.splice(0, f, o), (h = p.join("/"))));
      }
      return h;
    }
    function Ge(h, v) {
      return function () {
        var p = X.call(arguments, 0);
        return (
          typeof p[0] != "string" && p.length === 1 && p.push(null),
          je.apply(pe, p.concat([h, v]))
        );
      };
    }
    function rt(h) {
      var v;
      if (
        (Re(Ae, h) &&
          ((v = Ae[h]), delete Ae[h], (ct[h] = !0), nt.apply(pe, v)),
        !Re(ge, h) && !Re(ct, h))
      )
        throw new Error("No " + h);
      return ge[h];
    }
    function _t(h) {
      var v,
        p = h ? h.indexOf("!") : -1;
      return (
        -1 < p && ((v = h.substring(0, p)), (h = h.substring(p + 1, h.length))),
        [v, h]
      );
    }
    function r(h) {
      return h ? _t(h) : [];
    }
    var M = U.require("jquery.select2");
    return ((xe.fn.select2.amd = U), M);
  });
})(Yi);
yn(document).ready(function () {
  yn("#habitacionHuesped").select2({
    minimumInputLength: 1,
    language: {
      inputTooShort: function () {
        return "Por favor ingresa al menos 1 carácter...";
      },
      noResults: function () {
        return "No se encontraron resultados.";
      },
      searching: function () {
        return "Buscando...";
      },
    },
    ajax: {
      url: "/api/buscar-habitaciones",
      dataType: "json",
      delay: 250,
      data: function (be) {
        return { search: be.term };
      },
      processResults: function (be) {
        return {
          results: yn.map(be, function (B) {
            return { id: B.id, text: B.text };
          }),
        };
      },
      cache: !0,
    },
  });
});
document.addEventListener("DOMContentLoaded", () => {
  console.log("¡Página cargada de busqueda Habitaciones!");
});
