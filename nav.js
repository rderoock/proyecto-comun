// Opens one tab's second level at a time, and closes it on a choice, a click elsewhere or Escape.
(function () {
  var all = function () { return document.querySelectorAll(".sections details"); };
  var closeAll = function (except) { all().forEach(function (d) { if (d !== except) d.open = false; }); };
  all().forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) closeAll(d); });
    d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { d.open = false; }); });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".sections")) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
})();
