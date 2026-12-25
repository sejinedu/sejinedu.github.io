
const 자막공장 = (() => {

  const 상태들 = new Map();
  const 시켰다 = new Set();
  let 물어보는중 = null;
  let 바뀌면 = null;
  let 다되면 = null;

  const 서버쓰나 = location.protocol === "http:" || location.protocol === "https:";

  async function 부탁(길, 아이디) {
    const ㄷ = await fetch(길 + "?v=" + encodeURIComponent(아이디), { cache: "no-store" });
    if (!ㄷ.ok) throw new Error("서버가 " + ㄷ.status);
    return ㄷ.json();
  }

  function 지켜보기시작() {
    if (물어보는중) return;
    물어보는중 = setInterval(async () => {
      const 볼것 = [...상태들.entries()]
        .filter(([, ㄱ]) => ㄱ.상태 === "도는중" || ㄱ.상태 === "기다림")
        .map(([ㅇ]) => ㅇ);

      if (볼것.length === 0) { clearInterval(물어보는중); 물어보는중 = null; return; }

      try {
        const ㄷ = await fetch("/자막/여럿?v=" + 볼것.join(","), { cache: "no-store" });
        if (!ㄷ.ok) return;
        const 답 = await ㄷ.json();
        let 바뀜 = false;
        const 다된것 = [];
        Object.keys(답).forEach(ㅇ => {
          const 앞 = 상태들.get(ㅇ);
          const 새 = 답[ㅇ];
          if (!앞 || 앞.상태 !== 새.상태 || 앞.진행 !== 새.진행 || 앞.글 !== 새.글) 바뀜 = true;
          if (앞 && 앞.상태 !== "있음" && (새.상태 === "있음" || 새.상태 === "끝")) 다된것.push(ㅇ);
          상태들.set(ㅇ, 새);
        });
        if (바뀜 && 바뀌면) 바뀌면();
        if (다된것.length && 다되면) 다된것.forEach(ㅇ => 다되면(ㅇ));
      } catch (오류) {   }
    }, 1500);
  }

  let 줄세우기답 = null;
  async function 줄세우나() {
    if (줄세우기답 !== null) return 줄세우기답;
    try {
      const ㄷ = await fetch("/자막/판", { cache: "no-store" });
      줄세우기답 = ㄷ.ok ? !!(await ㄷ.json()).줄세우기 : false;
    } catch (오류) { 줄세우기답 = false; }
    return 줄세우기답;
  }

  async function 만들라고하기(아이디) {
    if (!서버쓰나) {
      return { 상태: "터짐", 진행: 0,
               글: "바탕화면 「세진 과학」 바로가기로 열어야 자막을 만들 수 있다" };
    }
    try {
      const 답 = await 부탁("/자막/만들기", 아이디);
      상태들.set(아이디, 답);
      if (바뀌면) 바뀌면();
      지켜보기시작();
      return 답;
    } catch (오류) {
      const 답 = { 상태: "터짐", 진행: 0, 글: "서버에 연결 못 했다 — 바로가기로 다시 열어 봐라" };
      상태들.set(아이디, 답);
      if (바뀌면) 바뀌면();
      return 답;
    }
  }

  return {

    서버쓰나,

    바뀌면알려줘(ㅎ) { 바뀌면 = ㅎ; },

    다되면알려줘(ㅎ) { 다되면 = ㅎ; },

    상태(아이디) { return 상태들.get(아이디) || null; },

    async 물어보기(아이디들) {
      if (!서버쓰나 || !아이디들.length) return;
      try {
        const ㄷ = await fetch("/자막/여럿?v=" + 아이디들.join(","), { cache: "no-store" });
        if (!ㄷ.ok) return;
        const 답 = await ㄷ.json();
        Object.keys(답).forEach(ㅇ => 상태들.set(ㅇ, 답[ㅇ]));
        if (바뀌면) 바뀌면();
        지켜보기시작();

        if (!(await 줄세우나())) return;

        const 없는것 = Object.keys(답).filter(ㅇ => 답[ㅇ].상태 === "없음" && !시켰다.has(ㅇ));
        for (const ㅇ of 없는것) { 시켰다.add(ㅇ); await 만들라고하기(ㅇ); }
      } catch (오류) {   }
    },

    만들기(아이디) { 시켰다.add(아이디); return 만들라고하기(아이디); }
  };
})();
