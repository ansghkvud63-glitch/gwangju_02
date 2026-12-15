(function(){
  // 우려요: 설이네 마루. 3D는 three.js (cdn.jsdelivr.net, 0.160.0)를 '들어가기'를 누를 때만 불러온다.
  var $ = function(id){ return document.getElementById(id); };
  // 12/11 달리는 설이(진솔/images/chunseol/seoli-run.png 누끼) · 뒷모습(문화평/brand/sheets/seori-sheet-3d.webp 오른쪽 위 누끼)
  var RUN_IMG = '@img/seoli-run.png', BACK_IMG = '@img/seoli-back.png';
  // 12/11(3차) 왼쪽으로 달리는 그림(달리기 그림 좌우반전) · 밥그릇 물고 가는 설이(진솔/emoticons/seoli_20.png 누끼. -left가 원본 방향)
  // three.js 스프라이트는 크기를 음수로 줘도 뒤집히지 않아서, 왼쪽/오른쪽 그림을 따로 둔다
  var RUN_L_IMG = '@img/seoli-run-left.png', BOWL_IMG = '@img/seoli-bowl.png', BOWL_L_IMG = '@img/seoli-bowl-left.png';

  // ── 마우스 커서 밑을 따라 뛰어오는 설이 (홈페이지 전체, 마우스가 있는 화면에서만) ──
  // 12/11 성윤: 커서 따라오는 설이는 끔 (예전 설이 얼굴 커서로 되돌림). 다시 켜려면 아래 return 한 줄을 지운다
  (function cursorSeoli(){
    return;
    if(!RUN_IMG.indexOf('@img/') || !window.matchMedia || !matchMedia('(pointer: fine)').matches) return;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var el = new Image(); el.src = RUN_IMG; el.alt = ''; el.className = 'seoli-cur'; el.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.add('seoli-cur-on');
    var tx = 0, ty = 0, x = 0, y = 0, d = 1, on = false, t = 0, run = 0;
    addEventListener('pointermove', function(e){
      if(e.pointerType && e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      if(!on){ on = true; if(!el.parentNode){ x = tx; y = ty; document.body.appendChild(el); } el.style.opacity = '1'; }
    }, {passive: true});
    document.documentElement.addEventListener('mouseleave', function(){ on = false; el.style.opacity = '0'; });
    addEventListener('blur', function(){ on = false; el.style.opacity = '0'; });
    (function loop(){
      requestAnimationFrame(loop); if(!on) return;
      var dx = tx - x, dy = ty - y, k = still ? 1 : .16; x += dx * k; y += dy * k;
      var sp = Math.hypot(dx, dy); if(Math.abs(dx) > 2) d = dx < 0 ? -1 : 1;
      run += ((sp > 3 ? 1 : 0) - run) * .12; t += .2 + run * .25;
      var bob = still ? 0 : -Math.abs(Math.sin(t)) * 7 * run, tilt = still ? 0 : Math.sin(t) * 5 * run;
      el.style.transform = 'translate(' + (x + 8) + 'px,' + (y + 18 + bob) + 'px) scaleX(' + d + ') rotate(' + tilt.toFixed(2) + 'deg)';
    })();
  })();

  // 12/11 한/영 상관없이: 한글 입력 상태에서는 e.key가 'ㄷ'이나 'Process'로 오므로, 자판 위치(e.code)로 읽는다
  var HAN = {'ㅁ':'a','ㅠ':'b','ㅊ':'c','ㅇ':'d','ㄷ':'e','ㄸ':'e','ㄹ':'f','ㅎ':'g','ㅗ':'h','ㅑ':'i','ㅓ':'j','ㅏ':'k','ㅣ':'l','ㅡ':'m','ㅜ':'n','ㅐ':'o','ㅒ':'o','ㅔ':'p','ㅖ':'p','ㅂ':'q','ㅃ':'q','ㄱ':'r','ㄲ':'r','ㄴ':'s','ㅅ':'t','ㅆ':'t','ㅕ':'u','ㅍ':'v','ㅈ':'w','ㅉ':'w','ㅌ':'x','ㅛ':'y','ㅋ':'z'};
  function keyOf(e){
    var c = e.code || '';
    if(/^Key[A-Z]$/.test(c)) return c.slice(3).toLowerCase();
    if(/^(Digit|Numpad)[0-9]$/.test(c)) return c.slice(-1);
    if(c === 'Space') return ' ';
    if(c === 'ShiftLeft' || c === 'ShiftRight') return 'shift';
    if(c === 'Enter' || c === 'NumpadEnter') return 'enter';
    if(c === 'Escape') return 'escape';
    if(/^Arrow/.test(c)) return c.toLowerCase();
    var k = (e.key || '').toLowerCase(); return HAN[k] || k;
  }
  var stage = $('bgStage'); if(!stage) return;
  var T = window.swTrack || function(){};
  // 같이 접속: Supabase 프로젝트 주소와 공개 키(anon key)를 넣으면 켜진다. 비어 있으면 혼자 노는 모드.
  window.SEOLI_SUPA = window.SEOLI_SUPA || {url: 'https://xylwyawnssappapbxbhd.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5bHd5YXduc3NhcHBhcGJ4YmhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3OTczNzksImV4cCI6MjExMjM3MzM3OX0.swR1V4zqcRWwKF831HX2KZAz6JG7k5fnZveVjfPMUzw'};
  var started = false;
  $('bgStart').disabled = false;
  try { $('bgName').value = localStorage.getItem('seoli.name') || ''; } catch(e){}
  $('bgName').addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); $('bgStart').click(); } });

  $('bgStart').addEventListener('click', function(){
    if(started) return; started = true;
    $('bgStart').disabled = true; $('bgLoad').textContent = '마루를 펴는 중이에요…';
    T('brew-start', '우려요: 마루로 들어가기', true);
    import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js').then(run).catch(function(){
      started = false; $('bgStart').disabled = false;
      $('bgLoad').textContent = '3D 화면을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.';
    });
  });

  function run(THREE){
    var canvas = $('bgCanvas');
    var renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true});
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    var scene = new THREE.Scene();
    var sky = document.createElement('canvas'); sky.width = 2; sky.height = 256;
    var g = sky.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#9fb9c9'); gr.addColorStop(.55, '#e9dfc8'); gr.addColorStop(1, '#f3d9b1');
    g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
    var skyTex = new THREE.CanvasTexture(sky); skyTex.colorSpace = THREE.SRGBColorSpace;
    scene.background = skyTex;
    scene.fog = new THREE.Fog(0xe4dcc6, 26, 90);

    var camera = new THREE.PerspectiveCamera(48, 1, 0.1, 200);

    var hemi = new THREE.HemisphereLight(0xf4ead2, 0x5c7448, 0.95); scene.add(hemi);
    var sun = new THREE.DirectionalLight(0xffe2b0, 1.6);
    sun.position.set(-9, 14, 7); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    var sc = sun.shadow.camera; sc.left = -30; sc.right = 30; sc.top = 33; sc.bottom = -18; sc.near = 1; sc.far = 56;
    sun.shadow.bias = -0.0006;
    scene.add(sun);

    // 재료
    var M = function(c, o){ var m = new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: .85}, o || {})); return m; };
    var wood = M(0x8a5f3c), woodD = M(0x6b4528), woodL = M(0x9c6d45), roofM = M(0x3d3a36, {roughness: .7});
    var cream = M(0xf3ebdd), stripe = M(0x8c847a), dark = M(0x2b2622, {roughness: .4}), pink = M(0xe9a8a0);
    var leafM = M(0x6f9a4a), leafTip = M(0xf4f1e6);
    var clay = M(0x8e5a3f, {roughness: .6}), porcelain = M(0xf1ede3, {roughness: .35}), celadon = M(0xb9cdb4, {roughness: .35});
    function mesh(geo, mat, x, y, z, shadow){
      var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
      if(shadow !== false){ m.castShadow = true; m.receiveShadow = true; }
      return m;
    }
    function add(parent, child){ parent.add(child); return child; }
    // 12/14(4차) 눈 쌓인 겨울: 지붕 · 들보 · 나무 · 차밭 위에 눈을 얹는다
    var snowM = M(0xf3f6f9, {roughness: 1});
    function snowCap(src, k, up){ // 뿔 모양 지붕/나무 위에 같은 모양 눈을 살짝 작게 얹는다
      var s = new THREE.Mesh(src.geometry, snowM); s.position.copy(src.position); s.rotation.copy(src.rotation); s.scale.copy(src.scale);
      s.scale.x *= k || .95; s.scale.z *= k || .95; s.position.y += up == null ? .07 : up; s.receiveShadow = true; (src.parent || scene).add(s); return s;
    }
    function snowBar(x, y, z, w, d, parent){ var s = mesh(new THREE.BoxGeometry(w, .07, d), snowM, x, y, z); s.castShadow = false; (parent || scene).add(s); return s; }

    // 땅 · 차밭 비탈 (12/14 눈밭: 하얀 바탕에 풀빛이 군데군데 비친다)
    var snowTex = (function(){
      var c = document.createElement('canvas'); c.width = c.height = 512; var x = c.getContext('2d');
      // 12/15 푹신한 새 눈: 흙빛 · 풀빛 없이 흰 바탕에 아주 옅은 푸른 그늘 둔덕 + 반짝이는 결정
      x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, 512, 512);
      function blob(px, py, rr, c, a){ for(var ox = -512; ox <= 512; ox += 512) for(var oy = -512; oy <= 512; oy += 512){ var gg = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, rr); gg.addColorStop(0, c + a + ')'); gg.addColorStop(1, c + '0)'); x.fillStyle = gg; x.fillRect(px + ox - rr, py + oy - rr, rr * 2, rr * 2); } }
      for(var i = 0; i < 70; i++){ // 둔덕 그늘(아래쪽) + 볼록한 윗면(밝게)
        var px = Math.random() * 512, py = Math.random() * 512, rr = 30 + Math.random() * 60;
        blob(px, py + rr * .25, rr, 'rgba(206,220,238,', .28); blob(px - rr * .1, py - rr * .15, rr * .7, 'rgba(255,255,255,', .7);
      }
      for(i = 0; i < 900; i++){ x.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.95)' : 'rgba(214,226,242,.5)'; x.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 1.5, 1 + Math.random() * 1.5); }
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
    })();
    var gTex = snowTex.clone(); gTex.repeat.set(12, 7); gTex.needsUpdate = true;
    var ground = mesh(new THREE.PlaneGeometry(110, 60), M(0xffffff, {map: gTex, roughness: 1, emissive: 0xdce6f2, emissiveIntensity: .32}), 8, 0, 8); ground.rotation.x = -Math.PI / 2; ground.castShadow = false; scene.add(ground);
    var sTex = snowTex.clone(); sTex.repeat.set(7, 2); sTex.needsUpdate = true;
    var slope = mesh(new THREE.PlaneGeometry(76, 18), M(0xf2f5f2, {map: sTex, roughness: 1}), 6, 2.9, -7.5 - 8.4); slope.rotation.x = -Math.PI / 2 + 0.333; slope.castShadow = false; scene.add(slope);
    var bushGeo = new THREE.SphereGeometry(1, 14, 10), bushes = [];
    for(var r = 0; r < 10; r++){
      var z = -8.4 - r * 1.45;
      for(var x = -22; x <= 38; x += 1.05){
        var xx = x + Math.sin(r * 1.7 + x * .3) * .25, zz = z + Math.sin(x * .35 + r) * .5;
        bushes.push([xx, (-7.5 - zz) * 0.344 + .32, zz, .62 + Math.random() * .12]);
      }
    }
    var bushMesh = new THREE.InstancedMesh(bushGeo, M(0xffffff, {roughness: .95}), bushes.length);
    var tmp = new THREE.Object3D(), col = new THREE.Color();
    bushes.forEach(function(b, i){
      tmp.position.set(b[0], b[1], b[2]); tmp.scale.set(b[3], b[3] * .62, b[3] * .8); tmp.updateMatrix();
      bushMesh.setMatrixAt(i, tmp.matrix);
      col.setHSL(.27 + Math.random() * .03, .42, .34 + Math.random() * .08); bushMesh.setColorAt(i, col);
    });
    bushMesh.castShadow = true; bushMesh.receiveShadow = true; scene.add(bushMesh);
    // 차나무 위에 소복이 앉은 눈
    var bushSnow = new THREE.InstancedMesh(bushGeo, snowM, bushes.length);
    bushes.forEach(function(b, i){ tmp.position.set(b[0], b[1] + b[3] * .4, b[2] - b[3] * .05); tmp.scale.set(b[3] * .82, b[3] * .3, b[3] * .66); tmp.updateMatrix(); bushSnow.setMatrixAt(i, tmp.matrix); });
    bushSnow.receiveShadow = true; scene.add(bushSnow);

    // 무등산 (넓고 둥근 산 · 뒤로 겹친 산) · 꼭대기에 눈
    var hill = function(x, z, sx, sy, sz, c){
      var m = mesh(new THREE.SphereGeometry(1, 32, 16), M(c, {roughness: 1}), x, 0, z, false); m.scale.set(sx, sy, sz); scene.add(m);
      var cap = mesh(new THREE.SphereGeometry(1, 32, 16), M(0xeef2f4, {roughness: 1}), x, sy * .28, z, false); cap.scale.set(sx * .62, sy * .74, sz * .62); scene.add(cap);
    };
    hill(-6, -72, 46, 17, 14, 0x7d9188); hill(30, -66, 30, 11, 12, 0x8a9c90); hill(-40, -62, 28, 9, 12, 0x93a296);

    // 소나무 (12/11: 줄기 둘레를 못 지나가게 TREES에 넣는다)
    var TREES = [];
    function pine(x, z, s){
      TREES.push([x, z, .55 * s]);
      var t = new THREE.Group();
      t.add(mesh(new THREE.CylinderGeometry(.12, .18, 1.6, 7), woodD, 0, .8, 0));
      [[1.3, 1.6, 1.9], [1.0, 1.4, 2.7], [.65, 1.1, 3.4]].forEach(function(p){ var cn = t.add(mesh(new THREE.ConeGeometry(p[0], p[1], 8), M(0x3f5f3a), 0, p[2], 0)).children.slice(-1)[0]; snowCap(cn, .78, .13); });
      t.add(mesh(new THREE.CylinderGeometry(.9, 1.1, .12, 10), snowM, 0, .04, 0, false)); // 나무 밑 눈 더미
      t.position.set(x, 0, z); t.scale.setScalar(s); scene.add(t);
    }
    // 12/14(4차) 설이네 마루와 큰 마루 사이 크리스마스 트리 자리를 비우려고 두 그루를 옆으로 옮김
    pine(-9, -4, 1.3); pine(-10.5, 1, 1.1); pine(10.8, -5.2, 1.2); pine(6.9, -5.9, 1.3); pine(-12, 6, 1.2); pine(14.4, -5.8, 1); // 앞쪽(카메라 쪽)에는 두지 않는다

    // ── 12/14(4차) 크리스마스 트리: 다른 나무보다 조금 큰 전나무. 장식(전구 · 별 · 방울 · 지팡이 사탕)은 아래 '겨울 선물'에서 단다 ──
    var TRX = 9.2, TRZ = .2, TREE_T = [[2.3, 2.2, 1.9], [1.9, 2.0, 2.9], [1.5, 1.8, 3.8], [1.1, 1.6, 4.6], [.7, 1.3, 5.3]], TREE_S = 1.15;
    var treeG = new THREE.Group(); treeG.position.set(TRX, 0, TRZ); treeG.scale.setScalar(TREE_S); scene.add(treeG);
    treeG.add(mesh(new THREE.CylinderGeometry(.24, .34, 1.4, 8), woodD, 0, .7, 0));
    TREE_T.forEach(function(p, i){ var cn = mesh(new THREE.ConeGeometry(p[0], p[1], 14), M(i % 2 ? 0x2f5a36 : 0x335f3a, {roughness: .9}), 0, p[2], 0); treeG.add(cn); snowCap(cn, .72, .14); });
    treeG.add(mesh(new THREE.CylinderGeometry(1.6, 1.9, .14, 16), snowM, 0, .05, 0, false));
    var treeDeco = new THREE.Group(); treeG.add(treeDeco);
    TREES.push([TRX, TRZ, 1.75]);

    // 마루 (널빤지)
    var deck = new THREE.Group();
    for(var i = 0; i < 20; i++){
      deck.add(mesh(new THREE.BoxGeometry(10, .3, .37), i % 3 ? wood : woodL, 0, .15, -3.8 + i * .4));
    }
    scene.add(deck);
    // 정자 기둥 · 지붕
    [[-4.6, -3.6], [4.6, -3.6], [-4.6, 3.6], [4.6, 3.6]].forEach(function(p){ scene.add(mesh(new THREE.CylinderGeometry(.16, .18, 4.1, 10), woodD, p[0], 2.35, p[1])); });
    var roof = mesh(new THREE.ConeGeometry(7.2, 1.3, 4, 1), roofM, 0, 5.05, 0); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .8); scene.add(roof);
    var beam = M(0x5a3b24);
    scene.add(mesh(new THREE.BoxGeometry(9.6, .22, .22), beam, 0, 4.35, -3.6)); scene.add(mesh(new THREE.BoxGeometry(9.6, .22, .22), beam, 0, 4.35, 3.6));
    scene.add(mesh(new THREE.BoxGeometry(.22, .22, 7.4), beam, -4.6, 4.35, 0)); scene.add(mesh(new THREE.BoxGeometry(.22, .22, 7.4), beam, 4.6, 4.35, 0));
    snowCap(roof, .94, .08);
    // 마루 가장자리 · 계단 옆에 밀려 쌓인 눈
    [[-5.2, 0, .5, 7.6], [5.2, 0, .5, 7.6], [0, -4.2, 10.4, .5]].forEach(function(d){ var dr = mesh(new THREE.BoxGeometry(d[2], .16, d[3]), snowM, d[0], .06, d[1], false); dr.receiveShadow = true; scene.add(dr); });

    // 등 (마루 네 귀퉁이)
    var lampM = M(0xfff1cf, {emissive: 0xffc977, emissiveIntensity: 1.2, roughness: .5});
    [[-5.6, -4.4], [5.6, -4.4], [-5.6, 4.6], [5.6, 4.6]].forEach(function(p){
      scene.add(mesh(new THREE.CylinderGeometry(.05, .05, 1.2, 6), woodD, p[0], .6, p[1]));
      scene.add(mesh(new THREE.BoxGeometry(.42, .5, .42), lampM, p[0], 1.35, p[1]));
      var lc = mesh(new THREE.ConeGeometry(.36, .22, 4), roofM, p[0], 1.71, p[1]); scene.add(lc); snowCap(lc, .9, .04);
      TREES.push([p[0], p[1], .3]);
    });
    var warm = new THREE.PointLight(0xffc98a, 6, 7, 1.6); warm.position.set(0, 2.2, -.6); scene.add(warm);

    // 찻상 · 방석 · 다구
    var TABLE = new THREE.Vector3(0, .3, -1.1);
    var table = new THREE.Group(); table.position.copy(TABLE);
    table.add(mesh(new THREE.BoxGeometry(2, .1, 1.1), M(0x5b3a22, {roughness: .5}), 0, .42, 0));
    [[-.85, -.42], [.85, -.42], [-.85, .42], [.85, .42]].forEach(function(p){ table.add(mesh(new THREE.BoxGeometry(.1, .38, .1), woodD, p[0], .19, p[1])); });
    scene.add(table);
    var cushion = function(x, z, c){ var m = mesh(new THREE.BoxGeometry(.9, .1, .9), M(c, {roughness: 1}), x, .36, z); scene.add(m); return m; };
    // 자리: [x, z, 상 가운데 x, z, 화로 x, z]. 0~3 설이네 마루 · 4 대숲 혼자 자리 · 5~10 단청 큰 마루
    var SEATS = [[0, .15, 0, -1.1, 1.55, -2.3], [-1.75, -1.1, 0, -1.1, 1.55, -2.3], [1.75, -1.1, 0, -1.1, 1.55, -2.3], [0, -2.35, 0, -1.1, 1.55, -2.3],
      [-17, -.95, -17, 0, -15.85, -1.05],
      [16.8, 1.05, 16.8, 0, 20.75, 0], [18, 1.05, 18, 0, 20.75, 0], [19.2, 1.05, 19.2, 0, 20.75, 0], [16.8, -1.05, 16.8, 0, 20.75, 0], [18, -1.05, 18, 0, 20.75, 0], [19.2, -1.05, 19.2, 0, 20.75, 0]];
    var cushions = SEATS.map(function(p, i){ return cushion(p[0], p[1], i < 4 ? (i % 2 ? 0xb57a5a : 0x7a8f6a) : i === 4 ? 0x8f9a7a : (i % 2 ? 0x2e5f9e : 0xa8392b)); });
    var TOP = TABLE.y + .47;
    // 화로 + 주전자 (찻상 오른쪽)
    var teaStart = scene.children.length;
    var KET = new THREE.Vector3(1.55, .3, -2.3);
    scene.add(mesh(new THREE.CylinderGeometry(.3, .26, .32, 16), M(0x4a4440), KET.x, KET.y + .16, KET.z));
    var ember = mesh(new THREE.CylinderGeometry(.24, .24, .02, 16), M(0xff7a2f, {emissive: 0xff5a1a, emissiveIntensity: .6}), KET.x, KET.y + .33, KET.z, false); scene.add(ember);
    var kettle = new THREE.Group(); kettle.position.set(KET.x, KET.y + .34, KET.z);
    var kb = mesh(new THREE.SphereGeometry(.24, 20, 14), M(0x3b3836, {roughness: .45, metalness: .3}), 0, .2, 0); kb.scale.y = .82; kettle.add(kb);
    var spout = mesh(new THREE.CylinderGeometry(.03, .05, .3, 8), M(0x3b3836), -.24, .26, 0); spout.rotation.z = Math.PI / 3.2; kettle.add(spout);
    var handle = mesh(new THREE.TorusGeometry(.17, .018, 6, 16, Math.PI), M(0x2a2624), 0, .38, 0); kettle.add(handle);
    scene.add(kettle);
    // 숙우(식힘 그릇) · 다관 · 찻잔 두 개
    function bowl(r1, r2, h, mat){ var gg = new THREE.Group(); gg.add(mesh(new THREE.CylinderGeometry(r1, r2, h, 20, 1, true), mat, 0, h / 2, 0)); add(gg, mesh(new THREE.CircleGeometry(r2, 20), mat, 0, .005, 0)).rotation.x = -Math.PI / 2; return gg; }
    var waterM = M(0xdfe9ee, {roughness: .1, transparent: true, opacity: .85});
    var sukwoo = bowl(.15, .11, .14, porcelain); sukwoo.position.set(.45, TOP, -1.15); scene.add(sukwoo);
    var sukWater = mesh(new THREE.CircleGeometry(.135, 20), waterM, 0, .1, 0, false); sukWater.rotation.x = -Math.PI / 2; sukWater.visible = false; sukwoo.add(sukWater);
    var pot = new THREE.Group(); pot.position.set(-.35, TOP, -1.2);
    var pb = mesh(new THREE.SphereGeometry(.15, 20, 14), clay, 0, .12, 0); pb.scale.y = .8; pot.add(pb);
    var pspout = mesh(new THREE.CylinderGeometry(.018, .03, .14, 8), clay, .15, .15, 0); pspout.rotation.z = -Math.PI / 3; pot.add(pspout);
    pot.add(mesh(new THREE.SphereGeometry(.03, 8, 6), clay, 0, .25, 0));
    var potTea = mesh(new THREE.CircleGeometry(.11, 20), M(0xe6e2b8, {roughness: .2}), 0, .2, 0, false); potTea.rotation.x = -Math.PI / 2; potTea.visible = false; pot.add(potTea);
    scene.add(pot);
    var cups = [-.25, .15].map(function(x){
      var c = bowl(.075, .05, .07, celadon); c.position.set(x, TOP, -.72); scene.add(c);
      var t = mesh(new THREE.CircleGeometry(.07, 16), M(0xc9c98a, {roughness: .2}), 0, .01, 0, false); t.rotation.x = -Math.PI / 2; t.visible = false; c.add(t);
      return {g: c, tea: t, fill: 0};
    });
    var tin = mesh(new THREE.CylinderGeometry(.08, .08, .18, 14), M(0x3e5b45, {roughness: .5}), -.75, TOP + .09, -1.25); scene.add(tin);
    var teaObjs = scene.children.slice(teaStart);

    // 김 · 찻잎 · 봄눈
    var dotC = document.createElement('canvas'); dotC.width = dotC.height = 32;
    var dg = dotC.getContext('2d'), rg = dg.createRadialGradient(16, 16, 0, 16, 16, 16);
    rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.6, 'rgba(255,255,255,.6)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    dg.fillStyle = rg; dg.fillRect(0, 0, 32, 32);
    var dotTex = new THREE.CanvasTexture(dotC);
    function dots(n, size, color, opacity){
      var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({color: color, size: size, map: dotTex, transparent: true, opacity: opacity, depthWrite: false}));
    }
    var steam = dots(40, .22, 0xffffff, 0), steamT = []; for(i = 0; i < 40; i++) steamT.push(Math.random()); scene.add(steam);
    var snow = dots(500, .14, 0xffffff, .85), sp = snow.geometry.attributes.position.array;
    for(i = 0; i < 500; i++){ sp[i * 3] = (Math.random() - .5) * 40; sp[i * 3 + 1] = Math.random() * 14; sp[i * 3 + 2] = (Math.random() - .5) * 40; }
    scene.add(snow);
    var leaves = [];
    var OBST2 = [];
    // ── 다구 · 화로를 내가 앉은 자리 앞으로 옮긴다 (내 화면에서만) ──
    var setP = new THREE.Group(), setI = new THREE.Group(); setP.add(setI); setI.position.set(-TABLE.x, 0, -TABLE.z); setP.position.set(TABLE.x, 0, TABLE.z); scene.add(setP);
    var fireP = new THREE.Group(), fireI = new THREE.Group(); fireP.add(fireI); fireI.position.set(-KET.x, 0, -KET.z); fireP.position.set(KET.x, 0, KET.z); scene.add(fireP);
    teaObjs.forEach(function(o){ (Math.hypot(o.position.x - KET.x, o.position.z - KET.z) < .5 ? fireI : setI).add(o); });
    fireI.add(steam);
    function placeSet(i){
      var s = SEATS[i];
      if(!s){ setP.position.set(TABLE.x, 0, TABLE.z); setP.rotation.y = 0; fireP.position.set(KET.x, 0, KET.z); }
      else { setP.position.set(s[2], 0, s[3]); setP.rotation.y = Math.atan2(s[0] - s[2], s[1] - s[3]); fireP.position.set(s[4], 0, s[5]); }
      statics.forEach(function(g4, k){ if(g4) g4.visible = k !== i; });
    }

    // ── 꾸미기 도구 ──
    function canvasTex(w, h, paint){ var c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
    function hboard(text, w, sub){
      var t = canvasTex(512, 128, function(x, W, H){
        x.fillStyle = '#3b2a1c'; x.fillRect(0, 0, W, H); x.strokeStyle = '#c9a25a'; x.lineWidth = 8; x.strokeRect(8, 8, W - 16, H - 16);
        x.fillStyle = '#e8c779'; x.font = '700 58px "Noto Serif KR", serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H / 2 + 3);
      });
      return mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({map: t, roughness: .7}), 0, 0, 0, false);
    }
    function chorong(x, y, z, s){
      var g5 = new THREE.Group(); g5.position.set(x, y, z); s = s || 1;
      g5.add(mesh(new THREE.CylinderGeometry(.006, .006, .5, 4), woodD, 0, .45, 0, false));
      g5.add(mesh(new THREE.CylinderGeometry(.17 * s, .17 * s, .2 * s, 12), M(0xc0392b, {emissive: 0xc0392b, emissiveIntensity: .55}), 0, .1 * s, 0, false));
      g5.add(mesh(new THREE.CylinderGeometry(.17 * s, .17 * s, .2 * s, 12), M(0x2e5f9e, {emissive: 0x2e5f9e, emissiveIntensity: .45}), 0, -.1 * s, 0, false));
      g5.add(mesh(new THREE.CylinderGeometry(.1 * s, .17 * s, .06 * s, 12), woodD, 0, .23 * s, 0, false));
      scene.add(g5); return g5;
    }
    function plant(x, y, z, blossom){
      var g6 = new THREE.Group(); g6.position.set(x, y, z);
      g6.add(mesh(new THREE.CylinderGeometry(.24, .18, .3, 14), M(0x5c4a3d, {roughness: .6}), 0, .15, 0));
      var trunk = mesh(new THREE.CylinderGeometry(.03, .05, .7, 6), woodD, .05, .6, 0); trunk.rotation.z = -.3; g6.add(trunk);
      [[0, .95, 0, .26], [.22, .85, .08, .2], [-.15, .8, -.05, .18]].forEach(function(b){ var f = mesh(new THREE.SphereGeometry(b[3], 10, 8), M(blossom ? 0xe8b4c0 : 0x4d7a3a, {roughness: 1}), b[0], b[1], b[2]); f.scale.y = .75; g6.add(f); });
      scene.add(g6); return g6;
    }
    function bell(x, y, z){ scene.add(mesh(new THREE.CylinderGeometry(.004, .004, .3, 4), woodD, x, y + .15, z, false)); scene.add(mesh(new THREE.ConeGeometry(.07, .14, 10, 1, true), M(0x6b5a3a, {metalness: .6, roughness: .4}), x, y, z, false)); }
    function sign3d(text, x, y, z){ var s = card(text, 320, 64, 'rgba(36,55,43,.82)', '#fff', 30); s.scale.set(1.9, .38, 1); s.position.set(x, y, z); scene.add(s); return s; }

    // ── 1. 설이네 마루 꾸미기: 현판 · 청사초롱 · 병풍 · 깔개 · 매화 화분 · 풍경 ──
    var hyeon = hboard('설이네 마루', 2.4); hyeon.position.set(0, 3.95, 3.73); scene.add(hyeon);
    [-3, 0, 3].forEach(function(x){ chorong(x, 3.62, 3.6); });
    var screenTex = canvasTex(1536, 384, function(x, W, H){
      x.fillStyle = '#efe6cf'; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(70,80,72,.55)'; x.beginPath(); x.moveTo(0, H * .78);
      for(var i = 0; i <= 24; i++){ var px = W * i / 24; x.lineTo(px, H * (.55 - .25 * Math.abs(Math.sin(i * .7)) - (i > 8 && i < 14 ? .12 : 0))); } x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = 'rgba(70,80,72,.28)'; x.beginPath(); x.moveTo(0, H * .9);
      for(i = 0; i <= 24; i++) x.lineTo(W * i / 24, H * (.7 - .12 * Math.abs(Math.cos(i * .9)))); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = '#b8392e'; x.beginPath(); x.arc(W * .82, H * .2, 26, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#3a2a1e'; x.lineWidth = 5; x.beginPath(); x.moveTo(W * .05, H * .1); x.quadraticCurveTo(W * .14, H * .25, W * .2, H * .18); x.stroke();
      x.fillStyle = '#e6a0ae'; [[.1, .16], [.15, .2], [.19, .17], [.13, .13]].forEach(function(p){ x.beginPath(); x.arc(W * p[0], H * p[1], 9, 0, Math.PI * 2); x.fill(); });
      x.strokeStyle = '#6b4a2c'; x.lineWidth = 10; x.strokeRect(0, 0, W, H);
      for(i = 1; i < 6; i++){ x.fillStyle = '#6b4a2c'; x.fillRect(W * i / 6 - 4, 0, 8, H); }
    });
    for(var pi = 0; pi < 6; pi++){
      var tx2 = screenTex.clone(); tx2.repeat.set(1 / 6, 1); tx2.offset.set(pi / 6, 0); tx2.needsUpdate = true;
      var panel = mesh(new THREE.BoxGeometry(.62, 1.5, .03), [woodD, woodD, woodD, woodD, new THREE.MeshStandardMaterial({map: tx2, roughness: .9}), woodD], -1.55 + pi * .62, 1.05, -3.35 + (pi % 2 ? .12 : 0));
      panel.rotation.y = pi % 2 ? -.22 : .22; scene.add(panel);
    }
    var rugTex = canvasTex(256, 192, function(x, W, H){ x.fillStyle = '#2f5a4a'; x.fillRect(0, 0, W, H); x.fillStyle = '#8c2f2a'; x.fillRect(14, 14, W - 28, H - 28); x.strokeStyle = '#e3c27a'; x.lineWidth = 4; x.strokeRect(24, 24, W - 48, H - 48); x.strokeRect(36, 36, W - 72, H - 72); });
    var rug = mesh(new THREE.PlaneGeometry(4.6, 3.6), new THREE.MeshStandardMaterial({map: rugTex, roughness: 1}), 0, .312, -1.05, false); rug.rotation.x = -Math.PI / 2; rug.receiveShadow = true; scene.add(rug);
    plant(-4.1, .3, 3.1, true); plant(4.1, .3, 3.1, true); plant(-4.1, .3, -3.1, false);
    bell(-4.6, 3.95, 3.6); bell(4.6, 3.95, 3.6);
    OBST2.push([0, -3.3, .5], [-1.2, -3.3, .5], [1.2, -3.3, .5], [-4.1, 3.1, .35], [4.1, 3.1, .35], [-4.1, -3.1, .35]);

    // ── 2. 대숲 혼자 자리 (정자 하나, 방석 하나) ──
    var SX = -17, SZ = 0;
    // 12/14(4차) 앞 가운데 기둥이 차 신선을 가려서, 정자를 30도 돌려 앞쪽을 기둥 두 개 사이 빈칸으로 만든다
    add(scene, mesh(new THREE.CylinderGeometry(2.5, 2.6, .3, 6), wood, SX, .15, SZ)).rotation.y = Math.PI / 6;
    var thatch = M(0xb59a62, {roughness: 1});
    for(var k = 0; k < 6; k++){ var an = k * Math.PI / 3; scene.add(mesh(new THREE.CylinderGeometry(.1, .12, 3.3, 8), woodD, SX + Math.cos(an) * 2.15, 1.95, SZ + Math.sin(an) * 2.15)); OBST2.push([SX + Math.cos(an) * 2.15, SZ + Math.sin(an) * 2.15, .3]); }
    var thR = mesh(new THREE.ConeGeometry(3.4, 1.5, 6), thatch, SX, 4.3, SZ); thR.rotation.y = Math.PI / 6; scene.add(thR); snowCap(thR, .93, .08);
    scene.add(mesh(new THREE.SphereGeometry(.16, 10, 8), woodD, SX, 5.1, SZ));
    var soloTop = mesh(new THREE.CylinderGeometry(.55, .55, .07, 20), M(0x5b3a22, {roughness: .5}), SX, .735, SZ); scene.add(soloTop);
    scene.add(mesh(new THREE.CylinderGeometry(.12, .2, .4, 10), woodD, SX, .5, SZ));
    OBST2.push([SX, SZ, .65], [SX + 1.15, SZ - 1.05, .4]);
    // 대나무 숲 (왼쪽과 뒤 왼쪽, 앞과 뒤 가운데는 비워 차밭이 보이게)
    var bam = [], bamLeaf = [];
    for(k = 0; k < 70; k++){
      var bx = SX - 3.2 - Math.random() * 4.5, bz = SZ - 5 + Math.random() * 10;
      if(k % 3 === 0){ bx = SX - 2 + Math.random() * 3.5; bz = SZ - 3.4 - Math.random() * 2; if(Math.abs(bx - SX) < 1.1) continue; }
      var bh = 4 + Math.random() * 2.5; bam.push([bx, bz, bh]); TREES.push([bx, bz, .28]);
      for(var q2 = 0; q2 < 3; q2++) bamLeaf.push([bx + (Math.random() - .5) * .6, bh - .4 - q2 * .7, bz + (Math.random() - .5) * .6]);
    }
    var bamMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .07, 1, 6), M(0x6f9440, {roughness: .6}), bam.length);
    var bamL = new THREE.InstancedMesh(new THREE.ConeGeometry(.45, .9, 7), M(0x5d8a3a, {roughness: 1}), bamLeaf.length);
    bam.forEach(function(b, i){ tmp.position.set(b[0], b[2] / 2, b[1]); tmp.rotation.set((Math.random() - .5) * .08, 0, (Math.random() - .5) * .08); tmp.scale.set(1, b[2], 1); tmp.updateMatrix(); bamMesh.setMatrixAt(i, tmp.matrix); });
    bamLeaf.forEach(function(b, i){ tmp.position.set(b[0], b[1], b[2]); tmp.rotation.set(Math.PI + (Math.random() - .5) * .5, Math.random() * 6, (Math.random() - .5) * .5); tmp.scale.set(1, .6, 1); tmp.updateMatrix(); bamL.setMatrixAt(i, tmp.matrix); });
    tmp.rotation.set(0, 0, 0);
    bamMesh.castShadow = bamL.castShadow = true; scene.add(bamMesh); scene.add(bamL);
    OBST2.push([SX - 5.2, SZ, 2.2], [SX - 5.2, SZ - 3.5, 2], [SX - 5.2, SZ + 3.5, 2]);
    // 석등 · 작은 연못 · 디딤돌
    var stoneM = M(0x9a968c, {roughness: 1});
    var sl = new THREE.Group(); sl.position.set(SX + 2.9, 0, SZ + 2.4);
    sl.add(mesh(new THREE.CylinderGeometry(.32, .38, .2, 8), stoneM, 0, .1, 0)); sl.add(mesh(new THREE.CylinderGeometry(.1, .12, .8, 8), stoneM, 0, .6, 0));
    sl.add(mesh(new THREE.BoxGeometry(.44, .36, .44), M(0xfff0c8, {emissive: 0xffc977, emissiveIntensity: .9}), 0, 1.18, 0)); var slc = mesh(new THREE.ConeGeometry(.42, .32, 4), stoneM, 0, 1.52, 0); slc.rotation.y = Math.PI / 4; sl.add(slc); snowCap(slc, .9, .05);
    scene.add(sl); OBST2.push([SX + 2.9, SZ + 2.4, .45]);
    var pond = mesh(new THREE.CircleGeometry(1.25, 28), M(0x5f8a97, {roughness: .15, metalness: .2}), SX + .6, .02, SZ + 3.7, false); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.3, 1, 1); scene.add(pond); OBST2.push([SX + .6, SZ + 3.7, 1.3]);
    [[-1.4, 3.1], [-1.9, 4.0], [2.0, 4.3], [-.6, 5.1], [1.6, 5.0]].forEach(function(p){ var r2 = mesh(new THREE.SphereGeometry(.28, 8, 6), stoneM, SX + .6 + p[0] * .9, .05, SZ + p[1]); r2.scale.y = .35; scene.add(r2); });
    var soloLight = new THREE.PointLight(0xffd59a, 3, 5, 1.6); soloLight.position.set(SX, 2.4, SZ); scene.add(soloLight);
    sign3d('혼자 쉬는 자리', SX, 3.3, SZ + 2.6);

    // ── 3. 단청 큰 마루 (여섯 자리) ──
    var BX = 18, BZ = 0;
    // 12/11 바닥 깨짐 고침: 돌 기단과 마룻바닥 윗면이 같은 높이(.35)라 서로 겹쳐 깜빡였다. 기단을 낮추고 마루를 한 단 올린다
    scene.add(mesh(new THREE.BoxGeometry(9.4, .44, 7.4), stoneM, BX, .07, BZ));
    scene.add(mesh(new THREE.BoxGeometry(9, .3, 7), M(0x9a6a40), BX, .2, BZ));
    var dan = M(0xa8392b, {roughness: .6}), danG = M(0x2f6b5a, {roughness: .6}), danB = M(0x3b6ea5);
    [[-4.2, -3.2], [0, -3.2], [4.2, -3.2], [-4.2, 3.2], [0, 3.2], [4.2, 3.2]].forEach(function(p){ scene.add(mesh(new THREE.CylinderGeometry(.17, .19, 4.2, 12), dan, BX + p[0], 2.4, BZ + p[1])); OBST2.push([BX + p[0], BZ + p[1], .35]); });
    [[0, 4.45, -3.2, 8.8, .26, .26], [0, 4.45, 3.2, 8.8, .26, .26], [-4.2, 4.45, 0, .26, .26, 6.8], [4.2, 4.45, 0, .26, .26, 6.8]].forEach(function(b){
      scene.add(mesh(new THREE.BoxGeometry(b[3], b[4], b[5]), danG, BX + b[0], b[1], BZ + b[2]));
      scene.add(mesh(new THREE.BoxGeometry(b[3] + .02, .07, b[5] + .02), danB, BX + b[0], b[1] - .1, BZ + b[2]));
    });
    var broof = mesh(new THREE.ConeGeometry(7.6, 1.7, 4, 1), M(0x353b40, {roughness: .7}), BX, 5.4, BZ); broof.rotation.y = Math.PI / 4; broof.scale.set(1.25, 1, .95); scene.add(broof); snowCap(broof, .94, .08);
    [[BX - 4.9, BZ, .5, 7.8], [BX + 4.9, BZ, .5, 7.8], [BX, BZ - 3.9, 9.6, .5]].forEach(function(d){ var dr = mesh(new THREE.BoxGeometry(d[2], .2, d[3]), snowM, d[0], .08, d[1], false); dr.receiveShadow = true; scene.add(dr); });
    scene.add(mesh(new THREE.BoxGeometry(3.2, .2, .3), M(0x2a2e31), BX, 6.2, BZ));
    var btop = mesh(new THREE.BoxGeometry(3.8, .1, 1.3), M(0x5b3a22, {roughness: .5}), BX, .72, BZ); scene.add(btop);
    [[-1.7, -.5], [1.7, -.5], [-1.7, .5], [1.7, .5]].forEach(function(p){ scene.add(mesh(new THREE.BoxGeometry(.12, .38, .12), woodD, BX + p[0], .5, BZ + p[1])); });
    [-1.4, -.45, .45, 1.4].forEach(function(dx){ OBST2.push([BX + dx, BZ, .62]); });
    OBST2.push([BX + 2.75, BZ, .45]);
    var bhyeon = hboard('여섯 자리 큰 마루', 3); bhyeon.position.set(BX, 4.05, BZ + 3.37); scene.add(bhyeon);
    for(k = -3; k <= 3; k++){ chorong(BX + k * 1.25, 3.85, BZ + 3.2, .8); chorong(BX + k * 1.25, 3.85, BZ - 3.2, .8); }
    var bigLight = new THREE.PointLight(0xffc98a, 7, 9, 1.5); bigLight.position.set(BX, 2.6, BZ); scene.add(bigLight);
    plant(BX - 4.4, .35, BZ + 3.5, false); plant(BX + 4.4, .35, BZ + 3.5, true); TREES.push([BX - 4.4, BZ + 3.5, .35], [BX + 4.4, BZ + 3.5, .35]);
    sign3d('여섯 자리 큰 마루', BX, 3.0, BZ + 4.2);
    // 큰 상 위 자리마다 놓인 찻잔 (내가 앉은 자리는 내 다구가 대신 놓인다)
    var statics = [];
    SEATS.forEach(function(s, i){
      if(i < 5){ statics.push(null); return; }
      var g7 = new THREE.Group(); g7.position.set(s[0], TOP, s[3] + (s[1] - s[3]) * .38);
      g7.add(bowl(.075, .05, .07, celadon));
      scene.add(g7); statics.push(g7);
    });
    var potB = mesh(new THREE.SphereGeometry(.15, 16, 12), clay, BX + .6, TOP + .12, BZ); potB.scale.y = .8; scene.add(potB);

    // ── 4. 통나무집 (큰 마루 오른쪽 너머) ──
    // 12/14(4차) 집을 넓히고(10×8.6) 한가운데 바닥을 한 단 낮춘 돌 화덕을 둔다. 불 둘레 어디서든 앉아 불멍한다
    // 지붕 안쪽(널 천장 · 서까래)을 만들어 안에 들어가도 지붕을 걷지 않는다. 용마루 가운데에는 연기 구멍과 작은 덮개 지붕
    var CX = 32, CZ = -.6, CW = 10, CD = 8.6, WALL_H = 3.0, RISE = 2.1, PIT_R = 2.3, PIT_Y = .06;
    var cL = CX - CW / 2, cR = CX + CW / 2, cB = CZ - CD / 2, cF = CZ + CD / 2, DOOR = 1.0;
    var cabinFront = new THREE.Group(); scene.add(cabinFront); // 안에 들어가면 숨기는 것: 앞벽 · 문설주 · 간판 (카메라가 앞에서 안을 본다)
    var logM = M(0x8b5e3a, {roughness: .9}), logL = M(0x9e6e45, {roughness: .9});
    var plankTex = canvasTex(256, 256, function(x, W, H){
      for(var i = 0; i < 8; i++){ x.fillStyle = ['#8a5d3a', '#7a5233', '#94653f', '#835836'][i % 4]; x.fillRect(0, i * 32, W, 32); x.fillStyle = 'rgba(40,24,12,.55)'; x.fillRect(0, i * 32, W, 2); x.fillRect((i * 97) % W, i * 32, 2, 32); }
    });
    plankTex.wrapS = plankTex.wrapT = THREE.RepeatWrapping;
    // 바닥: 가운데 둥글게 뚫린 널마루 (뚫린 곳이 화덕 자리)
    var flShape = new THREE.Shape(); flShape.moveTo(cL, -cB); flShape.lineTo(cR, -cB); flShape.lineTo(cR, -cF); flShape.lineTo(cL, -cF); flShape.lineTo(cL, -cB);
    var hole = new THREE.Path(); hole.absarc(CX, -CZ, PIT_R, 0, Math.PI * 2, true); flShape.holes.push(hole);
    var flTex = plankTex.clone(); flTex.repeat.set(.3, .3); flTex.needsUpdate = true;
    var floor = new THREE.Mesh(new THREE.ExtrudeGeometry(flShape, {depth: .3, bevelEnabled: false, curveSegments: 40}), new THREE.MeshStandardMaterial({map: flTex, roughness: .85}));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    // 화덕 자리: 낮은 바닥 · 돌로 두른 턱
    var pitTex = canvasTex(256, 256, function(x, W, H){
      x.fillStyle = '#7d746a'; x.fillRect(0, 0, W, H);
      for(var i = 0; i < 70; i++){ x.fillStyle = ['#8e857a', '#9a9084', '#746b62', '#877e73'][i % 4]; x.beginPath(); x.ellipse(Math.random() * W, Math.random() * H, 10 + Math.random() * 16, 8 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2); x.fill(); }
    });
    var pitFloor = mesh(new THREE.CircleGeometry(PIT_R + .02, 40), new THREE.MeshStandardMaterial({map: pitTex, roughness: 1}), CX, PIT_Y, CZ, false); pitFloor.rotation.x = -Math.PI / 2; pitFloor.receiveShadow = true; scene.add(pitFloor);
    scene.add(mesh(new THREE.CylinderGeometry(PIT_R, PIT_R, .26, 40, 1, true), M(0x6a6259, {side: THREE.DoubleSide, roughness: 1}), CX, .17, CZ, false));
    for(var k = 0; k < 22; k++){ var ra = k / 22 * Math.PI * 2, rs = mesh(new THREE.BoxGeometry(.66, .09, .34), M([0x8f897f, 0x9a948a, 0x847e75][k % 3], {roughness: 1}), CX + Math.cos(ra) * (PIT_R + .1), .33, CZ + Math.sin(ra) * (PIT_R + .1)); rs.rotation.y = -ra + Math.PI / 2; scene.add(rs); }
    // 불 둘레 방석 넷 (어디든 앉아도 된다)
    [[.8, 0x7a8f6a], [2.4, 0xb57a5a], [3.9, 0x8f9a7a], [5.5, 0xc9a25a]].forEach(function(c){ var cu = mesh(new THREE.CylinderGeometry(.36, .38, .07, 18), M(c[1], {roughness: 1}), CX + Math.cos(c[0]) * 1.6, PIT_Y + .035, CZ + Math.sin(c[0]) * 1.6); scene.add(cu); });
    function logRun(x0, z0, x1, z1, y, parent){
      var len = Math.hypot(x1 - x0, z1 - z0), lg = mesh(new THREE.CylinderGeometry(.2, .2, len, 10), (Math.round(y * 10) % 2) ? logM : logL, (x0 + x1) / 2, y, (z0 + z1) / 2);
      if(Math.abs(x1 - x0) > Math.abs(z1 - z0)) lg.rotation.z = Math.PI / 2; else lg.rotation.x = Math.PI / 2;
      (parent || scene).add(lg); return lg;
    }
    for(var ly = .5; ly < WALL_H; ly += .38){
      logRun(cL - .2, cB, cR + .2, cB, ly); logRun(cL, cB - .2, cL, cF + .2, ly + .19); logRun(cR, cB - .2, cR, cF + .2, ly + .19);
      if(ly < 2.3){ logRun(cL - .2, cF, CX - DOOR, cF, ly, cabinFront); logRun(CX + DOOR, cF, cR + .2, cF, ly, cabinFront); }
      else logRun(cL - .2, cF, cR + .2, cF, ly, cabinFront);
    }
    [-1, 1].forEach(function(sd){ cabinFront.add(mesh(new THREE.BoxGeometry(.16, 2.2, .5), woodD, CX + sd * DOOR, 1.4, cF)); });
    // 창: 안에 불이 있으니 따뜻하게 빛난다
    var winM = M(0xffe2a8, {emissive: 0xffa94d, emissiveIntensity: .8, roughness: .6});
    [[cL - .22, CZ, Math.PI / 2], [cR + .22, CZ, Math.PI / 2], [CX - 2.8, cB - .22, 0], [CX + 2.8, cB - .22, 0], [cL + .22, CZ, Math.PI / 2], [cR - .22, CZ, Math.PI / 2], [CX - 2.8, cB + .22, 0], [CX + 2.8, cB + .22, 0]].forEach(function(w){
      var wg = new THREE.Group(); wg.position.set(w[0], 1.6, w[1]); wg.rotation.y = w[2];
      wg.add(mesh(new THREE.BoxGeometry(.9, .75, .06), winM, 0, 0, 0, false)); wg.add(mesh(new THREE.BoxGeometry(1.02, .08, .1), woodD, 0, 0, 0, false)); wg.add(mesh(new THREE.BoxGeometry(.08, .87, .1), woodD, 0, 0, 0, false));
      scene.add(wg);
    });
    // 박공지붕: 위는 눈, 아래(안쪽)는 널 천장. 용마루 가운데는 연기 구멍을 비우고 작은 덮개 지붕을 얹는다
    var pitch = Math.atan2(RISE, CD / 2), HYP = Math.hypot(RISE, CD / 2), RIDGE = WALL_H + RISE + .1, roofW = M(0x5a3d2a, {roughness: .8});
    var ceilTex = plankTex.clone(); ceilTex.repeat.set(.5, .5); ceilTex.needsUpdate = true;
    var ceilM = new THREE.MeshStandardMaterial({map: ceilTex, color: 0xd9b48c, roughness: .9});
    var roofMats = [roofW, roofW, snowM, ceilM, roofW, roofW];
    function roofPiece(x0, x1, s0, s1, sd, up){
      var s = (s0 + s1) / 2, r3 = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, .18, s1 - s0), roofMats);
      r3.position.set((x0 + x1) / 2, RIDGE + (up || 0) - s * Math.sin(pitch), CZ + sd * s * Math.cos(pitch)); r3.rotation.x = sd * pitch;
      r3.castShadow = true; r3.receiveShadow = true; scene.add(r3); return r3;
    }
    var HOLE = .8;
    [-1, 1].forEach(function(sd){
      roofPiece(cL - .5, CX - HOLE, -.1, HYP + .5, sd); roofPiece(CX + HOLE, cR + .5, -.1, HYP + .5, sd);
      roofPiece(CX - HOLE, CX + HOLE, .8, HYP + .5, sd);
      roofPiece(CX - HOLE - .25, CX + HOLE + .25, -.08, 1.25, sd, .62); // 연기 구멍 덮개
    });
    // 서까래 · 용마루 도리 · 들보 (안에서 올려다보면 보인다)
    var rafM = M(0x5e3e26, {roughness: .9});
    for(var rx = cL + .3; rx <= cR - .2; rx += 1.24){
      if(Math.abs(rx - CX) < HOLE + .1) continue;
      [-1, 1].forEach(function(sd){ var s = HYP / 2, rf = mesh(new THREE.BoxGeometry(.12, .16, HYP), rafM, rx, RIDGE - .16 - s * Math.sin(pitch), CZ + sd * s * Math.cos(pitch)); rf.rotation.x = sd * pitch; scene.add(rf); });
    }
    scene.add(mesh(new THREE.BoxGeometry(CW, .2, .2), rafM, CX, RIDGE - .25, CZ));
    [cL + 1.8, CX - 2.2, CX + 2.2, cR - 1.8].forEach(function(bx){ scene.add(mesh(new THREE.BoxGeometry(.18, .2, CD), rafM, bx, WALL_H - .05, CZ)); });
    var tri = new THREE.Shape(); tri.moveTo(-CD / 2, 0); tri.lineTo(CD / 2, 0); tri.lineTo(0, RISE); tri.lineTo(-CD / 2, 0);
    [cL, cR].forEach(function(x){ var gb = mesh(new THREE.ShapeGeometry(tri), M(0x7d5535, {side: THREE.DoubleSide}), x, WALL_H, CZ); gb.rotation.y = Math.PI / 2; scene.add(gb); });
    var csign = card('통나무집 · 모닥불', 320, 64, 'rgba(36,55,43,.82)', '#fff', 30); csign.scale.set(1.9, .38, 1); csign.position.set(CX, 3.4, cF + .5); cabinFront.add(csign);
    // 화덕: 굵은 돌을 둥글게 두르고, 장작을 원뿔처럼 세워 기대 놓는다 (불꽃은 그 사이로 솟는다)
    var FX = CX, FZ = CZ, fireG = new THREE.Group(); fireG.position.set(FX, PIT_Y, FZ); scene.add(fireG);
    var rockGeo = new THREE.DodecahedronGeometry(.25, 1);
    for(k = 0; k < 13; k++){
      var a2 = k / 13 * Math.PI * 2, st3 = mesh(rockGeo, M([0xa39887, 0xb3a795, 0x958b7d, 0xbcae99][k % 4], {roughness: 1, flatShading: true, emissive: 0x4a3220, emissiveIntensity: .55}), Math.cos(a2) * .82, .11, Math.sin(a2) * .82);
      // 12/15 납작한 돌을 눕혀 둔다 (가로로 길게, 바깥으로 아주 살짝만 기울임)
      st3.scale.set(1.02 + (k % 3) * .08, .52 + (k % 2) * .1, .92); st3.rotation.set((k % 2 ? .1 : -.05), -a2 + Math.PI / 2 + (k % 3 - 1) * .2, 0); fireG.add(st3);
    }
    var ash = mesh(new THREE.CircleGeometry(.66, 24), M(0x231d19, {roughness: 1}), 0, .012, 0, false); ash.rotation.x = -Math.PI / 2; fireG.add(ash); // 12/15: add()는 부모를 돌려주므로 원판만 따로 눕힌다 (전엔 화덕 전체가 90도 서 있었음)
    var logFM = M(0x6b4a2c, {roughness: 1}), logFD = M(0x4f3520, {roughness: 1}), upV = new THREE.Vector3(0, 1, 0);
    for(k = 0; k < 9; k++){
      var la = k / 9 * Math.PI * 2 + .2, B = new THREE.Vector3(Math.cos(la) * .5, .03, Math.sin(la) * .5), Tt = new THREE.Vector3(Math.cos(la) * .07, 1.02, Math.sin(la) * .07);
      var dv = Tt.clone().sub(B), lgF = mesh(new THREE.CylinderGeometry(.05, .075, dv.length(), 7), k % 2 ? logFM : logFD, (B.x + Tt.x) / 2, (B.y + Tt.y) / 2, (B.z + Tt.z) / 2);
      lgF.quaternion.setFromUnitVectors(upV, dv.normalize()); fireG.add(lgF);
    }
    [[.0, .6], [1.3, .55], [2.4, .5]].forEach(function(c){ var lgx = mesh(new THREE.CylinderGeometry(.06, .06, c[1], 7), logFD, 0, .08, 0); lgx.rotation.set(0, c[0], Math.PI / 2, 'YXZ'); fireG.add(lgx); });
    var coal = mesh(new THREE.SphereGeometry(.34, 12, 8), M(0xff6a1a, {emissive: 0xff4a10, emissiveIntensity: 1.4, roughness: 1}), 0, .03, 0, false); coal.scale.y = .25; fireG.add(coal);
    var flameTex = canvasTex(64, 128, function(x, W, H){
      var g9 = x.createRadialGradient(W / 2, H * .72, 2, W / 2, H * .68, H * .62);
      g9.addColorStop(0, 'rgba(255,246,200,1)'); g9.addColorStop(.25, 'rgba(255,196,80,.95)'); g9.addColorStop(.55, 'rgba(255,110,30,.6)'); g9.addColorStop(1, 'rgba(200,40,10,0)');
      x.fillStyle = g9; x.beginPath(); x.moveTo(W / 2, 0); x.bezierCurveTo(W * .95, H * .45, W, H * .8, W / 2, H); x.bezierCurveTo(0, H * .8, W * .05, H * .45, W / 2, 0); x.fill();
    });
    var flames = [];
    for(k = 0; k < 8; k++){
      var fs3 = new THREE.Sprite(new THREE.SpriteMaterial({map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}));
      fs3.center.set(.5, 0); var big = k < 3; fs3.userData = {x: big ? (k - 1) * .12 : (Math.random() - .5) * .5, z: big ? 0 : (Math.random() - .5) * .5, h: big ? 1.35 + Math.random() * .25 : .65 + Math.random() * .3, w: big ? .66 : .36, ph: Math.random() * 9, sp: 7 + Math.random() * 6};
      fs3.position.set(fs3.userData.x, .06, fs3.userData.z); fireG.add(fs3); flames.push(fs3);
    }
    var sparks = dots(40, .07, 0xffb050, 1); sparks.material.blending = THREE.AdditiveBlending; var spT = [];
    for(k = 0; k < 40; k++) spT.push({t: Math.random(), x: (Math.random() - .5) * .4, z: (Math.random() - .5) * .4, w: Math.random() * 6, v: .6 + Math.random() * .8});
    fireG.add(sparks);
    var fireLight = new THREE.PointLight(0xffa050, 5, 12, 1.3); fireLight.position.set(0, 1.1, 0); fireG.add(fireLight);
    // 연기: 불에서 올라 지붕 연기 구멍으로 빠져나간다 (밖에서 보면 집에 불이 있는 걸 안다)
    var smoke = dots(26, .45, 0xd8d4cc, .3), smT = []; for(k = 0; k < 26; k++) smT.push(Math.random()); scene.add(smoke);
    // 장작더미(뒤 왼쪽 구석) · 찻잎 선반(뒤 오른쪽 구석)
    for(k = 0; k < 12; k++){ var wl = mesh(new THREE.CylinderGeometry(.12, .12, .9, 8), k % 2 ? logM : logL, cL + .7 + (k % 4) * .26, .42 + Math.floor(k / 4) * .22, cB + .55); wl.rotation.x = Math.PI / 2; scene.add(wl); }
    OBST2.push([cL + 1.1, cB + .6, .8]);
    var shelf = new THREE.Group(); shelf.position.set(cR - 1.1, .3, cB + .35); scene.add(shelf);
    [.5, 1.1, 1.7].forEach(function(y){ shelf.add(mesh(new THREE.BoxGeometry(1.3, .06, .4), woodD, 0, y, 0)); });
    [-.6, .6].forEach(function(x){ shelf.add(mesh(new THREE.BoxGeometry(.06, 1.8, .4), woodD, x, .9, 0)); });
    [[-.35, .65, 0x3e5b45], [0, .65, 0x8e5a3f], [.35, .65, 0x3e5b45], [-.2, 1.25, 0xf1ede3], [.25, 1.25, 0xb9cdb4]].forEach(function(j){ shelf.add(mesh(new THREE.CylinderGeometry(.09, .09, .22, 12), M(j[2], {roughness: .5}), j[0], j[1] + .11, 0)); });
    OBST2.push([cR - 1.1, cB + .4, .75]);
    // 벽: 문(앞 가운데)만 빼고 지나가지 못한다
    for(var wx2 = cL; wx2 <= cR + .01; wx2 += .45){ OBST2.push([wx2, cB, .38]); if(Math.abs(wx2 - CX) > DOOR + .1) OBST2.push([wx2, cF, .38]); }
    for(var wz2 = cB; wz2 <= cF + .01; wz2 += .45){ OBST2.push([cL, wz2, .38], [cR, wz2, .38]); }
    OBST2.push([FX, FZ, 1.05]);
    // 큰 마루에서 통나무집 문까지 디딤돌 · 집 둘레 소나무
    [[23.3, 1], [24.3, 2], [25.3, 3], [26.4, 4], [27.6, 4.9], [29, 5.3], [30.4, 5.2]].forEach(function(p){ var r2 = mesh(new THREE.SphereGeometry(.32, 8, 6), stoneM, p[0], .03, p[1]); r2.scale.y = .3; scene.add(r2); });
    pine(40.2, -5.8, 1.3); pine(40.6, 3.2, 1.1); pine(25.4, -5.8, 1);
    // 안에서 천장 높이 (카메라가 지붕을 뚫지 않게)
    function ceilAt(z){ var dz = Math.abs(z - CZ); return dz < CD / 2 ? WALL_H + RISE * (1 - dz / (CD / 2)) : WALL_H - .25; } // 앞벽 밖은 처마 밑 높이까지

    // 지금 어느 마루에 있는지
    var area = 'main';
    if(location.search.indexOf('dbg') >= 0) window.__seoli = {go: function(x, z){ pos.set(x, deckY(x, z), z); }, sit: function(){ sit(); }, near: function(){ return near; }, bag: function(){ return bag; }, push: function(){ net.push(true); }, st: function(){ return {x: pos.x, y: pos.y, z: pos.z, look: look, run: !!spr.userData.run, jy: jumpY, view: view, goTo: !!goTo, seated: seated, game: game && game.kind, basket: headBasket.visible, npc: npcOpen, peersVis: Object.keys(peers).map(function(k){ return peers[k].g.visible; }), map: sprMat.map === backTex ? 'back' : sprMat.map === runTex ? 'run' : sprMat.map === runLTex ? 'runL' : sprMat.map === bowlTex ? 'bowl' : sprMat.map === bowlLTex ? 'bowlL' : 'other', area: area, fire: !!fireOn, skin: skin, tt: bag.tt, cabinFront: cabinFront.visible, xm: xm, sm: sm, ball: ball && {r: ball.r, held: ball.held, x: ball.x, z: ball.z}, decos: Object.keys(decos), star: star.visible, near: nearSpot && nearSpot.kind, roll: !$('bgRoll').hidden && $('bgRoll').textContent, cam: [camPos.x, camPos.y, camPos.z], exit: !$('bgExit').hidden, how: $('bgHow') ? $('bgHow').className : null}; }, skin: function(){ return skin; }, gain: function(k){ gainX(k); }, rollDown: function(){ rollDown(); }, rollUp: function(){ rollUp(); }, face: function(x, z){ faceV.x = x; faceV.z = z; }, t: function(v){ time = v; }, ok: function(x, z, r){ return snowOk(x, z, r); }, obs: function(x, z){ return OBST.filter(function(o){ return Math.hypot(x - o[0], z - o[1]) < o[2] + .6; }); }};
    function inCabin(x, z){ return Math.abs(x - CX) < CW / 2 - .1 && Math.abs(z - CZ) < CD / 2 - .05; }
    function zoneOf(x, z){ return inCabin(x, z) ? 'cabin' : Math.hypot(x - SX, z - SZ) < 6.5 ? 'solo' : (Math.abs(x - BX) < 6 && Math.abs(z - BZ) < 5.5) ? 'big' : 'main'; }


    // 설이: 홈페이지에 있는 진짜 설이 그림을 3D 마루 위에 세운다 (항상 화면을 보는 종이 인형 방식)
    var heroImg = document.querySelector('.hero-art img.seoli');
    var healImg = [].slice.call(document.querySelectorAll('img[alt]')).filter(function(im){ return /^21 힐링/.test(im.alt); })[0];
    function tex(src, crop){
      var t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace;
      var im = new Image();
      im.onload = function(){
        if(crop){ var c = document.createElement('canvas'); c.width = crop[2]; c.height = crop[3]; c.getContext('2d').drawImage(im, crop[0], crop[1], crop[2], crop[3], 0, 0, crop[2], crop[3]); t.image = c; }
        else t.image = im;
        t.needsUpdate = true;
      };
      im.src = src; return t;
    }
    // 12/10 앉은 설이: 진솔/설이_차마시는_누끼.png (522×561, brew/img/seoli-sit.png). 그림이 없으면 예전 '21 힐링' 이모티콘
    var SIT_IMG = '@img/seoli-sit.png', TW = 1.5, TH = 1.61;
    var standTex = tex(heroImg.src), sitTex = SIT_IMG.indexOf('@img/') ? tex(SIT_IMG) : healImg ? tex(healImg.src, [0, 10, 142, 180]) : standTex;
    // 12/11 Shift로 달릴 때 그림 · 위(화면 안쪽)로 걸어갈 때 뒷모습. 그림이 없으면 서 있는 그림을 쓴다
    var runTex = RUN_IMG.indexOf('@img/') ? tex(RUN_IMG) : null, backTex = BACK_IMG.indexOf('@img/') ? tex(BACK_IMG) : null;
    var runLTex = RUN_L_IMG.indexOf('@img/') ? tex(RUN_L_IMG) : runTex;
    // 12/11(3차) 밥그릇 설이: 다른 사람에게 차를 3번 받으면 차 신선께 받는 모습. Z로 기본 모습과 바꾼다
    var bowlTex = BOWL_IMG.indexOf('@img/') ? tex(BOWL_IMG) : null, bowlLTex = BOWL_L_IMG.indexOf('@img/') ? tex(BOWL_L_IMG) : bowlTex;
    var SKIN_TEA = 3, skin = (function(){ try { return JSON.parse(localStorage.getItem('seoli.skin') || '{}') || {}; } catch(e){ return {}; } })();
    function saveSkin(){ try { localStorage.setItem('seoli.skin', JSON.stringify({has: skin.has ? 1 : 0, on: skin.on ? 1 : 0})); } catch(e){} }
    function bowlOn(){ return !!(skin.has && skin.on && bowlTex); }
    function aspect(t, def){ return t && t.image && t.image.width ? t.image.width / t.image.height : def; }
    var RUN_SPEED = 1.3; // 달리기는 걷기의 1.3배
    // 걷는 그림: 진짜 설이 그림에서 두 발을 오려 내 번갈아 들어 올린 8장 (모두가 같이 쓴다)
    var walkTex = [];
    function buildWalk(){
      var im = heroImg, W = im.naturalWidth, H = im.naturalHeight; if(!W) return;
      // 12/10 진솔/설이_인사_누끼.png (491×564) 기준: 두 발은 아래 28px, 왼발 x 128~212 · 오른발 x 268~348
      var sx = W / 491, sy = H / 564;
      var LF = [128 * sx, 536 * sy, 84 * sx, 28 * sy], RF = [268 * sx, 536 * sy, 80 * sx, 28 * sy], CUT = 546 * sy;
      var body = document.createElement('canvas'); body.width = W; body.height = H;
      var bx = body.getContext('2d'); bx.drawImage(im, 0, 0);
      bx.clearRect(LF[0], CUT, LF[2], H - CUT); bx.clearRect(RF[0], CUT, RF[2], H - CUT);
      for(var k = 0; k < 8; k++){
        var ph = k / 8 * Math.PI * 2, s = Math.sin(ph);
        var liftL = Math.max(0, s) * 17 * sy, liftR = Math.max(0, -s) * 17 * sy;
        var bob = Math.abs(Math.cos(ph)) * 5 * sy, tilt = s * .035;
        var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
        x.drawImage(im, LF[0], LF[1], LF[2], LF[3], LF[0] + s * 3 * sx, LF[1] - liftL, LF[2], LF[3]);
        x.drawImage(im, RF[0], RF[1], RF[2], RF[3], RF[0] + s * 3 * sx, RF[1] - liftR, RF[2], RF[3]);
        x.save(); x.translate(W / 2, CUT); x.rotate(tilt); x.translate(-W / 2, -CUT); x.drawImage(body, 0, -bob - 4 * sy); x.restore();
        var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; walkTex.push(t);
      }
    }
    if(heroImg.complete) buildWalk(); else heroImg.addEventListener('load', buildWalk);
    function walkFrame(time){ return walkTex.length ? walkTex[Math.floor(time * 11) % 8] : standTex; }
    var SW = 1.72, SH = 1.98; // 서 있는 설이 크기 (그림 비율 491:564)
    var seoli = new THREE.Group();
    var sprMat = new THREE.SpriteMaterial({map: standTex, transparent: true, alphaTest: .35});
    var spr = new THREE.Sprite(sprMat); spr.center.set(.5, .02); spr.scale.set(SW, SH, 1); seoli.add(spr);
    var blob = mesh(new THREE.CircleGeometry(.5, 24), new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: .22, depthWrite: false}), 0, .02, 0, false);
    blob.rotation.x = -Math.PI / 2; blob.scale.set(1, .6, 1); seoli.add(blob);
    function seoliPose(sitting){
      sprMat.map = sitting ? sitTex : standTex; sprMat.needsUpdate = true;
      if(sitting) spr.scale.set(TW, TH, 1); else spr.scale.set(SW, SH, 1);
    }
    seoli.position.set(0, .3, 4.2); scene.add(seoli);
    // 12/11 찻잎 받기 놀이: 머리에 이는 대바구니
    var HEAD_Y = 1.6, headBasket = new THREE.Group(); headBasket.position.set(0, HEAD_Y, .12); headBasket.rotation.x = .32; headBasket.scale.setScalar(1.3); headBasket.visible = false; seoli.add(headBasket);
    (function(){
      var bm = M(0xd9ae6a, {roughness: .9, side: THREE.DoubleSide, emissive: 0x3a2a10, emissiveIntensity: .35}), rim = M(0xa8783e, {roughness: .9});
      headBasket.add(mesh(new THREE.CylinderGeometry(.46, .3, .3, 20, 1, true), bm, 0, .15, 0, false));
      add(headBasket, mesh(new THREE.CircleGeometry(.3, 20), bm, 0, .005, 0, false)).rotation.x = -Math.PI / 2;
      add(headBasket, mesh(new THREE.TorusGeometry(.46, .03, 6, 24), rim, 0, .3, 0, false)).rotation.x = Math.PI / 2;
      for(var k = 0; k < 8; k++){ var a = k / 8 * Math.PI * 2; var st2 = mesh(new THREE.BoxGeometry(.02, .3, .02), rim, Math.cos(a) * .38, .15, Math.sin(a) * .38, false); st2.rotation.z = Math.cos(a) * .5; st2.rotation.x = -Math.sin(a) * .5; headBasket.add(st2); }
    })();
    var basketLeaves = [];

    // 움직이기
    var keys = {}, joy = {x: 0, y: 0}, pos = seoli.position, face = Math.PI, look = 'front';
    function deckY(x, z){ if(Math.hypot(x - CX, z - CZ) < PIT_R) return PIT_Y; return (Math.abs(x) < 5 && Math.abs(z) < 4) || Math.hypot(x - SX, z - SZ) < 2.45 || (Math.abs(x - BX) < 4.5 && Math.abs(z - BZ) < 3.5) || (Math.abs(x - CX) < CW / 2 && Math.abs(z - CZ) < CD / 2) ? .3 : 0; }
    var OBST = [[TABLE.x, TABLE.z, 1.15], [KET.x, KET.z, .45], [-4.6, -3.6, .35], [4.6, -3.6, .35], [-4.6, 3.6, .35], [4.6, 3.6, .35]].concat(OBST2, TREES);
    // 12/11 키보드와 마우스 둘 다: 모든 버튼은 누를 수 있고, E · Space · Enter = 첫 번째 버튼, 숫자 1~9 = 그 순서 버튼
    // NPC · 방석 · 놀이 자리 앞에서는 E 또는 Space로 말 걸기/앉기, 아무것도 없으면 Space = 점프, Shift = 달리기
    function actBtns(){
      var box = seated ? $('bgActs') : !$('bgGame').hidden ? $('bgGame') : null; if(!box) return [];
      return [].filter.call(box.querySelectorAll('button.bg-btn, a.bg-btn'), function(b){ return !b.disabled && b.id !== 'bgPourBtn' && b.offsetParent !== null; });
    }
    function pressNth(n){ var b = actBtns()[n - 1]; if(!b) return false; b.click(); return true; }
    function hotkeys(){
      actBtns().forEach(function(b, i){
        if(i > 8 || b.querySelector('kbd')) return;
        var k = document.createElement('kbd'); k.className = 'hk'; k.textContent = i ? String(i + 1) : 'E'; b.appendChild(k);
      });
    }
    var hkWatch = new MutationObserver(function(){ hkWatch.disconnect(); hotkeys(); hkWatch.observe($('bgActs'), {childList: true}); hkWatch.observe($('bgGame'), {childList: true, subtree: true}); });
    hkWatch.observe($('bgActs'), {childList: true}); hkWatch.observe($('bgGame'), {childList: true, subtree: true});
    // 마우스로 누른 버튼은 바로 포커스를 놓는다 (그래야 다음 Space가 그 버튼을 또 누르지 않고 점프가 된다)
    stage.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('button, a'); if(b && e.detail > 0) b.blur(); });
    addEventListener('keydown', function(e){
      if(!document.body.classList.contains('view-brew') || !ready) return;
      if(e.target.closest && e.target.closest('input, textarea, select')) return;
      var k = keyOf(e);
      // 키보드로 버튼에 옮겨 간 경우 Space · Enter는 그 버튼을 누른다 (브라우저 기본 동작)
      if((k === ' ' || k === 'enter') && e.target.closest && e.target.closest('button, a')) return;
      if(['arrowup','arrowdown','arrowleft','arrowright',' '].indexOf(k) > -1) e.preventDefault();
      keys[k] = true;
      if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].indexOf(k) > -1) goTo = null;
      if(k === 'escape' && game){ quitGame(); return; }
      // 불멍 중: 걷기 키 · Esc = 일어나기, E · Space는 아무 일도 안 한다
      if(fireOn && (k === 'escape' || ['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].indexOf(k) > -1)){ fireStop(); return; }
      if(fireOn && (k === 'e' || k === ' ' || k === 'enter')) return;
      if(k === 'h' && !e.repeat){ foldHow(); return; }
      if(e.repeat || (game && game.kind === 'pour')) return; // 따르기 놀이는 Space · Enter를 따로 쓴다
      sfx.wake();
      if(k === 'f'){ rollDown(); return; } // 12/14(4차) F를 누른 채 걸으면 눈 굴리기
      if(/^[1-9]$/.test(k)){ pressNth(+k); return; }
      if(k === 'e' || k === ' ' || k === 'enter'){
        if((seated || !$('bgGame').hidden) && pressNth(1)) return;
        if(!seated && !game && near > -1){ sit(); return; }
        if(!seated && !game && nearSpot){ startGame(nearSpot.kind); return; }
        if(k === ' ' && !seated) jump();
        return;
      }
      if(k === 'escape'){
        if(seated) standUp();
        else if(npcOpen){ closeNpc(); if(nearSpot) $('bgPlay').hidden = false; }
        else if(!game && !$('bgGame').hidden) $('bgGame').hidden = true;
        return;
      }
      if(k === 'p') takeShot();
      if(k === 'm') soundBtn();
      if(k === 'r') resetView();
      if(k === 't'){ emoOpen = !emoOpen; talkBar(); }
      if(k === 'c' && seated) doCheer();
      if(k === 'z') toggleSkin();
      if(k === 'b') bgmBtn();
      if(k === 'g') giftsBox();
    });
    addEventListener('keyup', function(e){ var k = keyOf(e); keys[k] = false; if(k === 'f' && !rollTog) rollUp(); });
    addEventListener('blur', function(){ keys = {}; });

    // 점프 (Space · 휴대폰은 점프 버튼)
    var jumpY = 0, jumpV = 0;
    function jump(){
      if(seated || fireOn || jumpY > .001 || (game && game.kind === 'pour')) return;
      jumpV = 4.8; sfx.jump(); send({t: 'jump', id: me.id});
    }
    $('bgJump').addEventListener('pointerdown', function(e){ e.preventDefault(); sfx.wake(); jump(); });

    // ── 카메라: 휠(두 손가락 벌리기) = 가까이/멀리 · 끌기 = 좌우상하로 돌리기 · R = 원래대로 ──
    // 클릭(살짝 누르기) = 그곳으로 걸어가기. NPC · 방석 · 놀이 자리를 누르면 걸어가서 바로 말 걸기/앉기/시작
    var view = {yaw: 0, pitch: 0, zoom: 1}, ptrs = {}, drag = null, pinch = 0, goTo = null;
    function rotY(x, z, a){ var c = Math.cos(a), s = Math.sin(a); return [x * c + z * s, -x * s + z * c]; }
    function resetView(){ view.yaw = 0; view.pitch = 0; view.zoom = 1; }
    function viewMoved(){ return Math.abs(view.yaw) > .02 || Math.abs(view.pitch) > .02 || Math.abs(view.zoom - 1) > .03; }
    canvas.addEventListener('wheel', function(e){
      if(!ready) return; e.preventDefault();
      view.zoom = Math.max(.4, Math.min(2.6, view.zoom * Math.exp((e.deltaMode ? e.deltaY * 33 : e.deltaY) * .0012)));
    }, {passive: false});
    canvas.addEventListener('pointerdown', function(e){
      if(!ready || (e.pointerType === 'mouse' && e.button !== 0)) return;
      sfx.wake(); canvas.focus({preventScroll: true});
      ptrs[e.pointerId] = {x: e.clientX, y: e.clientY}; canvas.setPointerCapture(e.pointerId);
      var ids = Object.keys(ptrs);
      if(ids.length === 1) drag = {id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false};
      else { drag = null; var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    canvas.addEventListener('pointermove', function(e){
      var p = ptrs[e.pointerId];
      if(!p){ if(e.pointerType === 'mouse') hover(e); return; }
      var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      var ids = Object.keys(ptrs);
      if(ids.length >= 2){
        var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if(pinch > 0) view.zoom = Math.max(.4, Math.min(2.6, view.zoom * pinch / Math.max(1, d))); pinch = d; return;
      }
      if(!drag || drag.id !== e.pointerId) return;
      if(!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6){ drag.moved = true; stage.classList.add('drag'); }
      if(drag.moved){ view.yaw -= dx * .0065; view.pitch = Math.max(-.55, Math.min(.95, view.pitch + dy * .005)); }
    });
    function ptrEnd(e){
      if(!ptrs[e.pointerId]) return;
      delete ptrs[e.pointerId]; pinch = 0; stage.classList.remove('drag');
      if(drag && drag.id === e.pointerId && !drag.moved && e.type === 'pointerup') clickAt(e.clientX, e.clientY);
      if(drag && drag.id === e.pointerId) drag = null;
    }
    canvas.addEventListener('pointerup', ptrEnd); canvas.addEventListener('pointercancel', ptrEnd);
    canvas.addEventListener('dblclick', function(){ if(goTo) goTo.run = true; });
    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorPl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.3), hitV = new THREE.Vector3();
    function pick(cx, cy){
      var r = canvas.getBoundingClientRect(); ndc.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ndc, camera);
      var objs = [], tag = [];
      Object.keys(NPCS).forEach(function(k){ if(NPCS[k].spr){ objs.push(NPCS[k].spr); tag.push({spot: SPOTS.filter(function(s){ return s.kind === k; })[0]}); } });
      SPOTS.forEach(function(s){ if(!s.npc && s.g && !s.off){ objs.push(s.g); tag.push({spot: s}); } });
      cushions.forEach(function(c, i){ if(c.visible){ objs.push(c); tag.push({seat: i}); } });
      var hits = ray.intersectObjects(objs, true);
      if(hits.length){
        var o = hits[0].object;
        for(var i = 0; i < objs.length; i++){ var q = o; while(q){ if(q === objs[i]) return tag[i]; q = q.parent; } }
      }
      if(ray.ray.intersectPlane(floorPl, hitV)) return {x: hitV.x, z: hitV.z};
      return null;
    }
    var hoverT = 0;
    function hover(e){
      var now = performance.now(); if(now - hoverT < 90 || seated || game) return; hoverT = now;
      var t = pick(e.clientX, e.clientY); stage.classList.toggle('hot', !!(t && (t.spot || t.seat != null)));
    }
    function clickAt(cx, cy){
      if(fireOn){ var t0 = pick(cx, cy); if(t0 && t0.spot && t0.spot.kind === 'fire') return; fireStop(); } // 불멍 중에 다른 곳을 누르면 일어나 그리로 간다
      if(seated || (game && game.kind === 'pour')) return;
      var t = pick(cx, cy); if(!t) return;
      if(game){ if(t.x != null) goTo = {x: t.x, z: pos.z}; return; } // 찻잎 받기: 누른 쪽으로 옆걸음
      if(t.seat != null){
        if(near === t.seat){ sit(); return; }
        var s = SEATS[t.seat]; goTo = {x: s[0], z: s[1], seat: t.seat};
      } else if(t.spot){
        if(nearSpot === t.spot){ startGame(t.spot.kind); return; }
        if(t.spot.ring){ var ra2 = Math.atan2(pos.z - t.spot.z, pos.x - t.spot.x), rr2 = (t.spot.r + t.spot.r0) / 2; goTo = {x: t.spot.x + Math.cos(ra2) * rr2, z: t.spot.z + Math.sin(ra2) * rr2, spot: t.spot}; }
        else goTo = {x: t.spot.x, z: t.spot.z + (t.spot.npc ? 1.1 : t.spot.front || 0), spot: t.spot};
      } else goTo = {x: t.x, z: t.z};
      goTo.t = 0; goTo.best = 1e9; marker(goTo.x, goTo.z);
    }
    var mark = mesh(new THREE.RingGeometry(.18, .26, 28), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0, depthWrite: false}), 0, 0, 0, false);
    mark.rotation.x = -Math.PI / 2; scene.add(mark); var markT = 0;
    function marker(x, z){ mark.position.set(x, deckY(x, z) + .03, z); markT = 1; }
    var joyEl = $('bgJoy'), knob = joyEl.querySelector('i'), joyId = null;
    function joyMove(e){
      var r = joyEl.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), m = Math.hypot(dx, dy), R = r.width / 2 - 10;
      if(m > R){ dx = dx / m * R; dy = dy / m * R; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; joy.x = dx / R; joy.y = dy / R;
    }
    joyEl.addEventListener('pointerdown', function(e){ joyId = e.pointerId; joyEl.setPointerCapture(joyId); joyMove(e); });
    joyEl.addEventListener('pointermove', function(e){ if(e.pointerId === joyId) joyMove(e); });
    ['pointerup', 'pointercancel'].forEach(function(t){ joyEl.addEventListener(t, function(){ joyId = null; joy.x = joy.y = 0; knob.style.transform = ''; }); });
    var touch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0;

    // 말풍선
    var sayT = 0;
    function say(html, sec){ var el = $('bgSay'); el.innerHTML = html; el.hidden = false; sayT = sec || 0; }

    // ── 12/11 효과음: 파일 없이 브라우저(Web Audio)로 만든다. 물 끓는 소리 · 따르는 소리 · 찻잎 · 종 · 점프 · 찰칵. M 키로 끄고 켠다 ──
    var sfx = (function(){
      var ac = null, out = null, nb = null, on = true, boil = null;
      try { on = localStorage.getItem('seoli.sound') !== '0'; } catch(e){}
      function ctx(){
        if(!ac){ var A = window.AudioContext || window.webkitAudioContext; if(!A) return null; try { ac = new A(); } catch(e){ return null; } out = ac.createGain(); out.gain.value = on ? .9 : 0; out.connect(ac.destination); }
        if(ac.state === 'suspended') ac.resume(); return ac;
      }
      function noiseBuf(){ if(!nb){ nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); var d = nb.getChannelData(0); for(var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return nb; }
      function noise(o){ // {dur, type, f0, f1, q, vol, at, wob}
        var c = ctx(); if(!c || !on) return; var t = c.currentTime + (o.at || 0), dur = o.dur;
        var src = c.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
        var f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f0, t); f.frequency.exponentialRampToValueAtTime(o.f1 || o.f0, t + dur);
        var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.vol, t + Math.min(.08, dur / 4)); g.gain.setValueAtTime(o.vol, t + dur * .7); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
        src.connect(f); f.connect(g); g.connect(out);
        if(o.wob){ var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = o.wob; lg.gain.value = o.vol * .5; lfo.connect(lg); lg.connect(g.gain); lfo.start(t); lfo.stop(t + dur); }
        src.start(t, Math.random()); src.stop(t + dur + .05);
      }
      function tone(f0, f1, dur, vol, type, at){
        var c = ctx(); if(!c || !on) return; var t = c.currentTime + (at || 0);
        var o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine';
        o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
        o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .02);
      }
      // ── 12/11(3차) 배경음악: 파일 없이 만든 느긋한 마을 노래 (설이네 마루용으로 새로 지은 가락). 마림바 같은 가락 · 전자피아노 · 베이스 · 셰이커 ──
      var bgmOn = true, bgmG = null, bar = 0, nextBar = 0, BPM = 84, SPB = 60 / BPM, duck = 1;
      try { bgmOn = localStorage.getItem('seoli.bgm') !== '0'; } catch(e){}
      var CHORD = [[53, 57, 60, 64], [50, 53, 57, 60], [55, 58, 62, 65], [48, 52, 55, 58], [57, 60, 64, 67], [50, 53, 57, 60], [55, 58, 62, 65], [53, 57, 60, 64]];
      var BASS = [41, 38, 43, 36, 45, 38, 43, 41];
      var MEL = [
        [[0, 69, .5], [.5, 72, .5], [1, 76, 1], [2, 74, .5], [2.5, 72, .5], [3, 69, 1]],
        [[0, 65, .5], [.5, 69, .5], [1, 74, 1.5], [2.5, 72, .5], [3, 69, 1]],
        [[0, 70, .5], [.5, 74, .5], [1, 77, 1], [2, 76, .5], [2.5, 74, .5], [3, 70, .5], [3.5, 69, .5]],
        [[0, 67, 1], [1, 70, .5], [1.5, 72, .5], [2, 76, 2]],
        [[0, 76, .5], [.5, 72, .5], [1, 69, 1], [2, 67, .5], [2.5, 69, .5], [3, 72, 1]],
        [[0, 74, 1.5], [1.5, 77, .5], [2, 76, .5], [2.5, 74, .5], [3, 72, 1]],
        [[0, 70, .5], [.5, 69, .5], [1, 67, 1], [2, 64, .5], [2.5, 67, .5], [3, 70, 1]],
        [[0, 69, 1], [1, 67, .5], [1.5, 65, 2.5]]
      ];
      function hz(m){ return 440 * Math.pow(2, (m - 69) / 12); }
      function sw(b){ var f = b % 1; return (Math.floor(b) + (Math.abs(f - .5) < .01 ? .6 : f)) * SPB; } // 살짝 통통 튀는 리듬(스윙)
      function voice(t, f, dur, vol, type, partial, pv, lp){
        var o = ac.createOscillator(), g2 = ac.createGain(), end = t + dur; o.type = type; o.frequency.value = f;
        g2.gain.setValueAtTime(.0001, t); g2.gain.exponentialRampToValueAtTime(vol, t + .012); g2.gain.exponentialRampToValueAtTime(.0001, end);
        var last = g2; if(lp){ var fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; g2.connect(fl); last = fl; }
        o.connect(g2); last.connect(bgmG); o.start(t); o.stop(end + .05);
        if(partial){ var o2 = ac.createOscillator(), g3 = ac.createGain(); o2.frequency.value = f * partial; g3.gain.setValueAtTime(.0001, t); g3.gain.exponentialRampToValueAtTime(vol * pv, t + .006); g3.gain.exponentialRampToValueAtTime(.0001, t + Math.min(dur, .35)); o2.connect(g3); g3.connect(bgmG); o2.start(t); o2.stop(t + dur + .05); }
      }
      function shaker(t, vol){
        var src = ac.createBufferSource(); src.buffer = noiseBuf(); var f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6500;
        var g2 = ac.createGain(); g2.gain.setValueAtTime(.0001, t); g2.gain.exponentialRampToValueAtTime(vol, t + .008); g2.gain.exponentialRampToValueAtTime(.0001, t + .07);
        src.connect(f); f.connect(g2); g2.connect(bgmG); src.start(t, Math.random()); src.stop(t + .1);
      }
      function playBar(i, t){
        var b = i % 8, second = i >= 8, ch = CHORD[b];
        // 가락: 첫 바퀴는 마림바, 둘째 바퀴는 한 옥타브 위 종소리로 성기게
        MEL[b].forEach(function(n){
          if(second && n[0] % 1) return;
          if(second) voice(t + sw(n[0]), hz(n[1] + 12), 1.4, .045, 'sine', 2.76, .3);
          else voice(t + sw(n[0]), hz(n[1]), Math.min(.9, n[2] * SPB + .2), .09, 'triangle', 4, .12, 2600);
        });
        // 전자피아노: 2 · 4박에 짧게 통통
        var ch2 = b === 6 ? CHORD[3] : ch; // 일곱째 마디는 3박에서 C7로 넘어간다
        ch.forEach(function(m){ voice(t + SPB, hz(m), .32, .022, 'sine', 2, .25); });
        ch2.forEach(function(m){ voice(t + 3 * SPB, hz(m), .32, .022, 'sine', 2, .25); voice(t + sw(2.5), hz(m), .22, .014, 'sine'); });
        // 베이스: 1박 뿌리음, 3박 다섯째 음
        voice(t, hz(BASS[b]), SPB * .9, .11, 'triangle', 0, 0, 500);
        voice(t + 2 * SPB, hz(b === 6 ? 36 : BASS[b] + 7), SPB * .9, .09, 'triangle', 0, 0, 500);
        for(var e = 0; e < 8; e++) shaker(t + sw(e / 2), e % 2 ? .02 : .011);
      }
      function bgmTick(want){
        var c = ac; if(!c || c.state !== 'running') return;
        if(!bgmG){ bgmG = c.createGain(); bgmG.gain.value = .0001; bgmG.connect(out); }
        var target = on && bgmOn && want > 0 ? .9 * want : .0001;
        bgmG.gain.setTargetAtTime(target, c.currentTime, .6);
        if(target < .001){ nextBar = 0; return; }
        if(nextBar < c.currentTime) nextBar = c.currentTime + .15;
        while(nextBar < c.currentTime + .5){ playBar(bar, nextBar); bar = (bar + 1) % 16; nextBar += 4 * SPB; }
      }
      // ── 모닥불: 낮게 우는 불 소리 + 타닥타닥 튀는 소리 (lv: 0~1, 가까울수록 크다) ──
      var fire = null;
      function crack(vol){
        var t = ac.currentTime + Math.random() * .02, src = ac.createBufferSource(); src.buffer = noiseBuf();
        var f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1200 + Math.random() * 3800; f.Q.value = .8 + Math.random() * 2;
        var g2 = ac.createGain(), d = .008 + Math.random() * .035; g2.gain.setValueAtTime(.0001, t); g2.gain.exponentialRampToValueAtTime(vol, t + .002); g2.gain.exponentialRampToValueAtTime(.0001, t + d);
        src.connect(f); f.connect(g2); g2.connect(out); src.start(t, Math.random() * 1.5); src.stop(t + d + .02);
      }
      function fireStop(){ if(!fire) return; try { fire.g.gain.setTargetAtTime(.0001, ac.currentTime, .3); fire.src.stop(ac.currentTime + 1.5); } catch(e){} fire = null; }
      function boilStop(){ if(!boil) return; try { boil.g.gain.setTargetAtTime(.0001, ac.currentTime, .2); boil.src.stop(ac.currentTime + 1); } catch(e){} boil = null; }
      return {
        wake: function(){ ctx(); },
        on: function(){ return on; },
        toggle: function(){ on = !on; try { localStorage.setItem('seoli.sound', on ? '1' : '0'); } catch(e){} if(ctx()) out.gain.value = on ? .9 : 0; if(!on) boilStop(); },
        // 물 끓이기: 낮게 웅웅대는 소리가 점점 커지고, 보글보글 방울 소리가 점점 잦아진다 (r: 0~1)
        boil: function(r, dt){
          var c = ctx(); if(!c || !on) return;
          if(!boil){
            var src = c.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
            var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380; var g = c.createGain(); g.gain.value = .0001;
            src.connect(f); f.connect(g); g.connect(out); src.start(); boil = {src: src, f: f, g: g};
          }
          boil.g.gain.setTargetAtTime(.025 + r * .11, c.currentTime, .3); boil.f.frequency.setTargetAtTime(300 + r * 500, c.currentTime, .3);
          if(Math.random() < dt * (1 + r * r * 26)){ var p = 260 + Math.random() * 520 * (.5 + r); tone(p, p * (1.6 + Math.random()), .05 + Math.random() * .05, .035 + r * .07); }
        },
        boilStop: boilStop,
        bgm: function(want){ bgmTick(want); },
        bgmOn: function(){ return bgmOn; },
        bgmToggle: function(){ bgmOn = !bgmOn; try { localStorage.setItem('seoli.bgm', bgmOn ? '1' : '0'); } catch(e){} ctx(); },
        fire: function(lv, dt){
          var c = ctx(); if(!c || !on || lv <= .01){ fireStop(); return; }
          if(!fire){
            var src = c.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
            var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; var g2 = c.createGain(); g2.gain.value = .0001;
            src.connect(f); f.connect(g2); g2.connect(out); src.start(); fire = {src: src, g: g2};
          }
          fire.g.gain.setTargetAtTime(.05 * lv * (.8 + Math.random() * .4), c.currentTime, .15);
          if(Math.random() < dt * (3 + lv * 9)) crack((.05 + Math.random() * .16) * lv);
          if(Math.random() < dt * .25 * lv){ crack(.28 * lv); setTimeout(function(){ if(fire) crack(.12 * lv); }, 60); } // 가끔 크게 '탁'
        },
        fireStop: fireStop,
        pour: function(dur, hi){ noise({dur: dur || 1.2, type: 'bandpass', f0: hi ? 1500 : 1000, f1: hi ? 2300 : 1600, q: 2.2, vol: .22, wob: 13}); noise({dur: dur || 1.2, type: 'lowpass', f0: 500, f1: 700, vol: .05}); },
        leaf: function(){ for(var i = 0; i < 4; i++) noise({dur: .09, type: 'highpass', f0: 3500, q: .7, vol: .08, at: i * .09 + Math.random() * .04}); },
        ding: function(k){ k = k || 1; tone(1318 * k, 1310 * k, 1.4, .16); tone(2637 * k, 2630 * k, .8, .05); },
        sip: function(){ noise({dur: .45, type: 'bandpass', f0: 2600, f1: 900, q: 3, vol: .12}); noise({dur: .35, type: 'bandpass', f0: 2200, f1: 800, q: 3, vol: .09, at: .5}); },
        jump: function(){ tone(330, 660, .16, .07, 'triangle'); },
        land: function(){ noise({dur: .08, type: 'lowpass', f0: 400, vol: .06}); },
        step: function(){ noise({dur: .05, type: 'lowpass', f0: 650, vol: .025}); },
        shutter: function(){ noise({dur: .05, type: 'highpass', f0: 2000, vol: .25}); noise({dur: .06, type: 'highpass', f0: 1500, vol: .2, at: .09}); },
        leafGot: function(gold){ tone(gold ? 988 : 784, gold ? 1976 : 1175, .12, .07, 'triangle'); },
        bump: function(){ tone(220, 110, .2, .08, 'square'); }
      };
    })();

    // ── 찻잎 주머니: 차 신선에게 하루 5번 받는다. 차 우리기 · 등산객 데려오기(오목눈이)에 쓴다 ──
    // have: 가진 찻잎(날을 넘겨도 남는다) · got: 오늘 받은 횟수 · tea: 오늘 다른 사람에게 받은 차 · omok: 오목눈이에게 이미 건넨 찻잎 · tt: 지금까지 받은 차 (날을 넘겨도 남는다, 3잔이면 새 모습)
    var LEAF_DAY = 5;
    function dayKey(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
    var bag = (function(){
      var b = {}; try { b = JSON.parse(localStorage.getItem('seoli.bag') || '{}') || {}; } catch(e){}
      var o = {d: b.d, got: b.got | 0, have: Math.max(0, b.have | 0), tea: b.tea | 0, omok: b.omok | 0, tt: Math.max(b.tt | 0, b.tea | 0)};
      if(o.d !== dayKey()){ o.d = dayKey(); o.got = 0; o.tea = 0; }
      return o;
    })();
    function saveBag(){ try { localStorage.setItem('seoli.bag', JSON.stringify(bag)); } catch(e){} }
    // ── 12/14(4차) 겨울 선물: 눈사람 장식 4가지 + 트리 장식 4가지. 조건마다 한 번 받는다 (이 기기에 남는다) ──
    // 앞 넷(0~3)은 눈사람, 뒤 넷(4~7)은 트리. got: 받은 것(8비트) · tree: 트리에 단 것(4비트)
    var XM = [
      {k: 'branch', name: '나뭇가지', to: '눈사람', how: '찻잎 받기 놀이 한 판 하기'},
      {k: 'button', name: '단추', to: '눈사람', how: '다른 사람에게 차 한 잔 건네기'},
      {k: 'hat', name: '모자', to: '눈사람', how: '차 신선께 찻잎 받기'},
      {k: 'carrot', name: '당근', to: '눈사람', how: '마루에 5분 머물기'},
      {k: 'cane', name: '지팡이 사탕', to: '트리', how: '다른 사람에게 차 한 잔 받기'},
      {k: 'star', name: '별', to: '트리', how: '오목눈이에게 찻잎 건네기'},
      {k: 'ball', name: '방울', to: '트리', how: '따르기 놀이 한 판 하기'},
      {k: 'bulb', name: '전구', to: '트리', how: '통나무집 모닥불 앞에서 20초 불멍'}
    ];
    function xmIdx(k){ for(var i = 0; i < XM.length; i++) if(XM[i].k === k) return i; return -1; }
    var xm = (function(){ var o = {}; try { o = JSON.parse(localStorage.getItem('seoli.xmas') || '{}') || {}; } catch(e){} return {got: (o.got | 0) & 255, tree: (o.tree | 0) & 15}; })();
    function saveXm(){ try { localStorage.setItem('seoli.xmas', JSON.stringify(xm)); } catch(e){} }
    function hasX(k){ return !!(xm.got & (1 << xmIdx(k))); }
    function xmCount(){ var n = 0; for(var i = 0; i < 8; i++) if(xm.got & (1 << i)) n++; return n; }
    // 내 눈사람 (한 사람에 하나): x · z · t(쌓은 층 0~3) · acc(단 장식 4비트) · name · placed(땅에 놓였는지. false면 회수해서 들고 있음)
    var SM_R = [.55, .4, .28], SM_TIER = ['아래', '가운데', '머리'];
    var sm = (function(){ var o = {}; try { o = JSON.parse(localStorage.getItem('seoli.snowman') || '{}') || {}; } catch(e){} var t = Math.max(0, Math.min(3, o.t | 0)); return {x: +o.x || 0, z: +o.z || 0, t: t, acc: (o.acc | 0) & 15, name: String(o.name || '').slice(0, 8), placed: t > 0 && o.placed !== false}; })();
    function saveSm(){ try { localStorage.setItem('seoli.snowman', JSON.stringify(sm)); } catch(e){} }
    var ball = null; // 지금 굴리는(또는 굴리다 둔) 눈덩이 {x, z, r, held, m}
    function bagCheck(){ if(bag.d !== dayKey()){ bag.d = dayKey(); bag.got = 0; bag.tea = 0; saveBag(); bagHud(); teaBadge(myBadge, 0); } }
    function bagHud(){ var el = $('bgLeaf'); if(el){ el.textContent = '찻잎 ' + bag.have + '장 · 오늘 받은 찻잎 ' + bag.got + '/' + LEAF_DAY; el.hidden = false; } }

    // 앉기 · 차 우리기 (6단계, 점수 없이 차례대로. 물 끓이기 30초 · 우리기 10초는 시간이 지나야 넘어간다)
    var seated = false, near = -1, mySeat = -1, ready = false, step = null, st = {};
    $('bgSit').addEventListener('click', function(){ sit(); });
    $('bgUp').addEventListener('click', standUp);
    function sit(){
      if(near < 0 || taken(near)) return;
      mySeat = near; seated = true; $('bgSit').hidden = true; $('bgSay').hidden = true; sayT = 0; joyEl.hidden = true; $('bgPanel').hidden = false;
      closeNpc();
      pos.set(SEATS[mySeat][0], .3, SEATS[mySeat][1]); placeSet(mySeat); seoliPose(true); net.push(true); talkBar();
      T('brew-sit', '우려요: 찻상에 앉음');
      resetTea(); go('boil');
    }
    function standUp(){
      // 찻잎을 넣고 아직 따르지 않았으면 찻잎을 돌려준다
      if(st.leafIn && !st.poured){ bag.have++; saveBag(); bagHud(); }
      sfx.boilStop(); goTo = null;
      seated = false; step = null; st.wait = null; $('bgPanel').hidden = true; joyEl.hidden = !touch;
      var sx = SEATS[mySeat] || SEATS[0], away = Math.hypot(sx[0] - sx[2], sx[1] - sx[3]) || 1; pos.set(sx[0] + (sx[0] - sx[2]) / away * .9, .3, sx[1] + (sx[1] - sx[3]) / away * .9); mySeat = -1; placeSet(-1); seoliPose(false); net.push(true); talkBar(); say('언제든 다시 앉으면 돼라요.', 3);
    }
    function resetTea(){
      st = {wait: null, leafIn: false, poured: false, sip: 0};
      sukWater.visible = false; potTea.visible = false; cups.forEach(function(c){ c.fill = 0; c.tea.visible = false; });
      potTea.material.color.copy(teaPale);
      leaves.forEach(function(l){ setI.remove(l); }); leaves = [];
    }
    var meter = $('bgMeter'), fill = $('bgFill'), needle = $('bgNeedle'), zone = $('bgZone'), acts = $('bgActs');
    var teaPale = new THREE.Color(0xeeeacb), teaGood = new THREE.Color(0xc8c76a);
    function setMeter(show){ meter.hidden = !show; zone.hidden = true; needle.style.display = 'none'; fill.style.width = '0'; }
    function btn(label, fn, cls){ var b = document.createElement('button'); b.type = 'button'; b.className = 'bg-btn' + (cls ? ' ' + cls : ''); b.textContent = label; b.addEventListener('click', fn); acts.appendChild(b); return b; }
    var STEPS = {boil: '물 끓이기', cool: '물 식히기', leaf: '찻잎 넣기', steep: '우리기', pour: '따르기', done: '마시기 · 건네기'};
    var ORDER = ['boil', 'cool', 'leaf', 'steep', 'pour', 'done'];
    var BOIL_SEC = 30, STEEP_SEC = 10;
    function stepLabel(extra){ $('bgStep').textContent = (ORDER.indexOf(step) + 1) + ' / 6 · ' + STEPS[step] + (extra || ''); }
    // 시간이 지나야 넘어가는 단계: 막대가 차오르고 남은 초를 보여 준다 (tick에서 확인)
    function wait(sec, next){ st.wait = {t0: performance.now(), sec: sec, next: next}; setMeter(true); stepLabel(' · ' + sec + '초'); }
    function go(s){
      step = s; st.wait = null; sfx.boilStop(); acts.innerHTML = ''; setMeter(false); stepLabel();
      var tip = $('bgTip');
      if(s === 'boil'){
        if(bag.have < 1){
          tip.innerHTML = '설이: 찻잎이 없네요. 왼쪽 대숲 정자에 계신 <b>차 신선</b> 스승님께 찻잎을 받아 와요.';
          btn('일어나서 찻잎 받으러 가기', standUp); return;
        }
        tip.innerHTML = '설이: 화로에 물부터 올려요. 물이 끓으려면 <b>30초</b> 걸려요.';
        btn('물 올리기', function(){
          acts.innerHTML = ''; tip.innerHTML = '설이: 물 끓는 소리 들어 봐요. 잠깐 숨 돌리랑께요.';
          wait(BOIL_SEC, function(){ say('설이: 펄펄 끓었어요.', 1.6); sfx.ding(1); go('cool'); });
        });
      }
      if(s === 'cool'){
        tip.innerHTML = '설이: 끓은 물을 <b>숙우</b>에 옮겨 살짝 식혀요.';
        btn('숙우에 옮기기', function(){ sukWater.visible = true; sfx.pour(1.1); go('leaf'); });
      }
      if(s === 'leaf'){
        tip.innerHTML = '설이: 다관에 스승님 찻잎을 넣어요. 찻잎 <b>1장</b>을 써요. (가진 찻잎 ' + bag.have + '장)';
        btn('찻잎 넣기', function(){
          if(bag.have < 1){ say('설이: 찻잎이 다 떨어졌어요.', 2); return; }
          bag.have--; saveBag(); bagHud(); st.leafIn = true; dropLeaves(); sfx.leaf(); acts.innerHTML = '';
          setTimeout(function(){ if(step === 'leaf') go('steep'); }, 700);
        });
      }
      if(s === 'steep'){
        tip.innerHTML = '설이: 식힌 물을 다관에 부었어요. <b>10초</b>만 우려요.';
        sukWater.visible = false; potTea.visible = true; sfx.pour(1);
        wait(STEEP_SEC, function(){ say('설이: 빛깔 곱다잉. 잘 우러났어요.', 2); sfx.ding(1.5); go('pour'); });
      }
      if(s === 'pour'){
        tip.innerHTML = '설이: 찻잔에 따라요.';
        btn('찻잔에 따르기', function(){
          st.poured = true; cups.forEach(function(c){ c.fill = 1; c.tea.visible = true; }); sfx.pour(1.3, true); acts.innerHTML = '';
          setTimeout(function(){ if(step === 'pour') go('done'); }, 500);
        });
      }
      if(s === 'done') doneStep();
    }
    function doneStep(){
      acts.innerHTML = '';
      $('bgTip').innerHTML = '설이: 한 잔 다 우렸어요. 내가 마셔도 되고, 마루에 있는 사람한테 <b>건네도</b> 돼요.';
      btn('내가 마시기', function(){
        st.sip = 1.6; sfx.sip(); T('brew-done', '우려요: 한 잔 마심', true);
        say('설이: 후— 이제 좀 쉬어 가요.', 3); afterTea('내가 마신 한 잔', '따뜻할 때 한 모금. 오늘도 수고했어요.');
      });
      btn('다른 사람에게 주기', giveList, 'ghost');
    }
    function giveList(){
      acts.innerHTML = ''; var ids = Object.keys(peers);
      if(!ids.length){
        $('bgTip').innerHTML = '설이: 지금 마루에 다른 사람이 없네요. 누가 들어오면 다시 눌러 봐요.';
        btn('다시 보기', giveList, 'ghost'); btn('뒤로', doneStep, 'ghost'); return;
      }
      $('bgTip').innerHTML = '설이: 누구한테 건넬까요?';
      ids.slice(0, 8).forEach(function(id){ var p = peers[id]; btn(nameOf(p.nm, p.n) + (p.tg ? ' · 🍵' + p.tg : ''), function(){ giveTea(id); }, 'ghost'); });
      btn('뒤로', doneStep, 'ghost');
    }
    function giveTea(id){
      var p = peers[id]; if(!p){ giveList(); return; }
      send({t: 'gift', id: me.id, to: id}); sfx.ding(1.5); T('brew-gift', '우려요: 차 건넴', true);
      bubble(myBubble, CHEER);
      var who = nameOf(p.nm, p.n);
      say('설이: ' + who + ' 님께 차 한 잔 건넸어요.', 3); afterTea(who + ' 님께 건넨 한 잔', '마음까지 따뜻하게 닿았을 거예요.');
      gainX('button');
    }
    function afterTea(title, note){
      cups.forEach(function(c){ c.fill = 0; c.tea.visible = false; });
      acts.innerHTML = ''; $('bgTip').innerHTML = '설이: 찻잎이 있으면 또 우릴 수 있어요. (가진 찻잎 ' + bag.have + '장)';
      var p = document.createElement('p'); p.className = 'bg-result';
      var b = document.createElement('b'); b.textContent = title; p.appendChild(b); p.appendChild(document.createTextNode(note)); acts.appendChild(p);
      btn('한 번 더 우리기', function(){ resetTea(); go('boil'); }, 'ghost');
      var a1 = document.createElement('a'); a1.className = 'bg-btn'; a1.href = '#walk'; a1.textContent = '진짜 춘설차 마시러 가기'; acts.appendChild(a1);
      var a2 = document.createElement('a'); a2.className = 'bg-btn ghost'; a2.href = '#shop'; a2.textContent = '집에서 한 잔'; acts.appendChild(a2);
    }
    function dropLeaves(){
      for(var n = 0; n < 7; n++){
        var l = mesh(new THREE.SphereGeometry(.025, 6, 4), leafM, pot.position.x + (Math.random() - .5) * .1, TOP + .5 + Math.random() * .2, pot.position.z + (Math.random() - .5) * .1, false);
        l.scale.set(1, .4, 1.8); l.userData.v = 0; setI.add(l); leaves.push(l);
      }
    }
    // 차 단계 시간 흐름 (tick에서 부른다)
    function teaTick(dt){
      if(!st.wait) return 0;
      var el = (performance.now() - st.wait.t0) / 1000, r = Math.min(1, el / st.wait.sec);
      if(step === 'boil') sfx.boil(r, dt);
      fill.style.width = r * 100 + '%'; stepLabel(' · ' + Math.max(0, Math.ceil(st.wait.sec - el)) + '초');
      if(step === 'steep') potTea.material.color.copy(teaPale).lerp(teaGood, r);
      if(r >= 1){ var nx = st.wait.next; st.wait = null; nx(); return 1; }
      return r;
    }

    // ── 같이 접속 (랜선 티타임) ──────────────────────────────
    // 위치 · 앉은 자리 · 설이 이모티콘 번호만 주고받는다. 이름은 '설이 숫자'로 자동, 글은 보내지 않는다.
    // 기기 기본 이모지 (아이폰 · 맥에선 애플 모양, 윈도우 · 안드로이드에선 그 기기 모양으로 보인다)
    var EMO_G = [
      ['표정', '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 😎 🤩 🥳 😏 😮 😯 😲 😳 🥺 😢 😭 😤 😠 😱 😴 🤔 🤗 🤭 🤫 😶 🙄 😬 😪 😵 🤧'],
      ['손짓', '👋 👍 👎 👏 🙌 🙏 🤝 ✌️ 🤞 👌 🤙 💪 🙇 🙆 🙅 🤷'],
      ['마음', '❤️ 🧡 💛 💚 💙 💜 💕 💖 ✨ 💤 💬 💯'],
      ['차 · 먹을 것', '🍵 ☕ 🍡 🍘 🍙 🍰 🍪 🍊 🍎 🍓 🍯 🥛 🍶'],
      ['자연', '🌸 🌿 🍃 🍂 🍁 🌱 🌲 ⛰️ 🌙 ⭐ ☀️ 🌧️ ❄️ ⛄ 🐿️ 🐱 🐾'],
      ['그 밖에', '🎉 🎁 📸 🎵 🔥 ✅ ❓ ❗ ✉️']
    ];
    var EMO = [], EMO_AT = [];
    EMO_G.forEach(function(gp){ EMO_AT.push(EMO.length); gp[1].split(' ').forEach(function(e){ EMO.push(e); }); });
    var CHEER = EMO.indexOf('🍵');
    var emoTex = {};
    function emoT(i){
      if(emoTex[i]) return emoTex[i];
      var c = document.createElement('canvas'); c.width = c.height = 160; var x = c.getContext('2d');
      x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.arc(80, 74, 66, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.moveTo(66, 134); x.lineTo(80, 158); x.lineTo(94, 134); x.fill();
      x.font = '84px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(EMO[i], 80, 80);
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (emoTex[i] = t);
    }
    function emoBubble(){
      var s = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthTest: false}));
      s.renderOrder = 11; s.center.set(.5, 0); s.scale.set(.75, .75, 1); s.visible = false; return {s: s, t: 0};
    }
    // 이름: 한글 · 영문 · 숫자 · 띄어쓰기만, 8자까지, 거친 말은 막는다. 받는 쪽도 똑같이 거른다.
    var BAD = /시발|씨발|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|개새|좆|존나|지랄|썅|느금|니애미|애미|애비|섹스|보지|자지|fuck|shit|sex|bitch/i;
    function cleanName(v){
      v = String(v || '').replace(/[^0-9A-Za-z가-힣ㄱ-ㅎ ]/g, '').replace(/\s+/g, ' ').trim().slice(0, 8);
      if(!v || BAD.test(v.replace(/\s/g, ''))) return '';
      return v;
    }
    var me = {id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4), n: 1 + Math.floor(Math.random() * 99)};
    me.nm = cleanName($('bgName').value);
    try { localStorage.setItem('seoli.name', me.nm); } catch(e){}
    function nameOf(nm, n){ return nm || ('설이 ' + n); }
    var peers = {}, mode = 'solo', send = function(){}, cheer = 0, lastTalk = 0;
    function card(text, w, h, bg, fg, fs){
      var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d');
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      var s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, transparent: true, depthTest: false}));
      s.renderOrder = 10; s.userData = {c: c, x: x, t: t, w: w, h: h, bg: bg, fg: fg, fs: fs};
      draw(s, text); return s;
    }
    function draw(s, text){
      var u = s.userData, x = u.x; x.clearRect(0, 0, u.w, u.h);
      x.font = '700 ' + u.fs + 'px ' + (u.font || '"Noto Sans KR", system-ui, sans-serif');
      var tw = Math.min(u.w - 8, x.measureText(text).width + u.fs * 1.4), bx = (u.w - tw) / 2, r = u.h * .45, bh = u.h * .82;
      x.fillStyle = u.bg; x.beginPath(); x.roundRect ? x.roundRect(bx, 2, tw, bh, r) : x.rect(bx, 2, tw, bh); x.fill();
      x.fillStyle = u.fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, u.w / 2, 2 + bh / 2 + 1);
      u.t.needsUpdate = true;
    }
    var myLabel = card(nameOf(me.nm, me.n) + ' (나)', 256, 56, 'rgba(62,91,69,.85)', '#fff', 26); myLabel.scale.set(1.3, .28, 1); myLabel.position.y = 2.05; seoli.add(myLabel);
    var myBubble = emoBubble(); seoli.add(myBubble.s);
    // 받은 차 숫자: 다른 사람에게 차를 받으면 머리 위에 '🍵 숫자'가 뜬다 (오늘 받은 잔 수)
    function teaBadge(s, n){ n = n | 0; if(s.userData.n !== n){ s.userData.n = n; if(n > 0) draw(s, '🍵 ' + n); } }
    function badgeCard(){ var b = card('', 160, 56, 'rgba(201,138,58,.95)', '#fff', 30); b.userData.font = '"Noto Sans KR", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'; b.scale.set(.62, .22, 1); b.visible = false; return b; }
    var myBadge = badgeCard(); seoli.add(myBadge); teaBadge(myBadge, bag.tea);
    function taken(i){ if(mySeat === i) return true; for(var k in peers) if(peers[k].s === i) return true; return false; }
    function bubble(b, i){ if(!EMO[i]) return; b.s.material.map = emoT(i); b.s.material.needsUpdate = true; b.t = 4; b.s.visible = true; }

    function addPeer(id, n, nm){
      var g = new THREE.Group(), mat = new THREE.SpriteMaterial({map: standTex, transparent: true, alphaTest: .35});
      var s = new THREE.Sprite(mat); s.center.set(.5, .02); s.scale.set(SW, SH, 1); g.add(s);
      var b = blob.clone(); g.add(b);
      var label = card(nameOf(nm, n), 256, 56, 'rgba(36,35,31,.6)', '#fff', 26); label.scale.set(1.1, .24, 1); label.position.y = 2.05; g.add(label);
      var bb = emoBubble(); g.add(bb.s);
      var badge = badgeCard(); g.add(badge);
      scene.add(g);
      return {g: g, spr: s, mat: mat, label: label, bb: bb, badge: badge, tg: 0, gotGift: 0, x: 0, z: 4, tx: 0, tz: 4, s: -1, d: 1, n: n, nm: nm, last: 0, sit: false, cheer: 0};
    }
    function dropPeer(id){ var p = peers[id]; if(!p) return; scene.remove(p.g); peerXmasDrop(id, p); delete peers[id]; hud(); if(typeof board === 'function') board(); }
    function num(v, lo, hi){ v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : null; }
    function onMsg(m){
      if(!m || typeof m.id !== 'string' || !/^[a-z0-9]{6,20}$/.test(m.id) || m.id === me.id) return;
      if(m.t === 'bye') return dropPeer(m.id);
      var p = peers[m.id];
      if(m.t === 'p'){
        var n = num(m.n, 1, 99), x = num(m.x, -26, 42), z = num(m.z, -7, 13), s = num(m.s, -1, SEATS.length - 1);
        if(n == null || x == null || z == null || s == null) return;
        var nm = cleanName(m.nm);
        if(!p){ p = peers[m.id] = addPeer(m.id, Math.round(n), nm); p.x = p.tx = x; p.z = p.tz = z; hud(); }
        else if(nm !== p.nm){ p.nm = nm; draw(p.label, nameOf(nm, p.n)); }
        var bl = num(m.bl, 0, 999), bp = num(m.bp, 0, 300), ob = p.b || {};
        p.b = {leaf: bl == null ? 0 : Math.round(bl), pour: bp == null ? 0 : Math.round(bp)};
        if(p.b.leaf !== ob.leaf || p.b.pour !== ob.pour) board();
        var tg = num(m.tg, 0, 999); p.tg = tg == null ? 0 : Math.round(tg); teaBadge(p.badge, p.tg);
        p.tx = x; p.tz = z; p.s = Math.round(s); p.d = m.d === -1 ? -1 : 1; p.run = m.r === 1; p.skin = m.k === 1; p.fire = m.f === 1; p.last = performance.now();
        peerXmas(m.id, p, m);
        if(seated && p.s === mySeat && m.id < me.id){ standUp(); say('설이: ' + nameOf(p.nm, p.n) + ' 님이 먼저 앉았네요. 다른 방석으로 가요.', 3); }
        return;
      }
      if(!p) return;
      if(m.t === 'jump'){ if(!p.jy) p.jv = 4.8; return; }
      if(m.t === 'emo'){ var i = num(m.i, 0, EMO.length - 1); if(i != null) bubble(p.bb, Math.round(i)); }
      if(m.t === 'score'){ var sv = num(m.v, 0, m.g === 'pour' ? 300 : 999); if(sv != null && (m.g === 'leaf' || m.g === 'pour')){ p.b = p.b || {}; p.b[m.g] = Math.max(p.b[m.g] || 0, Math.round(sv)); board(); bubble(p.bb, EMO.indexOf('🎉')); } }
      if(m.t === 'gift' && m.to === me.id){
        // 같은 사람이 보낸 차는 20초에 한 번만 센다 (차 한 잔 우리는 데 40초 넘게 걸린다)
        var nowG = performance.now(); if(nowG - p.gotGift < 20000) return; p.gotGift = nowG;
        bagCheck(); bag.tea++; bag.tt++; saveBag(); teaBadge(myBadge, bag.tea); bubble(myBubble, CHEER); bubble(p.bb, CHEER); sfx.ding(1.5); sfx.ding(2);
        say('설이: <b>' + nameOf(p.nm, p.n) + '</b> 님이 차 한 잔을 건넸어요. 오늘 받은 차 ' + bag.tea + '잔.' + (!skin.has && bag.tt >= SKIN_TEA ? '<br>차를 ' + SKIN_TEA + '번 받았네요. <b>차 신선</b> 스승님께 가 봐요.' : ''), 5);
        net.push(true); T('brew-gift-got', '우려요: 차 받음'); gainX('cane');
        return;
      }
      if(m.t === 'gift'){ bubble(p.bb, CHEER); return; }
      if(m.t === 'cheer'){ p.cheer = 1; bubble(p.bb, CHEER); if(seated && p.s > -1){ cheer = 1; bubble(myBubble, CHEER); } }
    }
    function others(dt){
      var now = performance.now();
      for(var id in peers){
        var p = peers[id];
        if(now - p.last > 8000){ dropPeer(id); continue; }
        // 12/11 찻잎 받기 · 따르기 놀이 중에는 다른 사람을 숨긴다
        p.g.visible = !game;
        var dx = p.tx - p.x, dz = p.tz - p.z, mv = Math.hypot(dx, dz) > .03;
        p.x += dx * Math.min(1, dt * 8); p.z += dz * Math.min(1, dt * 8);
        if(p.jv || p.jy > 0){ p.jv = (p.jv || 0) - 14 * dt; p.jy = Math.max(0, (p.jy || 0) + p.jv * dt); if(!p.jy && p.jv < 0) p.jv = 0; }
        p.g.position.set(p.x, deckY(p.x, p.z) + (p.jy || 0), p.z);
        var quiet = area === 'solo' && !(Math.hypot(p.x - SX, p.z - SZ) < 6.5); p.mat.opacity = quiet ? .3 : 1; p.mat.transparent = true; p.label.visible = p.label.visible && !quiet; if(quiet) p.bb.s.visible = false;
        var sitNow = p.s > -1;
        // 내 화면 기준으로 안쪽(위)으로 걸어가면 뒷모습, 달리면 달리는 그림
        if(mv){ var vs = rotY(dx, dz, -view.yaw), vm = Math.hypot(vs[0], vs[1]) || 1; p.look = vs[1] / vm < -.38 && Math.abs(vs[1]) >= Math.abs(vs[0]) * .6 ? 'back' : 'front'; }
        // 불멍 중인 사람: 내 카메라 쪽에 앉았으면 뒷모습, 불 건너편이면 앉은 모습(얼굴)이 보인다
        var fsit = false; if(p.fire){ fsit = (p.x - FX) * (camPos.x - FX) + (p.z - FZ) * (camPos.z - FZ) <= 0; p.look = fsit ? 'front' : 'back'; }
        if(fsit) sitNow = true;
        // 스프라이트는 음수 크기로 뒤집히지 않으니 왼쪽(p.d = -1)이면 왼쪽 그림을 쓴다
        var pbw = !sitNow && p.skin && bowlTex, pbk = !sitNow && !pbw && p.look === 'back' && backTex, prun = !sitNow && !pbw && mv && p.run && runTex && !pbk;
        p.sit = sitNow; p.mat.map = sitNow ? sitTex : pbw ? (p.d < 0 ? bowlLTex : bowlTex) : pbk ? backTex : prun ? (p.d < 0 ? runLTex : runTex) : mv ? walkFrame(now / 1000) : standTex;
        if(sitNow){ p.spr.scale.set(TW, TH, 1); p.spr.position.y = 0; }
        else if(pbw){ p.spr.scale.set(SH * .8 * aspect(bowlTex, 1.1), SH * .8, 1); p.spr.position.y = mv ? Math.abs(Math.sin(now / (p.run ? 66 : 95))) * .08 : 0; }
        else if(pbk){ var pk = p.fire ? .78 : .95; p.spr.scale.set(SH * pk * aspect(backTex, .716), SH * pk, 1); p.spr.position.y = mv ? Math.abs(Math.sin(now / 111)) * .04 : 0; }
        else if(prun){ p.spr.scale.set(SH * .9 * aspect(runTex, 1.19), SH * .9, 1); p.spr.position.y = Math.abs(Math.sin(now / 66)) * .1; }
        else { p.spr.scale.set(SW, SH, 1); p.spr.position.y = mv ? Math.abs(Math.sin(now / 111)) * .04 : 0; }
        if(p.cheer > 0){ p.cheer -= dt; p.spr.position.y += Math.sin((1 - p.cheer) * Math.PI * 3) * .05; }
        p.label.position.y = sitNow ? 1.7 : 2.05; p.bb.s.position.y = sitNow ? 1.5 : 1.35;
        if(p.bb.t > 0){ p.bb.t -= dt; p.bb.s.visible = p.bb.t > 0; }
        p.label.visible = !p.bb.s.visible;
        p.badge.visible = p.tg > 0 && !p.bb.s.visible && !quiet; p.badge.position.y = (sitNow ? 1.7 : 2.05) + .27;
      }
      cushions.forEach(function(c, i){ c.visible = !taken(i); });
      myLabel.position.y = seated ? 1.7 : headBasket.visible ? 2.5 : 2.05;
    }
    var acc = 0, beat = 0, lastSent = '';
    var net = {
      push: function(force){
        var m = {t: 'p', id: me.id, n: me.n, nm: me.nm, tg: bag.tea, bl: best ? best.leaf || 0 : 0, bp: best ? best.pour || 0 : 0, x: Math.round(pos.x * 100) / 100, z: Math.round(pos.z * 100) / 100, s: mySeat, d: spr.userData.dir === -1 ? -1 : 1, r: spr.userData.run ? 1 : 0, k: bowlOn() ? 1 : 0, f: fireOn ? 1 : 0,
          // 12/14(4차) 트리에 단 장식(숫자) · 내 눈사람 [x, z, 층, 장식, 놓였는지] · 눈사람 이름(사람 이름과 같은 규칙으로 거른 8자) · 굴리는 눈덩이 [x, z, 크기]
          xt: xm.tree & (xm.got >> 4), sm: sm.t ? [Math.round(sm.x * 100) / 100, Math.round(sm.z * 100) / 100, sm.t, sm.acc & xm.got & 15, sm.placed ? 1 : 0] : 0, sn: sm.t >= 3 ? cleanName(sm.name) : '',
          sb: ball ? [Math.round(ball.x * 100) / 100, Math.round(ball.z * 100) / 100, Math.round(ball.r * 100) / 100] : 0};
        var key = m.x + ',' + m.z + ',' + m.s + ',' + m.d + ',' + m.r + ',' + m.k + ',' + m.f + ',' + m.xt + ',' + (m.sm ? m.sm.join('/') : 0) + ',' + m.sn + ',' + (m.sb ? m.sb.join('/') : 0);
        if(force || key !== lastSent){ lastSent = key; send(m); beat = 0; }
      },
      tick: function(dt, moving){
        acc += dt; beat += dt;
        if(acc > .15){ acc = 0; net.push(false); }
        if(beat > 2){ net.push(true); }
      }
    };
    function hud(){
      var n = Object.keys(peers).length + 1;
      $('bgCount').textContent = mode === 'solo' ? '혼자 쉬는 중 · 같이 접속은 준비 중이에요' : (mode === 'local' ? '시험 모드 · ' : '') + '마루에 ' + n + '명';
    }
    var emoOpen = false;
    function sendEmo(i){
      if(performance.now() - lastTalk < 1200) return; lastTalk = performance.now();
      bubble(myBubble, i); send({t: 'emo', id: me.id, i: i}); T('brew-emo', '우려요: 이모지');
    }
    function talkBar(){
      var box = $('bgTalk'); box.innerHTML = '';
      var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'emo-tg'; tg.setAttribute('aria-expanded', emoOpen);
      tg.textContent = emoOpen ? '×' : '+'; tg.setAttribute('aria-label', emoOpen ? '이모지 닫기' : '이모지 열기'); tg.title = '이모지';
      tg.addEventListener('click', function(){ emoOpen = !emoOpen; talkBar(); });
      box.appendChild(tg);
      tg.title = '이모지 (T)';
      var vr = document.createElement('button'); vr.type = 'button'; vr.className = 'view-rs'; vr.id = 'bgViewRs'; vr.textContent = '↺ 시점'; vr.title = '카메라 원래대로 (R)'; vr.hidden = !viewMoved();
      vr.addEventListener('click', resetView); box.appendChild(vr);
      var snd = document.createElement('button'); snd.type = 'button'; snd.className = 'snd'; snd.id = 'bgSnd'; snd.textContent = sfx.on() ? '🔊' : '🔇'; snd.title = '소리 켜기/끄기 (M)'; snd.setAttribute('aria-label', '소리 켜기/끄기');
      snd.addEventListener('click', soundBtn); box.appendChild(snd);
      var mu = document.createElement('button'); mu.type = 'button'; mu.className = 'snd bgm' + (sfx.bgmOn() ? '' : ' off'); mu.id = 'bgBgm'; mu.textContent = '♪'; mu.title = '배경음악 켜기/끄기 (B)'; mu.setAttribute('aria-label', '배경음악 켜기/끄기'); mu.setAttribute('aria-pressed', sfx.bgmOn());
      mu.addEventListener('click', bgmBtn); box.appendChild(mu);
      if(skin.has){ var sb = document.createElement('button'); sb.type = 'button'; sb.className = 'skin'; sb.textContent = skin.on ? '기본 설이' : '밥그릇 설이'; sb.title = '모습 바꾸기 (Z)'; sb.addEventListener('click', toggleSkin); box.appendChild(sb); }
      var gf = document.createElement('button'); gf.type = 'button'; gf.className = 'gifts'; gf.id = 'bgGifts'; gf.textContent = '🎁 ' + xmCount() + '/8'; gf.title = '겨울 선물 (G)'; gf.setAttribute('aria-label', '겨울 선물 8개 중 ' + xmCount() + '개 받음'); gf.addEventListener('click', giftsBox); box.appendChild(gf);
      var cam = document.createElement('button'); cam.type = 'button'; cam.className = 'shot'; cam.textContent = '📷 인증샷'; cam.title = '인증샷 찍기 (P)';
      cam.addEventListener('click', takeShot); box.appendChild(cam);
      if(seated){
        var c = document.createElement('button'); c.type = 'button'; c.className = 'cheers'; c.textContent = '다 같이 짠'; c.title = '다 같이 짠 (C)';
        c.addEventListener('click', doCheer);
        box.appendChild(c);
      }
      if(emoOpen){
        var grid = document.createElement('div'); grid.className = 'bg-emo';
        EMO.forEach(function(im, i){
          var gi = EMO_AT.indexOf(i);
          if(gi > -1){ var hd = document.createElement('p'); hd.textContent = EMO_G[gi][0]; grid.appendChild(hd); }
          var b = document.createElement('button'); b.type = 'button'; b.textContent = im;
          b.addEventListener('click', function(){ sendEmo(i); });
          grid.appendChild(b);
        });
        box.appendChild(grid);
      }
    }
    function doCheer(){
      if(performance.now() - lastTalk < 1200) return; lastTalk = performance.now();
      cheer = 1; bubble(myBubble, CHEER); send({t: 'cheer', id: me.id}); T('brew-cheer', '우려요: 짠'); sfx.ding(1.2);
    }
    function bgmBtn(){ sfx.bgmToggle(); var b = $('bgBgm'); if(b){ b.classList.toggle('off', !sfx.bgmOn()); b.setAttribute('aria-pressed', sfx.bgmOn()); } say(sfx.bgmOn() ? '설이: 노래를 틀었어요.' : '설이: 노래를 껐어요.', 1.5); }
    function soundBtn(){ sfx.toggle(); var b = $('bgSnd'); if(b) b.textContent = sfx.on() ? '🔊' : '🔇'; say(sfx.on() ? '설이: 소리를 켰어요.' : '설이: 소리를 껐어요.', 1.5); }
    addEventListener('pagehide', function(){ send({t: 'bye', id: me.id}); });
    var SUPA = window.SEOLI_SUPA || {};
    if(SUPA.url && SUPA.key){
      $('bgCount').textContent = '마루에 연결하는 중…';
      import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm').then(function(mod){
        var ch = mod.createClient(SUPA.url, SUPA.key).channel('seoli-maru', {config: {broadcast: {self: false}}});
        ch.on('broadcast', {event: 'm'}, function(e){ onMsg(e.payload); });
        ch.subscribe(function(status){
          if(status === 'SUBSCRIBED'){ mode = 'online'; send = function(m){ ch.send({type: 'broadcast', event: 'm', payload: m}); }; net.push(true); hud(); }
          if(status === 'CHANNEL_ERROR' || status === 'TIMED_OUT'){ mode = 'solo'; send = function(){}; hud(); }
        });
      }).catch(function(){ hud(); });
    } else if(/[?&]mp=local/.test(location.search) && 'BroadcastChannel' in window){
      var bc = new BroadcastChannel('seoli-maru'); bc.onmessage = function(e){ onMsg(e.data); };
      send = function(m){ bc.postMessage(m); }; mode = 'local';
    }
    $('bgHud').hidden = false; $('bgTalk').hidden = false; hud(); bagHud(); talkBar(); net.push(true);

    // ── 놀이: 눈 찻잎 받기 · 넘치지 않게 따르기 ─────────────────
    var LANE_Z = 6.4, SPOTS = [
      {kind: 'leaf', x: -3.4, z: 6.4, label: '찻잎 받기'},
      {kind: 'pour', x: 3.4, z: 6.4, label: '따르기 놀이'}
    ];
    var basketM = M(0xb08850, {roughness: .9});
    SPOTS.forEach(function(s){
      var g2 = new THREE.Group(); g2.position.set(s.x, 0, s.z - .9);
      if(s.kind === 'leaf'){
        g2.add(mesh(new THREE.CylinderGeometry(.42, .3, .36, 18, 1, true), basketM, 0, .18, 0));
        add(g2, mesh(new THREE.CircleGeometry(.3, 18), basketM, 0, .01, 0)).rotation.x = -Math.PI / 2;
        for(var k = 0; k < 6; k++){ var lf = mesh(new THREE.SphereGeometry(.09, 8, 6), M(0x5f8a3e), Math.cos(k) * .18, .32, Math.sin(k) * .18); lf.scale.set(1, .35, 1.8); g2.add(lf); }
      } else {
        g2.add(mesh(new THREE.BoxGeometry(.9, .08, .6), M(0x5b3a22, {roughness: .5}), 0, .42, 0));
        [[-.38, -.24], [.38, -.24], [-.38, .24], [.38, .24]].forEach(function(p){ g2.add(mesh(new THREE.BoxGeometry(.07, .4, .07), woodD, p[0], .2, p[1])); });
        var pb2 = mesh(new THREE.SphereGeometry(.13, 16, 12), clay, -.15, .56, 0); pb2.scale.y = .8; g2.add(pb2);
        add(g2, bowl(.07, .05, .07, celadon)).position.set(.2, .46, 0);
      }
      var sign = card(s.label, 256, 56, 'rgba(62,91,69,.85)', '#fff', 28); sign.scale.set(1.25, .27, 1); sign.position.y = 1.25; g2.add(sign);
      scene.add(g2); s.g = g2;
    });
    OBST.push([SPOTS[0].x, SPOTS[0].z - .9, .55], [SPOTS[1].x, SPOTS[1].z - .9, .6]);
    SPOTS.push({kind: 'fire', x: FX, z: FZ, r: PIT_R + .3, r0: .95, ring: true, label: '모닥불 앞에서 불멍하기', g: fireG, talk: true}); // 화덕 둘레(고리) 어디서든

    // ── NPC: 차 신선 (왼쪽 끝 대숲 정자) · 집배원 오목눈이 (오른쪽 끝 큰 마루) ─────────────
    // 그림은 brew/img/*.png. inject.py가 '@img/파일' 자리에 그림 데이터를 넣는다.
    var NPC_IMG = {sage: '@img/sage.png', omok: '@img/omok.png'};
    var NPCS = {
      sage: {x: SX - .5, z: SZ + 1.45, h: 2.5, name: '차 신선', btn: '차 신선과 이야기'},
      omok: {x: BX + 3.3, z: BZ + 1.9, h: 1.25, name: '집배원 오목눈이', btn: '오목눈이와 이야기', perch: .62}
    };
    function omokFallback(){
      // 그림을 못 불러올 때 쓰는 간단한 오목눈이 (흰 몸 · 긴 꼬리 · 초록 집배원 모자)
      var c = document.createElement('canvas'); c.width = 256; c.height = 220; var x = c.getContext('2d');
      x.strokeStyle = '#3a3a3a'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(160, 140); x.lineTo(245, 70); x.stroke();
      x.fillStyle = '#fbfaf6'; x.beginPath(); x.ellipse(118, 130, 78, 74, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#cfc9bc'; x.lineWidth = 3; x.stroke();
      x.fillStyle = '#5b5752'; x.beginPath(); x.ellipse(165, 140, 26, 40, -.4, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#222'; [[96, 120], [136, 120]].forEach(function(e){ x.beginPath(); x.arc(e[0], e[1], 6, 0, Math.PI * 2); x.fill(); });
      x.beginPath(); x.moveTo(110, 132); x.lineTo(122, 132); x.lineTo(116, 140); x.fill();
      x.fillStyle = '#3e5b45'; x.beginPath(); x.ellipse(116, 70, 62, 24, 0, Math.PI, 0); x.fill(); x.fillStyle = '#2a2a2a'; x.fillRect(58, 66, 118, 10);
      x.fillStyle = '#f3eee3'; x.fillRect(104, 48, 24, 15);
      x.strokeStyle = '#555'; x.lineWidth = 4; [[100, 200, 92, 214], [136, 200, 144, 214]].forEach(function(l){ x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); });
      return c;
    }
    Object.keys(NPCS).forEach(function(k){
      var n = NPCS[k], g8 = new THREE.Group(); g8.position.set(n.x, deckY(n.x, n.z), n.z);
      var base = 0;
      if(n.perch){
        // 오목눈이가 올라앉은 나무 우체통 기둥
        g8.add(mesh(new THREE.CylinderGeometry(.08, .1, n.perch, 8), woodD, 0, n.perch / 2, 0));
        g8.add(mesh(new THREE.BoxGeometry(.46, .1, .34), wood, 0, n.perch, 0));
        var box = mesh(new THREE.BoxGeometry(.36, .26, .3), M(0x3e5b45, {roughness: .6}), 0, n.perch - .2, .02); g8.add(box);
        base = n.perch + .05;
      }
      var mat = new THREE.SpriteMaterial({transparent: true, alphaTest: .2});
      var s = new THREE.Sprite(mat); s.center.set(.5, .02); s.position.y = base; s.scale.set(n.h * .6, n.h, 1); g8.add(s);
      var sh = blob.clone(); sh.scale.set(n.perch ? .6 : .9, .5, 1); g8.add(sh);
      var setTex = function(img){ var t = img.tagName === 'CANVAS' ? new THREE.CanvasTexture(img) : new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; mat.map = t; mat.needsUpdate = true; s.scale.set(n.h * img.width / img.height, n.h, 1); };
      var src = NPC_IMG[k];
      if(src && src.indexOf('@img/') !== 0){ var im = new Image(); im.onload = function(){ setTex(im); }; im.onerror = function(){ if(k === 'omok') setTex(omokFallback()); }; im.src = src; }
      else if(k === 'omok') setTex(omokFallback());
      var lb = card(n.name, 320, 64, 'rgba(36,55,43,.85)', '#fff', 30); lb.scale.set(1.6, .32, 1); lb.position.y = base + n.h + .25; g8.add(lb);
      scene.add(g8); n.g = g8; n.spr = s; n.base = base; n.fly = 0;
      OBST.push([n.x, n.z, n.perch ? .35 : .4]);
      SPOTS.push({kind: k, x: n.x, z: n.z, r: 1.9, label: n.btn, npc: true});
    });

    // 말 걸기 창 (bgGame 상자를 같이 쓴다)
    var npcOpen = null;
    function closeNpc(){ if(npcOpen){ npcOpen = null; if(!game) $('bgGame').hidden = true; } }
    function npcBox(kind, html){
      npcOpen = kind; $('bgPlay').hidden = true; $('bgSay').hidden = true; sayT = 0;
      var b = gameBox(html + '<button type="button" class="bg-npc-x" id="bgNpcX" aria-label="닫기" title="나가기 (Esc)">×</button>');
      $('bgNpcX').addEventListener('click', function(){ closeNpc(); if(nearSpot){ $('bgPlay').hidden = false; } });
      return b;
    }
    function npcTalk(kind){ bagCheck(); if(kind === 'sage') sageTalk(); else omokTalk(); }
    function sageTalk(msg){
      var left = Math.max(0, LEAF_DAY - bag.got);
      var line = msg || (left > 0 ? '먼 길 오느라 고생 많았네. 찻잎 한 줌 가져가게나. 우려 마셔도 좋고, 산 아래 벗에게 나눠도 좋지.' : '오늘 나눌 잎은 다 나눴네. 내일 또 들르게나. 차밭도 쉬어야 새순이 돋지.');
      npcBox('sage', '<p class="bg-g-top"><b>차 신선</b><span>오늘 ' + bag.got + ' / ' + LEAF_DAY + '번 받음</span></p>' +
        '<p class="bg-npc-say">“' + line + '”</p>' +
        '<p class="bg-g-tip">가진 찻잎 <b>' + bag.have + '장</b> · 찻잎은 하루 ' + LEAF_DAY + '번 받을 수 있어요.<br>쓰는 곳: 찻상에서 <b>차 우리기</b> · 오른쪽 큰 마루 오목눈이에게 건네 <b>등산객 데려오기</b></p>' +
        (skin.has ? '<p class="bg-g-tip">새 모습 <b>밥그릇 설이</b>를 받았어요. <kbd>Z</kbd>로 언제든 바꿔요.</p>' : bag.tt >= SKIN_TEA ? '<p class="bg-g-tip">차를 ' + SKIN_TEA + '번 받았어요. 스승님이 <b>새 모습</b>을 주신대요.</p>' : '<p class="bg-g-tip">다른 사람에게 차를 <b>' + SKIN_TEA + '번</b> 받으면 새 모습을 받을 수 있어요. (지금 ' + bag.tt + ' / ' + SKIN_TEA + ')</p>') +
        '<div class="bg-acts">' + (left > 0 ? '<button type="button" class="bg-btn" id="bgNpcA">찻잎 받기 (' + left + '번 남음)</button>' : '<button type="button" class="bg-btn" disabled>내일 다시 받을 수 있어요</button>') +
        (skin.has ? '<button type="button" class="bg-btn ghost" id="bgNpcSkin">' + (skin.on ? '원래 모습으로' : '밥그릇 설이로 바꾸기') + '</button>' : bag.tt >= SKIN_TEA ? '<button type="button" class="bg-btn" id="bgNpcSkin">새 모습 받기</button>' : '') + '</div>');
      var sk = $('bgNpcSkin');
      if(sk) sk.addEventListener('click', function(){
        if(skin.has) return toggleSkin();
        skin.has = 1; skin.on = 1; saveSkin(); net.push(true); talkBar(); bubble(myBubble, EMO.indexOf('✨')); sfx.ding(1.5); T('brew-skin', '우려요: 새 모습 받음', true);
        sageTalk('차를 세 잔이나 받았구먼. 나눔을 아는 이에게 주는 선물일세. 밥그릇 하나 물고 다녀 보게. Z를 누르면 언제든 바꿔 입을 수 있다네.');
      });
      var a = $('bgNpcA');
      if(a) a.addEventListener('click', function(){
        bagCheck(); if(bag.got >= LEAF_DAY) return sageTalk();
        bag.got++; bag.have++; saveBag(); bagHud(); sfx.leaf(); T('brew-leaf-get', '우려요: 차 신선 찻잎 받음', true);
        bubble(myBubble, EMO.indexOf('🍃')); gainX('hat');
        sageTalk(bag.got >= LEAF_DAY ? '옜네, 오늘 마지막 잎일세. 귀하게 쓰게나.' : '옜네. 김이 오를 때 찻잎이 제일 기뻐한다네.');
      });
    }

    // 등산객 데려오기: 오목눈이에게 찻잎 1장을 건네고, 보낼 곳(카카오톡 · 인스타그램 · 유튜브)을 고르면 초대 링크를 보낸다
    var SITE = 'https://swieotcha-mvp.vercel.app/';
    function inviteUrl(ch){
      var base = /^https?:$/.test(location.protocol) && !/^(localhost|127\.|192\.168\.)/.test(location.hostname) ? location.origin + location.pathname : SITE;
      return base + '?utm_source=' + ch + '&utm_medium=omok&utm_campaign=hiker#brew';
    }
    var INVITE_TXT = '무등산 설이네 마루에서 차 한 잔 같이 해요. 집배원 오목눈이가 초대장을 물어 왔어요.';
    var CH = {
      kakao: {name: '카카오톡', open: null, how: '카카오톡 대화방에 붙여 넣어 보내 주세요.'},
      insta: {name: '인스타그램', open: 'https://www.instagram.com/direct/inbox/', how: '인스타그램 DM 창에 붙여 넣어 보내 주세요.'},
      youtube: {name: '유튜브', open: 'https://www.youtube.com/', how: '유튜브 커뮤니티 글이나 댓글에 붙여 넣어 주세요.'}
    };
    function copyText(t){
      try { if(navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(function(){ return true; }, function(){ return legacyCopy(t); }); } catch(e){}
      return Promise.resolve(legacyCopy(t));
    }
    function legacyCopy(t){ try { var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); ta.remove(); return ok; } catch(e){ return false; } }
    function kakaoShare(url){
      // 카카오 디벨로퍼스 JavaScript 키(window.SEOLI_KAKAO_KEY)가 있으면 카카오톡 공유 창을 바로 연다
      var key = window.SEOLI_KAKAO_KEY; if(!key) return false;
      var doShare = function(){ try { if(!Kakao.isInitialized()) Kakao.init(key); Kakao.Share.sendDefault({objectType: 'text', text: INVITE_TXT, link: {mobileWebUrl: url, webUrl: url}, buttonTitle: '마루로 가기'}); } catch(e){} };
      if(window.Kakao) { doShare(); return true; }
      var sc = document.createElement('script'); sc.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js'; sc.onload = doShare; document.head.appendChild(sc); return true;
    }
    function sendInvite(ch){
      var c = CH[ch], url = inviteUrl(ch), done = false;
      if(ch === 'kakao') done = kakaoShare(url);
      if(!done && touch && navigator.share){
        // 휴대폰: 공유 시트에서 카카오톡 · 인스타그램 · 유튜브를 고를 수 있다
        navigator.share({title: '설이네 마루', text: INVITE_TXT, url: url}).catch(function(){});
        done = true;
      }
      if(!done && c.open) window.open(c.open, '_blank', 'noopener');
      copyText(INVITE_TXT + ' ' + url);
      bag.omok = 0; saveBag(); NPCS.omok.fly = 3.2; T('brew-invite-' + ch, '우려요: 오목눈이 초대 (' + c.name + ')', true);
      bubble(myBubble, EMO.indexOf('✉️') > -1 ? EMO.indexOf('✉️') : EMO.indexOf('🎉'));
      npcBox('omok', '<p class="bg-g-top"><b>집배원 오목눈이</b><span>' + c.name + '</span></p>' +
        '<p class="bg-npc-say">“짹! 초대장 물고 다녀올게요. 산 아래 친구가 꼭 올라왔으면 좋겠어요.”</p>' +
        '<p class="bg-g-tip">초대 글과 링크를 복사했어요. ' + (done && ch !== 'kakao' ? '' : c.how) + '</p>' +
        '<input class="bg-npc-url" type="text" readonly value="' + url + '" aria-label="초대 링크">' +
        '<div class="bg-acts"><button type="button" class="bg-btn ghost" id="bgNpcA">링크 다시 복사</button></div>');
      $('bgNpcA').addEventListener('click', function(){ copyText(INVITE_TXT + ' ' + url).then(function(ok){ $('bgNpcA').textContent = ok ? '복사했어요' : '위 칸을 길게 눌러 복사해요'; }); });
    }
    function omokTalk(){
      if(!bag.omok){
        npcBox('omok', '<p class="bg-g-top"><b>집배원 오목눈이</b><span>가진 찻잎 ' + bag.have + '장</span></p>' +
          '<p class="bg-npc-say">“짹! 산 아래 등산객 친구에게 마루 초대장을 전해 드릴까요? 찻잎 한 장이면 훨훨 날아갈게요.”</p>' +
          (bag.have < 1 ? '<p class="bg-g-tip">찻잎이 없어요. 왼쪽 끝 대숲 정자의 <b>차 신선</b>께 받아 오세요.</p>' : '<p class="bg-g-tip">찻잎 1장을 건네면 보낼 곳을 고를 수 있어요.</p>') +
          '<div class="bg-acts"><button type="button" class="bg-btn" id="bgNpcA"' + (bag.have < 1 ? ' disabled' : '') + '>찻잎 1장 건네기</button></div>');
        var a = $('bgNpcA');
        a.addEventListener('click', function(){ if(bag.have < 1) return; bag.have--; bag.omok = 1; saveBag(); bagHud(); T('brew-omok-leaf', '우려요: 오목눈이에게 찻잎'); omokTalk(); gainX('star'); });
        return;
      }
      gainX('star'); // 전에 찻잎을 건네 둔 사람도 받는다
      npcBox('omok', '<p class="bg-g-top"><b>집배원 오목눈이</b><span>찻잎 받았어요</span></p>' +
        '<p class="bg-npc-say">“찻잎 고마워요! 어디로 날아갈까요?”</p>' +
        '<div class="bg-acts bg-ch"><button type="button" class="bg-btn ch-kakao" data-ch="kakao">카카오톡</button><button type="button" class="bg-btn ch-insta" data-ch="insta">인스타그램</button><button type="button" class="bg-btn ch-yt" data-ch="youtube">유튜브</button></div>' +
        '<p class="bg-g-tip">고른 곳으로 마루 링크를 보낼 수 있게 준비해 줘요.</p>');
      [].forEach.call(document.querySelectorAll('#bgGame [data-ch]'), function(b){ b.addEventListener('click', function(){ sendInvite(b.getAttribute('data-ch')); }); });
    }
    function npcTick(dt, time){
      Object.keys(NPCS).forEach(function(k){
        var n = NPCS[k]; if(!n.spr) return;
        if(k === 'sage'){ n.spr.position.y = n.base + Math.sin(time * 1.3) * .015; return; }
        if(n.fly > 0){
          // 날아갔다 돌아오기
          n.fly -= dt; var f = Math.max(0, n.fly), ph = 1 - f / 3.2, up = Math.sin(ph * Math.PI);
          n.spr.position.set(up * 2.5, n.base + up * 3.2, -up * 1.5); n.spr.material.opacity = 1 - up * .7;
        } else {
          n.spr.position.set(0, n.base + Math.abs(Math.sin(time * 2.4)) * (Math.sin(time * .7) > .6 ? .06 : 0), 0); n.spr.material.opacity = 1;
        }
      });
    }

    // ── 12/14(4차) 크리스마스: 겨울 선물 · 눈 굴려 눈사람 만들기 · 트리 꾸미기 ─────────────
    // 같이 접속에는 숫자(트리 장식 번호 · 눈사람 자리 · 층 · 장식 번호)와 눈사람 이름(사람 이름과 같은 규칙으로 거른 8자)만 보낸다
    function toast(html){ var el = $('bgToast'); if(!el) return; el.innerHTML = html; el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function(){ el.hidden = true; }, 4200); }
    function gainX(k){
      var i = xmIdx(k); if(i < 0 || (xm.got & (1 << i))) return;
      xm.got |= 1 << i; saveXm(); talkBar(); net.push(true);
      var it = XM[i]; sfx.ding(2); setTimeout(function(){ sfx.ding(2.5); }, 160); bubble(myBubble, EMO.indexOf('🎁'));
      toast('🎁 겨울 선물 <b>' + it.name + '</b>을(를) 받았어요 · ' + (it.to === '트리' ? '크리스마스 트리에 달 수 있어요' : '눈사람에게 달아 줄 수 있어요') + ' (' + xmCount() + ' / 8)');
      T('brew-xmas-' + k, '우려요: 겨울 선물 ' + it.name, true);
      if(npcOpen === 'tree') treeTalk(); if(npcOpen === 'snowman') snowTalk();
    }
    function giftsBox(){
      if(game || seated) return;
      var rows = XM.map(function(it, i){ var ok = xm.got & (1 << i); return '<li class="' + (ok ? 'ok' : '') + '"><b>' + (ok ? '✓ ' : '') + it.name + '</b><span>' + it.to + ' · ' + (ok ? '받았어요' : it.how) + '</span></li>'; }).join('');
      npcBox('gifts', '<p class="bg-g-top"><b>겨울 선물</b><span>' + xmCount() + ' / 8</span></p><ul class="bg-gifts">' + rows + '</ul>' +
        '<p class="bg-g-tip">눈사람 장식은 내 눈사람 앞에서, 트리 장식은 설이네 마루 오른쪽 <b>크리스마스 트리</b> 앞에서 달아요.</p>');
    }

    // 눈밭인지: 마루 · 통나무집 · 놀이 자리 · 나무 둘레가 아닌 땅
    function snowOk(x, z, r){
      if(deckY(x, z) > 0 || inCabin(x, z) || Math.abs(x - CX) < CW / 2 + .6 && Math.abs(z - CZ) < CD / 2 + .6) return false;
      if(x < -24.5 || x > 40.5 || z < -6.3 || z > 11.6) return false;
      if(Math.abs(z - LANE_Z) < 2 && Math.abs(x) < 5.8) return false; // 찻잎 받기 · 따르기 놀이 자리
      for(var i = 0; i < OBST.length; i++){ var o = OBST[i]; if(Math.hypot(x - o[0], z - o[1]) < o[2] + r * .7) return false; }
      return true;
    }
    // 눈사람 모양 (아래 · 가운데 · 머리, 장식, 이름표)
    var smWhite = M(0xffffff, {roughness: 1, emissive: 0x9aa6b4, emissiveIntensity: .3}), coalM = M(0x26231f, {roughness: .6}), carrotM = M(0xe8862e, {roughness: .7}), twigM = M(0x5a3b22, {roughness: 1}), hatM = M(0x2b2622, {roughness: .7}), hatBand = M(0x3e5b45, {roughness: .7});
    var sphG = new THREE.SphereGeometry(1, 20, 14);
    function smHeights(){ var y0 = SM_R[0] * .9, y1 = y0 + SM_R[0] * .78 + SM_R[1] * .78, y2 = y1 + SM_R[1] * .8 + SM_R[2] * .78; return [y0, y1, y2]; }
    function buildSnowman(t, acc, name){
      var g = new THREE.Group(), H = smHeights();
      for(var i = 0; i < t; i++){ var b = mesh(sphG, smWhite, 0, H[i], 0); b.scale.setScalar(SM_R[i]); g.add(b); }
      if(t >= 3){
        var hr = SM_R[2], hy = H[2];
        [-1, 1].forEach(function(sd){ g.add(mesh(new THREE.SphereGeometry(.035, 8, 6), coalM, sd * .1, hy + .06, hr * .93, false)); });
        for(var q = 0; q < 5; q++){ var ma = (q - 2) * .3; g.add(mesh(new THREE.SphereGeometry(.022, 6, 4), coalM, Math.sin(ma) * .12, hy - .09 + Math.abs(ma) * .08, hr * .95 - Math.abs(ma) * .02, false)); }
        if(acc & 8){ var cr = mesh(new THREE.ConeGeometry(.05, .3, 10), carrotM, 0, hy - .01, hr + .13, false); cr.rotation.x = Math.PI / 2; g.add(cr); }
        if(acc & 4){
          var hat = new THREE.Group(); hat.position.set(0, hy + hr * .82, 0); hat.rotation.z = .12;
          hat.add(mesh(new THREE.CylinderGeometry(.3, .3, .035, 20), hatM, 0, 0, 0)); hat.add(mesh(new THREE.CylinderGeometry(.18, .19, .3, 20), hatM, 0, .16, 0)); hat.add(mesh(new THREE.CylinderGeometry(.195, .195, .06, 20), hatBand, 0, .05, 0));
          g.add(hat);
        }
        if(acc & 2) [.16, .03, -.1].forEach(function(dy){ g.add(mesh(new THREE.SphereGeometry(.035, 8, 6), coalM, 0, H[1] + dy, Math.sqrt(SM_R[1] * SM_R[1] - dy * dy) - .005, false)); });
        if(acc & 1) [-1, 1].forEach(function(sd){
          var arm = new THREE.Group(); arm.position.set(sd * SM_R[1] * .9, H[1] + .08, 0); arm.rotation.z = sd * -.55;
          arm.add(mesh(new THREE.CylinderGeometry(.018, .026, .62, 6), twigM, 0, .3, 0));
          var tw = mesh(new THREE.CylinderGeometry(.01, .015, .18, 5), twigM, sd * -.05, .52, 0); tw.rotation.z = sd * .7; arm.add(tw);
          var tw2 = mesh(new THREE.CylinderGeometry(.01, .015, .15, 5), twigM, sd * .04, .44, 0); tw2.rotation.z = sd * -.6; arm.add(tw2);
          arm.rotation.z = sd * -(Math.PI / 2 - .5); g.add(arm);
        });
      }
      var top = t ? H[t - 1] + SM_R[t - 1] : 0;
      if(t >= 3 && name){ var lb = card(name, 256, 56, 'rgba(255,255,255,.88)', '#2f4a5a', 26); lb.scale.set(1.1, .24, 1); lb.position.y = top + (acc & 4 ? .55 : .3); g.add(lb); g.userData.label = lb; }
      g.add(mesh(new THREE.CylinderGeometry(SM_R[0] * 1.15, SM_R[0] * 1.3, .05, 18), smWhite, 0, .02, 0, false)); // 바닥 눈 자국
      g.userData.top = top; return g;
    }
    // 내 눈사람
    var smG = null, snowObst = [];
    var SNOW_SPOT = {kind: 'snowman', x: 0, z: 0, r: 2.0, front: 1.2, label: '내 눈사람 꾸미기', talk: true, box: true, off: true};
    var TREE_SPOT = {kind: 'tree', x: TRX, z: TRZ, r: 3.1, front: 2.4, label: '트리 꾸미기', talk: true, box: true, g: treeG};
    var PLACE_SPOT = {kind: 'place', x: 0, z: 0, r: 0, label: '여기에 눈사람 놓기', talk: true};
    SPOTS.push(SNOW_SPOT, TREE_SPOT);
    function smSig(){ return sm.t + '/' + (sm.acc & xm.got & 15) + '/' + (sm.t >= 3 ? cleanName(sm.name) : ''); }
    function refreshSm(){
      if(smG && smG.userData.sig !== smSig()){ scene.remove(smG); disposeGroup(smG); smG = null; }
      if(!smG && sm.t > 0){ smG = buildSnowman(sm.t, sm.acc & xm.got & 15, sm.t >= 3 ? cleanName(sm.name) : ''); smG.userData.sig = smSig(); scene.add(smG); }
      if(smG){ smG.visible = true; if(sm.placed) smG.position.set(sm.x, 0, sm.z); }
      SNOW_SPOT.off = !(sm.t > 0 && sm.placed); SNOW_SPOT.x = sm.x; SNOW_SPOT.z = sm.z; SNOW_SPOT.g = smG;
      snowObstUpdate();
    }
    function snowObstUpdate(){
      snowObst = [];
      if(sm.t > 0 && sm.placed) snowObst.push([sm.x, sm.z, SM_R[0] + .3]);
      for(var id in peerSm){ var q = peerSm[id]; if(q.g) snowObst.push([q.x, q.z, SM_R[0] + .3]); }
    }
    var faceV = {x: 0, z: 1}; // 마지막으로 걸어간 방향 (눈덩이 · 들고 있는 눈사람이 그 앞에 온다)
    function frontPt(d){ return {x: pos.x + faceV.x * d, z: pos.z + faceV.z * d}; }
    function carryOk(){ return sm.t > 0 && !sm.placed && !seated && !game && !fireOn; }
    function placeSm(){
      if(!carryOk()) return;
      var f = frontPt(1.3);
      if(!snowOk(f.x, f.z, SM_R[0])){ say('설이: 여기는 못 놓아요. 마루 · 집 · 나무에서 조금 떨어진 <b>눈밭</b>에 놓아요.', 3); return; }
      sm.x = f.x; sm.z = f.z; sm.placed = true; saveSm(); refreshSm(); net.push(true); sfx.land(); sfx.leafGot(true);
      say('설이: 여기 놓았어요. 마음에 안 들면 눈사람 앞에서 <b>회수</b>해서 다시 놓아요.', 3.5);
    }
    // 눈 굴리기: F를 누른 채 걸으면(휴대폰은 ⛄ 버튼) 눈덩이가 굴러가며 커진다. 층 크기에 닿으면 더 안 커진다
    var rollTog = false, rollMsgT = 0;
    function needR(){ return SM_R[Math.min(2, sm.t)]; }
    function canRoll(){ return ready && !seated && !game && !fireOn && sm.t < 3 && !(sm.t > 0 && !sm.placed); }
    var ballM = new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 1, emissive: 0x9aa6b4, emissiveIntensity: .3, map: (function(){ var t = snowTex.clone(); t.repeat.set(1, 1); t.needsUpdate = true; return t; })()});
    function newBall(x, z){ if(ball) scene.remove(ball.m); var m = mesh(sphG, ballM, x, .12, z); m.scale.setScalar(.12); scene.add(m); ball = {x: x, z: z, r: .12, held: true, m: m}; }
    function rollDown(){
      if(!canRoll()){
        if(sm.t >= 3) say('설이: 눈사람은 한 사람에 하나예요. 다 만든 눈사람 앞에서 꾸미거나 <b>회수</b>해서 옮겨요.', 3);
        else if(sm.t > 0 && !sm.placed) say('설이: 들고 있는 눈사람부터 눈밭에 놓아요. <kbd>E</kbd>', 2.5);
        rollTog = false; rollBtn(); return;
      }
      sfx.wake();
      if(ball && Math.hypot(ball.x - pos.x, ball.z - pos.z) < ball.r + 1.5){ ball.held = true; rollBtn(); return; }
      var f = frontPt(.6);
      if(!snowOk(f.x, f.z, .12)){ say('설이: 눈은 <b>눈밭</b>에서만 굴릴 수 있어요. 마루 · 집 밖으로 나가요.', 2.5); rollTog = false; rollBtn(); return; }
      newBall(f.x, f.z); rollBtn();
      if(sm.t === 0) say('설이: 그대로 걸어 봐요. 눈덩이가 굴러가며 커져요.', 3);
    }
    function rollUp(){
      rollTog = false; if(!ball){ rollBtn(); return; } var was = ball.held; ball.held = false;
      var full = ball.r >= needR() - .005;
      if(full && sm.t === 0 && was){
        if(!snowOk(ball.x, ball.z, SM_R[0])){ say('설이: 여기는 눈사람을 세우기 좀 그래요. 조금 더 트인 눈밭으로 굴려 가요.', 3); rollBtn(); return; }
        sm = {x: ball.x, z: ball.z, t: 1, acc: 0, name: '', placed: true}; scene.remove(ball.m); ball = null; saveSm(); refreshSm(); net.push(true); sfx.land();
        say('설이: 아래 눈덩이를 세웠어요. 이제 <b>가운데</b> 눈덩이를 굴려 와서 올려요.', 3.5);
      } else if(was && full) say('설이: 다 굴렸어요. 눈사람 옆으로 굴려 가면 위에 올라가요.', 3);
      else if(was) say('설이: 눈덩이를 잠깐 두었어요. 옆에서 다시 <b>F</b>를 누르면 이어서 굴려요.', 2.5);
      rollBtn();
    }
    var rollTxt = '';
    function rollBtn(){
      var b = $('bgRoll'); if(!b) return;
      var show = canRoll() && (ball && ball.held || (ball || snowOk(pos.x, pos.z, .1)) && !nearSpot && near < 0 && $('bgMove').hidden), t = ''; // 굴리는 중엔 어디서든 멈출 수 있게
      if(show){
        var R = needR(), pct = ball ? Math.round(Math.min(1, (ball.r - .12) / (R - .12)) * 100) : 0;
        t = ball && ball.held ? '⛄ ' + SM_TIER[sm.t] + ' 눈덩이 ' + pct + '%' : ball ? '⛄ 이어서 굴리기' : '⛄ 눈 굴리기';
        t += touch ? '' : ' <kbd>F</kbd>';
      }
      b.hidden = !show; b.classList.toggle('on', !!(ball && ball.held));
      if(t !== rollTxt){ rollTxt = t; b.innerHTML = t; }
    }
    function rollTick(dt, moving, wx, wz){
      if(moving && (Math.abs(wx) + Math.abs(wz)) > .01){ var wl = Math.hypot(wx, wz); faceV.x = wx / wl; faceV.z = wz / wl; }
      var holding = (keys['f'] || rollTog) && ball && ball.held;
      if(holding && !canRoll()){ ball.held = false; holding = false; }
      if(holding){
        var R = needR(), tx = pos.x + faceV.x * (ball.r + .45), tz = pos.z + faceV.z * (ball.r + .45), d = Math.hypot(tx - ball.x, tz - ball.z);
        if(d > .001){
          if(snowOk(tx, tz, ball.r)){
            var ax = new THREE.Vector3(tz - ball.z, 0, -(tx - ball.x)).normalize(); ball.m.rotateOnWorldAxis(ax, d / ball.r);
            ball.x = tx; ball.z = tz;
            if(moving && ball.r < R){ ball.r = Math.min(R, ball.r + d * .065); if(ball.r >= R){ sfx.leafGot(true); say(sm.t === 0 ? '설이: 아래 눈덩이 다 됐어요! 세울 곳에서 <b>F</b>를 떼요.' : '설이: ' + SM_TIER[sm.t] + ' 눈덩이 다 됐어요! 눈사람 옆으로 굴려 가요.', 3); } }
            if(moving && Math.random() < dt * 9) sfx.step();
          } else if(time - rollMsgT > 3){ rollMsgT = time; ball.held = false; say('설이: 눈덩이는 <b>눈밭</b>에서만 굴러가요. 다시 <b>F</b>를 눌러 이어서 굴려요.', 2.8); }
        }
        // 다 굴린 눈덩이를 내 눈사람 옆에 가져가면 위로 올린다
        if(ball && ball.r >= R - .005 && sm.t > 0 && sm.t < 3 && sm.placed && Math.hypot(ball.x - sm.x, ball.z - sm.z) < SM_R[0] + ball.r + .35){
          sm.t++; scene.remove(ball.m); ball = null; rollTog = false; saveSm(); refreshSm(); net.push(true); sfx.land(); sfx.ding(1.5);
          if(sm.t >= 3){ say('설이: 눈사람 완성! 이름을 지어 주고 겨울 선물로 꾸며 줘요.', 4); bubble(myBubble, EMO.indexOf('⛄')); T('brew-snowman', '우려요: 눈사람 완성', true); snowTalk(); }
          else say('설이: 가운데를 올렸어요. 이제 작은 <b>머리</b>를 굴려 와요.', 3.5);
        }
      }
      if(ball){ ball.m.scale.setScalar(ball.r); ball.m.position.set(ball.x, ball.r * .92, ball.z); }
      // 회수한 눈사람은 내 앞에 들고 다닌다
      if(smG && sm.t > 0 && !sm.placed){ var cf = frontPt(1.3); smG.position.set(cf.x, .15 + Math.abs(Math.sin(time * 4)) * .05, cf.z); smG.visible = !seated && !game && !fireOn; }
      rollBtn();
    }
    $('bgRoll').addEventListener('click', function(){ if(!ready) return; rollTog = !(ball && ball.held); if(rollTog) rollDown(); else rollUp(); });
    function snowTalk(){
      if(!(sm.t > 0 && sm.placed)) return;
      if(sm.t < 3){
        npcBox('snowman', '<p class="bg-g-top"><b>내 눈사람</b><span>' + sm.t + ' / 3층</span></p>' +
          '<p class="bg-g-tip">다음은 <b>' + SM_TIER[sm.t] + '</b> 눈덩이예요. 눈밭에서 <kbd>F</kbd>를 누른 채 걸어 굴린 뒤, 다 되면 이 옆으로 굴려 와요.</p>' +
          '<div class="bg-acts"><button type="button" class="bg-btn ghost" id="bgSmBack">회수하기</button></div>');
      } else {
        var accs = XM.slice(0, 4).map(function(it, i){ var own = xm.got & (1 << i), on = sm.acc & (1 << i); return '<button type="button" class="bg-btn ' + (on ? '' : 'ghost') + '" data-acc="' + i + '"' + (own ? '' : ' disabled title="' + it.how + '"') + '>' + it.name + (own ? (on ? ' 떼기' : ' 달기') : ' · 아직') + '</button>'; }).join('');
        npcBox('snowman', '<p class="bg-g-top"><b>' + (cleanName(sm.name) || '이름 없는 눈사람') + '</b><span>내 눈사람</span></p>' +
          '<div class="bg-sm-name"><input id="bgSmName" type="text" maxlength="8" autocomplete="off" spellcheck="false" placeholder="눈사람 이름 (8자)" aria-label="눈사람 이름" value=""><button type="button" class="bg-btn" id="bgSmSave">이름 짓기</button></div>' +
          '<p class="bg-g-tip">이름은 같이 접속한 사람에게도 보여요. 한글 · 영문 · 숫자 8자까지, 실명은 적지 마세요.</p>' +
          '<div class="bg-acts bg-acc">' + accs + '</div>' +
          '<p class="bg-g-tip">아직 없는 장식은 <b>겨울 선물</b>로 받아요. <kbd>G</kbd></p>' +
          '<div class="bg-acts"><button type="button" class="bg-btn ghost" id="bgSmBack">회수해서 옮기기</button></div>');
        var ni = $('bgSmName'); ni.value = sm.name || '';
        var save = function(){ var v = cleanName(ni.value); if(ni.value.trim() && !v){ say('설이: 그 이름은 쓸 수 없어요. 다른 이름으로 지어 줘요.', 2.5); return; } sm.name = v; saveSm(); refreshSm(); net.push(true); say(v ? '설이: 오늘부터 <b>' + v + '</b>예요.' : '설이: 이름을 지웠어요.', 2.5); snowTalk(); };
        $('bgSmSave').addEventListener('click', save);
        ni.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); save(); } if(e.key === 'Escape'){ ni.blur(); closeNpc(); } });
        [].forEach.call(document.querySelectorAll('#bgGame [data-acc]'), function(b){ b.addEventListener('click', function(){ var i = +b.getAttribute('data-acc'); if(!(xm.got & (1 << i))) return; sm.acc ^= 1 << i; saveSm(); refreshSm(); net.push(true); sfx.leafGot(); snowTalk(); }); });
      }
      $('bgSmBack').addEventListener('click', function(){
        sm.placed = false; saveSm(); refreshSm(); net.push(true); closeNpc(); nearSpot = null; $('bgPlay').hidden = true;
        say('설이: 눈사람을 들었어요. 놓고 싶은 <b>눈밭</b>에서 <kbd>E</kbd>를 눌러요.', 3.5);
      });
    }

    // 트리 장식: 사람마다(이름표 없이) 자기 장식이 트리 곳곳에 달린다. 별은 꼭대기에 하나
    function seeded(str){ var h = 2166136261; for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function(){ h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function treeR(y){ var r = 0; TREE_T.forEach(function(p){ var ap = p[2] + p[1] / 2, bs = p[2] - p[1] / 2; if(y >= bs && y <= ap) r = Math.max(r, p[0] * (ap - y) / p[1]); }); return r; }
    function onTree(a, y, out){ var r = treeR(y) + (out || .04); return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); }
    var bulbMats = [0xfff1c2, 0xffd36b, 0x9fe3c0, 0xa9c8ff].map(function(c){ return new THREE.MeshStandardMaterial({color: c, emissive: c, emissiveIntensity: 1.2, roughness: .4}); });
    var ballCols = [0xd9b44a, 0xc7ccd2, 0x3b6ea5, 0x2f6b5a, 0xb8392e, 0xf1ede3].map(function(c){ return M(c, {roughness: .25, metalness: .45}); });
    var caneTex = canvasTex(32, 128, function(x, W, H){ x.fillStyle = '#fbf8f2'; x.fillRect(0, 0, W, H); x.fillStyle = '#c83a32'; for(var i = -2; i < 12; i++){ x.save(); x.translate(0, i * 14); x.transform(1, .5, 0, 1, 0, 0); x.fillRect(0, 0, W, 6); x.restore(); } });
    caneTex.wrapS = caneTex.wrapT = THREE.RepeatWrapping; var caneM = new THREE.MeshStandardMaterial({map: caneTex, roughness: .5});
    var starShape = new THREE.Shape(); for(var si = 0; si < 10; si++){ var sa = si / 10 * Math.PI * 2 + Math.PI / 2, sr = si % 2 ? .16 : .38; if(si) starShape.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else starShape.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); }
    var star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, {depth: .08, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1}), new THREE.MeshStandardMaterial({color: 0xffd36b, emissive: 0xffb330, emissiveIntensity: 1.1, roughness: .35, metalness: .3}));
    star.position.set(0, 6.25, 0); star.visible = false; treeG.add(star);
    var treeGlow = new THREE.PointLight(0xffd59a, 0, 7, 1.6); treeGlow.position.set(0, 3.4, 1.2); treeG.add(treeGlow);
    var bulbGeo = new THREE.SphereGeometry(.075, 8, 6), ornGeo = new THREE.SphereGeometry(.14, 14, 10), caneGeo = new THREE.CylinderGeometry(.022, .022, .24, 8), hookGeo = new THREE.TorusGeometry(.05, .022, 6, 12, Math.PI);
    var decos = {}; // 주인(나 = 'me' · 다른 사람 id)마다 {bits, g}
    function decoBuild(seedStr, bits){
      var g = new THREE.Group(), rnd = seeded(seedStr), a0 = rnd() * Math.PI * 2;
      if(bits & 8) for(var i = 0; i < 30; i++){ var t = i / 29, y = 1.15 + t * 4.7, p = onTree(a0 + t * Math.PI * 2 * 3.3, y, .05); g.add(mesh(bulbGeo, bulbMats[i % 4], p.x, p.y, p.z, false)); }
      if(bits & 4) for(i = 0; i < 8; i++){ var y2 = 1.1 + rnd() * 4.2, p2 = onTree(rnd() * Math.PI * 2, y2, .13); g.add(mesh(ornGeo, ballCols[Math.floor(rnd() * ballCols.length)], p2.x, p2.y - .06, p2.z, false)); }
      if(bits & 1) for(i = 0; i < 5; i++){
        var y3 = 1.2 + rnd() * 3.8, a3 = rnd() * Math.PI * 2, p3 = onTree(a3, y3, .1), cn = new THREE.Group(); cn.position.copy(p3); cn.rotation.y = -a3 + Math.PI / 2; cn.scale.setScalar(1.5);
        cn.add(mesh(caneGeo, caneM, 0, -.08, 0, false));
        var hk = mesh(hookGeo, caneM, .05, .04, 0, false); cn.add(hk); g.add(cn);
      }
      return g;
    }
    function decoSet(owner, seedStr, bits){
      var d = decos[owner];
      if(d && d.bits === bits) return;
      if(d){ treeDeco.remove(d.g); disposeGroup(d.g); }
      if(!bits){ delete decos[owner]; } else { decos[owner] = {bits: bits, g: decoBuild(seedStr, bits)}; treeDeco.add(decos[owner].g); }
      var anyStar = false, anyBulb = false; for(var k in decos){ if(decos[k].bits & 2) anyStar = true; if(decos[k].bits & 8) anyBulb = true; }
      star.visible = anyStar; treeGlow.intensity = anyBulb ? 2.2 : anyStar ? 1 : 0;
    }
    function myDeco(){ decoSet('me', me.id, xm.tree & (xm.got >> 4)); }
    function treeTalk(){
      var rows = XM.slice(4).map(function(it, j){ var i = j + 4, own = xm.got & (1 << i), on = xm.tree & (1 << j); return '<button type="button" class="bg-btn ' + (on ? '' : 'ghost') + '" data-tree="' + j + '"' + (own ? '' : ' disabled title="' + it.how + '"') + '>' + it.name + (own ? (on ? ' 떼기' : ' 달기') : ' · 아직') + '</button>'; }).join('');
      var n = 0; for(var k in decos) if(k !== 'me') n++;
      npcBox('tree', '<p class="bg-g-top"><b>크리스마스 트리</b><span>장식 ' + (function(){ var c = 0; for(var j = 0; j < 4; j++) if(xm.tree & xm.got >> 4 & (1 << j)) c++; return c; })() + ' / 4</span></p>' +
        '<p class="bg-npc-say">“전구 · 별 · 방울 · 지팡이 사탕. 받은 겨울 선물을 달아 봐요.”</p>' +
        '<div class="bg-acts bg-acc">' + rows + '</div>' +
        '<p class="bg-g-tip">' + (n ? '지금 ' + n + '명이 단 장식도 함께 걸려 있어요. ' : '') + '같이 접속한 사람에게도 내 장식이 보여요. 아직 없는 장식은 <b>겨울 선물</b> <kbd>G</kbd></p>');
      [].forEach.call(document.querySelectorAll('#bgGame [data-tree]'), function(b){ b.addEventListener('click', function(){ var j = +b.getAttribute('data-tree'); if(!(xm.got & (1 << (j + 4)))) return; xm.tree ^= 1 << j; saveXm(); myDeco(); net.push(true); sfx.leafGot(true); if(xm.tree & (1 << j)) bubble(myBubble, EMO.indexOf('✨')); treeTalk(); }); });
    }
    // 다른 사람의 눈사람 · 눈덩이 · 트리 장식 (받은 숫자는 범위를 다시 확인한다)
    var peerSm = {};
    function peerXmas(id, p, m){
      decoSet(id, id, isNum(m.xt) && m.xt % 1 === 0 && m.xt >= 0 && m.xt <= 15 ? m.xt : 0);
      var q = peerSm[id] || (peerSm[id] = {g: null, sig: '', b: null}), a = Array.isArray(m.sm) && m.sm.length === 5 && m.sm.every(isNum) ? m.sm : null, sig = '', pos2 = '';
      var nm2 = typeof m.sn === 'string' ? cleanName(m.sn) : '';
      if(a){ var x = num(a[0], -26, 42), z = num(a[1], -7, 13), t = a[2], ac = a[3];
        // 놓을 수 없는 자리(마루 · 집 · 놀이 자리 · 나무 둘레)에 있다고 온 눈사람은 그리지 않는다
        if(x != null && z != null && t % 1 === 0 && t >= 1 && t <= 3 && ac % 1 === 0 && ac >= 0 && ac <= 15 && a[4] === 1 && snowOk(x, z, SM_R[0])){ sig = t + '/' + ac + '/' + (t >= 3 ? nm2 : ''); pos2 = x + '/' + z; q.x = x; q.z = z; q.t = t; q.ac = ac; } }
      if(sig !== q.sig){
        if(q.g){ scene.remove(q.g); disposeGroup(q.g); q.g = null; }
        q.sig = sig; if(sig){ q.g = buildSnowman(q.t, q.ac, q.t >= 3 ? nm2 : ''); scene.add(q.g); }
      }
      if(q.g && pos2 !== q.pos){ q.g.position.set(q.x, 0, q.z); } // 옮기기만 했으면 새로 만들지 않고 자리만 바꾼다
      if(pos2 !== q.pos || !sig){ q.pos = pos2; snowObstUpdate(); }
      var sb = Array.isArray(m.sb) && m.sb.length === 3 && m.sb.every(isNum) ? m.sb : null, bx = sb && num(sb[0], -26, 42), bz = sb && num(sb[1], -7, 13), br = sb && num(sb[2], .1, .6);
      if(sb && bx != null && bz != null && br != null){ if(!q.b){ q.b = mesh(sphG, ballM, 0, 0, 0); scene.add(q.b); } if(q.bx != null){ var dd = Math.hypot(bx - q.bx, bz - q.bz); if(dd > .001 && dd < 2) q.b.rotateOnWorldAxis(new THREE.Vector3(bz - q.bz, 0, -(bx - q.bx)).normalize(), dd / br); } q.bx = bx; q.bz = bz; q.b.scale.setScalar(br); q.b.position.set(bx, br * .92, bz); }
      else if(q.b){ scene.remove(q.b); q.b = null; q.bx = null; }
    }
    function isNum(v){ return typeof v === 'number' && isFinite(v); }
    // 다시 만들거나 지울 때 그 무리만의 모양 · 이름표 그림을 GPU에서 내린다 (같이 쓰는 모양 · 재질은 그대로)
    function disposeGroup(g){ var shared = [sphG, bulbGeo, ornGeo, caneGeo, hookGeo]; g.traverse(function(o){ if(o.geometry && !o.isSprite && shared.indexOf(o.geometry) < 0) o.geometry.dispose(); if(o.isSprite && o.material){ if(o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
    function peerXmasDrop(id){ var q = peerSm[id]; if(q){ if(q.g){ scene.remove(q.g); disposeGroup(q.g); } if(q.b) scene.remove(q.b); delete peerSm[id]; snowObstUpdate(); } decoSet(id, id, 0); }
    // 트리 전구 반짝임 · 별 빛 · 눈사람 이름표는 가까이에서만
    var visT = 0, visLast = 0;
    // 12/15 내리는 눈: 플레이어 둘레 상자 안에서 송이가 흔들리며 내려오고, 바닥에 닿으면 위로 돌아간다 (집 안 · 불멍 땐 숨김)
    var FALL_N = 1400, FBX = 46, FBY = 16, FBZ = 36, fallP = new Float32Array(FALL_N * 3), fallS = [];
    for(var fi = 0; fi < FALL_N; fi++){ fallS.push({x: Math.random() * FBX, y: Math.random() * FBY, z: Math.random() * FBZ, v: .7 + Math.random() * .7, w: Math.random() * 6.28}); }
    var fallGeo = new THREE.BufferGeometry(); fallGeo.setAttribute('position', new THREE.BufferAttribute(fallP, 3));
    var fallTex = canvasTex(32, 32, function(x){ var g = x.createRadialGradient(16, 16, 0, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); });
    var snowfall = new THREE.Points(fallGeo, new THREE.PointsMaterial({size: .26, map: fallTex, transparent: true, depthWrite: false, opacity: .95}));
    snowfall.frustumCulled = false; scene.add(snowfall);
    function snowfallTick(dt){
      snowfall.visible = cozy < .5;
      if(!snowfall.visible) return;
      var ox = pos.x - FBX / 2, oz = pos.z - FBZ / 2 + 4;
      for(var i = 0; i < FALL_N; i++){
        var s = fallS[i]; s.y -= dt * s.v; if(s.y < 0) s.y += FBY;
        var wx = s.x + Math.sin(time * .8 + s.w) * .35 + time * .15, wz = s.z + Math.cos(time * .6 + s.w) * .25;
        fallP[i * 3] = ox + (((wx - ox) % FBX) + FBX) % FBX; fallP[i * 3 + 1] = s.y; fallP[i * 3 + 2] = oz + (((wz - oz) % FBZ) + FBZ) % FBZ;
      }
      fallGeo.attributes.position.needsUpdate = true;
    }
    function xmasTick(dt){
      snowfallTick(dt);
      bulbMats.forEach(function(m, i){ m.emissiveIntensity = .7 + .6 * Math.max(0, Math.sin(time * 2.2 + i * 1.7)); });
      star.rotation.y = Math.sin(time * .6) * .5; star.material.emissiveIntensity = .9 + Math.sin(time * 3) * .2;
      var labs = [smG].concat(Object.keys(peerSm).map(function(k){ return peerSm[k].g; }));
      labs.forEach(function(g){ if(g && g.userData.label) g.userData.label.visible = camPos.distanceTo(g.position) < 18 && !game; });
      var nowV = performance.now(); if(visLast) visT += Math.min(1, (nowV - visLast) / 1000); visLast = nowV; // 실제로 지난 시간 (느린 화면에서도)
      if(visT > 300 || time > 300) gainX('carrot'); // 마루에 5분 (이 탭을 보고 있는 시간)
    }
    refreshSm(); myDeco();

    function leafTex(kind){
      var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
      if(kind === 'snow'){
        var rg2 = x.createRadialGradient(28, 26, 4, 32, 32, 28); rg2.addColorStop(0, '#ffffff'); rg2.addColorStop(1, '#cfd9e2');
        x.fillStyle = rg2; x.beginPath(); x.arc(32, 32, 26, 0, Math.PI * 2); x.fill();
      } else {
        x.translate(32, 32); x.rotate(-.6);
        x.fillStyle = kind === 'gold' ? '#e2b33c' : '#5f9a3a';
        x.beginPath(); x.ellipse(0, 0, 13, 27, 0, 0, Math.PI * 2); x.fill();
        x.strokeStyle = kind === 'gold' ? '#fff3c4' : '#cfe6a8'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, -24); x.lineTo(0, 24); x.stroke();
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -21, 9, 6, 0, 0, Math.PI * 2); x.fill();
      }
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    var ITEM = {leaf: {tex: leafTex('leaf'), pts: 1, size: .55}, gold: {tex: leafTex('gold'), pts: 3, size: .6}, snow: {tex: leafTex('snow'), pts: -2, size: .5}};
    var game = null, nearSpot = null;
    var best = (function(){ try { var b = JSON.parse(localStorage.getItem('seoli.best') || '{}'); var today = new Date().toISOString().slice(0, 10); return b.d === today ? b : {d: today, leaf: 0, pour: 0}; } catch(e){ return {leaf: 0, pour: 0}; } })();
    function saveBest(){ try { localStorage.setItem('seoli.best', JSON.stringify(best)); } catch(e){} }
    $('bgPlay').addEventListener('click', function(){ if(nearSpot) startGame(nearSpot.kind); });

    function gameBox(html){ var b = $('bgGame'); b.innerHTML = html; b.hidden = false; return b; }
    function startGame(kind){
      if(game || seated || fireOn) return;
      if(kind === 'sage' || kind === 'omok') return npcTalk(kind);
      if(kind === 'tree') return treeTalk();
      if(kind === 'snowman') return snowTalk();
      if(kind === 'place') return placeSm();
      if(kind === 'fire') return fireStart();
      closeNpc(); $('bgMove').hidden = true;
      $('bgPlay').hidden = true; $('bgSit').hidden = true; $('bgSay').hidden = true; sayT = 0; near = -1;
      T('brew-game-' + kind, '우려요: ' + (kind === 'leaf' ? '찻잎 받기' : '따르기') + ' 시작');
      if(kind === 'leaf'){
        pos.set(0, 0, LANE_Z);
        game = {kind: 'leaf', t: 30, score: 0, items: [], next: .6, stun: 0};
        headBasket.position.y = bowlOn() ? 1.25 : HEAD_Y; headBasket.visible = true; basketLeaves.forEach(function(l){ headBasket.remove(l); }); basketLeaves = [];
        gameBox('<p class="bg-g-top"><b id="bgGScore">찻잎 0</b><span id="bgGTime">30초</span></p>' + howTip('머리에 인 <b>바구니</b>로 찻잎을 받아요. ← → (또는 화면 누르기)로 움직이고 <b>Space</b>로 뛰어올라요. <b class="g">금빛 잎</b>은 3점, <b class="s">눈뭉치</b>는 -2점.'));
      } else {
        pos.set(SPOTS[1].x + 1.15, 0, SPOTS[1].z - .75); spr.userData.dir = -1;
        game = {kind: 'pour', round: 0, total: 0, fill: 0, rate: 0, holding: false, drip: 0, line: 0, wait: 0, results: []};
        gameBox('<p class="bg-g-top"><b id="bgGScore">0점</b><span id="bgGTime">1 / 3잔</span></p>' +
          '<div class="bg-cup"><i class="tea" id="bgCupTea"></i><i class="line" id="bgCupLine"></i></div>' +
          howTip('꾹 누르고 있다가 <b>선</b>에서 떼요. 넘치면 0점이에요.') + '<p class="bg-g-tip" id="bgGTip"></p>' +
          '<button type="button" class="bg-btn" id="bgPourBtn">꾹 눌러 따르기 <kbd>Space</kbd></button>');
        var btn = $('bgPourBtn');
        var down = function(e){ if(e) e.preventDefault(); if(game && game.kind === 'pour' && !game.wait && !game.holding && !game.drip){ game.holding = true; } };
        var up = function(){ if(game && game.kind === 'pour' && game.holding){ game.holding = false; game.drip = .16; } };
        btn.addEventListener('pointerdown', down); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function(t){ btn.addEventListener(t, up); });
        game.down = down; game.up = up;
        pourRound();
      }
    }
    // 12/11 놀이 중간에 나가기 (버튼 · Esc): 기록 없이 끝내고 놀이 자리 앞에 선다
    // 12/11(3차) 나가기는 화면 오른쪽 위 버튼 하나로 (놀이 · 불멍 둘 다)
    $('bgExit').addEventListener('click', function(){ if(game) quitGame(); else if(fireOn) fireStop(); });
    // 놀이 설명: 3초 뒤 저절로 접히고, 누르면(또는 H) 다시 펼친다
    function howTip(html){
      clearTimeout(howT); howT = setTimeout(function(){ var h = $('bgHow'); if(h && !h.dataset.touched) foldHow(true); }, 3000);
      return '<button type="button" class="bg-g-how" id="bgHow" aria-expanded="true" title="놀이 방법 접기/펴기 (H)"><span class="how-full">' + html + '</span><span class="how-mini">? 놀이 방법 보기 <kbd>H</kbd></span></button>';
    }
    var howT = 0;
    function foldHow(auto){
      var h = $('bgHow'); if(!h) return;
      var fold = auto === true ? true : !h.classList.contains('fold'); if(auto !== true) h.dataset.touched = '1';
      h.classList.toggle('fold', fold); h.setAttribute('aria-expanded', !fold);
    }
    $('bgGame').addEventListener('click', function(e){ if(e.target.closest && e.target.closest('#bgHow')) foldHow(); });
    function quitGame(){
      if(!game) return; var kind = game.kind;
      if(kind === 'leaf') game.items.forEach(function(it){ scene.remove(it.s); });
      if(kind === 'pour' && game.up) game.up();
      game = null; nearSpot = null; goTo = null; headBasket.visible = false; $('bgGame').hidden = true;
      pos.set(SPOTS[kind === 'leaf' ? 0 : 1].x, 0, LANE_Z + .6); net.push(true);
      say('설이: 놀이를 그만뒀어요. 언제든 다시 해요.', 2.5);
    }
    // ── 12/11(3차) 불멍: 통나무집 모닥불 앞 방석에 앉아 불을 본다. 걷기 키 · Esc · 나가기 버튼으로 일어난다 ──
    var fireOn = null, FIRE_LINES = [[25, '설이: 불꽃이 춤추는 것 좀 봐요잉.'], [60, '설이: 벌써 1분이나 멍때렸어요. 더 있어도 돼요.'], [120, '설이: 타닥타닥 소리만 남았네요.']];
    function fireStart(){
      if(fireOn || seated || game) return;
      closeNpc(); goTo = null; near = -1; nearSpot = null; $('bgPlay').hidden = true; $('bgSit').hidden = true; $('bgMove').hidden = true;
      // 12/14(4차) 화덕 둘레 어디서든: 지금 선 쪽에서 불을 바라보고 앉는다
      var fa = Math.hypot(pos.x - FX, pos.z - FZ) > .3 ? Math.atan2(pos.z - FZ, pos.x - FX) : Math.PI / 2;
      fireOn = {t: 0, line: 0, a: fa}; pos.set(FX + Math.cos(fa) * 1.55, PIT_Y, FZ + Math.sin(fa) * 1.55); jumpV = 0; jumpY = 0; net.push(true);
      T('brew-fire', '우려요: 불멍');
      say('설이: 타닥타닥. 아무 생각 말고 불만 봐요.', 4);
    }
    function fireStop(){
      if(!fireOn) return;
      var fa = fireOn.a; fireOn = null; pos.set(FX + Math.cos(fa) * (PIT_R + .65), .3, FZ + Math.sin(fa) * (PIT_R + .65)); net.push(true);
      say('설이: 몸이 노곤노곤해졌어요. 또 와요.', 2.5);
    }
    // 밥그릇 설이 ↔ 기본 모습 (Z)
    function toggleSkin(){
      if(!skin.has){ say('설이: 다른 사람에게 차를 ' + SKIN_TEA + '번 받으면 <b>차 신선</b> 스승님이 새 모습을 주셔요. (지금 ' + Math.min(bag.tt, SKIN_TEA) + ' / ' + SKIN_TEA + ')', 3.5); return; }
      skin.on = !skin.on; saveSkin(); net.push(true); talkBar(); bubble(myBubble, EMO.indexOf('✨')); sfx.leafGot(true);
      say(skin.on ? '설이: 밥그릇 물고 출발해요.' : '설이: 원래 모습으로 돌아왔어요.', 2);
      if(npcOpen === 'sage') sageTalk();
    }
    function pourRound(){
      game.fill = 0; game.rate = 0; game.drip = 0; game.holding = false; game.wait = 0;
      game.line = .55 + Math.random() * .3;
      $('bgCupLine').style.bottom = (game.line * 100) + '%'; $('bgCupTea').style.height = '0%';
      $('bgGTime').textContent = (game.round + 1) + ' / 3잔';
    }
    function pourScore(){
      var f = game.fill, l = game.line, pts, msg;
      if(f > l + .03){ pts = 0; msg = '넘쳐 부렀어요!'; }
      else { pts = Math.max(0, Math.round(100 - Math.abs(l - f) * 400)); msg = pts >= 90 ? '딱 맞았어요!' : pts >= 60 ? '거의 맞았어요.' : '조금 모자라요.'; }
      game.total += pts; game.round++; game.wait = 1.1;
      $('bgGScore').textContent = game.total + '점'; $('bgGTip').textContent = msg + ' (' + pts + '점)';
      bubble(myBubble, EMO.indexOf(pts >= 90 ? '🎉' : pts === 0 ? '😱' : '🙂'));
    }
    function endGame(){
      var g = game, kind = g.kind, score = kind === 'leaf' ? g.score : g.total;
      if(kind === 'leaf') g.items.forEach(function(it){ scene.remove(it.s); });
      game = null; nearSpot = null; goTo = null; headBasket.visible = false;
      var isBest = score > (best[kind] || 0); if(isBest){ best[kind] = score; saveBest(); }
      gainX(kind === 'leaf' ? 'branch' : 'ball');
      send({t: 'score', id: me.id, g: kind, v: score}); net.push(true); board();
      T('brew-game-end', '우려요: 놀이 끝', true);
      var unit = kind === 'leaf' ? '찻잎 ' + score + '개' : score + '점 / 300';
      gameBox('<p class="bg-g-top"><b>' + (kind === 'leaf' ? '찻잎 받기' : '따르기 놀이') + ' 끝</b></p>' +
        '<p class="bg-g-res">' + unit + '</p><p class="bg-g-tip">' + (isBest ? '오늘 내 최고 기록이에요!' : '오늘 내 최고: ' + best[kind] + (kind === 'leaf' ? '개' : '점')) + '</p>' +
        '<div class="bg-acts"><button type="button" class="bg-btn" id="bgAgain">한 번 더</button><button type="button" class="bg-btn ghost" id="bgQuit">그만하기</button></div>');
      $('bgAgain').addEventListener('click', function(){ $('bgGame').hidden = true; startGame(kind); });
      $('bgQuit').addEventListener('click', function(){ $('bgGame').hidden = true; pos.set(SPOTS[kind === 'leaf' ? 0 : 1].x, 0, LANE_Z + .6); });
      bubble(myBubble, EMO.indexOf(isBest ? '🎉' : '👏'));
    }
    addEventListener('keydown', function(e){
      if(!game || game.kind !== 'pour' || !document.body.classList.contains('view-brew')) return;
      var k = keyOf(e); if(k === ' ' || k === 'enter'){ e.preventDefault(); if(!e.repeat) game.down(); }
    });
    addEventListener('keyup', function(e){ if(game && game.kind === 'pour' && (keyOf(e) === ' ' || keyOf(e) === 'enter')) game.up(); });

    function gameTick(dt){
      if(!game) return;
      if(game.kind === 'leaf'){
        game.t -= dt; game.next -= dt; if(game.stun > 0) game.stun -= dt;
        if(game.next <= 0){
          var r = Math.random(), kind = r < .1 ? 'gold' : r < .32 ? 'snow' : 'leaf', it = ITEM[kind];
          var s = new THREE.Sprite(new THREE.SpriteMaterial({map: it.tex, transparent: true, depthWrite: false}));
          s.scale.set(it.size, it.size, 1); s.position.set((Math.random() * 2 - 1) * 3.5, 7, LANE_Z + .1);
          scene.add(s); game.items.push({s: s, k: kind, v: 2.2 + Math.random() * 1.2 + (30 - game.t) * .05, w: Math.random() * 6});
          game.next = Math.max(.28, .62 - (30 - game.t) * .011);
        }
        for(var i = game.items.length - 1; i >= 0; i--){
          var o = game.items[i]; o.s.position.y -= o.v * dt; o.s.position.x += Math.sin(time * 2 + o.w) * dt * .5;
          o.s.material.rotation = Math.sin(time * 3 + o.w) * .5;
          // 바구니(머리 위) 높이에서 바구니 폭 안에 들어오면 받는다
          var y = o.s.position.y, by = pos.y + headBasket.position.y + .4;
          if(y < by + .3 && y > by - .3 && Math.abs(o.s.position.x - pos.x) < .65){
            game.score = Math.max(0, game.score + ITEM[o.k].pts); scene.remove(o.s); game.items.splice(i, 1);
            if(o.k === 'snow'){ game.stun = .6; bubble(myBubble, EMO.indexOf('😵')); sfx.bump(); } else { if(o.k === 'gold') bubble(myBubble, EMO.indexOf('✨')); sfx.leafGot(o.k === 'gold'); if(basketLeaves.length < 14){ var bl = mesh(new THREE.SphereGeometry(.07, 6, 4), o.k === 'gold' ? M(0xe2b33c) : leafM, (Math.random() - .5) * .5, .26 + basketLeaves.length * .006, (Math.random() - .5) * .5, false); bl.scale.set(1, .35, 1.8); bl.rotation.y = Math.random() * 6; headBasket.add(bl); basketLeaves.push(bl); } }
            continue;
          }
          if(y < -.2){ scene.remove(o.s); game.items.splice(i, 1); }
        }
        $('bgGScore').textContent = '찻잎 ' + game.score; $('bgGTime').textContent = Math.max(0, Math.ceil(game.t)) + '초';
        if(game.t <= 0) endGame();
      } else {
        if(game.wait > 0){ game.wait -= dt; if(game.wait <= 0){ game.wait = 0; if(game.round >= 3) return endGame(); pourRound(); } return; }
        if(game.holding){ game.rate = Math.min(1.1, game.rate + dt * .9); game.fill += (.08 + game.rate * .45) * dt; }
        else if(game.drip > 0){ game.fill += (.08 + game.rate * .45) * dt * .8; game.drip -= dt; if(game.drip <= 0){ game.drip = 0; pourScore(); } }
        if(game.fill > 1.02 && game.holding){ game.holding = false; game.drip = 0; pourScore(); }
        $('bgCupTea').style.height = Math.min(100, game.fill * 100) + '%';
      }
    }

    // 오늘 마루 최고 기록 (지금 접속한 사람 + 나)
    function board(){
      var top = {leaf: [best.leaf || 0, nameOf(me.nm, me.n)], pour: [best.pour || 0, nameOf(me.nm, me.n)]};
      for(var k in peers){ var p = peers[k]; ['leaf', 'pour'].forEach(function(g3){ if((p.b && p.b[g3] || 0) > top[g3][0]) top[g3] = [p.b[g3], nameOf(p.nm, p.n)]; }); }
      var parts = [];
      if(top.leaf[0]) parts.push('찻잎 ' + top.leaf[1] + ' ' + top.leaf[0] + '개');
      if(top.pour[0]) parts.push('따르기 ' + top.pour[1] + ' ' + top.pour[0] + '점');
      var el = $('bgBoard'); el.textContent = parts.length ? '오늘 마루 최고 · ' + parts.join(' · ') : ''; el.hidden = !parts.length;
    }
    board();


    // ── 인증샷: 지금 화면을 찍어 날짜 · 이름 띠를 붙여 저장한다 ──
    // 컴퓨터: 다운로드 폴더에 바로 저장 · 안드로이드: 다운로드(갤러리 Download 앨범) · 아이폰: 공유 창에서 '이미지 저장'으로 사진 앱에 저장
    var shotBusy = false;
    function takeShot(){
      if(shotBusy || !ready) return; shotBusy = true;
      renderer.render(scene, camera); // 같은 순간에 읽어야 빈 화면이 안 나온다
      var W = canvas.width, H = canvas.height, bar = Math.round(Math.max(56, H * .09));
      var c = document.createElement('canvas'); c.width = W; c.height = H + bar; var x = c.getContext('2d');
      x.drawImage(canvas, 0, 0);
      x.fillStyle = '#f8f5ee'; x.fillRect(0, H, W, bar);
      var d = new Date(), pad = function(v){ return (v < 10 ? '0' : '') + v; };
      var day = d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
      var fs = Math.round(bar * .36);
      x.textBaseline = 'middle'; x.fillStyle = '#3e5b45'; x.font = '700 ' + fs + 'px "Noto Serif KR", serif'; x.textAlign = 'left';
      x.fillText('설이네 마루 · 무등산', bar * .4, H + bar / 2);
      x.fillStyle = '#6b6a5e'; x.font = '500 ' + Math.round(fs * .8) + 'px "Noto Sans KR", "Apple Color Emoji", "Segoe UI Emoji", sans-serif'; x.textAlign = 'right';
      x.fillText(nameOf(me.nm, me.n) + (bag.tea ? ' · 받은 차 🍵' + bag.tea : '') + ' · ' + day, W - bar * .4, H + bar / 2);
      var file = 'seoli-maru-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) + '.png';
      var flash = document.createElement('div'); flash.className = 'bg-flash'; stage.appendChild(flash); setTimeout(function(){ flash.remove(); }, 450);
      bubble(myBubble, EMO.indexOf('📸')); sfx.shutter(); T('brew-photo', '우려요: 인증샷', true);
      c.toBlob(function(blob){
        shotBusy = false; if(!blob){ say('설이: 사진을 못 찍었어요. 다시 한 번 눌러 봐요.', 2.5); return; }
        var iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        var f = null; try { f = new File([blob], file, {type: 'image/png'}); } catch(e){}
        if(iOS && f && navigator.canShare && navigator.canShare({files: [f]})){
          // 아이폰은 웹에서 사진 앱에 바로 넣을 수 없어 공유 창을 연다 ('이미지 저장'을 누르면 사진 앱에 들어간다)
          navigator.share({files: [f], title: '설이네 마루 인증샷'}).catch(function(){});
          say('설이: 찰칵! <b>이미지 저장</b>을 누르면 사진 앱에 들어가요.', 3.5); return;
        }
        var url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = file; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
        say('설이: 찰칵! ' + (touch ? '휴대폰 <b>갤러리(다운로드)</b>에' : '<b>다운로드 폴더</b>에') + ' 저장했어요.', 3);
      }, 'image/png');
    }

    // 크기 맞추기
    function resize(){
      var w = stage.clientWidth, h = stage.clientHeight; if(!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w < 600 ? 60 : 48; camera.updateProjectionMatrix();
    }
    var ro = new ResizeObserver(resize); ro.observe(stage); resize();

    // 12/10 길잡이: 다음에 갈 곳 위에 빨간 표시. 찻잎이 없으면 차 신선, 있으면 가까운 빈 방석. 화면 밖이면 가장자리에 붙인다
    var gV = new THREE.Vector3(), gEl = $('bgGuide'), gTx = $('bgGuideTxt');
    function guideTick(){
      var t = null, lbl = '';
      if(ready && !seated && !game && !fireOn && !nearSpot && near < 0){
        if(!skin.has && bag.tt >= SKIN_TEA){ t = [NPCS.sage.x, NPCS.sage.h - .15, NPCS.sage.z]; lbl = '차 신선께 새 모습 받기'; }
        else if(bag.have > 0){
          var bi = -1, bd = 1e9;
          SEATS.forEach(function(p, i){ if(taken(i)) return; var d = Math.hypot(pos.x - p[0], pos.z - p[1]); if(d < bd){ bd = d; bi = i; } });
          if(bi > -1){ t = [SEATS[bi][0], 1.1, SEATS[bi][1]]; lbl = '여기 앉아 차 우리기'; }
        } else if(bag.got < LEAF_DAY){ t = [NPCS.sage.x, NPCS.sage.h - .15, NPCS.sage.z]; lbl = '차 신선께 찻잎 받기'; }
      }
      if(!t){ gEl.hidden = true; return; }
      gV.set(t[0], deckY(t[0], t[2]) + t[1], t[2]).project(camera);
      var W = stage.clientWidth, H = stage.clientHeight, x = (gV.x + 1) / 2 * W, y = (1 - gV.y) / 2 * H, edge = false;
      if(gV.z > 1){ x = W - x; y = H; }
      if(x < 40 || x > W - 40 || y < 40 || y > H - 20){ edge = true; var left = x < W / 2; gTx.textContent = left ? '← ' + lbl : lbl + ' →'; var hw = gEl.offsetWidth / 2 || 80; x = left ? 12 + hw : W - 12 - hw; y = Math.max(H * .45, Math.min(H - 80, y)); }
      else gTx.textContent = lbl;
      gEl.classList.toggle('edge', edge); gEl.style.left = x + 'px'; gEl.style.top = y + 'px'; gEl.hidden = false;
    }

    // 12/11 설이 말풍선: 내 캐릭터 머리 위에 띄운다 (화면 밖으로 나가지 않게 가장자리에 붙인다)
    var sayV = new THREE.Vector3();
    function sayTick(){
      var el = $('bgSay'); if(el.hidden) return;
      var hy = headBasket.visible ? 2.45 : seated ? 1.75 : 2.1; hy += bag.tea > 0 ? .55 : .35;
      sayV.set(pos.x, pos.y + hy, pos.z).project(camera);
      var W = stage.clientWidth, H = stage.clientHeight, bw = el.offsetWidth, bh = el.offsetHeight;
      var x = (sayV.x + 1) / 2 * W, y = (1 - sayV.y) / 2 * H;
      var cx = Math.max(bw / 2 + 8, Math.min(W - bw / 2 - 8, x)), cy = Math.max(bh + 8, Math.min(H - 12, y));
      // 12/14 성윤: 오른쪽 위 버튼 줄(소리 · 노래 · 선물 · 인증샷)과 겹치면 그 줄 아래로 내린다
      var tb = $('bgSnd') && $('bgSnd').parentNode;
      if(tb && tb.offsetParent){ var sr = stage.getBoundingClientRect(), r = tb.getBoundingClientRect();
        if(cx + bw / 2 > r.left - sr.left - 6 && cx - bw / 2 < r.right - sr.left + 6) cy = Math.max(cy, r.bottom - sr.top + bh + 8); }
      el.style.left = cx + 'px'; el.style.top = cy + 'px';
      el.style.setProperty('--tail', Math.max(16, Math.min(bw - 16, bw / 2 + (x - cx))) + 'px');
    }

    // ── 12/11(3차) 모닥불 · 통나무집: 불꽃 일렁임, 불티, 불빛 깜빡임, 굴뚝 연기, 소리. 집 안에선 지붕 · 앞벽을 걷고 바깥 빛을 줄인다 ──
    var cozy = 0, wasBusy = false;
    function fireTick(dt){
      var inside = area === 'cabin' || !!fireOn;
      // 안에 있을 땐 앞벽을 걷어 앞에서 들여다본다. 카메라가 집 안쪽 깊이 들어와 앞벽을 보고 있으면 앞벽을 다시 세운다
      cabinFront.visible = !inside || camPos.z < cF - 1.2;
      cozy += ((inside ? 1 : 0) - cozy) * Math.min(1, dt * 2.5);
      sun.intensity = 1.6 - cozy * 1.05; hemi.intensity = .95 - cozy * .4;
      var fl = .8 + Math.sin(time * 9.3) * .08 + Math.sin(time * 23.7) * .06 + Math.random() * .08;
      fireLight.intensity = (3.5 + cozy * 5) * fl; coal.material.emissiveIntensity = 1.1 + fl * .5;
      flames.forEach(function(f, i){
        var u = f.userData, w = Math.sin(time * u.sp + u.ph), w2 = Math.sin(time * u.sp * 1.7 + u.ph * 2);
        f.scale.set(u.w * (1 + w2 * .12), u.h * (1 + w * .22 + Math.random() * .05), 1);
        f.position.x = u.x + w2 * .03; f.material.opacity = .75 + w * .2; f.material.rotation = w2 * .08;
      });
      var sa = sparks.geometry.attributes.position.array;
      spT.forEach(function(p, i){
        p.t += dt * p.v * .5; if(p.t > 1){ p.t = 0; p.x = (Math.random() - .5) * .4; p.z = (Math.random() - .5) * .4; }
        sa[i * 3] = p.x + Math.sin(time * 3 + p.w) * .12 * p.t; sa[i * 3 + 1] = .2 + p.t * 2.2; sa[i * 3 + 2] = p.z + Math.cos(time * 2 + p.w) * .1 * p.t;
      });
      sparks.geometry.attributes.position.needsUpdate = true; sparks.material.opacity = .9;
      var ma = smoke.geometry.attributes.position.array;
      for(var q = 0; q < 26; q++){ smT[q] = (smT[q] + dt * .07) % 1; var tq = smT[q], out = Math.max(0, tq - .55); ma[q * 3] = CX + Math.sin(q * 5 + time * .5) * (.15 + .4 * tq) + out * 2.2; ma[q * 3 + 1] = 2.6 + tq * (RIDGE + 2.6 - 2.6); ma[q * 3 + 2] = CZ + Math.cos(q * 3 + time * .3) * .2 * tq; }
      smoke.geometry.attributes.position.needsUpdate = true;
      // 소리: 불멍 중엔 가장 크게, 집 안은 크게, 밖은 문에서 멀어질수록 작게
      var d = Math.hypot(pos.x - FX, pos.z - FZ), lv = fireOn ? 1 : inside ? Math.max(.55, 1 - d * .08) : Math.max(0, .5 - (d - 3) * .08);
      if(ready) sfx.fire(lv, dt);
      if(fireOn){
        fireOn.t += dt; var ln = FIRE_LINES[fireOn.line];
        if(fireOn.t >= 20) gainX('bulb');
        if(ln && fireOn.t > ln[0]){ fireOn.line++; say(ln[1], 4); }
        else if(!ln && fireOn.t > 60 * fireOn.line){ fireOn.line++; say('설이: ' + Math.floor(fireOn.t / 60) + '분째 불멍 중이에요.', 3); }
      }
      // 배경음악: 집 안에서는 작게, 불멍 중엔 아주 작게 (불 소리가 들리게). 차 끓일 땐 조금 작게
      if(ready) sfx.bgm(fireOn ? .12 : inside ? .35 : seated ? .6 : 1);
    }

    // 돌리기
    var clock = new THREE.Clock(), time = 0, camPos = new THREE.Vector3(0, 6, 12), camLook = new THREE.Vector3(0, 1, 0);
    function tick(){
      requestAnimationFrame(tick);
      if(!document.body.classList.contains('view-brew') || document.hidden){ clock.getDelta(); sfx.boilStop(); sfx.fireStop(); sfx.bgm(0); visLast = 0; return; }
      var dt = Math.min(.05, clock.getDelta()); time += dt;

      // 걷기
      // 12/11 방향키는 화면 기준 (카메라를 돌려도 ↑는 화면 안쪽). 마우스로 누른 곳으로도 걸어간다. Shift = 1.3배 달리기
      var mx = 0, mz = 0, moving = false, running = false, sx2 = 0, sz2 = 0;
      if(ready && !seated && !fireOn && !(game && game.kind === 'pour')){
        if(keys['arrowleft'] || keys['a']) mx -= 1; if(keys['arrowright'] || keys['d']) mx += 1;
        if(keys['arrowup'] || keys['w']) mz -= 1; if(keys['arrowdown'] || keys['s']) mz += 1;
        mx += joy.x; mz += joy.y;
        var jm = Math.hypot(joy.x, joy.y), inp = Math.hypot(mx, mz) > .12, wx = 0, wz = 0;
        if(game){
          wx = mx;
          if(!inp && goTo){ var gdx = goTo.x - pos.x; if(Math.abs(gdx) > .08) wx = gdx > 0 ? 1 : -1; else goTo = null; }
          if(game.stun > 0) wx *= .25;
        } else if(inp){ goTo = null; var r2 = rotY(mx, mz, view.yaw); wx = r2[0]; wz = r2[1]; }
        else if(goTo){
          var gx = goTo.x - pos.x, gz = goTo.z - pos.z, gd = Math.hypot(gx, gz);
          goTo.t += dt; if(gd < goTo.best - .03){ goTo.best = gd; goTo.t = 0; }
          if(gd < .1 || goTo.t > .7) goTo.done = true;
          else { var sl = Math.min(1, gd * 3); wx = gx / gd * sl; wz = gz / gd * sl; }
        }
        var wm = Math.hypot(wx, wz);
        if(wm > .12){
          moving = true; wx /= Math.max(1, wm); wz /= Math.max(1, wm);
          running = !!(keys['shift'] || jm > .96 || (goTo && goTo.run));
          var spd = 3.4 * (running ? RUN_SPEED : 1);
          var nx = pos.x + wx * spd * dt, nz = pos.z + wz * spd * dt;
          // 나무 · 기둥 · 상 같은 구조물은 지나가지 못하고 둘레를 따라 미끄러진다
          (game ? OBST : OBST.concat(snowObst)).forEach(function(o){ var dx = nx - o[0], dz = nz - o[1], d = Math.hypot(dx, dz); if(d < o[2]){ d = d || .001; nx = o[0] + dx / d * o[2]; nz = o[1] + dz / d * o[2]; } });
          pos.x = Math.max(-25, Math.min(41, nx)); pos.z = Math.max(-6.5, Math.min(12, nz));
          var sc2 = game ? [wx, wz] : rotY(wx, wz, -view.yaw); sx2 = sc2[0]; sz2 = sc2[1];
        }
        if(game){ pos.z = LANE_Z; pos.x = Math.max(-3.6, Math.min(3.6, pos.x)); }
        var z2 = zoneOf(pos.x, pos.z); if(z2 !== area){ area = z2; if(!game) say(area === 'solo' ? '설이: 대숲 정자예요. <b>차 신선</b> 스승님이 찻잎을 나눠 주셔요. 다른 사람은 흐리게 보여요.' : area === 'big' ? '설이: 여섯이 둘러앉는 큰 마루예요. 오른쪽 끝에 <b>집배원 오목눈이</b>가 있어요. 더 가면 <b>통나무집</b>이에요.' : area === 'cabin' ? '설이: 통나무집이에요. 모닥불 소리 들려요?' : '설이: 설이네 마루로 돌아왔어요.', 3); }
        var wasSpot = nearSpot; nearSpot = null;
        if(!game) SPOTS.forEach(function(s){ var sd2 = Math.hypot(pos.x - s.x, pos.z - s.z); if(s.off) return; if(sd2 < (s.r || 1.3) && !(s.r0 && sd2 < s.r0) && (!nearSpot || nearSpot.box)) nearSpot = s; }); // 놀이 · NPC 자리가 눈사람 · 트리보다 먼저
        if(!game && !nearSpot && carryOk()) nearSpot = PLACE_SPOT; // 회수한 눈사람을 들고 있으면 여기 놓기
        if(nearSpot !== wasSpot){
          var pb3 = $('bgPlay'); pb3.hidden = !nearSpot; if(wasSpot && (wasSpot.npc || wasSpot.box)) closeNpc();
          if(nearSpot){
            pb3.innerHTML = (nearSpot.npc || nearSpot.talk ? nearSpot.label : nearSpot.label + ' 시작') + ' <kbd>E</kbd><kbd>Space</kbd>';
            say({leaf: '설이: 하늘에서 눈 찻잎이 내려와요. 받아 볼라요?', pour: '설이: 찻잔 선까지 딱 맞게 따라 볼라요?', sage: '설이: 스승님! 찻잎 좀 나눠 주셔요.', omok: '설이: 오목눈이한테 찻잎을 주면 산 아래 친구한테 초대장을 전해 줘요.', fire: '설이: 모닥불이에요. 앉아서 불 보며 멍때려 볼라요?', tree: '설이: 크리스마스 트리예요. 겨울 선물로 받은 장식을 달아 봐요.', snowman: '설이: 내 눈사람이에요.', place: '설이: 여기 눈사람을 놓을까요?'}[nearSpot.kind], 0);
          } else $('bgSay').hidden = true;
        }
        var wasNear = near; near = -1;
        if(game) wasNear = -1; else
        SEATS.forEach(function(p, i){ if(!taken(i) && Math.hypot(pos.x - p[0], pos.z - p[1]) < 1.1 && (near < 0 || Math.hypot(pos.x - p[0], pos.z - p[1]) < Math.hypot(pos.x - SEATS[near][0], pos.z - SEATS[near][1]))) near = i; });
        $('bgSit').hidden = near < 0;
        if(near > -1 && wasNear < 0) say('설이: 빈 방석이에요. 앉아서 한 잔 우려 볼라요?', 0);
        if(near < 0 && wasNear > -1) $('bgSay').hidden = true;
        if(goTo){
          if(goTo.seat != null && near === goTo.seat){ goTo = null; sit(); }
          else if(goTo.spot && nearSpot === goTo.spot){ var gk = goTo.spot.kind; goTo = null; startGame(gk); }
          else if(goTo.done && !game) goTo = null;
        }
      }
      // 점프
      if(jumpV || jumpY > 0){ jumpV -= 14 * dt; jumpY = Math.max(0, jumpY + jumpV * dt); if(jumpY === 0 && jumpV < 0){ jumpV = 0; sfx.land(); } }
      if(!seated) pos.y = deckY(pos.x, pos.z) + jumpY;
      blob.position.y = .02 - jumpY;
      markT = Math.max(0, markT - dt * 1.4); mark.material.opacity = markT * .8; mark.scale.setScalar(1 + (1 - markT) * .8); mark.visible = markT > 0;
      // 설이 몸짓: 걸을 땐 통통 튀고 살짝 기우뚱, 달릴 땐 달리는 그림으로 더 크게, 위(화면 안쪽)로 갈 땐 뒷모습
      var breathe = Math.sin(time * 2.2) * .02, ph = time * (running ? 15 : 9);
      var hop = moving && !jumpY ? Math.abs(Math.sin(ph)) * (running ? .2 : .12) : 0;
      if(moving && !game){ var sm = Math.hypot(sx2, sz2) || 1; look = sz2 / sm < -.38 && Math.abs(sz2) >= Math.abs(sx2) * .6 ? 'back' : 'front'; }
      if(game || seated) look = 'front';
      if(fireOn) look = 'back';
      if(seated){
        var sip = st.sip > 0 ? Math.sin(Math.min(1, 1.6 - st.sip) * Math.PI) * .06 : 0;
        if(st.sip > 0) st.sip -= dt;
        spr.position.y = sip; spr.scale.set(TW, TH * (1 + breathe * .6), 1); sprMat.rotation = 0;
      } else {
        // 12/11(3차) 스프라이트는 음수 크기로 뒤집히지 않는다: 왼쪽으로 갈 땐 왼쪽 그림(달리기 · 밥그릇 설이)을 쓴다
        var dir = sx2 < -.1 ? -1 : sx2 > .1 ? 1 : (spr.userData.dir || 1); spr.userData.dir = dir;
        var bw = bowlOn(), bk = !bw && look === 'back' && backTex, tx3, w3 = SW, h3 = SH;
        if(bw){ tx3 = dir < 0 ? bowlLTex : bowlTex; h3 = SH * .8; w3 = h3 * aspect(bowlTex, 1.1); }
        else if(bk){ tx3 = backTex; h3 = SH * (fireOn ? .78 : .95); w3 = h3 * aspect(backTex, .716); } // 불멍 중엔 웅크려 앉은 만큼 작게
        else if(running && runTex){ tx3 = dir < 0 ? runLTex : runTex; h3 = SH * .9; w3 = h3 * aspect(runTex, 1.19); }
        else tx3 = moving ? walkFrame(time) : standTex;
        spr.position.y = hop * (running ? .6 : bw ? .5 : .3);
        spr.scale.set(w3, h3 * (1 + (moving ? 0 : breathe)), 1);
        sprMat.map = tx3;
        sprMat.rotation = moving && (running || bk || bw) ? Math.sin(ph) * (running ? .07 : .05) * (bw ? dir * .6 : 1) : 0;
      }
      spr.userData.run = running; spr.userData.look = look;
      blob.scale.set(seated ? .9 : (1 - hop * 1.5) * (1 - Math.min(.5, jumpY * .4)), .6, 1);

      // 단계별 화면 (물 끓이기 · 우리기는 시간이 지나야 넘어간다)
      var wr = teaTick(dt);
      cups.forEach(function(c){ c.tea.position.y = .01 + c.fill * .05; c.tea.material.color.copy(potTea.material.color); });
      var heat = step === 'boil' ? (st.wait ? wr : 0) : step === 'cool' ? 1 : step === 'leaf' ? .6 : .15;
      ember.material.emissiveIntensity = .5 + heat * 1.2 + Math.sin(time * 6) * .1;
      var spa = steam.geometry.attributes.position.array;
      for(var q = 0; q < 40; q++){
        steamT[q] = (steamT[q] + dt * (.4 + heat)) % 1;
        var tq = steamT[q]; spa[q * 3] = KET.x - .34 + Math.sin(q * 7 + time) * .06 * tq - tq * .1; spa[q * 3 + 1] = KET.y + .66 + tq * (.8 + heat * .6); spa[q * 3 + 2] = KET.z + Math.cos(q * 3 + time) * .06 * tq;
      }
      steam.geometry.attributes.position.needsUpdate = true; steam.material.opacity = heat * .55;
      leaves.forEach(function(l){ if(l.position.y > TOP + .18){ l.userData.v += dt * 4; l.position.y -= l.userData.v * dt; l.rotation.y += dt * 3; } });
      for(q = 0; q < 500; q++){ sp[q * 3 + 1] -= dt * (.35 + (q % 5) * .06); sp[q * 3] += Math.sin(time + q) * dt * .1; if(sp[q * 3 + 1] < 0) sp[q * 3 + 1] = 14; }
      snow.geometry.attributes.position.needsUpdate = true;
      if(sayT > 0){ sayT -= dt; if(sayT <= 0) $('bgSay').hidden = true; }
      gameTick(dt); npcTick(dt, time); fireTick(dt); xmasTick(dt);
      rollTick(dt, moving, moving ? wx : 0, moving ? wz : 0);
      net.tick(dt, moving); others(dt, time);
      if(myBubble.t > 0){ myBubble.t -= dt; myBubble.s.visible = myBubble.t > 0; myBubble.s.position.y = seated ? 1.5 : headBasket.visible ? 2.25 : 1.35; }
      myLabel.visible = !myBubble.s.visible && !fireOn; // 불멍 중엔 이름표를 숨겨 불을 가리지 않는다
      myBadge.visible = bag.tea > 0 && !myBubble.s.visible && !fireOn; myBadge.position.y = myLabel.position.y + .27;
      if(cheer > 0){ cheer -= dt; spr.position.y += Math.sin((1 - cheer) * Math.PI * 3) * .05; }

      // 카메라
      var wantPos, wantLook;
      if(seated){
        var nar = stage.clientWidth < 600, se = SEATS[mySeat], TX = se[2], TZ = se[3], ux = se[0] - TX, uz = se[1] - TZ, ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
        var back = nar ? 3.0 : 2.6, side = nar ? .3 : .5;
        wantPos = new THREE.Vector3(TX - ux * back - uz * side, nar ? 3.2 : 2.9, TZ - uz * back + ux * side);
        wantLook = new THREE.Vector3((se[0] + TX) / 2, nar ? .6 : .75, (se[1] + TZ) / 2);
      }
      else if(game && game.kind === 'leaf'){ var nar2 = stage.clientWidth < 600; wantPos = new THREE.Vector3(0, nar2 ? 3.6 : 2.9, LANE_Z + (nar2 ? 12.5 : 8.6)); wantLook = new THREE.Vector3(0, nar2 ? 2.6 : 2.3, LANE_Z); }
      else if(fireOn){ var fca = fireOn.a + .62; wantPos = new THREE.Vector3(FX + Math.cos(fca) * 3.9, 2.6, FZ + Math.sin(fca) * 3.9); wantLook = new THREE.Vector3(FX, .65, FZ); } // 앉은 설이 비스듬히 뒤에서, 설이 옆으로 불이 보이게
      else if(area === 'cabin'){ wantPos = new THREE.Vector3(pos.x, 2.75, pos.z + 4.3); wantLook = new THREE.Vector3(pos.x, .9, pos.z - 1.2); } // 집 안: 천장 아래에서 본다
      else if(game && game.kind === 'pour'){ wantPos = new THREE.Vector3(SPOTS[1].x + .5, 2.2, SPOTS[1].z + 3.4); wantLook = new THREE.Vector3(SPOTS[1].x + .5, 2.0, SPOTS[1].z - .8); }
      else { var far = stage.clientWidth < 600 ? 1.25 : 1, py = pos.y - jumpY * .7; wantPos = new THREE.Vector3(pos.x * .9, py + 2.9 * far, pos.z + 5.0 * far); wantLook = new THREE.Vector3(pos.x, py + 1.0, pos.z - .8); }
      // 12/11 사용자 시점: 끌어서 돌린 만큼(좌우 yaw · 위아래 pitch), 휠로 당긴 만큼(zoom) 기본 카메라를 바꾼다. 놀이 중에는 기본 시점
      if(!game){
        var ox = wantPos.x - wantLook.x, oy = wantPos.y - wantLook.y, oz = wantPos.z - wantLook.z, oh = Math.hypot(ox, oz) || 1, orr = Math.hypot(oh, oy);
        var el2 = Math.max(.06, Math.min(1.45, Math.atan2(oy, oh) + view.pitch)), hz = rotY(ox / oh, oz / oh, view.yaw), rr = orr * view.zoom;
        wantPos.set(wantLook.x + hz[0] * Math.cos(el2) * rr, Math.max(.4, wantLook.y + Math.sin(el2) * rr), wantLook.z + hz[1] * Math.cos(el2) * rr);
      }
      // 집 안에서는 카메라가 벽 · 천장을 뚫고 나가지 않게 (앞쪽은 걷어 낸 앞벽 너머까지)
      if(area === 'cabin' || fireOn){ wantPos.x = Math.max(cL + .35, Math.min(cR - .35, wantPos.x)); wantPos.z = Math.max(cB + .35, Math.min(cF + 2.4, wantPos.z)); wantPos.y = Math.min(wantPos.y, ceilAt(wantPos.z) - .3); }
      var vrb = $('bgViewRs'); if(vrb) vrb.hidden = !viewMoved();
      camPos.lerp(wantPos, Math.min(1, dt * (drag || pinch ? 10 : 4))); camLook.lerp(wantLook, Math.min(1, dt * 5));
      camera.position.copy(camPos); camera.lookAt(camLook);
      if(moving || seated) $('bgMove').hidden = true;
      guideTick(); sayTick();
      var busy = !!(game || fireOn); if(busy !== wasBusy){ wasBusy = busy; $('bgExit').hidden = !busy; $('bgTalk').hidden = busy; }
      $('bgJump').hidden = !(touch && ready && !seated && !(game && game.kind === 'pour'));
      renderer.render(scene, camera);
    }
    tick();
    $('bgCover').hidden = true; ready = true; joyEl.hidden = !touch; canvas.tabIndex = 0;
    $('bgMove').innerHTML = touch ? '← 동그라미를 끌어서 걸어요 (끝까지 밀면 달려요)<br>화면을 끌면 둘러보고, 두 손가락으로 당기면 가까이 봐요' : '<kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> 걷기 · <kbd>Shift</kbd> 달리기 · <kbd>Space</kbd> 점프 · 누른 곳으로 걸어가기<br>끌어서 둘러보기 · 휠로 가까이/멀리 · <kbd>R</kbd> 시점 되돌리기 · <kbd>B</kbd> 노래'; $('bgMove').hidden = false;
    say(bag.have > 0 ? '설이: 어서 와요. 빈 <b>방석</b>에 앉아 한 잔 우려요.' : '설이: 어서 와요. 찻잎부터 받으러 <b>차 신선</b> 스승님께 가 봐요.', 5);
  }
})();
