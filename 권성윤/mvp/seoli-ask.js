/* 설이에게 물어보기 — 화면 오른쪽 아래 버튼 + 대화 창 (문화평/ai/my-feature.md · 교재 D25 p46)
 * 팀 MVP(권성윤/mvp)용: 첫 페이지 = 사이트 안내, 모여요(#brew) = 게임 Q&A. 다른 탭에서는 버튼을 숨긴다
 * 버튼은 화면 오른쪽 아래에서 시작한다 (12/16 전: 위쪽 메뉴 줄(.fbar) 바로 아래 오른쪽)
 * 12/15: 버튼이나 대화 창 윗줄을 누른 채 끌면 자리를 옮길 수 있다 (옮긴 자리는 이 기기에 기억)
 * 이 파일 하나만 붙이면 동작한다: <script src="seoli-ask.js"></script>
 * - 키는 여기에 없다. 질문은 서버 함수 /api/ask 로만 보낸다
 * - 모드 두 가지: 사이트 안내(site) · 게임 Q&A(game)
 * - 대화는 자바스크립트 배열에 쌓고 최근 5턴만 같이 보낸다 (교재 p37)
 * - 다른 페이지(예: 팀 MVP)로 옮길 때: 이 파일 + 그림 한 장 + api/ask.js 를 옮기고,
 *   필요하면 이 파일을 불러오기 전에 window.SEOLI_ASK = { url: "/api/ask", img: "그림 경로" } 로 바꾼다
 */
