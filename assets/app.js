/* DKane99 V9 — curated projects gallery */
(function () {
  "use strict";
  var A = "#ff5a26";
  var COVERS = {
    vision: '<svg viewBox="0 0 560 360" fill="none"><g stroke="currentColor" stroke-opacity=".35" stroke-width="2"><rect x="70" y="220" width="150" height="90"/><rect x="190" y="190" width="160" height="120"/><rect x="320" y="230" width="140" height="80"/><circle cx="420" cy="170" r="52"/></g><rect x="238" y="78" width="134" height="104" stroke="' + A + '" stroke-width="3" stroke-dasharray="8 7"/><circle cx="305" cy="130" r="6" fill="' + A + '"/><rect x="238" y="42" width="152" height="28" fill="' + A + '"/><text x="252" y="62" font-family="monospace" font-size="15" font-weight="700" fill="#161310">target · 0.94</text></svg>',
    agent: '<svg viewBox="0 0 560 360" fill="none"><circle cx="280" cy="180" r="118" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="5 7"/><circle cx="280" cy="180" r="46" stroke="' + A + '" stroke-width="3"/><text x="280" y="186" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="currentColor">STATE</text><g fill="currentColor" font-family="monospace" font-size="12" font-weight="700"><circle cx="280" cy="62" r="38" stroke="currentColor" stroke-opacity=".55" fill="none" stroke-width="2"/><text x="280" y="67" text-anchor="middle">SENSE</text><circle cx="452" cy="180" r="38" stroke="currentColor" stroke-opacity=".55" fill="none" stroke-width="2"/><text x="452" y="185" text-anchor="middle">PLAN</text><circle cx="280" cy="298" r="38" stroke="currentColor" stroke-opacity=".55" fill="none" stroke-width="2"/><text x="280" y="303" text-anchor="middle">RESPOND</text><circle cx="108" cy="180" r="38" stroke="currentColor" stroke-opacity=".55" fill="none" stroke-width="2"/><text x="108" y="185" text-anchor="middle">LISTEN</text></g></svg>',
    esp32: '<svg viewBox="0 0 560 360" fill="none"><rect x="190" y="70" width="180" height="220" rx="18" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/><rect x="240" y="120" width="80" height="80" rx="10" stroke="' + A + '" stroke-width="3"/><text x="280" y="166" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="currentColor">ESP32</text><g stroke="currentColor" stroke-opacity=".4" stroke-width="2"><path d="M190 110H110M190 160H110M190 210H110M370 110h80M370 160h80M370 210h80"/></g><g fill="' + A + '"><circle cx="100" cy="110" r="7"/><circle cx="100" cy="160" r="7"/><circle cx="100" cy="210" r="7"/><circle cx="460" cy="110" r="7"/><circle cx="460" cy="160" r="7"/><circle cx="460" cy="210" r="7"/></g><text x="280" y="332" text-anchor="middle" font-family="monospace" font-size="13" fill="currentColor" opacity=".55">BH1750 · LD2410B · PID + PWM</text></svg>',
    cad: '<svg viewBox="0 0 560 360" fill="none"><g stroke="currentColor" stroke-opacity=".4" stroke-width="2"><path d="M120 260 280 170l160 90-160 60z"/><path d="M120 260v-90l160-60 160 60v90M280 110v60"/></g><path d="M120 170l160 60 160-60" stroke="' + A + '" stroke-width="3" fill="none"/><circle cx="280" cy="230" r="7" fill="' + A + '"/><text x="280" y="338" text-anchor="middle" font-family="monospace" font-size="13" fill="currentColor" opacity=".55">SOLIDWORKS · AutoCAD · 工程图</text></svg>',
    video: '<svg viewBox="0 0 560 360" fill="none"><rect x="90" y="70" width="380" height="220" rx="18" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/><circle cx="280" cy="180" r="52" stroke="' + A + '" stroke-width="3"/><path d="M264 152l44 28-44 28z" fill="' + A + '"/><path d="M90 322h380" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><path d="M90 322h150" stroke="' + A + '" stroke-width="4"/></svg>',
    web: '<svg viewBox="0 0 560 360" fill="none"><rect x="80" y="60" width="400" height="240" rx="16" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/><path d="M80 108h400" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><g fill="' + A + '"><circle cx="108" cy="84" r="6"/><circle cx="132" cy="84" r="6"/><circle cx="156" cy="84" r="6"/></g><g stroke="currentColor" stroke-opacity=".45" stroke-width="2"><rect x="120" y="140" width="110" height="70" rx="10"/><rect x="330" y="140" width="110" height="70" rx="10"/><rect x="225" y="235" width="110" height="46" rx="10"/></g><path d="M230 175h100M280 210v25" stroke="' + A + '" stroke-width="3"/></svg>'
  };
  var WORKS = [
    { id: "esp32-classroom", title: "ESP32-S3 智慧教室灯光控制系统", category: "嵌入式软件", cover: "esp32", date: "2026",
      desc: "毕业设计：占用检测 + 照度闭环 + PID/PWM 调光，FreeRTOS 五任务架构。",
      body: "用 LD2410B 雷达做占用检测、BH1750 采照度，核心是部分可调光条件下的照度场优化与 PID+PWM 闭环调光。已完成 Wokwi 线上仿真验证与论文仿真章节，真机固件已写好待上板。",
      stack: ["ESP32-S3", "FreeRTOS", "PID", "传感器融合"], link: "notes.html", linkText: "看开发记录" },
    { id: "vision-sorter", title: "Chaos Stack Vision Sorter", category: "AI 视觉", cover: "vision", date: "2026",
      desc: "复杂堆叠场景的视觉分拣：检测、定位到抓取执行的完整链路。",
      body: "目标互相遮挡、姿态不一时，二维检测不够用。系统把视觉结果转成可执行的定位与抓取信息，并用动作反馈形成闭环；验证看抓取成功率、定位误差与连续运行稳定性。",
      stack: ["目标检测", "坐标映射", "机器人执行"], link: "project-vision.html", linkText: "看系统拆解" },
    { id: "huajuhong", title: "化橘红切瓣去瓤机设计", category: "CAD / 机械", cover: "cad", date: "2026",
      desc: "市面上少见的整皮剥离机器：切瓣、开瓣、去瓤、刮修的整机方案。",
      body: "从工艺路线到整机三维装配、标准件选型、工程图与关键件有限元校核，完整走了一遍机械产品设计流程。概念与试验验证阶段，关键尺寸待样果试验校准。",
      stack: ["SOLIDWORKS", "装配设计", "有限元", "工程图"], link: "services.html", linkText: "我也接 CAD 设计" },
    { id: "pdf-cad", title: "建筑图纸 PDF 1:1 复刻为可编辑 CAD", category: "CAD / 机械", cover: "cad", date: "2026",
      desc: "6 页 A0 图纸矢量复刻，1715 处文字重建为可双击编辑的 TEXT 实体。",
      body: "把 PDF 矢量路径逐条转成 CAD 实体，图层按原图恢复，线条覆盖率 99.55%~99.98%；原图无文字对象，放大逐处识别后把说明栏、房间名、尺寸数字重建成可编辑文字。",
      stack: ["AutoCAD", "DXF", "图纸复刻"], link: "services.html", linkText: "需要同类服务？" },
    { id: "moran", title: "《墨染年味》新中式 AI 春节短片", category: "AI 视频", cover: "video", date: "2026",
      desc: "150 秒水墨风 AI 短片，冲 2027 羊年 AI 春晚征集。",
      body: "从分镜、提示词、生成到剪辑成片：毛笔片头、烟花祝福片尾、英文旁白与自然音效分轨。做视频的过程本身也是内容，复盘文章在博客里。",
      stack: ["AI 生成视频", "分镜", "剪辑"], link: "videos.html", linkText: "看视频专区" },
    { id: "canvas", title: "AI 漫剧无限画布工作台", category: "全栈开发", cover: "web", date: "2026",
      desc: "节点式创作画布：剧本、角色、场景、分镜资产一屏管理。",
      body: "文本、图片、视频、音频与时间线节点可拖拽连接，配快捷键体系、框选、导出与在线音频素材库。全栈开发作为工具，把创作流程做成产品。",
      stack: ["Web 全栈", "Canvas 交互", "AI 集成"], link: "videos.html", linkText: "看创作视频" },
    { id: "agent", title: "Accessibility Agent Toolkit", category: "AI 智能体", cover: "agent", date: "2026",
      desc: "辅助交互多模态 Agent：感知、理解、规划、反馈闭环。",
      body: "把视觉感知、语音理解、意图解析和反馈机制连成闭环，持续理解用户意图与任务状态，而不是一问一答的单点识别。",
      stack: ["多模态", "Agent", "交互设计"], link: "project-agent.html", linkText: "看系统拆解" }
  ];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function card(w) {
    return '<article class="work-card reveal show"><a href="work.html?id=' + w.id + '"><div class="work-cover">' + COVERS[w.cover] + '</div></a>' +
      '<div class="work-body"><span class="label">' + esc(w.category) + '</span><h3><a href="work.html?id=' + w.id + '">' + esc(w.title) + '</a></h3><p>' + esc(w.desc) + '</p>' +
      '<div class="work-meta"><span>' + esc(w.stack.join(" · ")) + '</span><span>' + esc(w.date) + '</span></div></div></article>';
  }
  var featured = document.getElementById("featuredWorks");
  if (featured) featured.innerHTML = ["canvas", "agent", "esp32-classroom"].map(function (id) { return WORKS.filter(function (w) { return w.id === id; })[0]; }).map(card).join("");
  var grid = document.getElementById("worksGrid");
  if (grid) {
    var state = { cat: "全部", q: "" };
    function render() {
      var list = WORKS.filter(function (w) {
        if (state.cat !== "全部" && w.category !== state.cat) return false;
        if (state.q && (w.title + w.desc + w.stack.join(" ")).toLowerCase().indexOf(state.q.toLowerCase()) < 0) return false;
        return true;
      });
      grid.innerHTML = list.length ? list.map(card).join("") : '<div class="empty" style="grid-column:1/-1"><b>这个分类下还没有项目</b>换个分类看看。</div>';
      var c = document.getElementById("worksCount");
      if (c) c.textContent = list.length + " 个项目";
    }
    document.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-cat]").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active"); state.cat = b.dataset.cat; render();
      });
    });
    var search = document.getElementById("worksSearch");
    if (search) search.addEventListener("input", function () { state.q = search.value; render(); });
    render();
  }
  var detail = document.getElementById("workDetail");
  if (detail) {
    var id = new URLSearchParams(location.search).get("id");
    var w = WORKS.filter(function (x) { return x.id === id; })[0] || WORKS[0];
    document.title = "DKane99 · " + w.title;
    detail.innerHTML =
      '<div class="work-hero"><div class="work-cover" style="aspect-ratio:21/9">' + COVERS[w.cover] + '</div><div class="pad">' +
      '<span class="label">' + esc(w.category) + ' · ' + esc(w.date) + '</span>' +
      '<h1 style="font-size:clamp(32px,4.6vw,54px);letter-spacing:-.035em;line-height:1.12;margin:12px 0">' + esc(w.title) + '</h1>' +
      '<p style="color:var(--muted);font-size:16.5px;max-width:70ch">' + esc(w.body) + '</p>' +
      '<div class="tags" style="margin-top:20px">' + w.stack.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="cta-row"><a class="btn primary" href="' + esc(w.link) + '">' + esc(w.linkText) + ' →</a><a class="btn" href="works.html">← 全部项目</a><a class="btn" href="about.html#contact">联系我</a></div>' +
      '</div></div>';
  }
})();
