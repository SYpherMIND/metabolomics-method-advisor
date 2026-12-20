/* ==========================================================================
   Metabolomics Method Advisor — Editorial Scientific Portal
   ========================================================================== */

const SITE_CONFIG = {
  titleZh: "代謝體分析方法檢索平台",
  titleEn: "Metabolomics Method Advisor",
  subtitleZh: "跨實驗室 LC-MS/MS 分析方法、代謝物可檢出性、代謝路徑涵蓋率與文獻分析方法彙整",
  subtitleEn: "Cross-Laboratory LC-MS/MS Method Coverage, Pathway Advisor & Literature Method Registry",
  curatorZh: "臺北醫學大學 王三源",
  curatorEn: "San-Yuan Wang, Taipei Medical University",
  email: "syw@tmu.edu.tw",
};

const I18N = {
  zh: {
    tab_overview: "總覽與分析方法",
    tab_metabolites: "可檢出代謝物",
    tab_pathways: "KEGG 代謝路徑",
    tab_literature: "文獻分析方法",
    sec_coverage_chart: "各分析方法代謝物涵蓋率比較",
    sec_coverage_sub: "比較各單一方法與全方法聯集之不重複代謝物檢出數與 MS/MS 確認數",
    sec_methods_list: "收錄分析方法、條件與滯留時間－質量分佈圖",
    sec_methods_sub: "每個方法附有中性精確質量對滯留時間之分子分佈圖（點擊圖表可放大檢視）與完整移動相梯度表",
    legend_ms1: "MS1 檢出",
    legend_ms2: "MS/MS 確認",
    legend_ms2_short: "MS/MS 確認",
    legend_ms1_short: "MS1 檢出",
    legend_none_short: "未檢出",
    pw_search_label: "搜尋或選擇 KEGG 代謝路徑",
    pw_ms2_only: "僅計算具 MS/MS 確認者",
    lit_repo_only: "僅顯示附公開資料庫編號（MetaboLights / MW / MassIVE）",
    lit_curation_note:
      "資料整理說明：本區文獻分析方法係透過自動化程式與生成式 AI 輔助解析 PMC 開放取用論文內文與表格彙整而成。因各期刊排版與表格格式差異，部分論文之移動相或梯度細節可能未完整擷取，實際分析條件請點擊文獻標題以原始論文為準。",
    lit_th_paper: "文獻來源與樣品基質",
    lit_th_inst: "質譜儀與管柱",
    lit_th_pol: "極性",
    lit_th_mp: "移動相 A / B",
    lit_th_grad: "梯度摘要",
    lit_th_repo: "公開資料集",
    all_labs: "所有提供單位",
    all_cols: "所有管柱類別",
    all_pols: "所有極性",
    all_matrices: "所有樣品來源／基質",
    all_brands: "所有質譜品牌",
    all_journals: "所有期刊",
    all_years: "所有年份",
    status_all: "全部狀態",
    status_det: "任一方法可檢出",
    status_ms2: "具 MS/MS 確認",
    status_none: "目前條件未檢出",
    kpi_stds: "收錄代謝物總數",
    kpi_union: "方法聯集可檢出",
    kpi_ms2: "具 MS/MS 確認",
    kpi_methods: "收錄分析方法",
    kpi_pathways: "KEGG 代謝路徑",
    kpi_lit: "文獻分析方法數",
    union_label: "全部方法聯集",
    btn_show_lc: "展開移動相與梯度表",
    btn_hide_lc: "收合移動相與梯度表",
    fig_caption: "X：滯留時間（min）｜Y：中性精確質量（Da）｜每點代表 1 個獨立分子",
    fig_zoom: "點擊放大",
    footer_maintainer: (c) =>
      `平台建置與資料維護：${c.curatorZh}（<a href="mailto:${c.email}">${c.email}</a>）｜各分析方法之代謝物涵蓋數據由所屬研究單位／核心實驗室提供`,
    prev_page: "上一頁",
    next_page: "下一頁",
  },
  en: {
    tab_overview: "Overview & Methods",
    tab_metabolites: "Detectable Metabolites",
    tab_pathways: "KEGG Pathways",
    tab_literature: "Literature Methods",
    sec_coverage_chart: "Metabolite Coverage by Analytical Method",
    sec_coverage_sub: "Unique metabolites detected (MS1) and confirmed with MS/MS fragmentation across registered methods",
    sec_methods_list: "Registered Analytical Methods & Retention–Mass Profiles",
    sec_methods_sub: "Each method includes a static neutral-mass vs. retention-time distribution plot (click to enlarge) and full LC gradient conditions",
    legend_ms1: "MS1 Detected",
    legend_ms2: "MS/MS Confirmed",
    legend_ms2_short: "MS/MS Confirmed",
    legend_ms1_short: "MS1 Detected",
    legend_none_short: "Not Detected",
    pw_search_label: "Search or Select a KEGG Pathway",
    pw_ms2_only: "Count MS/MS-confirmed detections only",
    lit_repo_only: "Show entries with public repository IDs only (MetaboLights / MW / MassIVE)",
    lit_curation_note:
      "Curation Note: Literature methods in this section were compiled using automated scripts and generative AI-assisted parsing of open-access PMC full text and tables. Due to variations in journal formatting, certain mobile-phase or gradient details may be incomplete; please refer to the original publication for definitive experimental conditions.",
    lit_th_paper: "Publication & Sample Matrix",
    lit_th_inst: "Instrument & Column",
    lit_th_pol: "Polarity",
    lit_th_mp: "Mobile Phase A / B",
    lit_th_grad: "Gradient Summary",
    lit_th_repo: "Repository",
    all_labs: "All Contributing Labs",
    all_cols: "All Column Classes",
    all_pols: "All Polarities",
    all_matrices: "All Sample Sources / Matrices",
    all_brands: "All MS Brands",
    all_journals: "All Journals",
    all_years: "All Years",
    status_all: "All Statuses",
    status_det: "Detected in ≥1 Method",
    status_ms2: "MS/MS Confirmed",
    status_none: "Not Detected",
    kpi_stds: "Total Metabolites",
    kpi_union: "Union Detected",
    kpi_ms2: "MS/MS Confirmed",
    kpi_methods: "Analytical Methods",
    kpi_pathways: "KEGG Pathways",
    kpi_lit: "Literature Methods",
    union_label: "All Methods Union",
    btn_show_lc: "Show Mobile Phase & Gradient",
    btn_hide_lc: "Hide Mobile Phase & Gradient",
    fig_caption: "X: Retention Time (min) | Y: Neutral Exact Mass (Da) | 1 dot = 1 unique molecule",
    fig_zoom: "Click to enlarge",
    footer_maintainer: (c) =>
      `Curated & Maintained by ${c.curatorEn} (<a href="mailto:${c.email}">${c.email}</a>) · Metabolite coverage data contributed by respective laboratories`,
    prev_page: "Previous",
    next_page: "Next",
  },
};