(function () {
  var opt = window.SEOLI_ASK || {};
  var URL = opt.url || "/api/ask";
  var IMG = opt.img || "seoli-ask.png";
  var MAX_TURNS = 5;

  var MODES = {
    site: { label: "사이트 안내", hint: "찻집 두 곳, 춘설차 맛, 티백 가격을 물어보세요", ph: "예: 의재미술관 카페는 언제 열어요?" },
    game: { label: "게임 Q&A", hint: "설이네 마루 게임 하는 법, 찻잎, 겨울 선물을 물어보세요", ph: "예: 찻잎은 어디서 받아요?" }
  };

  // ── 꾸밈 (페이지 색 변수가 없으면 기본색을 쓴다) ──
  var css = [
    ".sa-btn{position:fixed;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));z-index:1000;display:flex;align-items:center;gap:8px;padding:4px 14px 4px 4px;border-radius:28px;border:1px solid var(--line,#CBD3C3);background:var(--sheet,#fff);color:var(--ink,#1E2420);font:500 14px/1.2 var(--body,system-ui,sans-serif);cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.12)}",
    ".sa-btn img{width:40px;height:40px;border-radius:50%;object-fit:cover;background:#fff;flex:none}",
    ".sa-btn:focus-visible,.sa-box button:focus-visible,.sa-box textarea:focus-visible{outline:3px solid var(--leaf,#4F6B34);outline-offset:2px}",
    ".sa-box{position:fixed;z-index:1001;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));width:min(380px,calc(100vw - 24px));max-height:min(620px,calc(100dvh - 24px));display:flex;flex-direction:column;gap:10px;padding:14px;box-sizing:border-box;border-radius:16px;border:1px solid var(--line,#CBD3C3);background:var(--paper,#F1F3EC);color:var(--ink,#1E2420);font:15px/1.6 var(--body,system-ui,sans-serif);box-shadow:0 8px 30px rgba(0,0,0,.2)}",
    ".sa-head{display:flex;align-items:center;gap:10px}",
    ".sa-head img{width:36px;height:36px;border-radius:50%;object-fit:cover;background:#fff}",
    ".sa-head b{flex:1;font:700 17px/1.3 var(--display,serif)}",
    ".sa-x{border:0;background:none;color:var(--ink,#1E2420);font-size:22px;line-height:1;width:36px;height:36px;border-radius:50%;cursor:pointer}",
    ".sa-modes{display:flex;gap:6px}",
    ".sa-modes button{flex:1;padding:8px;border-radius:10px;border:1px solid var(--line,#CBD3C3);background:var(--sheet,#fff);color:var(--ink,#1E2420);font:inherit;font-size:14px;cursor:pointer}",
    ".sa-modes button[aria-pressed=true]{border-color:var(--leaf,#4F6B34);background:var(--leaf-wash,#DDE5D0);font-weight:700}",
    ".sa-log{flex:1;min-height:160px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;border:1px solid var(--line,#CBD3C3);background:var(--sheet,#fff)}",
    ".sa-msg{max-width:88%;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-break:break-word}",
    ".sa-me{align-self:flex-end;background:var(--leaf-wash,#DDE5D0)}",
    ".sa-seoli{align-self:flex-start;background:var(--paper,#F1F3EC)}",
    ".sa-seoli b{display:block;font-size:12px;color:var(--leaf,#4F6B34)}",
    ".sa-wait{color:var(--ink-soft,#56605A);font-style:italic}",
    ".sa-fail{align-self:flex-start;color:var(--warn,#9A4B2E);background:var(--paper,#F1F3EC)}",
    ".sa-hint{margin:auto 0;text-align:center;color:var(--ink-soft,#56605A);font-size:14px}",
    ".sa-form{display:flex;gap:6px}",
    ".sa-form textarea{flex:1;min-width:0;height:46px;resize:none;padding:10px;box-sizing:border-box;border-radius:10px;border:1px solid var(--line,#CBD3C3);background:var(--sheet,#fff);color:var(--ink,#1E2420);font:inherit;font-size:16px}",
    ".sa-send{padding:0 16px;border:0;border-radius:10px;background:var(--leaf,#4F6B34);color:var(--paper,#fff);font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}",
    ".sa-send:disabled{opacity:.5;cursor:default}",
    ".sa-note{margin:0;font-size:12px;color:var(--ink-soft,#56605A)}",
    // 12/16 문화평: 기본 자리를 오른쪽 아래로 (전: 메뉴 줄 바로 아래 오른쪽 → 첫 화면 세로 글씨 "春雪茶"와 본문을 가렸음)
    ".sa-btn,.sa-box{top:auto!important;bottom:max(16px,env(safe-area-inset-bottom,0px))!important;right:max(16px,env(safe-area-inset-right,0px))!important}",
    ".sa-box{max-height:min(620px,calc(100dvh - var(--sa-top,12px) - 16px))!important}",   // 대화 창이 위쪽 메뉴 줄은 덮지 않게
    "@media (max-width:600px){.sa-btn{padding:4px}.sa-btn span{display:none}.sa-btn img{width:48px;height:48px}}",   // 폰에서는 설이 얼굴만 (글자까지 있으면 스크롤할 때 본문을 많이 가림)
    ".sa-modes{display:none!important}",
    ".sa-btn{touch-action:none;-webkit-user-select:none;user-select:none}",
    ".sa-head{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}",
    ".sa-btn.sa-dragging,.sa-head.sa-dragging{cursor:grabbing}",
    "[hidden].sa-box,[hidden].sa-btn{display:none!important}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ── 화면 ──
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sa-btn";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-label", "설이에게 물어보기");   // 폰에서 글자를 숨겨도 이름이 남게
  btn.innerHTML = '<img alt="" src="' + IMG + '"><span>설이에게 물어보기</span>';

  var box = document.createElement("div");
  box.className = "sa-box";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "설이에게 물어보기");
  box.innerHTML =
    '<div class="sa-head"><img alt="" src="' + IMG + '"><b>설이에게 물어보기</b>' +
    '<button type="button" class="sa-x" aria-label="닫기">×</button></div>' +
    '<div class="sa-modes" role="group" aria-label="무엇을 물어볼까요">' +
    '<button type="button" data-mode="site" aria-pressed="true">' + MODES.site.label + '</button>' +
    '<button type="button" data-mode="game" aria-pressed="false">' + MODES.game.label + '</button></div>' +
    '<div class="sa-log" aria-live="polite"></div>' +
    '<form class="sa-form"><textarea maxlength="500" aria-label="질문"></textarea>' +
    '<button type="submit" class="sa-send">묻기</button></form>' +
    '<p class="sa-note">답은 AI가 만들어서 틀릴 수 있어요. 개인정보는 적지 마세요.</p>';

  document.body.appendChild(btn);
  document.body.appendChild(box);

  var log = box.querySelector(".sa-log");
  var form = box.querySelector(".sa-form");
  var q = box.querySelector("textarea");
  var send = box.querySelector(".sa-send");
  var mode = "site";
  var turns = [];   // 대화 목록 (이름을 history로 지으면 브라우저 기본 기능과 겹친다)

  function hint() {
    log.innerHTML = "";
    var p = document.createElement("p");
    p.className = "sa-hint";
    p.textContent = MODES[mode].hint;
    log.appendChild(p);
    q.placeholder = MODES[mode].ph;
  }
  function add(cls, text, who) {
    var h = log.querySelector(".sa-hint");
    if (h) h.remove();
    var d = document.createElement("div");
    d.className = "sa-msg " + cls;
    if (who) { var b = document.createElement("b"); b.textContent = who; d.appendChild(b); }
    d.appendChild(document.createTextNode(text));
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function open() { box.hidden = false; btn.hidden = true; apply(); q.focus(); }
  function close() { box.hidden = true; btn.hidden = false; btn.focus(); }

  hint();
  btn.addEventListener("click", function (e) {
    if (moved) { moved = false; e.preventDefault(); return; }   // 끌고 난 뒤에는 열지 않는다
    open();
  });

  // ── 누른 채 끌어서 자리 옮기기 (마우스 · 손가락 모두) ──
  var KEY = "seoliAskPos";
  var pos = null;            // { x, y } = 버튼 왼쪽 위 자리. 없으면 기본 자리(오른쪽 아래)
  var moved = false;
  try { pos = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { pos = null; }
  function clamp(el, x, y) {
    var w = el.offsetWidth || 200, h = el.offsetHeight || 50;
    return {
      x: Math.min(Math.max(8, x), Math.max(8, innerWidth - w - 8)),
      y: Math.min(Math.max(8, y), Math.max(8, innerHeight - h - 8))
    };
  }
  function put(el, x, y) {
    var c = clamp(el, x, y);
    el.style.setProperty("left", c.x + "px", "important");
    el.style.setProperty("top", c.y + "px", "important");
    el.style.setProperty("right", "auto", "important");
    el.style.setProperty("bottom", "auto", "important");   // 기본 자리(아래 기준)를 풀어야 끈 자리에 그대로 선다
  }
  function apply() {
    if (!pos) { btn.style.cssText = ""; box.style.cssText = ""; return; }
    put(btn, pos.x, pos.y);
    if (!box.hidden) put(box, pos.x, pos.y);
  }
  function drag(handle, target) {
    var sx, sy, ox, oy, on = false, down = false;
    handle.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || (e.target.closest && e.target.closest(".sa-x"))) return;
      var r = target.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; down = true; on = false;
    });
    handle.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!on && Math.abs(dx) + Math.abs(dy) < 6) return;   // 조금 흔들린 건 누르기로 본다
      if (!on) { on = true; handle.setPointerCapture(e.pointerId); handle.classList.add("sa-dragging"); }
      e.preventDefault();
      put(target, ox + dx, oy + dy);
    });
    function end() {
      if (!down) return;
      down = false;
      if (!on) return;
      on = false; moved = (target === btn);
      handle.classList.remove("sa-dragging");
      var r = target.getBoundingClientRect();
      pos = { x: Math.round(r.left), y: Math.round(r.top) };
      try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) { /* 저장 못 해도 이번엔 옮겨진다 */ }
      apply();
    }
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }
  drag(btn, btn);
  drag(box.querySelector(".sa-head"), box);
  addEventListener("resize", apply);
  box.querySelector(".sa-x").addEventListener("click", close);
  // Esc는 대화 창만 닫는다 (게임의 Esc = 나가기로 넘어가지 않게)
  box.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); close(); } });

  // 페이지에 맞춰 모드 · 보이기 · 위치 정하기
  function setMode(m) {
    if (m === mode) return;
    mode = m;
    box.querySelectorAll(".sa-modes button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.mode === m)); });
    turns = [];
    hint();
  }
  function place() {
    var bar = document.querySelector(".fbar");
    var top = bar ? Math.max(12, Math.round(bar.getBoundingClientRect().bottom) + 10) : 12;
    document.documentElement.style.setProperty("--sa-top", top + "px");
  }
  function sync() {
    var cl = document.body.classList;
    var brew = cl.contains("view-brew");
    var show = brew || !cl.contains("sub-mode");   // 첫 페이지 또는 모여요
    setMode(brew ? "game" : "site");
    if (!show) { box.hidden = true; btn.hidden = true; }
    else if (box.hidden) { btn.hidden = false; }
    place();
  }
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", place);
  addEventListener("scroll", place, { passive: true });
  var bar0 = document.querySelector(".fbar");
  if (bar0 && bar0.addEventListener) bar0.addEventListener("transitionend", place);
  sync();

  // 모드 바꾸기 — 대화도 새로 시작
  box.querySelectorAll(".sa-modes button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.mode === mode) return;
      mode = b.dataset.mode;
      box.querySelectorAll(".sa-modes button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      turns = [];
      hint();
    });
  });

  // Enter로 보내기, Shift+Enter는 줄바꿈
  q.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var question = q.value.trim();
    if (!question || send.disabled) return;
    add("sa-me", question);
    q.value = "";
    send.disabled = true;
    var wait = add("sa-seoli sa-wait", "설이가 생각 중이에요…");   // 기다리는 동안 (교재 p51)
    try {
      var res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question, mode: mode, history: turns.slice(-MAX_TURNS * 2) })
      });
      var data = await res.json().catch(function () { return {}; });
      wait.remove();
      if (!res.ok || !data.answer) throw new Error(data.error || ("HTTP " + res.status));
      add("sa-seoli", data.answer, "설이");
      turns.push({ role: "user", text: question }, { role: "model", text: data.answer });
      turns = turns.slice(-MAX_TURNS * 2);
    } catch (err) {
      wait.remove();
      // 답이 안 올 때 (교재 p51)
      add("sa-fail", "지금은 답을 못 가져왔어요. 잠시 뒤 다시 눌러 주세요\n(" + err.message + ")");
    } finally {
      send.disabled = false;
      q.focus();
    }
  });
})();
