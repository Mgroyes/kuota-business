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
    ],
    OK = {
      andres: R.filter(function (x) {
        return x != "asesor";
      }),
      laura: ["documentos", "ayuda"],
      daniel: [
        "asesor",
        "seguimiento",
        "documentos",
        "participantes",
        "ayuda",
        "resultado",
        "oferta",
      ],
    },
    HOME = {
      andres: "seguimiento",
      laura: "documentos",
      daniel: "asesor",
    },
    T = document.getElementById("toast"),
    tt;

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
    B.classList.add("inapp");
    $(".scr").forEach(function (s) {
      s.classList.toggle("on", s.id == "s-" + h);
    });
    $("#sn a").forEach(function (a) {
      a.classList.toggle("cur", a.dataset.s == h);
    });
    scrollTo(0, 0);
  }

  setRole("andres");
  addEventListener("hashchange", go);
  go();

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a"),
      b = e.target.closest("button");
    if (a && a.getAttribute("href") === "#solicitar") {
      e.preventDefault();
      setRole("andres");
      location.hash = "elegibilidad";
      return;
    }
    if (a && a.dataset.role) setRole(a.dataset.role);
    if (!b) return;
    if (b.dataset.r) {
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
      toast("Archivo recibido. Te avisamos cuando se valide.");
    } else if (b.dataset.t) toast(b.dataset.t);
    else if (b.dataset.o) {
      $("[data-o]").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x == b));
      });
      $(".op").forEach(function (p) {
        p.classList.toggle("on", p.id == "o-" + b.dataset.o);
      });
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
