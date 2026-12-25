/* Shared behaviour for artist pages: playlist tab switcher and "You May Also Like" shuffle */
(function () {
    var tabs = document.querySelectorAll(".platform-tab");
    var panels = document.querySelectorAll(".platform-panel");
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            var target = tab.getAttribute("data-tab");
            tabs.forEach(function (t) { t.classList.remove("active"); });
            panels.forEach(function (p) { p.classList.remove("active"); });
            tab.classList.add("active");
            document.querySelector('.platform-panel[data-panel="' + target + '"]').classList.add("active");
        });
    });
})();

(function () {
    var grid = document.getElementById("relatedGrid");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.children);
    for (var i = cards.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = cards[i]; cards[i] = cards[j]; cards[j] = tmp;
    }
    cards.forEach(function (c) { grid.appendChild(c); });
})();