const STATE = {
  lang: "zh",
  data: null,
  lit: [],
  metPage: 1,
  litPage: 1,
  pageSize: 50,
  selectedPathwayId: null,
};

const $ = (id) => document.getElementById(id);
const t = (k) => (I18N[STATE.lang] && I18N[STATE.lang][k]) || k;

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function debounce(fn, ms = 180) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function labDisplayName(mOrLab) {
  if (STATE.lang === "en") return mOrLab.lab_name_en || mOrLab.name_en || mOrLab.lab_name || mOrLab.name;
  return mOrLab.lab_name || mOrLab.name;
}

function instLabel(m) {
  const b = (m.instrument_brand || "").trim();
  const mod = (m.instrument_model || "").trim();
  if (!b) return mod;
  if (mod.toLowerCase().startsWith(b.toLowerCase())) return mod;
  return `${b} ${mod}`.trim();
}

function shortMethodLabel(m) {
  const pol = m.polarity === "Positive" ? "Pos" : "Neg";
  const labShort = m.lab_id.includes("NTU")
    ? STATE.lang === "zh" ? "台大" : "NTU"
    : m.lab_id.includes("AS")
    ? STATE.lang === "zh" ? "中研院" : "AS-GRC"
    : m.lab_id.includes("CGU")
    ? STATE.lang === "zh" ? "長庚" : "CGU"
    : m.lab_id;
  return `${labShort} ${m.column_class} ${pol}`;
}

function contextLabel(ctxKey) {
  const c = STATE.data?.sample_contexts?.[ctxKey];
  if (!c) return ctxKey;
  return STATE.lang === "zh"
    ? `${c.evidence_type_zh} · ${c.sample_matrix_zh}`
    : `${c.evidence_type} · ${c.sample_matrix}`;
}

function openFigModal(src, title, sub) {
  $("figModalImg").src = src;
  $("figModalTitle").textContent = title;
  $("figModalSub").textContent = sub;
  $("figModalDownload").href = src;
  $("figModal").classList.remove("hidden");
}

function closeFigModal() {
  $("figModal").classList.add("hidden");
}

function applyI18n() {
  $("siteTitle").textContent = STATE.lang === "zh" ? SITE_CONFIG.titleZh : SITE_CONFIG.titleEn;
  $("siteSubtitle").textContent = STATE.lang === "zh" ? SITE_CONFIG.subtitleZh : SITE_CONFIG.subtitleEn;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[STATE.lang][key]) el.textContent = I18N[STATE.lang][key];
  });
  $("footerMaintainer").innerHTML = t("footer_maintainer")(SITE_CONFIG);
  $("litCurationNote").textContent = t("lit_curation_note");
  $("btnLangZh").classList.toggle("active", STATE.lang === "zh");
  $("btnLangEn").classList.toggle("active", STATE.lang === "en");

  if (STATE.data) {
    populateSelects();
    renderOverview();
    renderMetaboliteMatrix();
    renderPathwayView();
    renderLiteratureTable();
  }
}

