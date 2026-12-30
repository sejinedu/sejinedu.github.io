
const 나무 = (() => {

  const 열쇠 = "세진과학.단원나무.v1";
  let 지금 = null;

  const 깊은복사 = ㄱ => JSON.parse(JSON.stringify(ㄱ));

  function 불러오기() {
    if (!window.주인인가 || window.저장소가원본) return 깊은복사(window.첫단원나무 || []);

    try {
      const 담긴것 = localStorage.getItem(열쇠);
      if (담긴것) return JSON.parse(담긴것);
    } catch (오류) {
      console.warn("담아 둔 단원이 깨져서 처음 값으로 시작한다", 오류);
    }
    return 깊은복사(window.첫단원나무 || []);
  }

  function 파일에적기() {
    try {
      fetch("/단원나무", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 시각: Date.now(), 나무: 지금 })
      }).then(ㄷ => ㄷ.json())
        .then(ㄱ => { if (!ㄱ || !ㄱ.됐나) console.warn("단원을 파일에 못 적었다", ㄱ); })
        .catch(() => {   });
    } catch (오류) {   }
  }

  function 저장() {
    if (!window.주인인가) return;
    if (window.저장소가원본) return;
    try { localStorage.setItem(열쇠, JSON.stringify(지금)); }
    catch (오류) { console.warn("단원을 못 담았다", 오류); }
    파일에적기();
  }

  지금 = 불러오기();


  function 찾기(아이디, 목록 = 지금, 부모 = null) {
    for (let ㅈ = 0; ㅈ < 목록.length; ㅈ++) {
      const ㅁ = 목록[ㅈ];
      if (ㅁ.아이디 === 아이디) return { 마디: ㅁ, 형제: 목록, 자리: ㅈ, 부모 };
      if (ㅁ.아래) {
        const ㅊ = 찾기(아이디, ㅁ.아래, ㅁ);
        if (ㅊ) return ㅊ;
      }
    }
    return null;
  }

  function 길(아이디, 목록 = 지금, 윗길 = []) {
    for (const ㅁ of 목록) {
      const 여기 = [...윗길, ㅁ.이름];
      if (ㅁ.아이디 === 아이디) return 여기;
      if (ㅁ.아래) {
        const ㅊ = 길(아이디, ㅁ.아래, 여기);
        if (ㅊ) return ㅊ;
      }
    }
    return null;
  }

  function 조상들(아이디, 목록 = 지금, 윗것 = []) {
    for (const ㅁ of 목록) {
      if (ㅁ.아이디 === 아이디) return 윗것;
      if (ㅁ.아래) {
        const ㅊ = 조상들(아이디, ㅁ.아래, [...윗것, ㅁ.아이디]);
        if (ㅊ) return ㅊ;
      }
    }
    return null;
  }

  function 아래아이디들(마디, 담을곳 = []) {
    담을곳.push(마디.아이디);
    (마디.아래 || []).forEach(ㅇ => 아래아이디들(ㅇ, 담을곳));
    return 담을곳;
  }

  function 새아이디(앞 = "n") {
    return 앞 + Math.random().toString(36).slice(2, 10) + (지금.length + Date.now() % 1000);
  }


  function 이름바꾸기(아이디, 새이름) {
    const ㅊ = 찾기(아이디);
    if (!ㅊ) return false;
    새이름 = (새이름 || "").trim();
    if (!새이름) return false;
    ㅊ.마디.이름 = 새이름;
    저장();
    return true;
  }

  function 더하기(부모아이디, 이름, 아이디) {
    이름 = (이름 || "").trim();
    if (!이름) return null;
    const 새 = { 아이디: 아이디 || 새아이디(부모아이디 ? "n" : "과목"), 이름 };
    if (부모아이디 === null) { 지금.push(새); }
    else {
      const ㅊ = 찾기(부모아이디);
      if (!ㅊ) return null;
      if (!ㅊ.마디.아래) ㅊ.마디.아래 = [];
      ㅊ.마디.아래.push(새);
    }
    저장();
    return 새.아이디;
  }

  function 지우기(아이디) {
    const ㅊ = 찾기(아이디);
    if (!ㅊ) return null;
    const 없앨것 = 아래아이디들(ㅊ.마디);
    ㅊ.형제.splice(ㅊ.자리, 1);
    저장();
    return 없앨것;
  }

  function 옮기기(끈아이디, 목표아이디, 자리) {
    if (끈아이디 === 목표아이디) return false;

    const 끈것 = 찾기(끈아이디);
    if (!끈것) return false;

    if (아래아이디들(끈것.마디).includes(목표아이디)) return false;

    const 목표 = 찾기(목표아이디);
    if (!목표) return false;

    끈것.형제.splice(끈것.자리, 1);

    if (자리 === "안") {
      if (!목표.마디.아래) 목표.마디.아래 = [];
      목표.마디.아래.push(끈것.마디);
    } else {
      const 다시 = 찾기(목표아이디);
      const 넣을데 = 다시.자리 + (자리 === "아래" ? 1 : 0);
      다시.형제.splice(넣을데, 0, 끈것.마디);
    }
    저장();
    return true;
  }


  function 처음으로() {
    지금 = 깊은복사(window.첫단원나무 || []);
    저장();
  }

  function 고쳤나() {
    try { return localStorage.getItem(열쇠) !== null; } catch (오류) { return false; }
  }

  return {
    get 목록() { return 지금; },
    찾기, 길, 조상들, 아래아이디들,
    이름바꾸기, 더하기, 지우기, 옮기기, 처음으로, 고쳤나,
    갈아끼우기(새나무) { 지금.splice(0, 지금.length, ...깊은복사(새나무)); }
  };
})();
