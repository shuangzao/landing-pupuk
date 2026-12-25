// Pupuk Pilihan — CTA WhatsApp, animasi masuk, parallax ringan, penyusun pesan
(function () {
  "use strict";
  var WA_NUMBER = "628155292003"; // tampil sebagai 08155292003
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function waLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  // Semua tombol CTA umum
  var defaultMsg = "Halo, saya mau tanya pupuk. Jenis yang tersedia apa saja, harganya berapa, dan bagaimana cara pesannya?";
  document.querySelectorAll(".js-wa").forEach(function (a) {
    a.href = waLink(defaultMsg);
  });

  // Animasi masuk saat elemen terlihat (stagger per grup)
  var revealEls = document.querySelectorAll(".reveal");
  document.querySelectorAll(".hero .reveal").forEach(function (el, i) {
    el.style.setProperty("--i", i);
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Parallax ringan pada gambar
  var parallaxEls = document.querySelectorAll(".parallax");
  if (!reduceMotion && parallaxEls.length) {
    var ticking = false;
    function updateParallax() {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (img) {
        var rect = img.parentElement.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var progress = (rect.top + rect.height / 2 - vh / 2) / vh; // -0.5..0.5 kira-kira
        img.style.transform = "translateY(" + (progress * -26).toFixed(1) + "px)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
    }, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
  }

  // Penyusun pesan WhatsApp
  var tanaman = document.getElementById("f-tanaman");
  var luas = document.getElementById("f-luas");
  var tanya = document.getElementById("f-tanya");
  var preview = document.getElementById("builder-preview");
  var send = document.getElementById("builder-send");
  function buildMessage() {
    var msg = "Halo, saya mau tanya pupuk untuk " + tanaman.value + ".";
    var l = luas.value.trim();
    if (l) msg += " Luas lahan/jumlah tanaman saya " + l + ".";
    msg += " Saya ingin tahu " + tanya.value + ". Terima kasih.";
    preview.textContent = "“" + msg + "”";
    send.href = waLink(msg);
  }
  if (tanaman && luas && tanya && preview && send) {
    [tanaman, luas, tanya].forEach(function (el) {
      el.addEventListener("input", buildMessage);
      el.addEventListener("change", buildMessage);
    });
    buildMessage();
  }
})();
