// Builds the "광주 원정팬 가이드" deck with pptxgenjs (browser bundle).
window.buildDeck = async function () {
  const pres = new PptxGenJS();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
  pres.title = "광주 원정팬 가이드";
  pres.subject = "KIA 타이거즈 원정팬을 위한 광주 1박 2일 코스";
  pres.author = "광주 관광 분석 프로젝트";

  const F = "Malgun Gothic";
  const EMO = "Segoe UI Emoji";
  pres.theme = { headFontFace: F, bodyFontFace: F };

  const K = {
    red: "D0202E", redDark: "A3121D", redBg: "FDECEB", redSoft: "FF5A64",
    dark: "1A1C22", ink: "16181D", sub: "5F6673", line: "E3E5EA",
    card: "F4F5F7", gold: "C9952B", goldBg: "FBF3E2", goldInk: "8A6418",
    white: "FFFFFF", mute: "C3C8D2",
  };
  const W = 13.333, M = 0.6;
  const S = pres.shapes;

  // ---- Layouts ----
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: K.white },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.4, w: W - 2 * M, h: 0.85,
          fontFace: F, fontSize: 32, bold: true, color: K.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: "광주 원정팬 가이드 · 비공식 팬 여행 자료", options: { x: M, y: 7.0, w: 6, h: 0.3,
          fontFace: F, fontSize: 10, color: "8A909B", margin: 0 } } },
    ],
    slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontFace: F, fontSize: 10, color: "8A909B", align: "right" },
  });
  pres.defineSlideMaster({ title: "DARK", background: { color: K.dark }, objects: [] });

  // ---- helpers ----
  const txt = (slide, text, o) => slide.addText(text, Object.assign({ isTextBox: true, fontFace: F, margin: 0 }, o));
  const rrect = (slide, o) => slide.addShape(S.ROUNDED_RECTANGLE, Object.assign({ rectRadius: 0.12 }, o));
  const kicker = (slide, label, x, y, fill) => {
    rrect(slide, { x, y, w: 1.25, h: 0.42, fill: { color: fill || K.red }, line: { type: "none" }, rectRadius: 0.08 });
    txt(slide, label, { x, y, w: 1.25, h: 0.42, fontSize: 14, bold: true, color: K.white, align: "center", valign: "middle" });
  };

  // ============ 1. Title ============
  pres.addSection({ title: "소개" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "소개" });
  s.addShape(S.OVAL, { x: 9.3, y: -1.6, w: 5.6, h: 5.6, fill: { type: "none" }, line: { color: "5A1A20", width: 36 } });
  s.addShape(S.OVAL, { x: 10.4, y: 4.6, w: 3.6, h: 3.6, fill: { type: "none" }, line: { color: "3A3D46", width: 1.5, dashType: "dash" } });
  rrect(s, { x: M + 0.1, y: 1.35, w: 2.7, h: 0.48, fill: { color: K.red }, line: { type: "none" }, rectRadius: 0.24 });
  txt(s, [
    { text: "⚾ ", options: { fontFace: EMO } },
    { text: "광주 원정팬 가이드" },
  ], { x: M + 0.1, y: 1.35, w: 2.7, h: 0.48, fontSize: 16, bold: true, color: K.white, align: "center", valign: "middle" });
  txt(s, [
    { text: "직관 끝나도 서두르지 마세요,", options: { breakLine: true, color: K.white } },
    { text: "광주에서 하룻밤", options: { color: K.redSoft } },
  ], { x: M + 0.1, y: 2.1, w: 9.5, h: 2.1, fontSize: 48, bold: true, valign: "top", lineSpacingMultiple: 1.1 });
  txt(s, "챔피언스필드 직관부터 남도 밥상까지, 야구팬을 위한 광주 1박 2일", {
    x: M + 0.1, y: 4.35, w: 9.5, h: 0.5, fontSize: 20, color: "D6D9E0" });
  const chips = [["직관은 ", "챔필", "에서"], ["뒤풀이는 ", "광주", "에서"], ["잠도 ", "광주", "에서"]];
  chips.forEach((c, i) => {
    const x = M + 0.1 + i * 2.75;
    rrect(s, { x, y: 5.25, w: 2.55, h: 0.62, fill: { color: "2C2F37" }, line: { color: "4A4E59", width: 1 } });
    txt(s, [{ text: c[0], options: { color: K.white } }, { text: c[1], options: { color: K.redSoft } }, { text: c[2], options: { color: K.white } }],
      { x, y: 5.25, w: 2.55, h: 0.62, fontSize: 18, bold: true, align: "center", valign: "middle" });
  });
  s.addNotes("광주를 찾는 야구 원정팬이 경기 후 바로 돌아가지 않고 하룻밤 머물도록 설계한 1박 2일 코스 안내입니다.");

  // ============ 2. Why ============
  pres.addSection({ title: "왜 야구팬인가" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "왜 야구팬인가" });
  s.addText("왜 야구 원정팬을 잡아야 할까", { placeholder: "title" });
  const stats = [
    ["9위", "외지인 목적지 순위", "챔피언스필드는\n이미 외지인이 찾는 곳"],
    ["0.8%", "광주 숙박 지출 비중", "방문객은 많지만\n자고 가지 않는 도시"],
    ["약 2시간", "KTX 이동 시간", "용산에서 광주송정까지\n수도권도 부담 없음"],
    ["1박", "야간 경기 후 귀갓길", "막차가 빠듯해\n숙박 수요가 생김"],
  ];
  const cw = (W - 2 * M - 3 * 0.3) / 4;
  stats.forEach((st, i) => {
    const x = M + i * (cw + 0.3);
    rrect(s, { x, y: 1.65, w: cw, h: 3.0, fill: { color: i === 1 ? K.redBg : K.card }, line: { type: "none" } });
    txt(s, st[0], { x: x + 0.3, y: 1.95, w: cw - 0.6, h: 0.95, fontSize: 40, bold: true, color: K.red, valign: "middle" });
    txt(s, st[1], { x: x + 0.3, y: 2.95, w: cw - 0.6, h: 0.45, fontSize: 16, bold: true, color: K.ink });
    txt(s, st[2], { x: x + 0.3, y: 3.45, w: cw - 0.6, h: 0.95, fontSize: 14, color: K.sub, valign: "top" });
  });
  rrect(s, { x: M, y: 5.05, w: W - 2 * M, h: 1.35, fill: { color: K.dark }, line: { type: "none" } });
  txt(s, "핵심", { x: M + 0.4, y: 5.05, w: 1.0, h: 1.35, fontSize: 20, bold: true, color: K.redSoft, valign: "middle" });
  txt(s, [
    { text: "야구는 광주가 이미 사람을 부르는 콘텐츠입니다.", options: { color: "D6D9E0", breakLine: true } },
    { text: "경기 전후 동선과 숙박만 연결하면 당일치기 관객을 1박 관광객으로 바꿀 수 있습니다.", options: { color: K.white, bold: true } },
  ], { x: M + 1.45, y: 5.05, w: W - 2 * M - 1.85, h: 1.35, fontSize: 17, valign: "middle" });
  s.addNotes("근거: 한국관광데이터랩 기반 보도(무등일보 2026.3.25, 광주MBC 2026.4.28). 챔피언스필드는 외지인 내비게이션 목적지 9위, 숙박업 지출 비중은 0.8%.");

  // ============ 3 & 4. Timelines ============
  pres.addSection({ title: "코스 A" });
  const timeline = (title, dayLabel, dayDesc, steps, tip) => {
    const sl = pres.addSlide({ masterName: "CONTENT", sectionTitle: "코스 A" });
    sl.addText(title, { placeholder: "title" });
    kicker(sl, "코스 A", M, 1.45);
    txt(sl, [{ text: dayLabel + "  ", options: { bold: true, color: K.ink } }, { text: dayDesc, options: { color: K.sub } }],
      { x: M + 1.45, y: 1.45, w: 6, h: 0.42, fontSize: 18, valign: "middle" });
    const n = steps.length;
    const colW = (W - 2 * M) / n;
    const lineY = 2.85;
    sl.addShape(S.LINE, { x: M + colW / 2, y: lineY, w: colW * (n - 1), h: 0, line: { color: K.line, width: 3 } });
    steps.forEach((st, i) => {
      const cx = M + colW * i + colW / 2;
      const hl = !!st.hl;
      const d = hl ? 0.42 : 0.3;
      if (hl) rrect(sl, { x: M + colW * i + 0.08, y: 2.05, w: colW - 0.16, h: 3.85, fill: { color: K.redBg }, line: { type: "none" } });
      sl.addShape(S.OVAL, { x: cx - d / 2, y: lineY - d / 2, w: d, h: d, fill: { color: hl ? K.red : K.mute }, line: { color: K.white, width: 3 } });
      txt(sl, st.t, { x: M + colW * i, y: 2.15, w: colW, h: 0.4, fontSize: 16, bold: true, color: hl ? K.red : K.sub, align: "center" });
      const head = st.emo ? [{ text: st.emo + " ", options: { fontFace: EMO } }, { text: st.p }] : st.p;
      txt(sl, head, { x: M + colW * i + 0.05, y: 3.25, w: colW - 0.1, h: 0.85, fontSize: 18, bold: true, color: hl ? K.red : K.ink, align: "center", valign: "top" });
      txt(sl, st.d, { x: M + colW * i + 0.05, y: 4.2, w: colW - 0.1, h: 1.2, fontSize: 14, color: K.sub, align: "center", valign: "top" });
    });
    if (tip) {
      rrect(sl, { x: M, y: 6.15, w: W - 2 * M, h: 0.62, fill: { color: K.goldBg }, line: { type: "none" } });
      txt(sl, [{ text: "💡 ", options: { fontFace: EMO } }, { text: tip }],
        { x: M + 0.3, y: 6.15, w: W - 2 * M - 0.6, h: 0.62, fontSize: 16, bold: true, color: K.goldInk, valign: "middle" });
    }
    return sl;
  };
  s = timeline("DAY 1 · 직관 데이", "DAY 1", "경기 전 예열부터 뒤풀이까지", [
    { t: "13:00", p: "광주송정역\n도착", d: "송정역시장에서\n가볍게 점심" },
    { t: "14:30", p: "숙소\n체크인", d: "짐 맡기고\n유니폼으로 환복" },
    { t: "15:30", p: "구장 근처\n짬뽕 한 그릇", d: "영발원·청와대\n(선수 단골 중식)" },
    { t: "16:30", p: "챔피언스필드\n도착", d: "굿즈샵 · 포토존\n응원 분위기" },
    { t: "18:30", p: "경기 관람", d: "홈 응원 문화\n제대로 즐기기", hl: true, emo: "⚾" },
    { t: "22:00", p: "뒤풀이", d: "24시간 진식당\n또는 농성화로" },
  ], "경기 시작 시간은 평일·주말·시즌별로 다릅니다. KBO 일정을 먼저 확인하세요");
  s.addNotes("숙소를 먼저 잡고 짐을 맡기면 경기 후 막차 걱정 없이 뒤풀이까지 즐길 수 있습니다.");

  s = timeline("DAY 2 · 광주 한 바퀴", "DAY 2", "팬 성지 순례와 광주 명소", [
    { t: "10:00", p: "\"김도영 노선\"\n순례", d: "모교와 홈구장을 잇는\n05번 버스" },
    { t: "11:30", p: "ACC ·\n5·18민주광장", d: "광주에 왔다면\n꼭 한 곳" },
    { t: "12:30", p: "떡갈비 또는\n오리탕", d: "남도 음식으로\n든든하게" },
    { t: "14:00", p: "동명동 · 양림동", d: "카페와 골목 사진" },
    { t: "16:00", p: "송정역에서 귀가", d: "시장 간식 포장해 가기" },
  ], "연전이라면 DAY 2에 낮 경기를 한 번 더 보는 2연전 직관 코스로 바꿔 보세요");
  s.addNotes("'김도영 노선'은 김도영 선수의 모교와 홈구장을 지나는 05번 버스로, 최근 지역 언론에서 화제가 됐습니다. 노선 정보는 최신 내용을 확인하세요.");

  // ============ 5. Course B & C ============
  pres.addSection({ title: "코스 B·C" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "코스 B·C" });
  s.addText("상황별 코스: 당일치기와 비시즌", { placeholder: "title" });
  const colCard = (x, w, label, fill, title, steps, note) => {
    rrect(s, { x, y: 1.45, w, h: 5.25, fill: { color: K.white }, line: { color: K.line, width: 1.5 } });
    kicker(s, label, x + 0.35, 1.75, fill);
    txt(s, title, { x: x + 1.75, y: 1.75, w: w - 2.1, h: 0.42, fontSize: 20, bold: true, color: K.ink, valign: "middle" });
    const rowH = 0.58;
    steps.forEach((st, i) => {
      const y = 2.5 + i * rowH;
      const hl = st.hl;
      s.addShape(S.OVAL, { x: x + 0.4, y: y + 0.07, w: 0.4, h: 0.4, fill: { color: hl ? K.red : K.card }, line: { type: "none" } });
      txt(s, String(i + 1), { x: x + 0.4, y: y + 0.07, w: 0.4, h: 0.4, fontSize: 14, bold: true, color: hl ? K.white : K.sub, align: "center", valign: "middle" });
      const body = st.emo ? [{ text: st.emo + " ", options: { fontFace: EMO } }, { text: st.p }] : st.p;
      txt(s, body, { x: x + 1.0, y, w: w - 1.35, h: 0.54, fontSize: 16, bold: true, color: hl ? K.red : K.ink, valign: "middle" });
    });
    txt(s, note, { x: x + 0.4, y: 6.05, w: w - 0.8, h: 0.45, fontSize: 14, color: K.sub, valign: "middle" });
  };
  const half = (W - 2 * M - 0.3) / 2;
  colCard(M, half, "코스 B", K.gold, "주말 당일 \"낮 경기\"", [
    { p: "광주송정역 도착 · 송정역시장 아침" },
    { p: "청와대 · 영발원 짬뽕으로 점심" },
    { p: "챔피언스필드 굿즈샵 · 입장" },
    { p: "낮 경기 관람", hl: true, emo: "⚾" },
    { p: "송정 떡갈비 거리에서 저녁" },
    { p: "송정역에서 귀가" },
  ], "낮 경기는 주로 봄·가을 주말 · KBO 일정 확인 필수");
  colCard(M + half + 0.3, half, "코스 C", "3B4150", "비시즌 \"성지 순례\"", [
    { p: "챔피언스필드 외관 · 굿즈샵" },
    { p: "\"김도영 노선\" 05번 버스 순례" },
    { p: "팬 페스티벌 · 사인회 참여", hl: true },
    { p: "ACC · 양림동 · 동명동 시내 관광" },
    { p: "남도 음식으로 마무리" },
  ], "11~2월 · 팬 행사 날짜에 맞춰 방문 · 운영일 확인");
  s.addNotes("코스 B는 KTX 당일 왕복이 가능한 주말 낮 경기용, 코스 C는 시즌이 끝난 겨울철 팬 행사와 묶는 코스입니다.");

  // ============ 6. Food ============
  pres.addSection({ title: "먹킷리스트" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "먹킷리스트" });
  s.addText("챔필 직관러 추천 맛집 5", { placeholder: "title" });
  const foods = [
    ["🍜", "청와대", "중식 · 임동", "선수 사인 가득한\n짬뽕 맛집", "경기 전"],
    ["🥢", "영발원", "중식 · 60년 노포", "선수 단골\n건짬뽕이 시그니처", "경기 전"],
    ["🍖", "하준족발보쌈", "족발 · 임동", "포장해서\n구장 안에서 먹기", "포장"],
    ["🐟", "진식당", "한식 · 24시간", "갈치·병어조림\n늦은 뒤풀이·해장", "뒤풀이"],
    ["🔥", "농성화로", "고기 · 농성동", "직관 후 고기 한 판\n(차로 이동)", "뒤풀이"],
  ];
  const gap = 0.25;
  const fw = (W - 2 * M - 4 * gap) / 5;
  foods.forEach((f, i) => {
    const x = M + i * (fw + gap);
    const after = f[4] === "뒤풀이";
    rrect(s, { x, y: 1.5, w: fw, h: 4.4, fill: { color: K.card }, line: { type: "none" } });
    s.addShape(S.OVAL, { x: x + fw / 2 - 0.7, y: 1.8, w: 1.4, h: 1.4, fill: { color: K.white }, line: { type: "none" } });
    txt(s, f[0], { x: x + fw / 2 - 0.7, y: 1.8, w: 1.4, h: 1.4, fontSize: 40, fontFace: EMO, align: "center", valign: "middle" });
    txt(s, f[1], { x: x + 0.1, y: 3.4, w: fw - 0.2, h: 0.5, fontSize: 20, bold: true, color: K.ink, align: "center" });
    txt(s, f[2], { x: x + 0.1, y: 3.9, w: fw - 0.2, h: 0.35, fontSize: 14, color: K.sub, align: "center" });
    rrect(s, { x: x + fw / 2 - 0.65, y: 4.4, w: 1.3, h: 0.4, fill: { color: after ? K.dark : K.redBg }, line: { type: "none" }, rectRadius: 0.2 });
    txt(s, f[4], { x: x + fw / 2 - 0.65, y: 4.4, w: 1.3, h: 0.4, fontSize: 14, bold: true, color: after ? K.white : K.red, align: "center", valign: "middle" });
    txt(s, f[3], { x: x + 0.1, y: 4.95, w: fw - 0.2, h: 0.95, fontSize: 14, color: K.ink, align: "center", valign: "top" });
  });
  txt(s, "야구팬 블로그·리뷰에 반복 등장하는 곳 위주 · 영업시간·휴무·웨이팅은 방문 전 확인",
    { x: M, y: 6.45, w: W - 2 * M, h: 0.35, fontSize: 12, color: K.sub });
  s.addNotes("청와대(임동 중식, 선수 사인 벽, 경기일 웨이팅 김), 영발원(서림로 60년 노포, 건짬뽕), 하준족발보쌈(임동, 저녁 영업·포장), 진식당(중흥동 24시간 한식), 농성화로(직관 후 고기 뒤풀이, 차로 이동). 청와대는 저녁 일찍 닫는다는 후기가 있어 경기 전 방문을 권합니다.");

  // ============ 7. What the city needs ============
  pres.addSection({ title: "실행 과제" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "실행 과제" });
  s.addText("원정팬을 붙잡으려면 광주가 갖춰야 할 것", { placeholder: "title" });
  const needs = [
    ["경기 후 교통", "막차 부담이 원정 포기로 이어짐", "송정역·도심행 임시 셔틀, 대중교통 연장"],
    ["티켓 + 숙박 패키지", "예매 따로, 숙소 따로는 번거로움", "예매처·구단 제휴 원정팬 숙박 할인"],
    ["원정팬 환영 장치", "소속감과 SNS 인증", "송정역 환영 포토존, 웰컴 키트"],
    ["승리 뒤풀이 상권", "경기 후 지출이 숙박으로 연결", "구장 주변·시내 펍 거리, 티켓 인증 할인"],
    ["상대팀 팬도 환영", "9개 구단 원정팬 모두 잠재 관광객", "상대팀 팬 맞춤 맛집·숙소 안내"],
  ];
  txt(s, "필요한 것", { x: M + 0.75, y: 1.4, w: 3.2, h: 0.35, fontSize: 14, bold: true, color: K.sub });
  txt(s, "왜", { x: M + 4.15, y: 1.4, w: 3.6, h: 0.35, fontSize: 14, bold: true, color: K.sub });
  txt(s, "실행안", { x: M + 8.0, y: 1.4, w: 4.1, h: 0.35, fontSize: 14, bold: true, color: K.sub });
  needs.forEach((nd, i) => {
    const y = 1.85 + i * 0.98;
    const last = i === needs.length - 1;
    rrect(s, { x: M, y, w: W - 2 * M, h: 0.84, fill: { color: last ? K.redBg : K.card }, line: { type: "none" } });
    s.addShape(S.OVAL, { x: M + 0.2, y: y + 0.2, w: 0.44, h: 0.44, fill: { color: K.red }, line: { type: "none" } });
    txt(s, String(i + 1), { x: M + 0.2, y: y + 0.2, w: 0.44, h: 0.44, fontSize: 15, bold: true, color: K.white, align: "center", valign: "middle" });
    txt(s, nd[0], { x: M + 0.75, y, w: 3.3, h: 0.84, fontSize: 17, bold: true, color: K.ink, valign: "middle" });
    txt(s, nd[1], { x: M + 4.15, y, w: 3.7, h: 0.84, fontSize: 14, color: K.sub, valign: "middle" });
    txt(s, nd[2], { x: M + 8.0, y, w: 4.0, h: 0.84, fontSize: 14, bold: true, color: K.ink, valign: "middle" });
  });
  s.addNotes("마지막 항목이 중요합니다. KIA 팬만이 아니라 광주에 원정 오는 상대팀 팬 전체가 잠재 관광객입니다.");

  // ============ 8. Closing ============
  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "마무리" });
  s.addShape(S.OVAL, { x: -1.8, y: 4.2, w: 5.0, h: 5.0, fill: { type: "none" }, line: { color: "5A1A20", width: 30 } });
  txt(s, "한 줄 정리", { x: M + 0.1, y: 0.8, w: 6, h: 0.45, fontSize: 18, bold: true, color: K.redSoft });
  txt(s, [
    { text: "직관은 챔필에서, 뒤풀이는 광주에서,", options: { breakLine: true, color: K.white } },
    { text: "잠도 광주에서", options: { color: K.redSoft } },
  ], { x: M + 0.1, y: 1.3, w: 12, h: 1.75, fontSize: 40, bold: true, valign: "top", lineSpacingMultiple: 1.1 });
  rrect(s, { x: 5.2, y: 3.6, w: W - 5.2 - M, h: 2.55, fill: { color: "24272F" }, line: { color: "3A3D46", width: 1 } });
  txt(s, "원정 전 체크리스트", { x: 5.6, y: 3.85, w: 6.5, h: 0.45, fontSize: 20, bold: true, color: K.white });
  const checks = [
    "경기 시작 시간 확인 (평일·주말·시즌별로 다름)",
    "KTX 막차 시간 확인, 숙소는 미리 예약",
    "연전이면 2경기 직관 일정 고려",
    "굿즈샵·팬 행사 운영일 확인",
  ];
  txt(s, checks.map((c, i) => ({ text: c, options: { bullet: { code: "2714" }, breakLine: i < checks.length - 1, paraSpaceAfter: 8 } })),
    { x: 5.6, y: 4.4, w: 6.7, h: 1.9, fontSize: 16, color: "D6D9E0", valign: "top" });
  txt(s, "※ 비공식 팬 여행 자료입니다. 일정과 운영 정보는 구단 공식 채널에서 확인하세요.",
    { x: 5.2, y: 6.35, w: W - 5.2 - M, h: 0.35, fontSize: 11, color: "8A909B" });
  s.addNotes("경기 일정, 굿즈샵 운영, 팬 행사 일정은 시즌과 구단 사정에 따라 달라지니 공식 채널에서 확인하도록 안내합니다.");

  return await pres.write({ outputType: "base64" });
};