function setOptions(sel, items, firstLabel) {
  const cur = sel.value;
  sel.innerHTML = `<option value="">${esc(firstLabel)}</option>` +
    items.map((it) => `<option value="${esc(it.val)}">${esc(it.label)}</option>`).join("");
  if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
}

function populateSelects() {
  const { labs, methods, sample_contexts } = STATE.data;
  const labOpts = labs.map((l) => ({ val: l.lab_id, label: labDisplayName(l) }));
  const colOpts = [...new Set(methods.map((m) => m.column_class))].sort().map((c) => ({ val: c, label: c }));
  const polOpts = [
    { val: "Positive", label: STATE.lang === "zh" ? "正離子 (Positive)" : "Positive" },
    { val: "Negative", label: STATE.lang === "zh" ? "負離子 (Negative)" : "Negative" },
  ];
  const ctxOpts = Object.values(sample_contexts).map((c) => ({
    val: c.key,
    label: STATE.lang === "zh" ? `${c.evidence_type_zh} — ${c.sample_matrix_zh}` : `${c.evidence_type} — ${c.sample_matrix}`,
  }));

  setOptions($("ovFilterLab"), labOpts, t("all_labs"));
  setOptions($("ovFilterMatrix"), ctxOpts, t("all_matrices"));

  setOptions($("metFilterLab"), labOpts, t("all_labs"));
  setOptions($("metFilterCol"), colOpts, t("all_cols"));
  setOptions($("metFilterPol"), polOpts, t("all_pols"));
  setOptions($("metFilterMatrix"), ctxOpts, t("all_matrices"));

  const statusSel = $("metFilterStatus");
  const curSt = statusSel.value;
  statusSel.innerHTML = `
    <option value="">${esc(t("status_all"))}</option>
    <option value="det">${esc(t("status_det"))}</option>
    <option value="ms2">${esc(t("status_ms2"))}</option>
    <option value="none">${esc(t("status_none"))}</option>
  `;
  if (curSt) statusSel.value = curSt;

  setOptions($("pwFilterLab"), labOpts, t("all_labs"));
  setOptions($("pwFilterMatrix"), ctxOpts, t("all_matrices"));

  // Literature selects
  const brands = [...new Set(STATE.lit.map((x) => x.ms_brand).filter(Boolean))].sort();
  const lcols = [...new Set(STATE.lit.map((x) => x.column_class).filter(Boolean))].sort();
  const journals = [...new Set(STATE.lit.map((x) => x.journal).filter(Boolean))].sort();
  const years = [...new Set(STATE.lit.map((x) => x.pub_year).filter(Boolean))].sort((a, b) => b - a);
  setOptions($("litFilterBrand"), brands.map((v) => ({ val: v, label: v })), t("all_brands"));
  setOptions($("litFilterCol"), lcols.map((v) => ({ val: v, label: v })), t("all_cols"));
  setOptions($("litFilterPol"), polOpts, t("all_pols"));
  setOptions($("litFilterJournal"), journals.map((v) => ({ val: v, label: v })), t("all_journals"));
  setOptions($("litFilterYear"), years.map((v) => ({ val: String(v), label: String(v) })), t("all_years"));
}

