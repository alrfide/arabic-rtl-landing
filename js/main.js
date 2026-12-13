// نُورا — Arabic RTL landing interactions: mobile nav, animated counters,
// pricing-plan preselect, and a WhatsApp order form (no backend needed).
(function () {
  "use strict";
  var WHATSAPP_NUMBER = "967771796368"; // ← غيّر الرقم هنا / change the number here

  // Mobile navigation
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () { nav.classList.toggle("open"); });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  // Animated counters when the hero stats scroll into view
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  // Pricing buttons preselect the plan in the order form
  var planSelect = document.getElementById("planSelect");
  document.querySelectorAll("[data-plan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (planSelect) planSelect.value = btn.getAttribute("data-plan");
    });
  });

  // Order form → WhatsApp message
  var form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var text = "مرحباً، أريد طلب صفحة هبوط عربية.\n" +
        "الاسم: " + data.get("name") + "\n" +
        "الباقة: " + data.get("plan") + "\n" +
        "التفاصيل: " + (data.get("details") || "—");
      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
        encodeURIComponent(text), "_blank");
    });
  }
})();
