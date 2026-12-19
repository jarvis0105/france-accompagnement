/* France Accompagnement — scripts (navigation mobile, formulaires Web3Forms) */
(function () {
  "use strict";

  var lang = (document.documentElement.lang || "fr").slice(0, 2);

  var MESSAGES = {
    fr: {
      sending: "Envoi en cours…",
      success: "Merci, votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.",
      error: "L'envoi a échoué. Merci de réessayer plus tard ou de nous contacter par téléphone.",
      invalid: "Merci de compléter les champs obligatoires signalés.",
      consent: "Merci de cocher la case de consentement pour envoyer le formulaire."
    },
    en: {
      sending: "Sending…",
      success: "Thank you, your message has been sent. We will get back to you as soon as possible.",
      error: "Sending failed. Please try again later or contact us by phone.",
      invalid: "Please complete the required fields.",
      consent: "Please tick the consent box to send the form."
    },
    ar: {
      sending: "جارٍ الإرسال…",
      success: "شكرًا لكم، تمّ إرسال رسالتكم بنجاح. سنردّ عليكم في أقرب الآجال.",
      error: "تعذّر الإرسال. يُرجى إعادة المحاولة لاحقًا أو الاتصال بنا هاتفيًا.",
      invalid: "يُرجى ملء الخانات الإلزامية المشار إليها.",
      consent: "يُرجى وضع علامة في خانة الموافقة لإرسال الاستمارة."
    }
  };
  var t = MESSAGES[lang] || MESSAGES.fr;

  /* ---------- Navigation mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* Menu « Démarches » : fermeture au clic extérieur et avec Échap */
  var services = document.querySelector(".nav-services");
  if (services) {
    document.addEventListener("click", function (e) {
      if (services.open && !services.contains(e.target)) services.open = false;
    });
    services.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && services.open) {
        services.open = false;
        services.querySelector("summary").focus();
      }
    });
  }

  /* ---------- Formulaires (Web3Forms, envoi AJAX) ---------- */
  var forms = document.querySelectorAll("form[data-web3forms]");
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector(".form-status");
    var button = form.querySelector('button[type="submit"]');
    var label = button ? button.textContent : "";

    function show(kind, text) {
      status.className = "form-status " + (kind ? "is-" + kind : "");
      status.textContent = text;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var consent = form.querySelector('input[name="consentement"]');
      if (consent && !consent.checked) {
        show("error", t.consent);
        consent.focus();
        return;
      }
      if (!form.checkValidity()) {
        show("error", t.invalid);
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var payload = {};
      data.forEach(function (value, key) { payload[key] = value; });

      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.textContent = t.sending;
      show("", "");

      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) {
            if (!res.ok || !json.success) throw new Error(json.message || "HTTP " + res.status);
          });
        })
        .then(function () {
          form.reset();
          show("success", t.success);
        })
        .catch(function () {
          show("error", t.error);
        })
        .then(function () {
          button.disabled = false;
          button.removeAttribute("aria-busy");
          button.textContent = label;
          status.focus();
        });
    });
  });
})();
