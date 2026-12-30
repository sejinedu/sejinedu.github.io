
const 재생기 = (() => {

  const 통     = document.getElementById("영상통");
  const 화면칸 = document.getElementById("화면칸");

  let 플레이어 = null;
  let 시계 = null;
  let 듣는이들 = [];

  function 유튜브자막죽이기(p) {
    if (!p) return;
    try { p.unloadModule("captions"); } catch (e) {}
    try { p.unloadModule("cc"); } catch (e) {}
    try { p.setOption("captions", "track", {}); } catch (e) {}
    try { p.setOption("cc", "track", {}); } catch (e) {}
  }
  function 유튜브자막계속죽이기(p) {
    [0, 400, 1200, 2500, 5000].forEach(ㄷ => setTimeout(() => 유튜브자막죽이기(p), ㄷ));
  }

  function 시간알리기() {
    if (!플레이어 || !플레이어.getCurrentTime) return;
    let 지금;
    try { 지금 = 플레이어.getCurrentTime(); } catch (오류) { return; }
    if (typeof 지금 !== "number") return;
    듣는이들.forEach(ㄷ => { try { ㄷ(지금); } catch (오류) {} });
  }

  function 돌리기시작() { 돌리기멈춤(); 시계 = setInterval(시간알리기, 200); }
  function 돌리기멈춤() { if (시계) { clearInterval(시계); 시계 = null; } }

  let API준비 = null;


  const 단추칸     = document.getElementById("전체화면단추들");
  const 나가기단추 = document.getElementById("전체화면나가기");
  const 작게단추   = document.getElementById("자막작게");
  const 크게단추   = document.getElementById("자막크게");



  const 들어갈때사라짐 = 2000;
  const 재생눌렀을때   = 4000;
  const 톡눌렀을때     = 4000;
  let 마지막톡 = 0;
  let 사라질시계 = null;

  let 유튜브떠있나 = true;

  function 돌고있나() {
    try { return 플레이어 && 플레이어.getPlayerState() === 1; } catch (오류) { return false; }
  }

  function 드롭바열렸나() { return !!(자막판 && !자막판.hidden); }

  function 드롭바접기() {
    if (자막판) { 자막판.hidden = true; if (자막메뉴단추) 자막메뉴단추.textContent = "자막 ▾"; }
  }

  function 입히기() {
    if (!단추칸 || 단추칸.hidden) return;
    const 보일까 = 유튜브떠있나 || 드롭바열렸나();
    단추칸.classList.toggle("쉬는중", !보일까);
    if (!보일까) 드롭바접기();
  }

  function 사라질시계걸기(얼마) {
    clearTimeout(사라질시계);
    if (!단추칸 || 단추칸.hidden) return;
    사라질시계 = setTimeout(() => {
      if (!돌고있나()) return;
      유튜브떠있나 = false;
      입히기();
    }, 얼마 || 톡눌렀을때);
  }

  function 보이기(보일까, 얼마) {
    유튜브떠있나 = !!보일까;
    입히기();
    if (보일까) 사라질시계걸기(얼마);
    else clearTimeout(사라질시계);
  }

  function 톡눌렸다() {
    if (!단추칸 || 단추칸.hidden) return;
    보이기(!유튜브떠있나, 톡눌렀을때);
  }

  window.addEventListener("blur", () => {
    if (!단추칸 || 단추칸.hidden || getComputedStyle(단추칸).display === "none") return;
    setTimeout(() => {
      const 지금눈길 = document.activeElement;
      if (!지금눈길 || 지금눈길.tagName !== "IFRAME") return;
      if (!화면칸.contains(지금눈길)) return;

      const 이제 = Date.now();
      if (이제 - 마지막톡 > 260) {
        마지막톡 = 이제;
        톡눌렸다();
      }
      setTimeout(() => { try { window.focus(); } catch (오류) {} }, 0);
    }, 0);
  });

  function 발맞추기(도나) {
    if (!단추칸 || 단추칸.hidden) return;
    if (!도나) { clearTimeout(사라질시계); 유튜브떠있나 = true; 입히기(); }
    else 보이기(true, 재생눌렀을때);
  }

  function 나가기단추보이기() {
    if (!단추칸) return;
    단추칸.hidden = false;
    단추칸.classList.remove("쉬는중");
    사라질시계걸기(들어갈때사라짐);
  }
  function 나가기단추숨기기() {
    if (!단추칸) return;
    단추칸.hidden = true;
    if (자막판) 자막판.hidden = true;
    단추칸.classList.remove("쉬는중");
    clearTimeout(사라질시계);
  }

  function 전체화면중인가() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement) ||
           통.classList.contains("가짜전체화면") ||
           통.classList.contains("가로눕히기");
  }

  if (나가기단추) 나가기단추.addEventListener("click", ㅇ => {
    ㅇ.stopPropagation();
    if (전체화면중인가()) 전체화면바꾸기();
  });

  function 자막크기옮기기(쪽) {
    if (typeof 자막 === "undefined" || !자막.크기목록) return;
    const 목록 = 자막.크기목록();
    const 지금 = 자막.지금크기();
    let 자리 = 목록.findIndex(ㄱ => Math.abs(ㄱ.값 - 지금) < 0.001);
    if (자리 < 0) 자리 = 1;
    자리 = Math.max(0, Math.min(목록.length - 1, 자리 + 쪽));
    자막.크기바꾸기(목록[자리].값);
  }
  function 자막높이옮기기(쪽) {
    if (typeof 자막 === "undefined" || !자막.높이목록) return;
    const 목록 = 자막.높이목록();
    const 지금 = 자막.지금높이();
    let 자리 = 목록.findIndex(ㄱ => Math.abs(ㄱ.값 - 지금) < 0.01);
    if (자리 < 0) 자리 = 0;
    자리 = Math.max(0, Math.min(목록.length - 1, 자리 + 쪽));
    자막.높이바꾸기(목록[자리].값);
  }
  const 내리기단추 = document.getElementById("자막내리기");
  const 올리기단추 = document.getElementById("자막올리기");
  if (내리기단추) 내리기단추.addEventListener("click", ㅇ => { ㅇ.stopPropagation(); 자막높이옮기기(-1); });
  if (올리기단추) 올리기단추.addEventListener("click", ㅇ => { ㅇ.stopPropagation(); 자막높이옮기기(+1); });

  if (작게단추) 작게단추.addEventListener("click", ㅇ => { ㅇ.stopPropagation(); 자막크기옮기기(-1); });
  if (크게단추) 크게단추.addEventListener("click", ㅇ => { ㅇ.stopPropagation(); 자막크기옮기기(+1); });

  const 자막메뉴단추 = document.getElementById("자막메뉴단추");
  const 자막판 = document.getElementById("자막판");
  const 껐켰단추 = document.getElementById("자막껐켰");

  function 자막판열기(열까) {
    if (!자막판) return;
    자막판.hidden = !열까;
    if (자막메뉴단추) 자막메뉴단추.textContent = 열까 ? "자막 ▴" : "자막 ▾";
    if (열까) 사라질시계걸기(톡눌렀을때);
    else 입히기();
  }

  if (자막메뉴단추) 자막메뉴단추.addEventListener("click", ㅇ => {
    ㅇ.stopPropagation();
    자막판열기(자막판.hidden);
  });

  if (껐켰단추) 껐켰단추.addEventListener("click", ㅇ => {
    ㅇ.stopPropagation();
    if (typeof 자막 === "undefined" || !자막.켜고끄기) return;
    const 켜졌나 = 자막.켜고끄기();
    껐켰단추.textContent = 켜졌나 ? "자막 끄기" : "자막 켜기";
  });


  const 돌기시간 = 320;
  const 돌기결  = "cubic-bezier(.2,.7,.2,1)";
  let 돌기움직임 = null;
  let 눕기전자리 = null;


  const 손올림 = 14, 손넓힘 = 0, 손길이 = 0;

  function 눕힘자리맞추기() {
    if (!통.classList.contains("가로눕히기")) {
      ["width", "height", "left", "top"].forEach(ㄱ => 통.style.removeProperty(ㄱ));
      return;
    }
    const ㅂ = window.visualViewport;
    const 폭   = Math.round(ㅂ ? ㅂ.width  : window.innerWidth);
    const 높이 = Math.round(ㅂ ? ㅂ.height : window.innerHeight);
    if (!폭 || !높이) return;
    const 왼끝 = Math.round(ㅂ ? ㅂ.offsetLeft : 0);
    const 위끝 = Math.round(ㅂ ? ㅂ.offsetTop  : 0);

    통.style.width  = (높이 + 손길이) + "px";
    통.style.height = (폭 + 손넓힘) + "px";
    통.style.left   = (왼끝 + 폭 / 2 + 손올림) + "px";
    통.style.top    = (위끝 + 높이 / 2) + "px";
  }


  let 풀어둠 = false;
  function 돌린폰맞추기() {
    if (!전체화면중인가()) { 풀어둠 = false; return; }
    if (window.innerHeight <= window.innerWidth) {
      if (통.classList.contains("가로눕히기")) { 풀어둠 = true; 통.classList.remove("가로눕히기"); }
    } else if (통.classList.contains("가짜전체화면") || 풀어둠) { 풀어둠 = false; 통.classList.add("가로눕히기"); }
  }

  function 이따가자리맞추기() {
    requestAnimationFrame(() => requestAnimationFrame(() => { 돌린폰맞추기(); 눕힘자리맞추기(); }));
  }
  window.addEventListener("resize", 이따가자리맞추기);
  window.addEventListener("orientationchange", 이따가자리맞추기);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", 이따가자리맞추기);
    window.visualViewport.addEventListener("scroll", 이따가자리맞추기);
  }

  function 돌기멈추기() {
    if (!돌기움직임) return;
    try { 돌기움직임.cancel(); } catch (오류) {}
    돌기움직임 = null;
  }

  function 눕는움직임(들어가나, 끝나면) {
    const 끝 = () => { if (typeof 끝나면 === "function") 끝나면(); };
    const 자리 = 눕기전자리;
    const 폭 = 통.offsetWidth, 높이 = 통.offsetHeight;
    if (!통.animate || !자리 || !자리.width || !폭 || !높이) { 끝(); return; }

    const 가운데x = window.innerWidth / 2, 가운데y = window.innerHeight / 2;
    const 옆 = (자리.left + 자리.width / 2) - (가운데x + 폭 / 2);
    const 위 = (자리.top + 자리.height / 2) - (가운데y + 높이 / 2);
    const 가로배 = Math.max(.02, 자리.width / 폭);
    const 세로배 = Math.max(.02, 자리.height / 높이);

    const 작게 = "translate(" + 옆 + "px, " + 위 + "px) rotate(0deg) scale(" + 가로배 + ", " + 세로배 + ")";
    const 크게 = "translate(" + (-폭 / 2) + "px, " + (-높이 / 2) + "px) rotate(90deg) scale(1, 1)";

    돌기멈추기();
    let 한번 = false;
    const 마침 = () => { if (한번) return; 한번 = true; 끝(); };
    try {
      const ㅁ = 통.animate(
        들어가나 ? [{ transform: 작게 }, { transform: 크게 }]
                 : [{ transform: 크게 }, { transform: 작게 }],
        { duration: 돌기시간, easing: 돌기결, fill: 들어가나 ? "none" : "forwards" }
      );
      돌기움직임 = ㅁ;
      ㅁ.finished.then(마침, 마침);
      setTimeout(마침, 돌기시간 + 120);
    } catch (오류) { 마침(); }
  }

  function 전체화면바꾸기() {
    const 지금전체 = !!(document.fullscreenElement || document.webkitFullscreenElement) ||
                    통.classList.contains("가짜전체화면");

    if (지금전체) {
      const 누웠나 = 통.classList.contains("가로눕히기");
      let 끝냈나 = false;
      const 마무리 = () => {
        if (끝냈나) return; 끝냈나 = true;
        돌기멈추기();
        통.classList.remove("가짜전체화면", "가로눕히기");
        if (window.창자리) 창자리.걷기(전체화면풀기);
        눕힘자리맞추기();
        document.body.classList.remove("전체화면중");
        나가기단추숨기기();
        try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (오류) {}
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      };
      if (누웠나) 눕는움직임(false, 마무리);
      else 마무리();
      return;
    }

    const 가로로돌리기 = () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock("landscape").catch(() => {});
        }
      } catch (오류) {   }

      const 살펴보기 = () => {
        const 세로다 = window.innerHeight > window.innerWidth;
        const 전체인가 = !!(document.fullscreenElement || document.webkitFullscreenElement) ||
                        통.classList.contains("가짜전체화면") ||
                        통.classList.contains("가로눕히기");
        if (!전체인가) return;
        const 이미 = 통.classList.contains("가로눕히기");
        if (세로다 === 이미) return;
        통.classList.toggle("가로눕히기", 세로다);
        눕힘자리맞추기();
        if (세로다) 눕는움직임(true);
      };
      setTimeout(살펴보기, 140);
      setTimeout(살펴보기, 420);
      setTimeout(살펴보기, 900);
    };

    눕기전자리 = 통.getBoundingClientRect();

    const 부탁 = 통.requestFullscreen ? 통.requestFullscreen()
               : (통.webkitRequestFullscreen ? (통.webkitRequestFullscreen(), Promise.resolve())
                                             : Promise.reject());

    Promise.resolve(부탁)
      .then(() => { document.body.classList.add("전체화면중"); 나가기단추보이기(); 가로로돌리기(); })
      .catch(() => {
        통.classList.add("가짜전체화면");
        if (window.창자리) 창자리.쌓기(전체화면풀기);
        document.body.classList.add("전체화면중");
        나가기단추보이기();
        가로로돌리기();
      });
  }


  const 자막통 = document.querySelector(".자막통");
  const 자리열쇠 = "세진과학.자막단추자리.v1";

  function 자리쓰기(왼, 위) {
    if (!자막통) return;
    자막통.style.left = 왼 + "%";
    자막통.style.top = 위 + "%";
    자막통.style.right = "auto";
  }

  (function 담긴자리쓰기() {
    try {
      const ㄱ = JSON.parse(localStorage.getItem(자리열쇠) || "null");
      if (ㄱ && typeof ㄱ.왼 === "number" && typeof ㄱ.위 === "number") 자리쓰기(ㄱ.왼, ㄱ.위);
    } catch (오류) {}
  })();

  if (자막통) (function 끌게하기() {
    const 끌기시작 = 6;
    let 첫x = 0, 첫y = 0, 끌었나 = false, 잡았나 = false;
    let 처음왼 = 0, 처음위 = 0, 통네모 = null;

    자막통.addEventListener("pointerdown", ㅇ => {
      if (!전체화면중인가()) return;
      통네모 = 통.getBoundingClientRect();
      if (!통네모.width || !통네모.height) return;
      첫x = ㅇ.clientX; 첫y = ㅇ.clientY;
      처음왼 = parseFloat(자막통.style.left) || 28;
      처음위 = parseFloat(자막통.style.top) || 1;
      잡았나 = true; 끌었나 = false;
      try { 자막통.setPointerCapture(ㅇ.pointerId); } catch (오류) {}
    });

    자막통.addEventListener("pointermove", ㅇ => {
      if (!잡았나 || !통네모) return;
      const 옆 = ㅇ.clientX - 첫x, 세로 = ㅇ.clientY - 첫y;
      if (!끌었나 && Math.abs(옆) < 끌기시작 && Math.abs(세로) < 끌기시작) return;
      끌었나 = true;
      자막통.classList.add("끄는중");
      if (자막판) 자막판.hidden = true;

      const 눕혔나 = 통.classList.contains("가로눕히기");
      let 밀린왼, 밀린위;
      if (눕혔나) {
        밀린왼 = 세로 / 통네모.height * 100;
        밀린위 = -옆 / 통네모.width * 100;
      } else {
        밀린왼 = 옆 / 통네모.width * 100;
        밀린위 = 세로 / 통네모.height * 100;
      }
      자리쓰기(Math.max(0, Math.min(92, 처음왼 + 밀린왼)),
              Math.max(0, Math.min(92, 처음위 + 밀린위)));
    });

    const 손뗌 = ㅇ => {
      if (!잡았나) return;
      잡았나 = false;
      자막통.classList.remove("끄는중");
      try { 자막통.releasePointerCapture(ㅇ.pointerId); } catch (오류) {}
      if (!끌었나) return;
      const 왼 = parseFloat(자막통.style.left) || 0;
      const 위 = parseFloat(자막통.style.top) || 0;
      try { localStorage.setItem(자리열쇠, JSON.stringify({ 왼, 위 })); } catch (오류) {}
    };
    ["pointerup", "pointercancel"].forEach(이름 => 자막통.addEventListener(이름, 손뗌));

    자막통.addEventListener("click", ㅇ => { if (끌었나) { ㅇ.stopPropagation(); ㅇ.preventDefault(); } }, true);
  })();



  function 눈길넘기기() {
    try {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const 틀 = 화면칸 && 화면칸.querySelector("iframe");
      if (틀 && 틀.focus) 틀.focus();
    } catch (오류) {}
  }

  통.addEventListener("pointerdown", 눈길넘기기, true);

  function 글쓰는중인가() {
    const ㄴ = document.activeElement;
    if (!ㄴ) return false;
    const 이름 = (ㄴ.tagName || "").toUpperCase();
    return 이름 === "INPUT" || 이름 === "TEXTAREA" || ㄴ.isContentEditable;
  }

  function 뛰어넘기(초) {
    if (!플레이어 || !플레이어.getCurrentTime || !플레이어.seekTo) return;
    try {
      const 지금 = 플레이어.getCurrentTime() || 0;
      플레이어.seekTo(Math.max(0, 지금 + 초), true);
    } catch (오류) {}
  }

  document.addEventListener("keydown", ㅇ => {
    if (!플레이어) return;
    if (글쓰는중인가()) return;
    if (ㅇ.ctrlKey || ㅇ.altKey || ㅇ.metaKey) return;

    const 글쇠 = ㅇ.key;
    try { if (글쇠 === " " && document.activeElement && document.activeElement.matches("button:focus-visible, a:focus-visible, select")) return; } catch (오류) {}
    let 먹었나 = true;

    if (글쇠 === " " || 글쇠 === "Spacebar" || 글쇠 === "k" || 글쇠 === "K") 재생껐켰();
    else if (글쇠 === "ArrowRight") 뛰어넘기(5);
    else if (글쇠 === "ArrowLeft")  뛰어넘기(-5);
    else if (글쇠 === "l" || 글쇠 === "L") 뛰어넘기(10);
    else if (글쇠 === "j" || 글쇠 === "J") 뛰어넘기(-10);
    else if (글쇠 === "f" || 글쇠 === "F") 전체화면바꾸기();
    else if (글쇠 === "m" || 글쇠 === "M") {
      try { 플레이어.isMuted && 플레이어.isMuted() ? 플레이어.unMute() : 플레이어.mute(); }
      catch (오류) {}
    }
    else if (글쇠 === "ArrowUp" || 글쇠 === "ArrowDown") {
      try {
        const 지금 = 플레이어.getVolume ? 플레이어.getVolume() : 100;
        const 새것 = Math.max(0, Math.min(100, 지금 + (글쇠 === "ArrowUp" ? 5 : -5)));
        if (플레이어.setVolume) 플레이어.setVolume(새것);
      } catch (오류) {}
    }
    else 먹었나 = false;

    if (먹었나) { ㅇ.preventDefault(); ㅇ.stopPropagation(); }
  });

  function 재생껐켰() {
    if (!플레이어) return;
    try {
      const 상태 = 플레이어.getPlayerState ? 플레이어.getPlayerState() : -9;
      if (상태 === 1) 플레이어.pauseVideo();
      else 플레이어.playVideo();
    } catch (오류) {}
  }

  (function 아래로쓸어닫기() {
    const 쓸기칸 = document.getElementById("쓸기칸");
    const 자막층 = document.getElementById("자막층");
    const 닫는거리 = 90;
    const 끌기시작 = 8;

    function 그리기(옆, 세로, 배) {
      if (통.classList.contains("가로눕히기")) {
        const 폭 = 통.offsetWidth, 높이 = 통.offsetHeight;
        통.style.transform = "translate(" + (-폭 / 2 + 옆) + "px, " + (-높이 / 2 + 세로) +
                             "px) rotate(90deg) scale(" + 배 + ")";
      } else {
        통.style.transform = "translate(" + 옆 + "px, " + 세로 + "px) scale(" + 배 + ")";
      }
    }
    function 그림지우기() { 통.style.transform = ""; 통.style.transition = ""; }

    function 붙이기(요소) {
      if (!요소) return;
      let 첫x = 0, 첫y = 0, 잡았나 = false, 끌었나 = false, 잡은것 = null;

      요소.addEventListener("pointerdown", ㅇ => {
        첫x = ㅇ.clientX; 첫y = ㅇ.clientY; 잡았나 = true; 끌었나 = false;
        잡은것 = (ㅇ.target && ㅇ.target.setPointerCapture) ? ㅇ.target : 요소;
        try { 잡은것.setPointerCapture(ㅇ.pointerId); } catch (오류) {}
      });

      요소.addEventListener("pointermove", ㅇ => {
        if (!잡았나) return;
        const 전체다 = 전체화면중인가();
        const 눕혔나 = 통.classList.contains("가로눕히기");
        const 옆 = ㅇ.clientX - 첫x, 세로 = ㅇ.clientY - 첫y;
        const 아래로 = 눕혔나 ? -옆 : 세로;
        const 옆으로 = 눕혔나 ? Math.abs(세로) : Math.abs(옆);
        const 민만큼 = 전체다 ? Math.abs(아래로) : Math.abs(세로);
        const 다른쪽 = 전체다 ? 옆으로 : Math.abs(옆);
        if (!끌었나) {
          if (민만큼 < 끌기시작 || 민만큼 < 다른쪽) return;
          끌었나 = true;
          통.style.transition = "none";
        }
        if (전체다) {
          const 길이 = 눕혔나 ? window.innerWidth : window.innerHeight;
          const 배 = Math.max(.70, 1 - (Math.abs(아래로) / Math.max(1, 길이)) * 0.7);
          그리기(옆, 세로, 배);
        } else {
          const 배 = 1 + Math.min(0.14, Math.abs(세로) / 700);
          그리기(옆 * 0.35, 세로 * 0.35, 배);
        }
      });

      const 손뗌 = ㅇ => {
        if (!잡았나) return;
        잡았나 = false;
        try { (잡은것 || 요소).releasePointerCapture(ㅇ.pointerId); } catch (오류) {}
        if (!끌었나) return;
        끌었나 = false;
        const 눕혔나 = 통.classList.contains("가로눕히기");
        const 옆 = ㅇ.clientX - 첫x, 세로 = ㅇ.clientY - 첫y;
        const 아래로 = 눕혔나 ? -옆 : 세로;

        const 민만큼 = 전체화면중인가() ? Math.abs(아래로) : Math.abs(세로);
        if (민만큼 > 닫는거리) { 그림지우기(); 전체화면바꾸기(); return; }

        통.style.transition = "transform .2s ease";
        그리기(0, 0, 1);
        setTimeout(그림지우기, 230);
      };
      ["pointerup", "pointercancel"].forEach(이름 => 요소.addEventListener(이름, 손뗌));
    }

    붙이기(쓸기칸);
    붙이기(자막층);
  })();


  ["fullscreenchange", "webkitfullscreenchange"].forEach(이름 => {
    document.addEventListener(이름, () => {
      const 아직 = !!(document.fullscreenElement || document.webkitFullscreenElement);
      if (!아직 && !통.classList.contains("가짜전체화면")) {
        통.classList.remove("가로눕히기");
        눕힘자리맞추기();
        document.body.classList.remove("전체화면중");
        나가기단추숨기기();
        try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (오류) {}
      }
    });
  });
  function API불러오기() {
    if (API준비) return API준비;
    API준비 = new Promise(다됨 => {
      const 풀기 = 됐나 => { if (!됐나) API준비 = null; 다됨(됐나); };
      if (window.YT && window.YT.Player) return 풀기(true);
      const 앞것 = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (앞것) 앞것(); 풀기(true); };
      const ㅅ = document.createElement("script");
      ㅅ.src = "https://www.youtube.com/iframe_api";
      ㅅ.onerror = () => 풀기(false);
      document.head.appendChild(ㅅ);
      setTimeout(() => 풀기(!!(window.YT && window.YT.Player)), 8000);
    });
    return API준비;
  }

  function 전체화면풀기() {
    if (!전체화면중인가()) return;
    if (window.창자리) 창자리.걷기(전체화면풀기);
    돌기멈추기();
    통.classList.remove("가짜전체화면", "가로눕히기");
    눕힘자리맞추기();
    document.body.classList.remove("전체화면중");
    나가기단추숨기기();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
  }

  function 끄기() {
    전체화면풀기();
    돌리기멈춤();
    if (플레이어 && 플레이어.destroy) { try { 플레이어.destroy(); } catch (오류) {} }
    플레이어 = null;
    화면칸.replaceChildren();
  }

  return {

    async 틀기(아이디, 제목) {
      끄기();

      const 틀 = document.createElement("iframe");
      틀.src = "https://www.youtube-nocookie.com/embed/" + 아이디 +
               "?autoplay=1&rel=0&playsinline=1" +
               "&iv_load_policy=3&cc_load_policy=0&enablejsapi=1" +
               "&fs=0" +
               "&origin=" + encodeURIComponent(location.origin);
      틀.title = 제목 || "강의 영상";
      틀.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      틀.allowFullscreen = true;
      화면칸.replaceChildren(틀);

      try {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          [300, 1200].forEach(ㄷ => setTimeout(눈길넘기기, ㄷ));
        }
      } catch (오류) {}

      const 됐나 = await API불러오기();
      if (!틀.isConnected) return null;
      if (!됐나) {
        console.warn("유튜브 API 를 못 불러왔다 — 자막을 시간에 맞출 수 없다");
        return null;
      }

      플레이어 = new YT.Player(틀, {
        events: {
          onReady: ㅇ => { 유튜브자막계속죽이기(ㅇ.target); 돌리기시작(); },
          onStateChange: ㅇ => {
            유튜브자막계속죽이기(ㅇ.target);
            발맞추기(ㅇ.data === 1);
          },
          onApiChange: ㅇ => 유튜브자막죽이기(ㅇ.target)
        }
      });
      return 플레이어;
    },

    끄기,

    뛰기(초) {
      if (!플레이어 || !플레이어.seekTo) return;
      try { 플레이어.seekTo(Math.max(0, 초), true); 플레이어.playVideo(); } catch (오류) {}
    },

    전체화면: () => 전체화면바꾸기(),

    시간듣기(ㄷ) { 듣는이들.push(ㄷ); },
    시간그만듣기(ㄷ) { 듣는이들 = 듣는이들.filter(ㅇ => ㅇ !== ㄷ); }
  };
})();