/* ========================= TAB 1: OVERVIEW ========================= */
function renderOverview() {
  const { meta, methods } = STATE.data;
  const pctDet = ((meta.detected_union / meta.total_compounds) * 100).toFixed(1);
  const pctMs2 = ((meta.ms2_union / meta.total_compounds) * 100).toFixed(1);

  $("metricStrip").innerHTML = `
    <div class="metric-item"><div class="metric-num">${meta.total_compounds}</div><div class="metric-label">${esc(t("kpi_stds"))}</div></div>
    <div class="metric-item"><div class="metric-num">${meta.detected_union}<small>${pctDet}%</small></div><div class="metric-label">${esc(t("kpi_union"))}</div></div>
    <div class="metric-item"><div class="metric-num">${meta.ms2_union}<small>${pctMs2}%</small></div><div class="metric-label">${esc(t("kpi_ms2"))}</div></div>
    <div class="metric-item"><div class="metric-num">${meta.total_methods}</div><div class="metric-label">${esc(t("kpi_methods"))} (${meta.total_labs} ${STATE.lang === "zh" ? "單位" : "Labs"})</div></div>
    <div class="metric-item"><div class="metric-num">${meta.total_pathways}</div><div class="metric-label">${esc(t("kpi_pathways"))}</div></div>
    <div class="metric-item"><div class="metric-num">${STATE.lit.length}</div><div class="metric-label">${esc(t("kpi_lit"))}</div></div>
  `;

  // Bar Chart
  const sortedMethods = [...methods].sort((a, b) => b.n_detected - a.n_detected);
  const rows = [
    {
      label: t("union_label"),
      sub: `${meta.total_labs} ${STATE.lang === "zh" ? "單位" : "Labs"} × ${meta.total_methods} ${STATE.lang === "zh" ? "方法" : "Methods"}`,
      det: meta.detected_union,
      ms2: meta.ms2_union,
    },
    ...sortedMethods.map((m) => ({
      label: shortMethodLabel(m),
      sub: instLabel(m),
      det: m.n_detected,
      ms2: m.n_ms2,
    })),
  ];

  $("coverageChart").innerHTML = rows
    .map((r) => {
      const w1 = ((r.det / meta.total_compounds) * 100).toFixed(1);
      const w2 = ((r.ms2 / meta.total_compounds) * 100).toFixed(1);
      return `
        <div class="bar-row">
          <div class="bar-label" title="${esc(r.label)}">${esc(r.label)}<small>${esc(r.sub)}</small></div>
          <div class="bar-track">
            <div class="bar-fill-ms1" style="width:${w1}%"></div>
            <div class="bar-fill-ms2" style="width:${w2}%"></div>
          </div>
          <div class="bar-nums">${r.det} <span>/ ${r.ms2}</span></div>
        </div>
      `;
    })
    .join("");

  // Methods Grid with RT-Mass PNG scatter plots
  const fLab = $("ovFilterLab").value;
  const fMat = $("ovFilterMatrix").value;
  const visMethods = methods.filter(
    (m) => (!fLab || m.lab_id === fLab) && (!fMat || (m.sample_contexts || []).includes(fMat))
  );

  $("methodsGrid").innerHTML = visMethods
    .map((m, idx) => {
      const ctxTags = (m.sample_contexts || [])
        .map((ck) => `<span class="tag matrix">${esc(contextLabel(ck))}</span>`)
        .join("");
      const figTitle = `${m.column_class} · ${m.polarity} (${instLabel(m)})`;
      const figHtml = m.scatter_fig
        ? `
          <div class="fig-frame" data-fig="${esc(m.scatter_fig)}" data-title="${esc(figTitle)}" data-sub="${esc(labDisplayName(m))}">
            <img src="${esc(m.scatter_fig)}" alt="${esc(figTitle)}" loading="lazy" />
            <div class="fig-caption">
              <span>${esc(t("fig_caption"))}</span>
              <span>${esc(t("fig_zoom"))} ↗</span>
            </div>
          </div>`
        : "";

      const lc = m.lc_method;
      let lcHtml = "";
      if (lc) {
        const solvHtml = (lc.solvents || [])
          .map((s) => `<div><b>${esc(s.channel)}:</b> ${esc(s.composition)}${s.ph ? ` (pH ${esc(s.ph)})` : ""}</div>`)
          .join("");
        const gradHtml = (lc.gradients || []).length
          ? `<table class="mini-table">
              <thead><tr><th>Time (min)</th><th>Flow (mL/min)</th><th>%A</th><th>%B</th></tr></thead>
              <tbody>${lc.gradients
                .map((g) => `<tr><td>${g.time_min}</td><td>${g.flow_ml_min}</td><td>${g.pct_a}</td><td>${g.pct_b}</td></tr>`)
                .join("")}</tbody>
            </table>`
          : "";
        lcHtml = `
          <div>
            <button class="btn-outline" type="button" data-toggle="lc-${idx}">${esc(t("btn_show_lc"))}</button>
          </div>
          <div id="lc-${idx}" class="lc-drawer hidden">
            <div><b>LC:</b> ${esc(m.lc_system)} · Temp ${lc.column_temp_c ?? "-"} °C · Flow ${lc.flow_rate_ml_min ?? "-"} mL/min · Inj ${lc.inject_volume_ul ?? "-"} µL · Run ${lc.total_run_time_min ?? "-"} min</div>
            <div style="margin-top:6px">${solvHtml}</div>
            ${gradHtml}
          </div>
        `;
      }

      return `
        <div class="method-card">
          <div class="method-header">
            <div>
              <div class="method-title">${esc(figTitle)}</div>
              <div class="method-lab">${esc(labDisplayName(m))}</div>
            </div>
            <div class="method-tags">
              ${ctxTags}
              <span class="tag">${m.n_detected} det · ${m.n_ms2} MS2</span>
            </div>
          </div>
          <div class="method-specs">
            <span><b>${STATE.lang === "zh" ? "管柱" : "Column"}</b>${esc(m.column_name)}</span>
            <span><b>${STATE.lang === "zh" ? "規格" : "Specs"}</b>${esc(m.column_specs || "-")}</span>
            <span><b>${STATE.lang === "zh" ? "採集模式" : "Mode"}</b>${esc(m.scan_mode)} · ${esc(m.polarity)}</span>
            <span><b>${STATE.lang === "zh" ? "碰撞能量" : "CE"}</b>${esc(m.collision_energies_ev || "-")}</span>
          </div>
          ${figHtml}
          ${lcHtml}
        </div>
      `;
    })
    .join("");

  $("methodsGrid").querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = $(btn.getAttribute("data-toggle"));
      const isHidden = target.classList.toggle("hidden");
      btn.textContent = isHidden ? t("btn_show_lc") : t("btn_hide_lc");
    });
  });

  $("methodsGrid").querySelectorAll(".fig-frame").forEach((el) => {
    el.addEventListener("click", () => {
      openFigModal(el.getAttribute("data-fig"), el.getAttribute("data-title"), el.getAttribute("data-sub"));
    });
  });
}

