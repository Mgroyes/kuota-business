/* ==========================================================
   Kuota Business · script.js
   Landing + prototipo navegable (JavaScript sin dependencias)
   ÍNDICE
   1. Menú móvil de la landing
   2. Prototipo: navegación, roles, toast, interacciones
   ========================================================== */

/* ---------- 1. Menú móvil ---------- */
(function () {
  var b = document.getElementById("burger"),
    m = document.getElementById("menu");
  b.addEventListener("click", function () {
    var o = m.classList.toggle("open");
    b.setAttribute("aria-expanded", o);
  });
  m.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      m.classList.remove("open");
      b.setAttribute("aria-expanded", "false");
    }
  });
})();

/* ---------- 2. Prototipo navegable ---------- */
(function () {
  var B = document.body,
    role = "andres",
    R = [
      "elegibilidad",
      "empresa",
      "financiacion",
      "participantes",
      "documentos",
      "seguimiento",
      "asesor",
      "ayuda",
      "resultado",
      "oferta",
      "acceso",
      "notificaciones",
    ],
    OK = {
      andres: R.filter(function (x) {
        return x != "asesor";
      }),
      laura: ["documentos", "ayuda", "acceso", "notificaciones"],
      daniel: [
        "asesor",
        "seguimiento",
        "documentos",
        "participantes",
        "ayuda",
        "resultado",
        "oferta",
        "acceso",
        "notificaciones",
      ],
    },
    HOME = {
      andres: "seguimiento",
      laura: "documentos",
      daniel: "asesor",
    },
    T = document.getElementById("toast"),
    tt,
    nu = false,
    maxR = 0,
    ORD = [
      "elegibilidad",
      "empresa",
      "financiacion",
      "participantes",
      "documentos",
      "seguimiento",
      "resultado",
      "oferta",
    ];

  function $(s, c) {
    return Array.prototype.slice.call((c || document).querySelectorAll(s));
  }
  function hide() {
    T.classList.remove("show");
  }
  function toast(m) {
    document.getElementById("tm").textContent = m;
    T.classList.add("show");
    document.getElementById("tx").focus();
    clearTimeout(tt);
    tt = setTimeout(hide, 6000);
  }
  window.kToast = toast;
  document.getElementById("tx").addEventListener("click", hide);
  T.addEventListener("click", function (e) {
    if (e.target == T) hide();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key == "Escape") hide();
  });

  function setRole(r) {
    role = r;
    B.setAttribute("data-role", r);
    $(".roles button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.r == r));
    });
    renderLocks();
  }
  window.kRole = setRole;

  /* Usuario nuevo: los módulos se desbloquean a medida que avanza */
  function renderLocks() {
    var on = nu && role == "andres";
    B.classList.toggle("newu", on);
    $("#sn a").forEach(function (a) {
      if (!a.querySelector(".lock")) {
        var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("class", "lock");
        s.setAttribute("viewBox", "0 0 24 24");
        s.setAttribute("aria-hidden", "true");
        s.innerHTML =
          '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>';
        a.appendChild(s);
      }
      var k = a.dataset.s,
        i = ORD.indexOf(k),
        lock = false;
      if (on) lock = i >= 0 ? i > maxR : k == "notificaciones" ? maxR < 3 : false;
      a.classList.toggle("lk", lock);
      if (lock) a.setAttribute("aria-disabled", "true");
      else a.removeAttribute("aria-disabled");
    });
  }

  function go() {
    var h = location.hash.slice(1);
    if (R.indexOf(h) < 0) {
      B.classList.remove("inapp");
      var e = h && document.getElementById(h);
      if (e) e.scrollIntoView();
      else if (!h) scrollTo(0, 0);
      return;
    }
    if (OK[role].indexOf(h) < 0) {
      location.hash = HOME[role];
      return;
    }
    if (role == "andres" && nu) {
      var ix = ORD.indexOf(h);
      if (ix >= 0) {
        if (ix > maxR + 1) {
          location.hash = ORD[maxR];
          return;
        }
        if (ix > maxR) maxR = ix;
      } else if (h == "notificaciones" && maxR < 3) {
        location.hash = ORD[maxR];
        return;
      }
    }
    B.classList.add("inapp");
    $(".scr").forEach(function (s) {
      s.classList.toggle("on", s.id == "s-" + h);
    });
    $("#sn a").forEach(function (a) {
      a.classList.toggle("cur", a.dataset.s == h);
    });
    renderLocks();
    scrollTo(0, 0);
  }

  setRole("andres");
  addEventListener("hashchange", go);
  go();

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a"),
      b = e.target.closest("button");
    var lk = e.target.closest("#sn a.lk");
    if (lk) {
      e.preventDefault();
      toast(
        "Esta sección se desbloquea a medida que avanzas. Completa el paso en el que estás.",
      );
      return;
    }
    if (a && a.getAttribute("href") === "#solicitar") {
      e.preventDefault();
      nu = true;
      maxR = 0;
      setRole("andres");
      location.hash = "elegibilidad";
      go();
      return;
    }
    if (a && a.dataset.nu !== undefined) {
      nu = a.dataset.nu == "1";
      if (nu) maxR = 0;
      renderLocks();
    }
    if (a && a.dataset.role) setRole(a.dataset.role);
    if (!b) return;
    if (b.dataset.r) {
      nu = false;
      setRole(b.dataset.r);
      location.hash = HOME[b.dataset.r];
      go();
    } else if (b.hasAttribute("data-up")) {
      var d = b.closest(".dr"),
        s = d.querySelector(".st"),
        w = d.querySelector(".why");
      s.className = "st info";
      s.textContent = "En validación";
      if (w) w.remove();
      b.hidden = true;
      var dk = d.dataset.doc;
      if (dk)
        $('.dr[data-doc="' + dk + '"]').forEach(function (r) {
          var s2 = r.querySelector(".st"),
            w2 = r.querySelector(".why"),
            b2 = r.querySelector("button");
          s2.className = "st info";
          s2.textContent = "En validación";
          if (w2) w2.remove();
          if (b2) b2.hidden = true;
        });
      toast("Archivo recibido. Te avisamos cuando se valide.");
    } else if (b.dataset.t) toast(b.dataset.t);
    else if (b.dataset.o) {
      $("[data-o]").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x == b));
      });
      $(".op").forEach(function (p) {
        p.classList.toggle("on", p.id == "o-" + b.dataset.o);
      });
      B.classList.toggle("has-extra", b.dataset.o == "i");
    } else if (b.dataset.q) {
      say(b.dataset.q);
    } else if (
      b.parentNode.classList.contains("ch") &&
      b.parentNode.getAttribute("role")
    ) {
      $("button", b.parentNode).forEach(function (x) {
        x.setAttribute("aria-pressed", String(x == b));
      });
    } else if (b.id == "inv") {
      var m = document.getElementById("iv");
      if (!m.value) {
        m.focus();
        return;
      }
      var r = document.createElement("div");
      r.className = "pr";
      var n = document.createElement("div");
      n.textContent = m.value;
      var sm = document.createElement("small");
      sm.textContent =
        document.getElementById("ir").value +
        " · Solo verá lo que le corresponde";
      n.appendChild(sm);
      var st = document.createElement("span");
      st.className = "st wait";
      st.textContent = "Invitación enviada";
      r.appendChild(n);
      r.appendChild(st);
      document.getElementById("pl").appendChild(r);
      toast("Invitación enviada a " + m.value);
      m.value = "";
    }
  });

  /* Elegibilidad: muestra el aviso cuando todas las preguntas están respondidas */
  $(".q").forEach(function (q) {
    q.addEventListener("change", function () {
      document.getElementById("elr").hidden = !$(".q").every(function (x) {
        return x.value;
      });
    });
  });

  /* Chat con el asesor */
  function say(t) {
    var c = document.getElementById("ch"),
      m = document.createElement("div");
    m.className = "bb me";
    m.textContent = t;
    c.appendChild(m);
    c.scrollTop = 1e5;
    setTimeout(function () {
      var r = document.createElement("div");
      r.className = "bb";
      r.textContent =
        "Gracias. Ya revisé tu expediente, no necesitas explicarme nada de nuevo. Te ayudo con eso ahora.";
      c.appendChild(r);
      c.scrollTop = 1e5;
    }, 900);
  }
  document.getElementById("cf").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = document.getElementById("ci");
    if (i.value) {
      say(i.value);
      i.value = "";
    }
  });

  /* Oferta de crédito: cálculo de cuota */
  var P = 8e7,
    EA = 0.245;
  function fm(n) {
    return "$" + Math.round(n).toLocaleString("es-CO");
  }
  function draw(n) {
    var i = Math.pow(1 + EA, 1 / 12) - 1,
      c = (P * i) / (1 - Math.pow(1 + i, -n));
    document.getElementById("ofc").textContent = fm(c);
    document.getElementById("ofi").textContent = fm(c * n - P);
    document.getElementById("ofp").textContent = fm(c * n);
  }
  document.getElementById("ofv").textContent = new Date(
    Date.now() + 10 * 864e5,
  ).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  draw(36);
  document.getElementById("ofk").addEventListener("change", function () {
    document.getElementById("ofy").disabled = !this.checked;
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.pl) draw(+b.dataset.pl);
    else if (b.dataset.of == "ask") {
      document.getElementById("ofq").hidden = false;
      b.hidden = true;
    } else if (b.dataset.of == "ok") {
      document.getElementById("ofa").hidden = true;
      document.getElementById("ofq").hidden = true;
      document.getElementById("ofs").hidden = false;
      toast("Oferta aceptada. Te enviamos el contrato para firma digital.");
    } else if (b.dataset.of == "pdf") window.print();
  });
})();


