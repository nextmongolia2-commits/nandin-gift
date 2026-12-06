/* Nandin New Year prices. Asia/Hovd = UTC+7, no DST.
   Until 2026-12-13 23:59:59 Hovd: first site 5,000₮, from the second 9,900₮.
   From 2026-12-14 00:00 Hovd through 12/31: first 9,900₮, from the second 14,900₮.
   After that the 9,900/14,900 figures stay until the next deploy. */
(function () {
  var FLASH_END = Date.parse("2026-12-14T00:00:00+07:00");
  var WINTER_END = Date.parse("2027-01-01T00:00:00+07:00");

  function offer(now) {
    now = now == null ? Date.now() : now;
    if (now < FLASH_END) {
      return {
        flash: true,
        first: "5,000₮",
        next: "9,900₮",
        old: "9,900₮",
        until: "12/13",
        end: FLASH_END,
        heroNote: "7 хоногийн үнэ • Эхний сайт 5,000₮ • 2 дахь сайтаас 9,900₮ • 12/13 хүртэл",
        orderLead: "Загвараа сонгоод, хүлээн авагчийн нэр, хэлэх үг, нэмэх зургаа явуулаарай. Бид бэлэн хувийн линк болгоад өгнө. 7 хоног: эхний сайт 5,000₮, 2 дахь сайтаас 9,900₮. 12/13 хүртэл.",
        sticky: "Захиалах · 5,000₮-өөс",
        buy: "Энийг захиалах (5,000₮)",
        buyEdit: "Усан тэмдэггүй авах · 5,000₮"
      };
    }
    return {
      flash: false,
      first: "9,900₮",
      next: "14,900₮",
      old: "14,900₮",
      until: "12/31",
      end: WINTER_END,
      heroNote: "Шинэ жилийн санал • Эхний сайт 9,900₮ • 2 дахь сайтаас 14,900₮ • 12/31 хүртэл",
      orderLead: "Загвараа сонгоод, хүлээн авагчийн нэр, хэлэх үг, нэмэх зургаа явуулаарай. Бид бэлэн хувийн линк болгоод өгнө. Шинэ жилээр олон хүнд өгөх гэж байгаа бол: эхний сайт 9,900₮, 2 дахь сайтаас 14,900₮. 12/31 хүртэл.",
      sticky: "Захиалах · 9,900₮-өөс",
      buy: "Энийг захиалах (9,900₮)",
      buyEdit: "Усан тэмдэггүй авах · 9,900₮"
    };
  }

  function remain(end, now) {
    var ms = end - (now || Date.now());
    if (ms <= 0) return "";
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400); s %= 86400;
    var h = Math.floor(s / 3600); s %= 3600;
    var m = Math.floor(s / 60);
    if (d > 0) return d + " өдөр " + h + " цаг үлдлээ";
    if (h > 0) return h + " цаг " + m + " мин үлдлээ";
    return Math.max(1, m) + " мин үлдлээ";
  }

  function setText(sel, text) {
    var nodes = document.querySelectorAll(sel);
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = text;
  }

  function apply() {
    var o = offer();
    setText("[data-price=old]", o.old);
    setText("[data-price=first]", o.first);
    setText("[data-price=hero-note]", o.heroNote);
    setText("[data-price=order-lead]", o.orderLead);
    setText("[data-price=sticky]", o.sticky);
    var count = o.flash ? remain(o.end) : "";
    setText("[data-price=count]", count);
    var countEl = document.querySelector("[data-price=count]");
    if (countEl) countEl.hidden = !count;
    var buy = document.querySelector(".nd-buy");
    if (buy) {
      var edit = /[?&]edit=1(&|$)/.test(location.search);
      buy.textContent = edit ? o.buyEdit : o.buy;
    }
    return o;
  }

  window.NANDIN_OFFER = offer;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
  setInterval(apply, 15000);
})();
