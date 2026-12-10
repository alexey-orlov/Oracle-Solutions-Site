(function () {
  "use strict";

  var HONEYPOT = "site-reference";
  /* Where the forms send (round 12). Every form posts in the background and
     confirms what happened; none ever opens the visitor's mail app. A live
     trigger URL is never committed, so config.js ships `formEndpoint: ""`: a
     deployed copy sets its own, and a run on 127.0.0.1 or localhost reads it
     from data/endpoint.local.json, a git-ignored file that is never published
     (mail/README.md). A copy with neither says under each form that it cannot
     send, before anyone types. */
  var LOCAL_ENDPOINT_FILE = "data/endpoint.local.json";
  var localEndpoint = "";
  var endpointReady = /^(127\.0\.0\.1|localhost)$/.test(window.location.hostname)
    ? window.fetch(LOCAL_ENDPOINT_FILE, { cache: "no-store" })
        .then(function (response) { return response.ok ? response.json() : {}; })
        .then(function (json) { localEndpoint = (json && json.formEndpoint) || ""; })
        .catch(function () { /* no local endpoint: the forms say they cannot send */ })
    : Promise.resolve();

  function content() { return window.SITE_CONTENT; }
  function config() { return window.SITE_CONFIG; }

  function endpoint() {
    return config().formEndpoint || localEndpoint;
  }

  /* One ask site-wide (round 10): the Services page's scoping-call form left
     with the page in round 18, so every contact form is the "demo" one. */
  function instance() {
    return content().forms.demo;
  }

  function consentLabel() {
    var UI = window.UI;
    var consent = content().forms.consent;
    var label = consent.label;
    var index = label.indexOf(consent.linkLabel);
    if (index < 0) return UI.esc(label);
    var link = '<a class="inline-link" href="' + UI.esc(consent.linkUrl) +
      '" target="_blank" rel="noopener">' + UI.esc(consent.linkLabel) + "</a>";
    return UI.esc(label.slice(0, index)) + link + UI.esc(label.slice(index + consent.linkLabel.length));
  }

  function field(options) {
    var UI = window.UI;
    return '<div class="field' + (options.wide ? " field--wide" : "") + '">' +
      '<label class="field-label" for="' + UI.esc(options.id) + '">' + UI.esc(options.label) + "</label>" +
      options.control +
      '<p class="field-error" data-error-for="' + UI.esc(options.id) + '" hidden></p>' +
      "</div>";
  }

  function render(kind, options) {
    var UI = window.UI;
    var C = content();
    var opts = options || {};
    var labels = C.forms.labels;
    /* §74: on an accelerator's own page the message hint is its kind's
       (shared.productKinds.<kind>.messageHint); everywhere else, the site's. */
    var pageKind = (UI.productKind && UI.productKind((C.products || []).filter(function (p) { return p.slug === opts.product; })[0])) || {};
    var meta = instance(kind);
    var uid = "form-" + kind + "-" + Math.random().toString(36).slice(2, 8);
    var submitLabel = opts.submitLabel || labels.submitDemo;
    /* Every role starts unpicked: the email's domain picks one (bindDomain). */
    var roles = C.forms.roles.map(function (role) {
      return '<label class="radioline">' +
        '<input type="radio" name="' + uid + '-role" value="' + UI.esc(role.value) + '">' +
        "<span>" + UI.esc(role.label) + "</span></label>";
    }).join("");

    /* An accelerator is listed only on its own page's form: the home page and
       the site-wide ask list the solutions (PROVENANCE §74). */
    var productOptions = ['<option value="">' + UI.esc(C.forms.productPlaceholder) + "</option>"]
      .concat(UI.orderedProducts().filter(function (product) {
        return !product.kind || product.slug === opts.product;
      }).map(function (product) {
        return '<option value="' + UI.esc(product.slug) + '"' +
          (product.slug === opts.product ? " selected" : "") + ">" + UI.esc(product.name) + "</option>";
      })).join("");

    var head = opts.heading === false ? "" :
      '<div class="form-head">' +
        '<h2 class="h2">' + UI.esc(meta.heading) + "</h2>" +
        '<p class="lead">' + UI.esc(meta.sub) + "</p>" +
      "</div>";

    return '<div class="form-block" data-form-kind="' + UI.esc(kind) + '">' + head +
      '<form class="site-form" novalidate autocomplete="on" data-uid="' + uid + '">' +
        '<div class="form-grid">' +
          field({
            id: uid + "-name", label: labels.name,
            control: '<input class="input" type="text" id="' + uid + '-name" name="name" autocomplete="name" required>'
          }) +
          field({
            id: uid + "-email", label: labels.email,
            control: '<input class="input" type="email" id="' + uid + '-email" name="email" autocomplete="email" required>'
          }) +
          field({
            id: uid + "-company", label: labels.company,
            control: '<input class="input" type="text" id="' + uid + '-company" name="company" autocomplete="organization">'
          }) +
          field({
            id: uid + "-product", label: labels.product,
            control: '<select class="select" id="' + uid + '-product" name="product">' + productOptions + "</select>"
          }) +
          '<fieldset class="field field--wide radio-set">' +
            '<legend class="field-label">' + UI.esc(labels.role) + "</legend>" +
            '<div class="radio-row">' + roles + "</div>" +
          "</fieldset>" +
          field({
            id: uid + "-message", label: labels.message, wide: true,
            control: '<textarea class="textarea" id="' + uid + '-message" name="message" placeholder="' +
              UI.esc(pageKind.messageHint || labels.messagePlaceholder) + '"></textarea>'
          }) +
          '<div class="field field--wide">' +
            '<label class="checkline"><input type="checkbox" name="consent" required>' +
              "<span>" + consentLabel() + "</span></label>" +
            '<p class="field-error" data-error-for="consent" hidden></p>' +
          "</div>" +
        "</div>" +
        '<div class="form-trap" aria-hidden="true">' +
          '<label for="' + uid + "-" + HONEYPOT + '">Leave this field empty</label>' +
          '<input id="' + uid + "-" + HONEYPOT + '" type="text" name="' + HONEYPOT + '" tabindex="-1" autocomplete="off">' +
        "</div>" +
        '<div class="form-foot">' +
          window.UI.button({ label: submitLabel, kind: "primary", attrs: { type: "submit" } }) +
          '<p class="form-status" role="status" aria-live="polite"></p>' +
        "</div>" +
      "</form>" +
      "</div>";
  }

  function setError(form, key, message) {
    var node = form.querySelector('[data-error-for="' + key + '"]');
    if (!node) return;
    node.textContent = message || "";
    node.hidden = !message;
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll(".field-error"), function (node) {
      node.textContent = "";
      node.hidden = true;
    });
  }

  function values(form) {
    var uid = form.getAttribute("data-uid");
    var role = form.querySelector('input[name="' + uid + '-role"]:checked');
    var select = form.querySelector('select[name="product"]');
    return {
      name: form.querySelector('input[name="name"]').value.trim(),
      email: form.querySelector('input[name="email"]').value.trim(),
      company: form.querySelector('input[name="company"]').value.trim(),
      role: role ? role.value : "",
      product: select ? select.value : "",
      message: form.querySelector('textarea[name="message"]').value.trim(),
      consent: form.querySelector('input[name="consent"]').checked,
      trap: form.querySelector('input[name="' + HONEYPOT + '"]').value
    };
  }

  function validate(form, data) {
    var uid = form.getAttribute("data-uid");
    var labels = content().forms.labels;
    var ok = true;
    clearErrors(form);
    if (!data.name) { setError(form, uid + "-name", labels.required); ok = false; }
    if (!data.email) {
      setError(form, uid + "-email", labels.required);
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      setError(form, uid + "-email", labels.invalidEmail);
      ok = false;
    }
    if (!data.consent) { setError(form, "consent", labels.required); ok = false; }
    if (!ok) {
      var first = form.querySelector(".field-error:not([hidden])");
      if (first) {
        var group = first.closest(".field");
        var input = group && group.querySelector("input, textarea, select");
        if (input) input.focus();
      }
    }
    return ok;
  }

  function payload(kind, data) {
    return {
      form: kind,
      name: data.name,
      email: data.email,
      company: data.company,
      role: data.role,
      product: data.product,
      message: data.message,
      consent: data.consent,
      page: window.location.href
    };
  }

  /* ————— the email picks "I am a…" and fills Company (2026-09-29) ————— */

  /* Alex: nothing is picked until the email has a domain; then an Oracle or
     SoftServe address picks its seller and names its company, and any other
     picks a customer and names the company after its domain, the last part
     dropped and the first letter capped. SITE_CONFIG.formDomains holds the
     rules. The visitor's own choice wins: a role they clicked stays put, and
     Company follows the email only while it is empty or still holds what the
     form put there. */
  var SECOND_LEVEL = ["ac", "co", "com", "edu", "go", "gov", "ltd", "ne", "net", "or", "org", "plc"];

  function emailDomain(email) {
    var value = String(email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "";
    return value.slice(value.lastIndexOf("@") + 1);
  }

  function underDomain(domain, rootDomain) {
    return domain === rootDomain || domain.slice(-(rootDomain.length + 1)) === "." + rootDomain;
  }

  /* acme.com → Acme; the organisation's own label, so mail.acme.com and
     acme.co.uk name Acme too, never "Mail" or "Co". */
  function companyFromDomain(domain) {
    var parts = domain.split(".").filter(Boolean);
    parts.pop();
    if (parts.length > 1 && SECOND_LEVEL.indexOf(parts[parts.length - 1]) !== -1) parts.pop();
    var name = parts[parts.length - 1] || "";
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  /* { role, company } for an email, or null while it has no domain. */
  function fromEmail(email) {
    var domain = emailDomain(email);
    if (!domain) return null;
    var rules = config().formDomains || {};
    var known = (rules.known || []).filter(function (entry) { return underDomain(domain, entry.domain); })[0];
    if (known) return { role: known.role, company: known.company };
    var personal = (rules.personal || []).some(function (entry) { return underDomain(domain, entry); });
    return { role: rules.otherRole || "", company: personal ? "" : companyFromDomain(domain) };
  }

  /* Binds the email to the role and Company fields, and returns the function
     that applies it now: a submit calls it first, so a request sent straight
     after typing still carries both. While the visitor types, it waits for a
     pause, so oracle.co never flashes Customer on the way to oracle.com. */
  function bindDomain(form) {
    var uid = form.getAttribute("data-uid");
    var email = form.querySelector('input[name="email"]');
    var company = form.querySelector('input[name="company"]');
    var radios = Array.prototype.slice.call(form.querySelectorAll('input[name="' + uid + '-role"]'));
    var roleChosen = false;
    var filled = "";
    var timer = null;
    if (!email) return function () {};

    radios.forEach(function (radio) {
      radio.addEventListener("change", function () { roleChosen = true; });
    });

    function apply() {
      window.clearTimeout(timer);
      var found = fromEmail(email.value);
      if (!roleChosen) {
        radios.forEach(function (radio) { radio.checked = !!found && radio.value === found.role; });
      }
      if (company && (company.value === "" || company.value === filled)) {
        filled = found ? found.company : "";
        company.value = filled;
      }
    }

    email.addEventListener("input", function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(apply, 400);
    });
    email.addEventListener("change", apply);
    apply();
    return apply;
  }

  /* The line under a form's button: the cannot-send notice on a copy with no
     endpoint, "Sending…" while a request runs, the error when one fails. */
  function setStatus(node, html, tone) {
    if (!node) return;
    node.innerHTML = html || "";
    node.classList.toggle("is-error", tone === "error");
  }

  /* On a copy with no endpoint, say so under the form before anyone types. */
  function noteIfOffline(form, template) {
    endpointReady.then(function () {
      if (!endpoint()) setStatus(form.querySelector(".form-status"), fill(template, { mailbox: mailboxLink() }));
    });
  }

  /* Disables the button while a request runs, so one click sends one request. */
  function busy(form, on) {
    var button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = on;
  }

  /* On the Contacts switch a confirmation takes its whole pane (2026-09-29):
     the lead over the form asked for what was just sent, so it leaves with the
     form and the confirmation opens the pane. `done` false brings the lead
     back with a fresh form. #/sellers has no pane: its title and body are the
     page's own and stay. */
  function settle(block, done) {
    var pane = block.closest ? block.closest(".contact-pane") : null;
    if (!pane) return;
    Array.prototype.forEach.call(pane.children, function (child) {
      if (!child.contains(block)) child.hidden = done;
    });
  }

  function confirmation(block, outcome) {
    var UI = window.UI;
    var copy = content().forms.confirmations[outcome];
    block.innerHTML = '<div class="form-confirm">' +
      '<span class="form-confirm-mark">' + UI.icon("check") + "</span>" +
      '<h3 class="h3">' + UI.esc(copy.title) + "</h3>" +
      '<p class="body-text">' + fill(copy.body, { mailbox: mailboxLink() }) + "</p>" +
      "</div>";
    settle(block, true);
    var heading = block.querySelector(".h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function mount(root, kind, options) {
    if (!root) return;
    var opts = options || {};
    var block = root.matches && root.matches(".form-block") ? root : root.querySelector(".form-block");
    if (!block) return;
    var form = block.querySelector("form.site-form");
    if (!form || form.getAttribute("data-bound") === "1") return;
    form.setAttribute("data-bound", "1");
    var applyDomain = bindDomain(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      applyDomain();
      var data = values(form);
      if (data.trap) return;
      if (!validate(form, data)) return;

      var C = content();
      var status = form.querySelector(".form-status");
      endpointReady.then(function () {
        var target = endpoint();
        if (!target) {
          setStatus(status, fill(C.forms.offline, { mailbox: mailboxLink() }), "error");
          return;
        }
        setStatus(status, window.UI.esc(C.forms.labels.sending));
        busy(form, true);
        window.fetch(target, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload(kind, data))
        }).then(function (response) {
          if (!response.ok) throw new Error(response.status === 429 ? "limited" : "rejected");
          confirmation(block, "posted");
        }).catch(function (error) {
          busy(form, false);
          var line = error && error.message === "limited" ? C.forms.errors.limited : C.forms.errors.send;
          setStatus(status, fill(line, { mailbox: mailboxLink() }), "error");
        });
      });
    });

    noteIfOffline(form, content().forms.offline);

    if (opts.focus) {
      var firstInput = form.querySelector("input, textarea, select");
      if (firstInput) firstInput.focus();
    }
  }

  /* ————— the sales-kit request ————— */

  /* A short form of its own — work email, the kit, consent — because eligibility
     is the email's domain, not a role the reader declares. The domain is checked
     here to route the reader, and is checked again by the sender behind the
     endpoint. The page says the kit was emailed only when the POST succeeded and
     `sellerGate.kitAutoSend` is on — the sender answers 2xx only after the kit
     email went out (mail/README.md); a copy with no endpoint says under the form
     that it cannot send the kit, and never opens a mail app. */

  function kitCopy() { return content().salesKit.form; }
  function gateConfig() { return config().sellerGate || {}; }

  /* Escapes the template, then swaps {tokens} for HTML the caller built safely. */
  function fill(template, vars) {
    return window.UI.esc(template).replace(/\{([a-zA-Z]+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match;
    });
  }

  function linkHtml(link) {
    var UI = window.UI;
    return link ? '<a class="inline-link" href="' + UI.esc(link.href) + '">' + UI.esc(link.label) + "</a>" : "";
  }

  function mailboxLink() {
    var UI = window.UI;
    var address = config().contactEmail;
    return '<a class="inline-link" href="mailto:' + UI.esc(address) + '">' + UI.esc(address) + "</a>";
  }

  function kitAllowed(email) {
    var at = email.lastIndexOf("@");
    var domain = at >= 0 ? email.slice(at + 1).toLowerCase() : "";
    return (gateConfig().allowedDomains || []).some(function (allowed) {
      return domain === allowed || domain.slice(-(allowed.length + 1)) === "." + allowed;
    });
  }

  function productName(slug) {
    var found = (content().products || []).filter(function (item) { return item.slug === slug; })[0];
    return found ? found.name : "";
  }

  function setHtmlError(form, key, html) {
    var node = form.querySelector('[data-error-for="' + key + '"]');
    if (!node) return;
    node.innerHTML = html;
    node.hidden = !html;
  }

  /* options: { product: slug to fix the kit, or none for the select;
     routeLink: { label, href } for customers and partners; next: [{ text, link }]
     lines for the confirmation; again: offer "Request another kit" }.
     email: the address of the kit just sent, refilled for "Request another
     kit" in the same visit. Nothing is kept in the browser (2026-10-27): the
     next visit opens on an empty field. */
  function renderKit(options, email) {
    var UI = window.UI;
    var copy = kitCopy();
    var opts = options || {};
    var uid = "form-kit-" + Math.random().toString(36).slice(2, 8);

    /* One product's kit per request, and no kit for all offers (Alex,
       2026-09-29). No product is the right default, so the select opens on a
       prompt that cannot be sent: nobody gets a kit they did not pick. */
    var select = opts.product ? "" :
      '<div class="field kit-field">' +
        '<label class="field-label" for="' + uid + '-product">' + UI.esc(copy.productLabel) + "</label>" +
        '<select class="select" id="' + uid + '-product" name="product" required>' +
          '<option value="" selected disabled>' + UI.esc(copy.productPlaceholder) + "</option>" +
          UI.orderedProducts().filter(function (product) { return !product.kind; }).map(function (product) {
            return '<option value="' + UI.esc(product.slug) + '">' + UI.esc(product.name) + "</option>";
          }).join("") +
        "</select>" +
        '<p class="field-error" data-error-for="' + uid + '-product" role="alert" hidden></p>' +
      "</div>";

    return '<div class="form-block kit-block" data-form-kind="kit">' +
      '<form class="kit-form" novalidate autocomplete="on" data-uid="' + uid + '"' +
        (opts.product ? ' data-product="' + UI.esc(opts.product) + '"' : "") + ">" +
        select +
        '<div class="field kit-field">' +
          '<label class="field-label" for="' + uid + '-email">' + UI.esc(copy.emailLabel) + "</label>" +
          '<input class="input" type="email" id="' + uid + '-email" name="email" autocomplete="email" placeholder="' +
            UI.esc(copy.emailPlaceholder) + '" value="' + UI.esc(email || "") + '" required>' +
          '<p class="field-error" data-error-for="' + uid + '-email" role="alert" hidden></p>' +
        "</div>" +
        /* Consent before the button, as on every other form here: the button is
           the last thing a reader meets, so it is never pressed too early. */
        '<div class="field kit-field">' +
          '<label class="checkline"><input type="checkbox" name="consent" required>' +
            "<span>" + consentLabel() + "</span></label>" +
          '<p class="field-error" data-error-for="consent" hidden></p>' +
        "</div>" +
        '<div class="form-foot kit-foot">' +
          UI.button({ label: copy.submit, kind: "primary", attrs: { type: "submit" } }) +
        "</div>" +
        '<div class="form-trap" aria-hidden="true">' +
          '<label for="' + uid + "-" + HONEYPOT + '">Leave this field empty</label>' +
          '<input id="' + uid + "-" + HONEYPOT + '" type="text" name="' + HONEYPOT + '" tabindex="-1" autocomplete="off">' +
        "</div>" +
        '<p class="footnote kit-eligibility">' + UI.esc(copy.eligibility) + "</p>" +
        '<p class="small kit-route">' + fill(copy.otherRoute, { routeLink: linkHtml(opts.routeLink) }) + "</p>" +
        '<p class="form-status" role="status" aria-live="polite"></p>' +
      "</form>" +
      "</div>";
  }

  function kitConfirmation(block, outcome, vars, options, email) {
    var UI = window.UI;
    var copy = kitCopy().confirmations[outcome];
    var next = (options.next || []).map(function (line) {
      return '<p class="small kit-next">' + fill(line.text, { link: linkHtml(line.link) }) + "</p>";
    }).join("");

    block.innerHTML = '<div class="form-confirm kit-confirm">' +
      '<span class="form-confirm-mark">' + UI.icon("check") + "</span>" +
      '<h3 class="h3">' + UI.esc(copy.title) + "</h3>" +
      '<p class="body-text">' + fill(copy.body, vars) + "</p>" +
      next +
      (options.again
        ? UI.button({ label: content().salesKit.page.again, kind: "quiet", sm: true, attrs: { "data-kit-again": "1" } })
        : "") +
      "</div>";
    settle(block, true);

    var heading = block.querySelector(".h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }

    var again = block.querySelector("[data-kit-again]");
    if (again) {
      again.addEventListener("click", function () {
        var host = block.parentNode;
        var holder = document.createElement("div");
        holder.innerHTML = renderKit(options, email);
        var fresh = holder.firstChild;
        host.replaceChild(fresh, block);
        settle(fresh, false);
        mountKit(fresh, options);
        var input = fresh.querySelector('input[name="email"]');
        if (input) input.focus();
      });
    }
  }

  function mountKit(root, options) {
    if (!root) return;
    var opts = options || {};
    var block = root.matches && root.matches(".kit-block") ? root : root.querySelector(".kit-block");
    if (!block) return;
    var form = block.querySelector("form.kit-form");
    if (!form || form.getAttribute("data-bound") === "1") return;
    form.setAttribute("data-bound", "1");

    /* The site keeps nothing in the visitor's browser (2026-10-27). Earlier
       versions left a few keys there; clear them. */
    try {
      (gateConfig().retiredStorageKeys || []).forEach(function (key) { window.localStorage.removeItem(key); });
    } catch (error) { /* nothing stored */ }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var UI = window.UI;
      var copy = kitCopy();
      var labels = content().forms.labels;
      var uid = form.getAttribute("data-uid");
      var emailInput = form.querySelector('input[name="email"]');
      var consentInput = form.querySelector('input[name="consent"]');
      var select = form.querySelector('select[name="product"]');
      var email = emailInput.value.trim();
      var slug = form.getAttribute("data-product") || (select ? select.value : "");
      if (form.querySelector('input[name="' + HONEYPOT + '"]').value) return;

      clearErrors(form);
      var productError = slug ? "" : copy.errors.product;
      if (productError) setError(form, uid + "-product", productError);
      var emailError = "";
      if (!email) emailError = UI.esc(copy.errors.email);
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) emailError = UI.esc(labels.invalidEmail);
      else if (!kitAllowed(email)) emailError = fill(copy.errors.domain, { routeLink: linkHtml(opts.routeLink) });
      if (emailError) setHtmlError(form, uid + "-email", emailError);
      if (!consentInput.checked) setError(form, "consent", labels.required);
      if (productError || emailError || !consentInput.checked) {
        (productError ? select : emailError ? emailInput : consentInput).focus();
        return;
      }

      var kitName = copy.kitName.replace("{product}", productName(slug));
      var vars = { kitName: UI.esc(kitName), email: UI.esc(email), mailbox: mailboxLink() };
      var status = form.querySelector(".form-status");
      endpointReady.then(function () {
        var target = endpoint();
        if (!target) {
          setStatus(status, fill(copy.offline, vars), "error");
          return;
        }
        setStatus(status, UI.esc(copy.submitting));
        busy(form, true);
        window.fetch(target, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ form: "kit", email: email, product: slug, consent: true, page: window.location.href })
        }).then(function (response) {
          if (!response.ok) throw new Error(response.status === 429 ? "limited" : "rejected");
          kitConfirmation(block, gateConfig().kitAutoSend ? "sent" : "queued", vars, opts, email);
        }).catch(function (error) {
          busy(form, false);
          var line = error && error.message === "limited" ? copy.errors.limited : copy.errors.send;
          setStatus(status, fill(line, { mailbox: mailboxLink() }), "error");
        });
      });
    });

    noteIfOffline(form, kitCopy().offline);
  }

  window.FORMS = { render: render, mount: mount, renderKit: renderKit, mountKit: mountKit, fromEmail: fromEmail };
})();
