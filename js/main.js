(function () {
  const K = window.KS,
    $ = (s, c = document) => c.querySelector(s),
    $$ = (s, c = document) => [...c.querySelectorAll(s)];
  /* header + menu */
  const hd = $("header"),
    mn = $(".menu"),
    bg = $(".burger");
  const sc = () =>
    hd.classList.toggle("solid", scrollY > 40);
  sc();
  addEventListener("scroll", sc, { passive: true });
  bg.onclick = () => {
    mn.classList.toggle("open");
    bg.classList.toggle("x");
    bg.setAttribute(
      "aria-expanded",
      mn.classList.contains("open"),
    );
  };
  $$(".menu a").forEach((a) =>
    a.addEventListener("click", () =>
      mn.classList.remove("open"),
    ),
  );
  /* reveal on scroll (light, one-time) */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  $$(".rv-in").forEach((el) => io.observe(el));
  /* language */
  let lang = localStorage.ksl || "en";
  function setLang(l) {
    lang = l;
    localStorage.ksl = l;
    document.documentElement.lang = l;
    $$("[data-es]").forEach((e) => {
      if (!e.dataset.en) e.dataset.en = e.innerHTML;
      e.innerHTML =
        l === "es" ? e.dataset.es : e.dataset.en;
    });
    $$("[data-es-ph]").forEach((e) => {
      if (!e.dataset.enPh) e.dataset.enPh = e.placeholder;
      e.placeholder =
        l === "es" ? e.dataset.esPh : e.dataset.enPh;
    });
    $$(".lang").forEach(
      (b) => (b.textContent = l === "es" ? "EN" : "ES"),
    );
    $$(".qw").forEach((q) => q.render && q.render());
  }
  $$(".lang").forEach(
    (b) =>
      (b.onclick = () =>
        setLang(lang === "en" ? "es" : "en")),
  );
  /* mail */
  async function send(tpl, p) {
    const c = K.emailjs;
    const r = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: c.serviceId,
          template_id: tpl,
          user_id: c.publicKey,
          template_params: p,
        }),
      },
    );
    if (!r.ok) throw 0;
  }
  window.sendMail = async function (p) {
    const c = K.emailjs;
    if (c.publicKey && c.serviceId) {
      await send(c.ownerTemplate, {
        ...p,
        to_email: K.ownerEmail,
      });
      if (p.email)
        await send(c.clientTemplate, {
          ...p,
          to_email: p.email,
        });
      return "ok";
    }
    location.href =
      "mailto:" +
      K.ownerEmail +
      "?subject=" +
      encodeURIComponent(p.subject) +
      "&body=" +
      encodeURIComponent(p.message);
    return "mailto";
  };
  /* quote widgets */
  $$(".qw").forEach((q) => {
    const S = K.services,
      pane = $$(".pane", q),
      dots = $$(".steps i", q);
    let st = 0;
    const sv = $("[name=svc]", q),
      op = $("[name=opt]", q),
      ad = $(".chk", q),
      tot = $(".total b", q);
    const price = () => {
      const s = S[sv.value],
        o = s.opts[op.value] || s.opts[0];
      let t = o[1];
      $$("input:checked", ad).forEach(
        (i) => (t += +i.value),
      );
      return t;
    };
    const fillOpt = () => {
      op.innerHTML = S[sv.value].opts
        .map(
          (o, i) =>
            `<option value="${i}">${o[0]} — $${o[1]}</option>`,
        )
        .join("");
      upd();
    };
    const upd = () => (tot.textContent = "$" + price());
    q.render = () => {
      const v = sv.value || 0;
      sv.innerHTML = S.map(
        (s, i) =>
          `<option value="${i}">${lang === "es" ? s.es : s.name}</option>`,
      ).join("");
      sv.value = v;
      fillOpt();
      ad.innerHTML = K.addons
        .map(
          (a) =>
            `<label><input type="checkbox" value="${a[2]}" data-n="${a[0]}"> ${lang === "es" ? a[1] : a[0]}<span>+$${a[2]}</span></label>`,
        )
        .join("");
      $$("input", ad).forEach((i) => (i.onchange = upd));
      upd();
    };
    sv.onchange = fillOpt;
    op.onchange = upd;
    q.render();
    const go = (n) => {
      st = n;
      pane.forEach((p, i) =>
        p.classList.toggle("on", i === n),
      );
      dots.forEach((d, i) =>
        d.classList.toggle("on", i <= n),
      );
    };
    $$("[data-next]", q).forEach(
      (b) =>
        (b.onclick = () => {
          if (
            st === 1 &&
            (!$("[name=date]", q).value ||
              !$("[name=time]", q).value)
          )
            return msg(
              lang === "es"
                ? "Elige fecha y hora."
                : "Please choose a date and time.",
            );
          msg("");
          go(st + 1);
        }),
    );
    $$("[data-prev]", q).forEach(
      (b) => (b.onclick = () => go(st - 1)),
    );
    const m = $(".msg", q),
      msg = (t) => {
        m.textContent = t;
        m.classList.toggle("show", !!t);
      };
    $("form", q).onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target,
        s = S[sv.value],
        o = s.opts[op.value] || s.opts[0];
      const extras =
        $$("input:checked", ad)
          .map((i) => i.dataset.n)
          .join(", ") || "None";
      const p = {
        name: f.name.value,
        email: f.email.value,
        phone: f.phone.value,
        service: s.name,
        option: o[0],
        addons: extras,
        date: f.date.value,
        time: f.time.value,
        notes: f.notes.value,
        total: "$" + price(),
        subject:
          "Quote request – " +
          s.name +
          " – " +
          f.name.value,
      };
      p.message = `Name: ${p.name}\nEmail: ${p.email}\nPhone: ${p.phone}\nService: ${p.service} (${p.option})\nAdd-ons: ${extras}\nDate: ${p.date} at ${p.time}\nEstimated total: ${p.total}\nNotes: ${p.notes}`;
      const b = $("[type=submit]", f);
      b.disabled = true;
      b.textContent = "…";
      try {
        const r = await sendMail(p);
        msg(
          lang === "es"
            ? `¡Listo, ${p.name}! Tu cotización de ${p.total} ${r === "ok" ? "fue enviada a tu correo" : "está lista para enviar"}. Te confirmaremos pronto.`
            : `Thank you, ${p.name}! Your ${p.total} quote ${r === "ok" ? "has been emailed to you" : "is ready to send"}. We will confirm your slot shortly.`,
        );
        f.reset();
        go(0);
      } catch (x) {
        msg("Could not send. Please call or WhatsApp us.");
      }
      b.disabled = false;
      b.textContent =
        lang === "es"
          ? "Enviar cotización"
          : "Send my quote";
    };
    const d = $("[name=date]", q);
    d.min = new Date().toISOString().split("T")[0];
  });
  /* contact form */
  const cf = $("#contactForm");
  if (cf)
    cf.onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const p = {
        name: f.name.value,
        email: f.email.value,
        phone: f.phone.value,
        subject: "Website message from " + f.name.value,
        message: `Name: ${f.name.value}\nEmail: ${f.email.value}\nPhone: ${f.phone.value}\n\n${f.notes.value}`,
        service: "Contact",
        option: "",
        addons: "",
        date: "",
        time: "",
        total: "",
        notes: f.notes.value,
      };
      try {
        await sendMail(p);
        $(".msg", f.parentNode).textContent =
          "Message sent. Thank you!";
        $(".msg", f.parentNode).classList.add("show");
        f.reset();
      } catch (x) {
        alert("Please call us instead.");
      }
    };
  /* video gallery */
  $$("[data-vid]").forEach((a, i) => {
    const v = K.tiktok[i];
    if (v) {
      a.href = v.url;
      a.target = "_blank";
      a.rel = "noopener";
      $("img", a).src = v.poster;
      $("span", a).textContent = v.label;
    }
  });
  /* gallery filter + lightbox + before/after */
  $$(".chip").forEach(
    (c) =>
      (c.onclick = () => {
        $$(".chip").forEach((x) =>
          x.classList.remove("on"),
        );
        c.classList.add("on");
        $$(".gal figure").forEach(
          (f) =>
            (f.style.display =
              c.dataset.f === "all" ||
              f.dataset.c === c.dataset.f
                ? ""
                : "none"),
        );
      }),
  );
  const lb = $(".lb");
  $$(".gal img").forEach(
    (i) =>
      (i.onclick = () => {
        $("img", lb).src = i.src;
        lb.classList.add("on");
      }),
  );
  if (lb) lb.onclick = () => lb.classList.remove("on");
  $$(".ba").forEach((b) => {
    const r = $("input", b),
      t = $(".top", b),
      h = $(".hd", b);
    r.oninput = () => {
      t.style.clipPath = `inset(0 ${100 - r.value}% 0 0)`;
      h.style.left = r.value + "%";
    };
  });
  $$(".rs-btn").forEach(
    (b) =>
      (b.onclick = () => {
        const r = $(".rs");
        r.scrollBy({
          left: +b.dataset.d * 380,
          behavior: "smooth",
        });
      }),
  );
  /* chatbot */
  const cp = $(".cp");
  if (cp) {
    const cb = $(".cb", cp);
    $(".chat>button").onclick = () =>
      cp.classList.toggle("on");
    const A = {
      hours: [
        "Typically 9:00 AM – 7:00 PM. Book online to see live availability.",
        "Normalmente 9:00 AM – 7:00 PM. Reserva en línea para ver disponibilidad.",
      ],
      prices: [
        "Massages start at $90 (30 min). Relaxing 1 hr is $120, deep tissue $130, lymphatic $150. Use the free quote form for an exact total.",
        "Los masajes empiezan en $90 (30 min). Relajante 1 h $120, tejido profundo $130, linfático $150. Usa el formulario para tu cotización.",
      ],
      where: [
        "5734 S Semoran Blvd, Suite 108, Orlando, FL 32822. Parking is available.",
        "5734 S Semoran Blvd, Suite 108, Orlando, FL 32822. Hay estacionamiento.",
      ],
      book: [
        "Tap “Get a free quote” on any page, or message us on WhatsApp and we will reserve your time.",
        "Toca “Cotización gratis” en cualquier página o escríbenos por WhatsApp y reservamos tu cita.",
      ],
    };
    const add = (t, c) => {
      const d = document.createElement("div");
      d.className = "m " + c;
      d.textContent = t;
      cb.appendChild(d);
      cb.scrollTop = cb.scrollHeight;
    };
    add(
      "Hi! I’m the Karolaine assistant. How can I help? / ¡Hola! ¿En qué te ayudo?",
      "b",
    );
    $$(".qr button", cp).forEach(
      (b) =>
        (b.onclick = () => {
          add(b.textContent, "u");
          setTimeout(
            () =>
              add(
                A[b.dataset.k][lang === "es" ? 1 : 0],
                "b",
              ),
            400,
          );
        }),
    );
  }
  setLang(lang);
})();
