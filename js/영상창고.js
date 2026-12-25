
const 영상창고 = (() => {

  const 열쇠 = "세진과학.붙인영상.v2";
  const 옛열쇠 = "세진과학.붙인영상.v1";

  let 지금시각 = 0;

  function 서랍읽기() {
    try {
      const ㄱ = JSON.parse(localStorage.getItem(열쇠) || "null");
      if (ㄱ && Array.isArray(ㄱ.목록)) return { 시각: ㄱ.시각 || 0, 목록: ㄱ.목록 };
    } catch (오류) {
      console.warn("붙인 영상이 깨졌다", 오류);
    }
    try {
      const ㄴ = JSON.parse(localStorage.getItem(옛열쇠) || "[]");
      if (Array.isArray(ㄴ) && ㄴ.length) return { 시각: 1, 목록: ㄴ };
    } catch (오류) {   }
    return { 시각: 0, 목록: [] };
  }

  function 파일읽기() {
    const ㄱ = window.붙인영상묶음;
    if (ㄱ && Array.isArray(ㄱ.목록)) return { 시각: ㄱ.시각 || 0, 목록: ㄱ.목록 };
    return { 시각: 0, 목록: [] };
  }

  function 고르기(파일, 서랍) {
    if (!파일.목록.length && 서랍.목록.length) return 서랍;
    if (!서랍.목록.length && 파일.목록.length) return 파일;
    return (서랍.시각 > 파일.시각) ? 서랍 : 파일;
  }

  function 불러오기() {
    if (window.저장소가원본) { 지금시각 = 파일읽기().시각; return 파일읽기().목록.slice(); }
    const 고른것 = 고르기(파일읽기(), 서랍읽기());
    지금시각 = 고른것.시각;
    return 고른것.목록.slice();
  }

  function 파일에적기(묶음) {
    try {
      fetch("/영상목록", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(묶음)
      }).then(ㄷ => ㄷ.json())
        .then(ㄱ => { if (!ㄱ || !ㄱ.됐나) console.warn("목록을 파일에 못 적었다", ㄱ); })
        .catch(() => {   });
    } catch (오류) {   }
  }

  function 담기(목록) {
    if (window.저장소가원본) return false;
    지금시각 = Date.now();
    const 묶음 = { 시각: 지금시각, 목록 };
    let 됐나 = true;
    try { localStorage.setItem(열쇠, JSON.stringify(묶음)); }
    catch (오류) { console.warn("영상을 서랍에 못 담았다", 오류); 됐나 = false; }
    파일에적기(묶음);
    return 됐나;
  }

  function 아이디뽑기(글) {
    글 = (글 || "").trim();
    if (!글) return null;
    if (/^[A-Za-z0-9_-]{11}$/.test(글)) return 글;

    const 자국 = [
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /\/embed\/([A-Za-z0-9_-]{11})/,
      /\/shorts\/([A-Za-z0-9_-]{11})/,
      /\/live\/([A-Za-z0-9_-]{11})/
    ];
    for (const ㅈ of 자국) {
      const ㅁ = 글.match(ㅈ);
      if (ㅁ) return ㅁ[1];
    }
    return null;
  }

  async function 제목물어보기(아이디) {
    try {
      const ㄷ = await fetch("https://www.youtube.com/oembed?format=json&url=" +
                             encodeURIComponent("https://www.youtube.com/watch?v=" + 아이디));
      if (!ㄷ.ok) return null;
      const ㄱ = await ㄷ.json();
      return (ㄱ && ㄱ.title) ? ㄱ.title : null;
    } catch (오류) {
      return null;
    }
  }

  return {
    아이디뽑기,
    제목물어보기,

    합치기(처음목록) {
      const 담긴것 = 불러오기();
      const 열쇠 = ㅇ => ㅇ.고유 ? "글|" + ㅇ.고유 : (ㅇ.단원아이디 || "") + "|" + ((ㅇ.아이디 || "").trim());
      const 담긴열쇠 = new Set(담긴것.map(열쇠));
      const 파일것 = (처음목록 || []).filter(ㅇ => !담긴열쇠.has(열쇠(ㅇ)));

      const 본것 = new Set();
      return [...파일것, ...담긴것].filter(ㅇ => {
        const ㅋ = 열쇠(ㅇ);
        if (본것.has(ㅋ)) return false;
        본것.add(ㅋ);
        return true;
      });
    },

    더하기({ 단원아이디, 강사, 제목, 아이디 }) {
      const 목록 = 불러오기();
      const 새것 = {
        고유: "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        단원아이디, 강사, 제목, 아이디
      };
      목록.push(새것);
      if (!담기(목록)) return null;
      return 새것;
    },

    지우기(고유) {
      const 목록 = 불러오기();
      const 남길것 = 목록.filter(ㅇ => ㅇ.고유 !== 고유);
      if (남길것.length === 목록.length) return false;
      return 담기(남길것);
    },

    고치기(고유, { 강사, 제목, 아이디 }) {
      const 목록 = 불러오기();
      const ㄱ = 목록.find(ㅇ => ㅇ.고유 === 고유);
      if (!ㄱ) return false;
      if (강사 !== undefined) ㄱ.강사 = 강사;
      if (제목 !== undefined) ㄱ.제목 = 제목;
      if (아이디 !== undefined) ㄱ.아이디 = 아이디;
      return 담기(목록);
    },

    옮기기(고유, 새단원아이디) {
      const 목록 = 불러오기();
      const ㄱ = 목록.find(ㅇ => ㅇ.고유 === 고유);
      if (!ㄱ) return false;
      if (ㄱ.단원아이디 === 새단원아이디) return false;
      ㄱ.단원아이디 = 새단원아이디;
      return 담기(목록);
    },

    이미있나(단원아이디, 아이디) {
      return 불러오기().some(ㅇ => ㅇ.단원아이디 === 단원아이디 && ㅇ.아이디 === 아이디);
    },

    굳히기() {
      if (window.저장소가원본) return false;
      const 파일 = 파일읽기();
      const 서랍 = 서랍읽기();
      if (!서랍.목록.length) return false;
      if (고르기(파일, 서랍) !== 서랍) return false;
      const 시각 = (서랍.시각 > 1) ? 서랍.시각 : Date.now();
      파일에적기({ 시각, 목록: 서랍.목록 });
      try { localStorage.setItem(열쇠, JSON.stringify({ 시각, 목록: 서랍.목록 })); }
      catch (오류) {   }
      return true;
    }
  };
})();

window.동영상목록 = 영상창고.합치기(window.동영상목록);

영상창고.굳히기();
