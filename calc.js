// Menu price calculator. All sums in pence to avoid floating point drift.
(function () {
    var VAT = 0.2;
    var $ = function (id) { return document.getElementById(id); };
    var gbp = function (p) { return "£" + (p / 100).toFixed(2); };

    function roundUp(pence, step) {
        return Math.ceil(pence / step - 1e-9) * step;
    }

    function update() {
        var cost = Math.max(0, parseFloat($("cost").value) || 0);
        var target = Math.min(90, Math.max(5, parseFloat($("target").value) || 30)) / 100;
        var step = Math.round(parseFloat($("round").value) * 100);
        var registered = $("vat").value === "yes";
        var kind = $("kind").value;

        var net = Math.round((cost / target) * 100);
        var eatinRate = registered ? VAT : 0;
        var takeawayRate = registered && kind !== "cold" ? VAT : 0;

        var eatin = roundUp(net * (1 + eatinRate), step);
        var takeaway = roundUp(net * (1 + takeawayRate), step);
        var eatinNet = Math.round(eatin / (1 + eatinRate));

        $("net").textContent = gbp(net);
        $("eatin").textContent = gbp(eatin);
        $("takeaway").textContent = gbp(takeaway);
        $("gp").textContent = gbp(eatinNet - Math.round(cost * 100));
        $("note").textContent = !registered
            ? "Not VAT registered, so no VAT is added."
            : kind === "cold"
              ? "Cold takeaway food is usually zero rated, so the takeaway price has no VAT."
              : "VAT at 20% is added to both prices.";
    }

    ["cost", "target", "round", "vat", "kind"].forEach(function (id) {
        $(id).addEventListener("input", update);
        $(id).addEventListener("change", update);
    });
    update();
})();