/* ==================== TAB 2: METABOLITE MATRIX ==================== */
function getFilteredMethodsForMatrix() {
  const fLab = $("metFilterLab").value;
  const fCol = $("metFilterCol").value;
  const fPol = $("metFilterPol").value;
  const fMat = $("metFilterMatrix").value;
  return STATE.data.methods.filter(
    (m) =>
      (!fLab || m.lab_id === fLab) &&
      (!fCol || m.column_class === fCol) &&
      (!fPol || m.polarity === fPol) &&
      (!fMat || (m.sample_contexts || []).includes(fMat))
  );
}

function renderMetaboliteMatrix() {
  const visMethods = getFilteredMethodsForMatrix();
  const q = $("metSearch").value.trim().toLowerCase();
  const fStatus = $("metFilterStatus").value;
  const fMat = $("metFilterMatrix").value;

  const filtered = STATE.data.compounds.filter((c) => {
    if (q && !c.name.toLowerCase().includes(q) && !c.formula.toLowerCase().includes(q) && !(c.kegg_id || "").toLowerCase().includes(q)) {
      return false;
    }
    const hits = visMethods.map((m) => c.cov[m.method_id]).filter((h) => h && (!fMat || (h.ctx || []).includes(fMat)));
    if (fStatus === "det" && hits.length === 0) return false;
    if (fStatus === "ms2" && !hits.some((h) => h.ms2)) return false;
    if (fStatus === "none" && hits.length > 0) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / STATE.pageSize));
  if (STATE.metPage > totalPages) STATE.metPage = 1;
  const start = (STATE.metPage - 1) * STATE.pageSize;
  const pageItems = filtered.slice(start, start + STATE.pageSize);

  $("metCountInfo").textContent =
    STATE.lang === "zh"
      ? `顯示 ${filtered.length} / ${STATE.data.compounds.length} 個代謝物（${visMethods.length} 組方法）`
      : `Showing ${filtered.length} / ${STATE.data.compounds.length} metabolites across ${visMethods.length} methods`;

  $("metMatrixHead").innerHTML = `
    <tr>
      <th class="sticky-col">${STATE.lang === "zh" ? "代謝物 / 分子式 / 樣品來源" : "Metabolite / Formula / Matrix"}</th>
      ${visMethods
        .map(
          (m) =>
            `<th class="cell-center" title="${esc(labDisplayName(m))} · ${esc(m.column_name)}">${esc(shortMethodLabel(m))}</th>`
        )
        .join("")}
    </tr>
  `;

  $("metMatrixBody").innerHTML = pageItems
    .map((c) => {
      const ctxSet = new Set();
      visMethods.forEach((m) => {
        const h = c.cov[m.method_id];
        if (h && h.ctx) h.ctx.forEach((x) => ctxSet.add(x));
      });
      const ctxText = ctxSet.size ? [...ctxSet].map(contextLabel).join(", ") : "";
      const keggLink = c.kegg_id
        ? ` · <a href="https://www.genome.jp/entry/${esc(c.kegg_id)}" target="_blank" rel="noopener">${esc(c.kegg_id)}</a>`
        : "";
      const cells = visMethods
        .map((m) => {
          const h = c.cov[m.method_id];
          if (!h) return `<td class="cell-center"><span class="dot-none" title="${esc(t("legend_none_short"))}"></span></td>`;
          const statusTxt = h.ms2 ? t("legend_ms2_short") : t("legend_ms1_short");
          const tip = `${labDisplayName(m)} · ${statusTxt} (${(h.ctx || []).map(contextLabel).join(", ")})`;
          return h.ms2
            ? `<td class="cell-center" title="${esc(tip)}"><span class="dot-ms2"></span></td>`
            : `<td class="cell-center" title="${esc(tip)}"><span class="dot-ms1"></span></td>`;
        })
        .join("");
      return `
        <tr>
          <td class="sticky-col">
            <div class="comp-name">${esc(c.name)}</div>
            <div class="comp-sub">${esc(c.formula)} · ${c.mw.toFixed(4)} Da${keggLink}</div>
            ${ctxText ? `<div class="lit-meta">${esc(ctxText)}</div>` : ""}
          </td>
          ${cells}
        </tr>
      `;
    })
    .join("");

  renderPagination($("metPagination"), STATE.metPage, totalPages, (p) => {
    STATE.metPage = p;
    renderMetaboliteMatrix();
  });
}

