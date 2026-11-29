/*
 * Google Analytics 4 + simple cookie notice.
 *
 * To turn it on, paste your Measurement ID (looks like "G-XXXXXXXXXX")
 * between the quotes below. While it is empty, nothing loads and no
 * cookie notice is shown.
 *
 * Analytics only loads after the visitor clicks "Accept". The choice is
 * saved in a cookie on .bajamusicservices.com, so the client portal
 * (review.bajamusicservices.com) reuses it and does not ask again.
 */
(function () {
  var GA_ID = ""; // <-- paste G-XXXXXXXXXX here

  if (!GA_ID) return;

  var COOKIE = "bms_consent";

  function readChoice() {
    var m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=([^;]*)"));
    return m ? m[1] : null;
  }

  function saveChoice(value) {
    var domain = /(^|\.)bajamusicservices\.com$/.test(location.hostname)
      ? "; domain=.bajamusicservices.com"
      : "";
    document.cookie =
      COOKIE + "=" + value + "; max-age=" + 60 * 60 * 24 * 365 + "; path=/; SameSite=Lax" + domain;
  }

  function loadAnalytics() {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);

    // Count contact form sends as leads.
    document.querySelectorAll("form").forEach(function (form) {
      form.addEventListener("submit", function () {
        window.gtag("event", "generate_lead", { form_location: location.pathname });
      });
    });
  }

  function showNotice() {
    var bar = document.createElement("div");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie notice");
    bar.style.cssText =
      "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;" +
      "background:#15171b;color:#eee;border:1px solid #ffffff22;border-radius:14px;padding:16px 18px;" +
      "font:14px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 12px 40px #0006;" +
      "display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between";
    bar.innerHTML =
      '<span style="flex:1 1 260px">We use cookies to understand how visitors use this site. No personal data is sold.</span>' +
      '<span style="display:flex;gap:8px">' +
      '<button type="button" data-c="no" style="cursor:pointer;background:none;color:#ccc;border:1px solid #ffffff44;border-radius:999px;padding:8px 14px;font:inherit">Decline</button>' +
      '<button type="button" data-c="yes" style="cursor:pointer;background:#fff;color:#111;border:0;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700">Accept</button>' +
      "</span>";
    bar.addEventListener("click", function (e) {
      var c = e.target.getAttribute && e.target.getAttribute("data-c");
      if (!c) return;
      saveChoice(c);
      bar.remove();
      if (c === "yes") loadAnalytics();
    });
    document.body.appendChild(bar);
  }

  var choice = readChoice();
  if (choice === "yes") loadAnalytics();
  else if (choice !== "no") showNotice();
})();