/* ---------- 3. Accesos, notificaciones y casos del asesor ---------- */
(function () {
  var DEMO = "123456",
    tries = {},
    cs = { a: "ret", l: "ok", d: "ok" };
  function g(i) {
    return document.getElementById(i);
  }
  function $(s) {
    return Array.prototype.slice.call(document.querySelectorAll(s));
  }
  function note(m) {
    if (window.kToast) window.kToast(m);
  }
  function show(p, n) {
    [1, 2, 3, 4].forEach(function (i) {
      var e = g(p + "-s" + i);
      if (e) e.hidden = i != n;
    });
  }
  function err(id, m) {
    var e = g(id);
    if (!e) return;
    e.textContent = m || "";
    e.hidden = !m;
  }
  function mail(p) {
    if (p == "m") return g("r3").value.trim();
    if (p == "a") return g("a-mail").value.trim();
    return "laura@firma.co";
  }
  function okMail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }
  function verified(p) {
    if (p == "m")
      g("vht").textContent =
        "Guardado automáticamente. Tu información está protegida.";
    if (p == "a") {
      var m = g("a-to").textContent.toLowerCase(),
        lau = m == "laura@firma.co",
        r = cs.a == "ret";
      g("a-lau").hidden = !lau;
      g("a-ret").hidden = lau || !r;
      g("a-new").hidden = lau || r;
    }
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ac]");
    if (b) {
      var a = b.dataset.ac.split("-"),
        p = a[0],
        k = a[1];
      if (k == "send") {
        var v = mail(p);
        if (p != "l" && !okMail(v)) {
          err(
            p + "-e1",
            p == "m"
              ? "Escribe tu correo en el campo «Correo electrónico» del representante legal."
              : "Escribe un correo válido para enviarte el código.",
          );
          var f = p == "m" ? g("r3") : g("a-mail");
          if (f) f.focus();
          return;
        }
        err(p + "-e1", "");
        if (p == "a") {
          var staff = /@kuota\.(co|com)$/i.test(v);
          g("a-staff").hidden = !staff;
          if (staff) return;
        }
        g(p + "-to").textContent = v;
        tries[p] = 0;
        err(p + "-err", "");
        g(p + "-code").value = "";
        show(p, 2);
        g(p + "-code").focus();
        note("Enviamos un código a " + v + ".");
      } else if (k == "res") {
        tries[p] = 0;
        err(p + "-err", "");
        note("Enviamos un código nuevo a " + mail(p) + ".");
      } else if (k == "back") {
        err(p + "-e1", "");
        show(p, 1);
      } else if (k == "ver") {
        var c = g(p + "-code").value.trim();
        if ((tries[p] || 0) >= 3) {
          err(p + "-err", "Superaste los intentos. Pide un código nuevo.");
        } else if (!/^\d{6}$/.test(c)) {
          err(p + "-err", "Escribe los 6 dígitos del código.");
        } else if (c != DEMO) {
          tries[p] = (tries[p] || 0) + 1;
          err(
            p + "-err",
            tries[p] >= 3
              ? "Superaste los intentos. Pide un código nuevo."
              : "Código incorrecto. Te quedan " + (3 - tries[p]) + " intentos.",
          );
        } else {
          err(p + "-err", "");
          show(p, 3);
          verified(p);
        }
      } else if (k == "req") {
        note("Le avisamos a Andrés para que te envíe una invitación nueva.");
      } else if (k == "sso") {
        show("d", 2);
        setTimeout(function () {
          show("d", cs.d == "off" ? 4 : 3);
        }, 900);
      } else if (k == "back" || (p == "d" && k == "back")) {
        show("d", 1);
      }
      return;
    }

    var s = e.target.closest("[data-cs]");
    if (s) {
      if (s.dataset.cs == "a:new") {
        g("a-first").click();
        return;
      }
      var q = s.dataset.cs.split(":");
      cs[q[0]] = q[1];
      Array.prototype.forEach.call(s.parentNode.children, function (x) {
        x.setAttribute("aria-pressed", String(x == s));
      });
      if (q[0] == "l") {
        g("l-main").hidden = q[1] == "exp";
        g("l-exp").hidden = q[1] != "exp";
        show("l", 1);
      } else {
        show(q[0], 1);
      }
      return;
    }

    var n = e.target.closest("[data-nt]");
    if (n) {
      if (n.dataset.nt == "read") {
        var L = { andres: "a", laura: "l", daniel: "d" }[
          document.body.getAttribute("data-role")
        ];
        $('.bdg[data-v="' + L + '"]').forEach(function (x) {
          x.remove();
        });
        $('[data-v="' + L + '"] .nw').forEach(function (x) {
          x.classList.remove("nw");
        });
        note("Marcaste tus notificaciones como leídas.");
      } else {
        var m = g(n.dataset.nt);
        if (m) m.hidden = !m.hidden;
      }
    }
  });

  /* Al entrar a la pantalla de acceso, siempre se empieza de cero */
  function resetAcc() {
    tries = {};
    ["a", "l", "d"].forEach(function (p) {
      show(p, 1);
    });
    ["a-code", "l-code"].forEach(function (i) {
      g(i).value = "";
    });
    ["a-err", "l-err", "a-e1"].forEach(function (i) {
      err(i, "");
    });
    g("a-staff").hidden = true;
  }
  /* Ventana emergente de ingreso (fondo desenfocado) */
  var acc = g("acc"),
    opener = null;
  function openLogin(r, from) {
    if (window.kRole) window.kRole(r);
    resetAcc();
    if (acc.hidden) opener = from || null;
    acc.hidden = false;
    document.body.classList.add("modal-open");
    var f =
      r == "andres"
        ? g("a-mail")
        : r == "laura"
          ? g("l-s1").querySelector("button")
          : g("d-s1").querySelector("button");
    setTimeout(function () {
      if (f) f.focus();
    }, 30);
  }
  function closeLogin() {
    acc.hidden = true;
    document.body.classList.remove("modal-open");
    if (opener && opener.focus) opener.focus();
    opener = null;
  }
  document.addEventListener("click", function (e) {
    var l = e.target.closest("[data-login]");
    if (l) {
      e.preventDefault();
      openLogin(l.dataset.login, l);
      return;
    }
    if (e.target.closest("[data-close]") || e.target === acc) {
      closeLogin();
      return;
    }
    if (e.target.closest("#acc a[href]")) closeLogin();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key == "Escape" && !acc.hidden) closeLogin();
  });

  /* Casos abiertos del asesor (Acompañamiento) */
  var CASES = {
    1: {
      n: "Distribuciones del Norte",
      w: true,
      ctx: "Bloqueo: estados financieros a cargo de Laura hace 3 días. Documentos: 2 validados y 1 por corregir.",
      m: [["c", "Tengo dudas sobre los estados financieros. ¿Qué formato necesita Laura?"]],
    },
    2: {
      n: "Textiles Andina",
      w: true,
      ctx: "Documento rechazado: la declaración de renta está incompleta (falta una página).",
      m: [["c", "Prefiero una llamada para corregir la renta."]],
    },
    3: {
      n: "Agro Valle",
      w: false,
      ctx: "Borrador sin actividad hace 5 días. Aún no hay mensajes: escribe para retomar el contacto.",
      m: [],
    },
  };
  var cur = 1,
    open = 3,
    done = 1;
  function counts() {
    var w = 0;
    [1, 2, 3].forEach(function (i) {
      if (!CASES[i].r && CASES[i].w) w++;
    });
    g("dk1").textContent = open;
    g("dk2").textContent = w;
    g("dk3").textContent = done;
  }
  function render() {
    var C = CASES[cur],
      ch = g("dch");
    g("dct").textContent = "Conversación · " + C.n;
    g("dcx").textContent = C.ctx;
    ch.textContent = "";
    C.m.forEach(function (x) {
      var d = document.createElement("div");
      d.className = "bb" + (x[0] == "d" ? " me" : "");
      d.textContent = x[1];
      ch.appendChild(d);
    });
    [1, 2, 3].forEach(function (i) {
      var r = g("dr" + i);
      r.classList.toggle("sel", i == cur);
      var bt = r.querySelector("button");
      bt.className = "btn " + (i == cur ? "btn-y" : "btn-g");
    });
    ch.scrollTop = 1e5;
  }
  function pick(i) {
    cur = i;
    render();
  }
  function reply(t) {
    var C = CASES[cur];
    C.m.push(["d", t]);
    if (C.w) {
      C.w = false;
      var s = g("ds" + cur);
      s.className = "st info";
      s.textContent = "Esperando al cliente";
    }
    counts();
    render();
    var me = cur;
    setTimeout(function () {
      if (CASES[me].r) return;
      CASES[me].m.push([
        "c",
        me == 3
          ? "Hola Daniel, gracias por escribir. Retomo mi solicitud hoy."
          : "Gracias, Daniel. Quedo atento.",
      ]);
      if (cur == me) render();
    }, 1000);
  }
  function resolve() {
    var C = CASES[cur];
    C.r = true;
    g("dr" + cur).hidden = true;
    open--;
    done++;
    counts();
    note("Caso resuelto: " + C.n + ".");
    var next = [1, 2, 3].filter(function (i) {
      return !CASES[i].r;
    })[0];
    if (next) pick(next);
    else {
      g("dpan").hidden = true;
      g("dnone").hidden = false;
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-dc]");
    if (b) {
      if (b.dataset.dc == "res") resolve();
      else pick(+b.dataset.dc);
      return;
    }
    var q = e.target.closest("[data-dq]");
    if (q) reply(q.dataset.dq);
  });
  g("dcf").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = g("dci");
    if (i.value.trim()) {
      reply(i.value.trim());
      i.value = "";
    }
  });
  render();
  counts();
})();