/* ==================== TAB 3: PATHWAY ADVISOR ==================== */
function setupPathwayCombobox() {
  const input = $("pwSearchInput");
  const list = $("pwDropdown");

  const renderList = (query) => {
    const q = (query || "").trim().toLowerCase();
    const matches = STATE.data.pathways.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
    );
    list.innerHTML = matches
      .slice(0, 60)
      .map(
        (p) => `
        <div class="combo-item" data-pid="${esc(p.id)}">
          <span>${esc(p.name)}</span>
          <span class="pw-id">${esc(p.id)} (${p.n_standards})</span>
        </div>`
      )
      .join("");
    list.querySelectorAll(".combo-item").forEach((el) => {
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        STATE.selectedPathwayId = el.getAttribute("data-pid");
        const pw = STATE.data.pathways.find((x) => x.id === STATE.selectedPathwayId);
        input.value = `${pw.name} (${pw.id})`;
        list.classList.add("hidden");
        renderPathwayView();
      });
    });
  };

  input.addEventListener("focus", () => { renderList(""); list.classList.remove("hidden"); });
  input.addEventListener("input", () => { renderList(input.value); list.classList.remove("hidden"); });
  input.addEventListener("blur", () => setTimeout(() => list.classList.add("hidden"), 150));
}

function renderPathwayView() {
  if (!STATE.data.pathways.length) return;
  if (!STATE.selectedPathwayId) {
    STATE.selectedPathwayId = STATE.data.pathways[0].id;
    $("pwSearchInput").value = `${STATE.data.pathways[0].name} (${STATE.data.pathways[0].id})`;
  }
  const pw = STATE.data.pathways.find((p) => p.id === STATE.selectedPathwayId) || STATE.data.pathways[0];
  const fLab = $("pwFilterLab").value;
  const fMat = $("pwFilterMatrix").value;
  const ms2Only = $("pwMs2Only").checked;

  const visMethods = STATE.data.methods.filter(
    (m) => (!fLab || m.lab_id === fLab) && (!fMat || (m.sample_contexts || []).includes(fMat))
  );
  const compById = Object.fromEntries(STATE.data.compounds.map((c) => [c.id, c]));
  const pwComps = pw.cids.map((cid) => compById[cid]).filter(Boolean);

  const methodSets = visMethods.map((m) => {
    const s = new Set();
    pwComps.forEach((c) => {
      const h = c.cov[m.method_id];
      if (h && (!ms2Only || h.ms2)) s.add(c.id);
    });
    return { method: m, set: s };
  });

  const unionSet = new Set();
  methodSets.forEach((x) => x.set.forEach((id) => unionSet.add(id)));
  const total = pwComps.length;
  const pct = total ? ((unionSet.size / total) * 100).toFixed(1) : "0.0";

  const ranked = [...methodSets].sort((a, b) => b.set.size - a.set.size);
  const best1 = ranked[0];
  let bestPair = null;
  let bestPairSize = -1;
  for (let i = 0; i < ranked.length; i++) {
    for (let j = i + 1; j < ranked.length; j++) {
      const u = new Set([...ranked[i].set, ...ranked[j].set]);
      if (u.size > bestPairSize) {
        bestPairSize = u.size;
        bestPair = [ranked[i], ranked[j]];
      }
    }
  }

  $("pwSummaryCard").innerHTML = `
    <header class="panel-head" style="margin-bottom:10px">
      <div>
        <h2>${esc(pw.name)} (<a href="https://www.genome.jp/pathway/${esc(pw.id)}" target="_blank" rel="noopener" style="color:var(--navy);text-decoration:none">${esc(pw.id)}</a>)</h2>
      </div>
      <span class="tag matrix">${STATE.lang === "zh" ? "路徑涵蓋率" : "Pathway Coverage"}: ${unionSet.size}/${total} (${pct}%)</span>
    </header>
    <div class="rec-grid">
      <div class="rec-box">
        <div class="rec-title">${STATE.lang === "zh" ? "最佳單一方法" : "Best Single Method"}</div>
        <div class="rec-main">${best1 ? esc(shortMethodLabel(best1.method)) : "-"}</div>
        <div class="rec-stat">${best1 ? `${best1.set.size} / ${total} (${((best1.set.size / total) * 100).toFixed(1)}%)` : "-"}</div>
        <div class="lit-meta">${best1 ? esc(labDisplayName(best1.method)) : ""}</div>
      </div>
      <div class="rec-box">
        <div class="rec-title">${STATE.lang === "zh" ? "最佳互補雙方法組合" : "Best Complementary Pair"}</div>
        <div class="rec-main">${bestPair ? `${esc(shortMethodLabel(bestPair[0].method))} + ${esc(shortMethodLabel(bestPair[1].method))}` : "-"}</div>
        <div class="rec-stat">${bestPair ? `${bestPairSize} / ${total} (${((bestPairSize / total) * 100).toFixed(1)}%)` : "-"}</div>
        <div class="lit-meta">${bestPair ? `${esc(bestPair[0].method.column_class)} + ${esc(bestPair[1].method.column_class)}` : ""}</div>
      </div>
    </div>
  `;

  $("pwRecCard").innerHTML = `
    <header class="panel-head">
      <h2>${STATE.lang === "zh" ? "各方法於此路徑之涵蓋率" : "Per-Method Coverage in This Pathway"}</h2>
    </header>
    <div class="bar-chart">
      ${ranked
        .map((r) => {
          const w = total ? ((r.set.size / total) * 100).toFixed(1) : 0;
          return `
            <div class="bar-row">
              <div class="bar-label">${esc(shortMethodLabel(r.method))}<small>${esc(labDisplayName(r.method))}</small></div>
              <div class="bar-track"><div class="bar-fill-ms2" style="width:${w}%"></div></div>
              <div class="bar-nums">${r.set.size}/${total} <span>(${w}%)</span></div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;

  $("pwMatrixTitle").textContent =
    STATE.lang === "zh"
      ? `${pw.name} — 路徑代謝物覆蓋矩陣（共 ${total} 個）`
      : `${pw.name} — Metabolite Coverage Matrix (${total} metabolites)`;

  $("pwMatrixHead").innerHTML = `
    <tr>
      <th class="sticky-col">${STATE.lang === "zh" ? "代謝物 / 分子式" : "Metabolite / Formula"}</th>
      ${visMethods.map((m) => `<th class="cell-center" title="${esc(labDisplayName(m))}">${esc(shortMethodLabel(m))}</th>`).join("")}
    </tr>
  `;

  $("pwMatrixBody").innerHTML = pwComps
    .map((c) => {
      const cells = visMethods
        .map((m) => {
          const h = c.cov[m.method_id];
          if (!h) return `<td class="cell-center"><span class="dot-none"></span></td>`;
          return h.ms2
            ? `<td class="cell-center"><span class="dot-ms2"></span></td>`
            : `<td class="cell-center"><span class="dot-ms1"></span></td>`;
        })
        .join("");
      return `
        <tr>
          <td class="sticky-col">
            <div class="comp-name">${esc(c.name)}</div>
            <div class="comp-sub">${esc(c.formula)} · ${esc(c.kegg_id)}</div>
          </td>
          ${cells}
        </tr>
      `;
    })
    .join("");
}

