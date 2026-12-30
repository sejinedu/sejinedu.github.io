
const 자막 = (() => {

  const 담긴것 = {};
  const 받는중 = {};

  let 지금줄들 = [];
  let 켜짐 = true;
  let 앞선자리 = -1;
  let 듣개 = null;
  let 차례번호 = 0;

  const 자막층 = document.getElementById("자막층");

  const 크기열쇠 = "세진과학.자막크기.v2";
  const 크기들 = [
    { 값: .75, 이름: "작게 · 75%" },
    { 값: 1, 이름: "보통 · 100%" },
    { 값: 1.25, 이름: "크게 · 125%" },
    { 값: 1.5, 이름: "더 크게 · 150%" },
    { 값: 1.75, 이름: "아주 크게 · 175%" }
  ];
  let 지금크기 = 1;
  let 지금화면 = null;
  let 앞선통폭 = -1, 앞선통높이 = -1;

  function 크기입히기() {
    document.documentElement.style.setProperty("--자막배율", 지금크기);
    try { 글씨크기맞추기(true); } catch (오류) {   }
    앞선자리 = -2;
  }

  (function 담긴크기쓰기() {
    try {
      const ㄱ = parseFloat(localStorage.getItem(크기열쇠));
      if (ㄱ && 크기들.some(ㅋ => Math.abs(ㅋ.값 - ㄱ) < 0.001)) 지금크기 = ㄱ;
    } catch (오류) {   }
    크기입히기();
  })();


  const 높이열쇠 = "세진과학.자막높이.v1";
  const 높이들 = [
    { 값: 2,  이름: "맨 아래" },
    { 값: 6,  이름: "아래" },
    { 값: 11, 이름: "조금 위" },
    { 값: 17, 이름: "가운데쯤" },
    { 값: 25, 이름: "위" }
  ];
  let 지금높이 = 6;

  function 높이입히기() {
    document.documentElement.style.setProperty("--자막바닥", 지금높이 + "%");
  }

  (function 담긴높이쓰기() {
    try {
      const ㄱ = parseFloat(localStorage.getItem(높이열쇠));
      if (!isNaN(ㄱ) && ㄱ >= 0 && ㄱ <= 40) 지금높이 = ㄱ;
    } catch (오류) {   }
    높이입히기();
  })();

  function 불러오기(아이디) {
    if (담긴것[아이디] !== undefined) return Promise.resolve(담긴것[아이디]);
    if (받는중[아이디]) return 받는중[아이디];

    const 파일 = 파일에서(아이디);
    받는중[아이디] = new Promise(풀기 => {
      저장소에서(아이디).then(ㄱ => {
        if (!ㄱ) return 풀기(파일);
        const 놓기 = () => { 담긴것[아이디] = ㄱ; (window.자막모음 = window.자막모음 || {})[아이디] = ㄱ; };
        놓기(); 파일.then(놓기);
        풀기(ㄱ);
      });
      파일.then(ㄱ => { if (ㄱ) setTimeout(() => 풀기(ㄱ), 2500); });
    });
    return 받는중[아이디];
  }

  async function 저장소에서(아이디) {
    const 창 = window.저장소창구;
    if (!창 || !창.공개열쇠) return null;
    try {
      const 길 = "site_captions?select=data&youtube_id=eq." + encodeURIComponent(아이디);
      let 줄들;
      if (window.회원 && 회원.상태().들어왔나) 줄들 = await 회원.부르기("/rest/v1/" + 길);
      else {
        const ㄷ = await fetch(창.주소 + 길, { headers: { apikey: 창.공개열쇠 }, cache: "no-store" });
        if (!ㄷ.ok) return null;
        줄들 = await ㄷ.json();
      }
      const 줄 = (줄들 || [])[0];
      const 자료 = 줄 && 줄.data && Array.isArray(줄.data.줄) && 줄.data.줄.length ? 줄.data : null;
      if (자료) {
        (window.자막모음 = window.자막모음 || {})[아이디] = 자료;
        if (자료.화면 && Number.isFinite(자료.화면.bottom_percent) && !window.sedobiCaptionPosition) 위치코드싣기();
      }
      return 자료;
    } catch (오류) { return null; }
  }

  function 위치코드싣기() {
    if (document.getElementById("자막위치코드")) return;
    const ㅅ = document.createElement("script");
    ㅅ.id = "자막위치코드";
    ㅅ.src = "js/자막위치.js?v=" + window.판;
    document.head.appendChild(ㅅ);
  }

  function 파일에서(아이디) {
    return new Promise(풀기 => {
      const ㅅ = document.createElement("script");
      ㅅ.src = "자막/" + 아이디 + ".js?v=" + window.판;
      ㅅ.onload = () => {
        ㅅ.remove();
        const ㄱ = (window.자막모음 || {})[아이디] || null;
        담긴것[아이디] = ㄱ;
        풀기(ㄱ);
      };
      ㅅ.onerror = () => { ㅅ.remove(); delete 받는중[아이디]; 풀기(null); };
      document.head.appendChild(ㅅ);
    });
  }

  function 찾을자리(초) {
    let 낮 = 0, 높 = 지금줄들.length - 1, 답 = -1;
    while (낮 <= 높) {
      const 가 = (낮 + 높) >> 1;
      if (지금줄들[가].시작 <= 초) { 답 = 가; 낮 = 가 + 1; } else { 높 = 가 - 1; }
    }
    if (답 >= 0 && 초 <= 지금줄들[답].끝 + 0.15) return 답;
    return -1;
  }


  function 감싸기(글) {
    if (typeof 수식 !== "undefined") return 수식.그리기(글);
    return 글.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }



  function 글씨크기맞추기(꼭) {
    const 통 = 자막층.parentElement;
    const 폭 = 통 ? 통.clientWidth : 0, 높이 = 통 ? 통.clientHeight : 0;
    if (!폭 || !높이) return;
    if (!꼭 && 폭 === 앞선통폭 && 높이 === 앞선통높이) return;
    앞선통폭 = 폭; 앞선통높이 = 높이;
    const 영상 = 지금화면 || {width:16,height:9};
    const 배율 = 지금크기 * (영상.size_percent || 100);
    자막층.style.fontSize = CaptionLayout.frameFontSize(폭,높이,배율) + "px";
  }

  function 화면폭바뀜(꼭) {
    const 전폭 = 앞선통폭, 전높이 = 앞선통높이;
    글씨크기맞추기(꼭);
    if ((꼭 || 전폭 !== 앞선통폭 || 전높이 !== 앞선통높이) && 앞선자리 >= 0) {
      const 자리 = 앞선자리;
      앞선자리 = -2;
      칠하기(자리);
    }
  }

  try {
    if (window.ResizeObserver && 자막층.parentElement) {
      new ResizeObserver(() => 화면폭바뀜(false)).observe(자막층.parentElement);
      document.fonts.ready.then(() => 화면폭바뀜(true));
    }
    window.addEventListener("resize", () => 화면폭바뀜(true));
    document.addEventListener("fullscreenchange", () => 화면폭바뀜(true));
  } catch (오류) {   }

  function 쓸수있는폭() {
    const 통 = 자막층.parentElement;
    const 통폭 = 통 ? 통.clientWidth : 0;
    if (!통폭) return 0;
    const ㅁ = getComputedStyle(자막층);
    const 안쪽 = (parseFloat(ㅁ.paddingLeft) || 0) + (parseFloat(ㅁ.paddingRight) || 0);
    let 몫 = 0.96;
    const ㅊ = ㅁ.maxWidth;
    if (ㅊ && ㅊ.indexOf("%") > 0) 몫 = (parseFloat(ㅊ) || 96) / 100;
    else if (ㅊ && ㅊ.indexOf("px") > 0) return Math.max(0, parseFloat(ㅊ) - 안쪽);
    return Math.max(0, 통폭 * 몫 - 안쪽);
  }

  let 재는칸 = null;
  function 재는칸준비() {
    if (재는칸 && 재는칸.isConnected) return 재는칸;
    재는칸 = document.createElement("div");
    재는칸.setAttribute("aria-hidden", "true");
    const ㅁ = getComputedStyle(자막층);
    재는칸.style.cssText =
      "position:absolute; left:-99999px; top:0; visibility:hidden;" +
      "white-space:nowrap; pointer-events:none;" +
      "font-size:" + ㅁ.fontSize + "; font-weight:" + ㅁ.fontWeight +
      "; font-family:" + ㅁ.fontFamily + "; letter-spacing:" + ㅁ.letterSpacing + ";";
    (자막층.parentElement || document.body).appendChild(재는칸);
    return 재는칸;
  }

  function 그리면몇픽셀(글) {
    const ㄱ = 재는칸준비();
    const ㅁ = getComputedStyle(자막층);
    ㄱ.style.fontSize = ㅁ.fontSize;
    ㄱ.style.fontWeight = ㅁ.fontWeight;
    ㄱ.style.fontFamily = ㅁ.fontFamily;
    ㄱ.style.letterSpacing = ㅁ.letterSpacing;
    ㄱ.innerHTML = 감싸기(글);
    return ㄱ.scrollWidth;
  }

  function 한줄에들어가나(글) {
    const 쓸폭 = 쓸수있는폭();
    if (!쓸폭) return true;
    return 그리면몇픽셀(글) <= 쓸폭 * 0.98;
  }


  function 두줄후보(글) {
    const 보호 = [];
    const 수식덩어리 = /[A-Za-z0-9₀-₉⁰-⁹²³×÷−+\-/√∫∑ΣΔθπωλμαβγρ°℃≈≠≤≥∞⃗.,^_=()]+(?: +[A-Za-z0-9₀-₉⁰-⁹²³×÷−+\-/√∫∑ΣΔθπωλμαβγρ°℃≈≠≤≥∞⃗.,^_=()]+)*/g;
    const 연결덩어리 = /(?:(?:그|이|저) (?:다음|때|것|거)[가-힣]*|[가-힣]*(?:럴|런|할|하는|되는|나눈) (?:때|거|것|다음)[가-힣]*|(?:첫|두|세|네|다섯|여섯) 번째|(?:최대 )?(?:정지|운동) 마찰력[가-힣]*|[xyz]축 [xyz]축[가-힣]*|[가-힣]+의 [xyz]성분[가-힣]*)/g;
    for (const 식 of [수식덩어리, 연결덩어리]) {
      let 찾음;
      while ((찾음 = 식.exec(글)) !== null) 보호.push([찾음.index, 찾음.index + 찾음[0].length]);
    }
    const 후보 = [];
    for (const 빈칸 of 글.matchAll(/\s+/g)) {
      const 자리 = 빈칸.index;
      if (보호.some(([앞, 뒤]) => 앞 < 자리 && 자리 < 뒤)) continue;
      const 앞 = 글.slice(0, 자리).trim(), 뒤 = 글.slice(자리).trim();
      if (!앞 || !뒤) continue;
      const 끝말 = 앞.split(/\s+/).pop().replace(/[,.!?]+$/, "");
      if (/^(?:그|이|저|한|두|세|다|좀|더|안|못|또|각|수|게|것|때|첫|가장|이제|그냥)$/.test(끝말)) continue;
      if (/(?:하는|되는|있는|없는|나눈|그린|할|될|이라는|라는)$/.test(끝말)) continue;
      const 앞폭 = 그리면몇픽셀(마침표떼기(앞)), 뒤폭 = 그리면몇픽셀(마침표떼기(뒤));
      const 한도 = 쓸수있는폭() * 0.98;
      if (앞폭 > 한도 || 뒤폭 > 한도) continue;
      const 비율 = Math.min(앞폭, 뒤폭) / Math.max(앞폭, 뒤폭, 1);
      let 점수 = (1 - 비율) * 8;
      if (비율 < 0.3) 점수 += 30;
      if (뒤.split(/\s+/).length === 1) 점수 += 20;
      if (/[.!?]$/.test(앞)) 점수 -= 4;
      else if (/(?:보시면은|다음에|일단|때는|는데|니까|지만|고요)[,.]?$/.test(앞)) 점수 -= 2;
      후보.push({ 줄: [앞, 뒤], 점수 });
    }
    후보.sort((가, 나) => 가.점수 - 나.점수);
    return 후보.length ? 후보[0].줄 : null;
  }

  function 여러줄로(글) {
    if (!글) return null;
    if (한줄에들어가나(글)) return null;
    return 두줄후보(글);
  }

  function 마침표떼기(글) {
    const ㄴ = String(글).replace(/[.,]+\s*$/, "").trim();
    return ㄴ || 글;
  }

  function 자막그리기(글) {
    글씨크기맞추기(false);
    글 = String(글).replace(/\s+/g, " ").trim();
    const 여러쪽 = 여러줄로(글);
    const 한줄 = ㅁ => '<span style="display:inline-block;white-space:nowrap">' + 감싸기(마침표떼기(ㅁ)) + '</span>';
    if (여러쪽) return 여러쪽.map(한줄).join("<br>");
    if (한줄에들어가나(글)) return 한줄(글);
    return 감싸기(마침표떼기(글));
  }

  function 칠하기(자리) {
    if (자리 === 앞선자리) return;
    앞선자리 = 자리;
    if (자리 < 0 || !켜짐) { 자막층.hidden = true; 자막층.textContent = ""; return; }
    자막층.hidden = false;
    자막층.innerHTML = 자막그리기(지금줄들[자리].글);
  }

  function 떼기() {
    차례번호++;
    if (듣개) { 재생기.시간그만듣기(듣개); 듣개 = null; }
    앞선자리 = -1;
    지금줄들 = [];
    지금화면 = null; 앞선통폭 = -1; 앞선통높이 = -1;
    자막층.hidden = true;
    자막층.textContent = "";
  }

  return {

    async 붙이기(아이디) {
      떼기();
      const 내차례 = 차례번호;
      const 그리개 = (typeof 수식 !== "undefined") ? 수식.부르기() : Promise.resolve();
      const [묶음] = await Promise.all([
        불러오기(아이디),
        Promise.race([그리개, new Promise(ㄷ => setTimeout(ㄷ, 3000))])
      ]);
      그리개.then(() => { if (내차례 === 차례번호 && 앞선자리 >= 0) 앞선자리 = -2; });
      if (내차례 !== 차례번호) return null;
      if (!묶음 || !묶음.줄 || !묶음.줄.length) return null;
      지금줄들 = 묶음.줄;
      const 화면 = 묶음.화면;
      지금화면 = 화면 && [화면.width,화면.height].every(n=>Number.isFinite(n)&&n>0&&n<=32768)
        ? {width:화면.width,height:화면.height,size_percent:Number.isFinite(화면.size_percent)?Math.max(50,Math.min(200,화면.size_percent)):100} : null;
      글씨크기맞추기(true);

      듣개 = 초 => 칠하기(찾을자리(초));
      재생기.시간듣기(듣개);
      return 묶음;
    },

    떼기,

    잊기(아이디) {
      delete 담긴것[아이디];
      delete 받는중[아이디];
      if (window.자막모음) delete window.자막모음[아이디];
    },

    넣기(아이디, 자료) {
      if (!아이디 || !자료 || !Array.isArray(자료.줄) || !자료.줄.length) return;
      담긴것[아이디] = 자료;
      delete 받는중[아이디];
      (window.자막모음 = window.자막모음 || {})[아이디] = 자료;
    },

    켜고끄기(값) {
      켜짐 = (값 === undefined) ? !켜짐 : !!값;
      앞선자리 = -2;
      if (!켜짐) { 자막층.hidden = true; 자막층.textContent = ""; }
      return 켜짐;
    },

    켜졌나() { return 켜짐; },
    줄들() { return 지금줄들; },

    크기목록() { return 크기들; },
    지금크기() { return 지금크기; },
    크기바꾸기(값) {
      if (!크기들.some(크기 => 크기.값 === 값)) return;
      지금크기 = 값;
      크기입히기();
      try { localStorage.setItem(크기열쇠, String(값)); } catch (오류) {   }
    },

    높이목록() { return 높이들; },
    지금높이() { return 지금높이; },
    높이바꾸기(값) {
      지금높이 = Math.max(0, Math.min(40, 값));
      높이입히기();
      try { localStorage.setItem(높이열쇠, String(지금높이)); } catch (오류) {}
      return 지금높이;
    }
  };
})();
