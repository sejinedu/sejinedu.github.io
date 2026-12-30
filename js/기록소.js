
const 기록소 = (() => {

  const 열쇠 = "세진과학.기록.v1";

  const 기록서버 = "https://script.google.com/macros/s/AKfycbxF2_GcR-atVwhTJTZqtYpCDnHfk_MDjuYQ_fhRsT1OuTgFXZYpmxWDXPrwOCdbDoF5/exec";

  const 진짜집계 = !!기록서버;

  const 숫자열쇠 = "세진과학.모두의숫자.v1";
  const 모두의숫자 = (() => { try { return JSON.parse(localStorage.getItem(숫자열쇠) || "{}") || {}; } catch (오류) { return {}; } })();
  const 물은때 = {};
  const 그사이 = {};
  const 바뀌면부를것 = [];

  function 알리기() {
    바뀌면부를것.forEach(ㄷ => { try { ㄷ(); } catch (오류) {} });
  }


  function 통째로읽기() {
    try {
      return JSON.parse(localStorage.getItem(열쇠) || "{}");
    } catch (오류) {
      console.warn("기록이 깨져서 비웠다", 오류);
      return {};
    }
  }

  function 통째로쓰기(값) {
    try { localStorage.setItem(열쇠, JSON.stringify(값)); }
    catch (오류) { console.warn("기록을 못 남겼다", 오류); }
  }

  function 칸(전체, 아이디) {
    if (!전체[아이디]) 전체[아이디] = { 조회: 0, 좋아요: 0, 내좋아요: false, 본날: "" };
    return 전체[아이디];
  }

  function 오늘() {
    const ㄴ = new Date();
    return ㄴ.getFullYear() + "-" + (ㄴ.getMonth() + 1) + "-" + ㄴ.getDate();
  }


  function 서버에보내기(것) {
    if (!기록서버) return;
    try {
      fetch(기록서버, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(것)
      }).catch(() => {   });
    } catch (오류) {   }
  }

  return {

    진짜집계,

    바뀌면알려줘(ㄷ) { if (typeof ㄷ === "function") 바뀌면부를것.push(ㄷ); },

    async 여럿물어보기(아이디들) {
      if (!기록서버) return;
      const 이제 = Date.now();
      const 물을것 = [...new Set((아이디들 || []).filter(Boolean))].filter(ㅇ => !(이제 - 물은때[ㅇ] < 30000)).slice(0, 100);
      if (!물을것.length) return;
      물을것.forEach(ㅇ => { 물은때[ㅇ] = 이제; 그사이[ㅇ] = { 조회: 0, 좋아요: 0 }; });
      try {
        const ㄷ = await fetch(기록서버 + "?v=" + encodeURIComponent(물을것.join(",")));
        if (!ㄷ.ok) throw new Error(ㄷ.status);
        const 답 = await ㄷ.json();
        let 새것 = 0;
        Object.keys(답 || {}).forEach(ㅇ => {
          const ㄱ = 답[ㅇ];
          if (!ㄱ) return;
          const ㄴ = 그사이[ㅇ] || { 조회: 0, 좋아요: 0 };
          모두의숫자[ㅇ] = { 조회: (Number(ㄱ.조회) || 0) + ㄴ.조회, 좋아요: Math.max(0, (Number(ㄱ.좋아요) || 0) + ㄴ.좋아요) };
          새것++;
        });
        if (새것) {
          try { localStorage.setItem(숫자열쇠, JSON.stringify(모두의숫자)); } catch (오류) {   }
          알리기();
        }
      } catch (오류) { 물을것.forEach(ㅇ => { delete 물은때[ㅇ]; });   }
      finally { 물을것.forEach(ㅇ => { delete 그사이[ㅇ]; }); }
    },

    읽기(아이디) {
      const 내것 = 통째로읽기()[아이디];
      const 내좋아요 = !!(내것 && 내것.내좋아요);

      if (기록서버) {
        const 모두 = 모두의숫자[아이디];
        return 모두
          ? { 조회: 모두.조회, 좋아요: 모두.좋아요, 내좋아요 }
          : { 조회: 0, 좋아요: 0, 내좋아요 };
      }
      return 내것
        ? { 조회: 내것.조회, 좋아요: 내것.좋아요, 내좋아요 }
        : { 조회: 0, 좋아요: 0, 내좋아요: false };
    },

    조회올리기(아이디) {
      const 전체 = 통째로읽기();
      const ㅋ = 칸(전체, 아이디);
      if (ㅋ.본날 === 오늘()) return false;
      ㅋ.조회 += 1;
      ㅋ.본날 = 오늘();
      통째로쓰기(전체);

      if (기록서버) {
        const 모두 = 모두의숫자[아이디] || (모두의숫자[아이디] = { 조회: 0, 좋아요: 0 });
        모두.조회 += 1;
        if (그사이[아이디]) 그사이[아이디].조회 += 1;
        서버에보내기({ 할일: "조회", v: 아이디 });
      }
      return true;
    },

    좋아요누르기(아이디) {
      const 전체 = 통째로읽기();
      const ㅋ = 칸(전체, 아이디);
      const 켤까 = !ㅋ.내좋아요;
      ㅋ.내좋아요 = 켤까;

      if (기록서버) {
        const 모두 = 모두의숫자[아이디] || (모두의숫자[아이디] = { 조회: 0, 좋아요: 0 });
        모두.좋아요 = Math.max(0, 모두.좋아요 + (켤까 ? 1 : -1));
        if (그사이[아이디]) 그사이[아이디].좋아요 += 켤까 ? 1 : -1;
        통째로쓰기(전체);
        서버에보내기({ 할일: "좋아요", v: 아이디, 얼마: 켤까 ? 1 : -1 });
        return { 좋아요: 모두.좋아요, 내좋아요: 켤까 };
      }

      ㅋ.좋아요 = Math.max(0, ㅋ.좋아요 + (켤까 ? 1 : -1));
      통째로쓰기(전체);
      return { 좋아요: ㅋ.좋아요, 내좋아요: 켤까 };
    }

  };
})();
