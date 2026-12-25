  // ====== GANTI DI SINI bila nomor / pesan awal berubah ======
  var WA_NUMBER = "628155292003"; // tampil sebagai 08155292003
  var DEFAULT_MESSAGE =
    "Halo, selamat pagi/siang. Saya ingin bertanya tentang pupuk yang tersedia. " +
    "Boleh diinformasikan jenis pupuknya, harga, dan ketersediaannya? Terima kasih.";

  function waLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  // Semua tombol CTA umum memakai pesan awal yang sama
  var generalLinks = document.querySelectorAll(".js-wa");
  for (var i = 0; i < generalLinks.length; i++) {
    generalLinks[i].href = waLink(DEFAULT_MESSAGE);
  }

  // ====== Penyusun pesan (pilihan tanaman & kebutuhan) ======
  var state = { tanaman: "", kebutuhan: "harga dan ketersediaannya" };
  var preview = document.getElementById("wa-preview");
  var composerBtn = document.getElementById("wa-composer");

  function buildMessage() {
    var msg = "Halo, selamat pagi/siang. Saya ingin bertanya tentang pupuk";
    if (state.tanaman) msg += " untuk " + state.tanaman;
    msg += ". Boleh diinformasikan " + state.kebutuhan + "?";
    if (state.kebutuhan !== "harga dan ketersediaannya") {
      msg += " Sekalian info harga dan ketersediaannya juga ya.";
    }
    msg += " Terima kasih.";
    return msg;
  }

  function refreshComposer() {
    var msg = buildMessage();
    preview.textContent = msg;
    composerBtn.href = waLink(msg);
  }

  function wireChips(groupId, key) {
    var group = document.getElementById(groupId);
    var chips = group.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        state[key] = chip.getAttribute("data-value");
        refreshComposer();
      });
    });
  }

  wireChips("chips-tanaman", "tanaman");
  wireChips("chips-kebutuhan", "kebutuhan");
  refreshComposer();