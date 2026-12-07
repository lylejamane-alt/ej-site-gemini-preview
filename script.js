/* EJ Surgical Solutions — Lightweight vanilla JS
   Handles accessible mobile navigation and the mailto order enquiry form */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------ */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 840 && nav.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Order enquiry form -> mailto:orders@ejsurgicalsolutions.co.za
     ------------------------------------------------------------------ */
  var form = document.getElementById("order-form");
  if (!form) {
    return;
  }

  var categorySelect = document.getElementById("field-category");
  if (categorySelect && window.URLSearchParams) {
    var params = new URLSearchParams(window.location.search);
    var preselected = params.get("category");
    if (preselected) {
      for (var i = 0; i < categorySelect.options.length; i++) {
        if (categorySelect.options[i].value === preselected) {
          categorySelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  var statusBox = document.getElementById("form-status");

  var showStatus = function (type, html) {
    if (!statusBox) return;
    statusBox.className = "form-status is-visible form-status--" + type;
    statusBox.innerHTML = html;
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = (document.getElementById("field-name").value || "").trim();
    var facility = (document.getElementById("field-facility").value || "").trim();
    var email = (document.getElementById("field-email").value || "").trim();
    var phone = (document.getElementById("field-phone").value || "").trim();
    var category = categorySelect ? categorySelect.value.trim() : "";
    var message = (document.getElementById("field-message").value || "").trim();

    if (!name || !message) {
      showStatus(
        "error",
        "Please enter your name and let us know what products or quantities you need."
      );
      if (!name) {
        document.getElementById("field-name").focus();
      } else {
        document.getElementById("field-message").focus();
      }
      return;
    }

    var subjectParts = ["Order enquiry"];
    if (category) {
      subjectParts.push(category);
    }
    if (facility) {
      subjectParts.push(facility);
    } else {
      subjectParts.push(name);
    }
    var subject = subjectParts.join(" — ");

    var lines = [
      "Hello Lyle / EJ Surgical Solutions,",
      "",
      "I would like to enquire about an order:",
      "",
      "Name: " + name
    ];
    if (facility) lines.push("Facility / Practice: " + facility);
    if (email) lines.push("Email: " + email);
    if (phone) lines.push("Phone: " + phone);
    if (category) lines.push("Category: " + category);
    lines.push("", "What we need:", message, "");

    var mailtoUrl =
      "mailto:orders@ejsurgicalsolutions.co.za?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    showStatus(
      "ok",
      'Opening your email app addressed to <strong>orders@ejsurgicalsolutions.co.za</strong>. ' +
        'If it did not open automatically, <a href="' +
        mailtoUrl.replace(/"/g, "&quot;") +
        '">tap here to open your email</a>, or WhatsApp us on ' +
        '<a href="https://wa.me/27817361219" target="_blank" rel="noopener noreferrer">081 736 1219</a>.'
    );

    window.location.href = mailtoUrl;
  });
})();
