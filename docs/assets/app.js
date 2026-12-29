(function () {
  "use strict";
  var CASES = [
    {id:"A", axis:"design", title:"多控制了一个变量，结论怎么就反了", en:"Conditioning on a common effect reverses an association",
     fail:"对共同结果做条件化，打开一条非因果路径", failEn:"Conditioning on a common effect opens a non-causal path",
     keys:"Collider · Berkson · M-bias"},
    {id:"B", axis:"design", title:"一万个细胞，可能只有三个样本", en:"Ten thousand cells may be three samples",
     fail:"把不独立的观测当成独立重复", failEn:"Treating non-independent observations as replicates",
     keys:"Pseudoreplication · ICC · Effective n"},
    {id:"C", axis:"structure", title:"加和恒为 1 的数据，不能直接算相关", en:"Constant-sum data cannot be correlated directly",
     fail:"忽略常数和约束带来的闭合效应", failEn:"Ignoring the closure effect of a constant sum",
     keys:"Compositional · Closure · CLR"},
    {id:"D", axis:"structure", title:"模型学到的可能不是病，是医院", en:"The model may learn the hospital, not the disease",
     fail:"信息跨过训练与测试边界", failEn:"Information crossing the train/test boundary",
     keys:"Batch effect · Leakage · GroupKFold"},
    {id:"E", axis:"evaluation", title:"AUC 很高，也不代表该拿去用", en:"A high AUC does not mean it should be used",
     fail:"把区分度误当成临床可用性", failEn:"Mistaking discrimination for clinical usefulness",
     keys:"Net benefit · Threshold · Calibration"},
    {id:"F", axis:"evaluation", title:"被删失，不等于没发生", en:"Censored does not mean it never happened",
     fail:"在竞争事件下用 1 − KM 读事件概率", failEn:"Reading 1 − KM as event probability under competing risks",
     keys:"Competing risk · CIF · Immortal time"},
    {id:"G", axis:"reporting", title:"第一个报出来的效应，往往最大", en:"The first reported effect is often the largest",
     fail:"把首个显著效应当成最佳估计", failEn:"Treating the first significant effect as the best estimate",
     keys:"Winner's curse · Beavis · Shrinkage"},
    {id:"H", axis:"reporting", title:"测不准，会让效应悄悄变小", en:"Measurement error quietly shrinks an effect",
     fail:"把衰减后的斜率读成弱生物学效应", failEn:"Reading an attenuated slope as a weak biological effect",
     keys:"Regression dilution · Attenuation · Repeated measures"}
  ];
  var LABELS = {
    zh: {all:"全部", design:"设计", structure:"数据结构", evaluation:"评价", reporting:"报告",
         search:"搜索标题、概念或失效模式", unit:"篇已交付案例", result:"显示 %d / 8 篇案例",
         empty:"没有匹配的案例", hint:"试试更短的关键词，或清除筛选。", reset:"重置筛选",
         source:"查看源稿 ↗"},
    en: {all:"All", design:"Design", structure:"Data structure", evaluation:"Evaluation", reporting:"Reporting",
         search:"Search title, concept or failure mode", unit:"delivered cases", result:"Showing %d / 8 cases",
         empty:"No matching cases", hint:"Try a shorter keyword or clear the filter.", reset:"Reset",
         source:"View source ↗"}
  };
  var lang = document.documentElement.lang.indexOf("en") === 0 ? "en" : "zh";
  var L = LABELS[lang];
  var axis = "all", query = "";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c];
    });
  }
  function render() {
    var grid = document.getElementById("case-grid");
    var count = document.getElementById("result-count");
    var empty = document.getElementById("empty");
    if (!grid) return;
    var rows = CASES.filter(function (c) {
      if (axis !== "all" && c.axis !== axis) return false;
      var hay = (c.title + " " + c.en + " " + c.fail + " " + c.failEn + " " + c.keys).toLowerCase();
      return !query || hay.indexOf(query) >= 0;
    });
    grid.innerHTML = rows.map(function (c) {
      var title = lang === "en" ? c.en : c.title;
      var fail = lang === "en" ? c.failEn : c.fail;
      return '<article class="case" data-axis="' + c.axis + '">' +
        '<img src="assets/cases/' + c.id + '.png" alt="' + esc(title) + ' 的原创几何示意图" loading="lazy">' +
        '<div class="case-body"><span class="tag">' + c.id + ' / ' + esc(L[c.axis]) + '</span>' +
        '<h3>' + esc(title) + '</h3><p>' + esc(fail) + '</p>' +
        '<p class="keys">' + esc(c.keys) + '</p>' +
        '<a class="src" href="https://github.com/sushuqiong/deep-explainer-skill/blob/main/examples/articles/' +
        c.id + '.md">' + L.source + '</a></div></article>';
    }).join("");
    if (count) count.textContent = L.result.replace("%d", String(rows.length));
    if (empty) empty.hidden = rows.length !== 0;
  }
  document.querySelectorAll(".filter").forEach(function (b) {
    b.addEventListener("click", function () {
      axis = b.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      render();
    });
  });
  var input = document.getElementById("search");
  if (input) {
    input.setAttribute("placeholder", L.search);
    input.addEventListener("input", function () { query = input.value.trim().toLowerCase(); render(); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && input && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });
  var reset = document.getElementById("reset");
  if (reset) reset.addEventListener("click", function () {
    axis = "all"; query = "";
    if (input) input.value = "";
    document.querySelectorAll(".filter").forEach(function (x) {
      var on = x.getAttribute("data-filter") === "all";
      x.classList.toggle("active", on); x.setAttribute("aria-pressed", on ? "true" : "false");
    });
    render();
  });
  var copy = document.querySelector("[data-copy]");
  if (copy) copy.addEventListener("click", function () {
    var code = document.querySelector("[data-prompt]");
    var status = document.querySelector("[data-copy-status]");
    if (!code) return;
    var text = code.textContent.trim();
    var done = function () { if (status) status.textContent = lang === "en" ? "Copied." : "已复制提示词"; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { if (status) status.textContent = "Copy failed"; });
    } else { done(); }
  });
  render();
})();