/* ==================== TAB 4: LITERATURE METHODS ==================== */
function renderLiteratureTable() {
  const q = $("litSearch").value.trim().toLowerCase();
  const fBrand = $("litFilterBrand").value;
  const fCol = $("litFilterCol").value;
  const fPol = $("litFilterPol").value;
  const fJournal = $("litFilterJournal").value;
  const fYear = $("litFilterYear").value;
  const repoOnly = $("litRepoOnly").checked;

  const filtered = STATE.lit.filter((x) => {
    if (fBrand && x.ms_brand !== fBrand) return false;
    if (fCol && x.column_class !== fCol) return false;
    if (fPol && !(x.polarity || "").includes(fPol)) return false;
    if (fJournal && x.journal !== fJournal) return false;
    if (fYear && String(x.pub_year) !== fYear) return false;
    if (repoOnly && !x.metabolights_id && !x.mw_study_id && !x.massive_id) return false;
    if (q) {
      const hay = `${x.title} ${x.journal} ${x.ms_brand} ${x.ms_model} ${x.column_name} ${x.column_class} ${x.sample_matrix} ${x.mpa_canonical} ${x.mobile_phase_a} ${x.mpb_canonical} ${x.mobile_phase_b} ${x.doi} ${x.paper_id} ${x.metabolights_id} ${x.mw_study_id}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / STATE.pageSize));
  if (STATE.litPage > totalPages) STATE.litPage = 1;
  const start = (STATE.litPage - 1) * STATE.pageSize;
  const pageItems = filtered.slice(start, start + STATE.pageSize);

  $("litCountInfo").textContent =
    STATE.lang === "zh"
      ? `符合條件：${filtered.length} / ${STATE.lit.length} 筆文獻方法`
      : `Matched ${filtered.length} / ${STATE.lit.length} literature methods`;

  $("litTableBody").innerHTML = pageItems
    .map((x) => {
      const url = x.doi ? `https://doi.org/${encodeURIComponent(x.doi)}` : x.open_access_url || "";
      const titleHtml = url
        ? `<a href="${url}" target="_blank" rel="noopener">${esc(x.title || x.paper_id)}</a>`
        : esc(x.title || x.paper_id);
      const splitIds = (val) =>
        [...new Set(String(val || "").split(/[;,|\s]+/).map((s) => s.trim()).filter(Boolean))];
      const repos = [];
      splitIds(x.metabolights_id).forEach((id) =>
        repos.push(`<a class="repo-link" href="https://www.ebi.ac.uk/metabolights/${encodeURIComponent(id)}" target="_blank" rel="noopener">${esc(id)}</a>`)
      );
      splitIds(x.mw_study_id).forEach((id) =>
        repos.push(`<a class="repo-link" href="https://www.metabolomicsworkbench.org/data/DRCCMetadata.php?Mode=Study&StudyID=${encodeURIComponent(id)}" target="_blank" rel="noopener">${esc(id)}</a>`)
      );
      splitIds(x.massive_id).forEach((id) =>
        repos.push(`<a class="repo-link" href="https://massive.ucsd.edu/ProteoSAFe/dataset.jsp?accession=${encodeURIComponent(id)}" target="_blank" rel="noopener">${esc(id)}</a>`)
      );
      const mpa = x.mpa_canonical || x.mobile_phase_a || "—";
      const mpb = x.mpb_canonical || x.mobile_phase_b || "—";
      return `
        <tr>
          <td style="max-width:320px">
            <div class="lit-title">${titleHtml}</div>
            <div class="lit-meta">${esc(x.journal || "")}${x.pub_year ? ` (${x.pub_year})` : ""}${x.sample_matrix ? ` · ${esc(x.sample_matrix)}` : ""}</div>
          </td>
          <td>
            <div><b>${esc(x.ms_brand || "—")}</b> ${esc(x.ms_model || "")}</div>
            <div class="lit-meta">${esc(x.column_class || "")}${x.column_name ? ` · ${esc(x.column_name)}` : ""}</div>
          </td>
          <td><span class="tag">${esc(x.polarity || "—")}</span></td>
          <td style="max-width:260px">
            <div><b>A:</b> ${esc(mpa)}</div>
            <div><b>B:</b> ${esc(mpb)}</div>
          </td>
          <td style="max-width:200px"><div class="lit-meta">${esc(x.gradient_summary || "—")}</div></td>
          <td>${repos.join("") || '<span class="dot-none"></span>'}</td>
        </tr>
      `;
    })
    .join("");

  renderPagination($("litPagination"), STATE.litPage, totalPages, (p) => {
    STATE.litPage = p;
    renderLiteratureTable();
  });
}

function renderPagination(el, cur, total, onChange) {
  if (total <= 1) {
    el.innerHTML = "";
    return;
  }
  el.innerHTML = `
    <button type="button" id="${el.id}_prev" ${cur <= 1 ? "disabled" : ""}>${esc(t("prev_page"))}</button>
    <span>${cur} / ${total}</span>
    <button type="button" id="${el.id}_next" ${cur >= total ? "disabled" : ""}>${esc(t("next_page"))}</button>
  `;
  $(`${el.id}_prev`).addEventListener("click", () => onChange(cur - 1));
  $(`${el.id}_next`).addEventListener("click", () => onChange(cur + 1));
}

/* ========================= INIT ========================= */
async function init() {
  const activateTab = (tabName) => {
    const btn = document.querySelector(`.nav-tab[data-tab="${tabName}"]`);
    if (!btn) return;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${tabName}`).classList.add("active");
  };

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.getAttribute("data-tab");
      activateTab(tabName);
      history.replaceState(null, "", `#${tabName}`);
    });
  });

  if (location.hash) {
    activateTab(location.hash.replace("#", ""));
  }

  $("btnLangZh").addEventListener("click", () => { STATE.lang = "zh"; applyI18n(); });
  $("btnLangEn").addEventListener("click", () => { STATE.lang = "en"; applyI18n(); });
  $("figModalClose").addEventListener("click", closeFigModal);
  $("figModalBackdrop").addEventListener("click", closeFigModal);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFigModal(); });

  const [pubResp, litResp] = await Promise.all([
    fetch("data/public_data.json"),
    fetch("data/literature.json").catch(() => null),
  ]);
  STATE.data = await pubResp.json();
  if (litResp && litResp.ok) {
    const litJson = await litResp.json();
    STATE.lit = litJson.methods || [];
  }

  $("ovFilterLab").addEventListener("change", renderOverview);
  $("ovFilterMatrix").addEventListener("change", renderOverview);

  const onMetChange = () => { STATE.metPage = 1; renderMetaboliteMatrix(); };
  $("metSearch").addEventListener("input", debounce(onMetChange, 180));
  ["metFilterLab", "metFilterCol", "metFilterPol", "metFilterMatrix", "metFilterStatus"].forEach((id) =>
    $(id).addEventListener("change", onMetChange)
  );

  ["pwFilterLab", "pwFilterMatrix", "pwMs2Only"].forEach((id) =>
    $(id).addEventListener("change", renderPathwayView)
  );
  setupPathwayCombobox();

  const onLitChange = () => { STATE.litPage = 1; renderLiteratureTable(); };
  $("litSearch").addEventListener("input", debounce(onLitChange, 180));
  ["litFilterBrand", "litFilterCol", "litFilterPol", "litFilterJournal", "litFilterYear", "litRepoOnly"].forEach((id) =>
    $(id).addEventListener("change", onLitChange)
  );

  applyI18n();
}

init().catch((err) => {
  console.error(err);
  document.body.innerHTML = `<div style="padding:40px;font-family:sans-serif"><h2>Failed to load dashboard data</h2><pre>${esc(err.message)}</pre></div>`;
});
