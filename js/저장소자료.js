

window.저장소가원본 = false;
function 옛파일로뜨기(왜) {
  console.warn("저장소를 못 불러 옛 파일로 뜬다 —", 왜);
  const 옛 = window.첫단원나무 || [];
  if (옛.length && !String(옛[0].아이디 || "").startsWith("과목묶음:"))
    window.첫단원나무 = [{ 아이디: "과목묶음:고등 과학", 이름: "고등 과학", 아래: 옛 }];
}
window.저장소준비 = (async () => {
  const 창 = window.저장소창구;
  if (!창 || !창.미리) {
    let 해봤나 = true;
    try { 해봤나 = sessionStorage.getItem("세진과학.쪽새로") === window.판; sessionStorage.setItem("세진과학.쪽새로", window.판); } catch (오류) {}
    if (!해봤나) { try { await fetch(location.pathname, { cache: "reload" }); } catch (오류) {} location.reload(); await new Promise(() => {}); }
    return 옛파일로뜨기("쪽이 옛것이다");
  }
  const 받기 = 창.받기, 미리 = 창.미리;
  const 서랍열쇠 = "세진과학.저장소목록.v1";
  const 쉬기 = ms => new Promise(ㄷ => setTimeout(ㄷ, ms));

  function 서랍() {
    try {
      const ㄱ = JSON.parse(localStorage.getItem(서랍열쇠) || "null");
      if (ㄱ && Array.isArray(ㄱ.단원들) && ㄱ.단원들.length && Array.isArray(ㄱ.글들) && ㄱ.글들.length) return ㄱ;
    } catch (오류) {   }
    return null;
  }
  function 담기(더할것) {
    try { localStorage.setItem(서랍열쇠, JSON.stringify({ ...(서랍() || {}), ...더할것 })); }
    catch (오류) {   }
  }

  function 나무로(단원들) {
    const 마디들 = new Map(단원들.map(ㄷ => [ㄷ.id, { 아이디: ㄷ.id, 이름: ㄷ.name }]));
    const 뿌리 = [];
    단원들.forEach(ㄷ => {
      const 나 = 마디들.get(ㄷ.id);
      const 위 = ㄷ.parent_id && 마디들.get(ㄷ.parent_id);
      if (위) (위.아래 = 위.아래 || []).push(나);
      else 뿌리.push(나);
    });
    return 뿌리;
  }
  const 줄로 = ㄱ => ({
    고유: ㄱ.id,
    단원아이디: ㄱ.unit_id || "", 강사: ㄱ.author_name || "", 제목: ㄱ.title || "",
    아이디: ㄱ.youtube_id || "", 본문: ㄱ.body || "", 글쓴이: ㄱ.author_id, 올린때: ㄱ.created_at,
    비공개: !!ㄱ.is_private,
    잠김: !!ㄱ.locked
  });
  function 다시그리기() { try { if (typeof 격자그리기 === "function" && window.앱다됐다) 격자그리기(); } catch (오류) {} }

  function 끼우기({ 단원들, 글들, 댓글수 }) {
    window.첫단원나무 = 나무로(단원들);
    window.붙인영상묶음 = { 시각: Date.now(), 목록: 글들.map(줄로) };
    if (댓글수 && !window.댓글수) window.댓글수 = 댓글수;
    window.저장소가원본 = true;
  }

  function 글맞추기(새것) {
    const 목록 = window.동영상목록;
    if (!Array.isArray(새것) || (!새것.length && 목록.length)) return false;
    const 새표 = new Map(새것.map(ㄱ => [ㄱ.id, ㄱ]));
    let 바뀜 = false;
    for (let ㅈ = 목록.length - 1; ㅈ >= 0; ㅈ--) {
      if (목록[ㅈ].고유 && !새표.has(목록[ㅈ].고유)) { 목록.splice(ㅈ, 1); 바뀜 = true; }
    }
    const 있는것 = new Map(목록.filter(ㅇ => ㅇ.고유).map(ㅇ => [ㅇ.고유, ㅇ]));
    새것.forEach(ㄱ => {
      const 새 = 줄로(ㄱ);
      const ㅇ = 있는것.get(ㄱ.id);
      if (!ㅇ) { 목록.push(새); 바뀜 = true; return; }
      const 비번으로열었다 = Array.isArray(ㅇ.열린댓글) && ㅇ.비공개 && 새.잠김;
      const 연채로 = 비번으로열었다 || (ㅇ.비공개 && !ㅇ.잠김 && 새.잠김 && !!window.회원 && 회원.상태().표낡음);
      ["제목", "단원아이디", "강사", "비공개", "잠김", "아이디"].forEach(칸 => {
        if (연채로 && (칸 === "잠김" || 칸 === "아이디")) return;
        if (ㅇ[칸] !== 새[칸]) { ㅇ[칸] = 새[칸]; 바뀜 = true; }
      });
      if (새.잠김 && !연채로) delete ㅇ.열린댓글;
    });
    return 바뀜;
  }

  const 로그인했나 = () => !!(window.회원 && typeof 회원.상태 === "function" && 회원.상태().들어왔나);

  let 받는중 = false;
  function 나무바꾸기(단원들) {
    나무.갈아끼우기(나무로(단원들));
    const 끊긴곳 = 경로.findIndex(ㄱ => !나무.찾기(ㄱ));
    if (끊긴곳 >= 0) 경로 = 경로.slice(0, 끊긴곳);
    if (고른아이디 && !나무.찾기(고른아이디)) 고른아이디 = 경로[경로.length - 1] || null;
    try { 왼쪽그리기(); } catch (오류) {}
  }
  let 못찾은단원 = "";
  window.저장소새로받기 = async () => {
    if (받는중 || !window.저장소가원본 || !window.앱다됐다 || !Array.isArray(window.동영상목록)) return;
    받는중 = true;
    try {
      const 내표 = 로그인했나();
      const 새것 = 내표 ? await 회원.부르기("/rest/v1/" + 창.글길) : await 받기(창.글길);
      let 나무바뀜 = false;
      const 모르는것 = Array.isArray(새것) ? 새것.filter(ㄱ => ㄱ.unit_id && !나무.찾기(ㄱ.unit_id)).map(ㄱ => ㄱ.unit_id).join() : "";
      if (모르는것 && 모르는것 !== 못찾은단원) {
        const 단원들 = await 받기(창.단원길);
        if (Array.isArray(단원들) && 단원들.length) { 나무바꾸기(단원들); 담기({ 단원들 }); 나무바뀜 = true; 못찾은단원 = 모르는것; }
      }
      const 글바뀜 = 글맞추기(새것);
      if (글바뀜 && !내표) 담기({ 글들: 새것 });
      if (글바뀜 || 나무바뀜) 다시그리기();
    } catch (오류) {   }
    finally { 받는중 = false; }
  };
  function 지켜보기() {
    setInterval(() => { if (!document.hidden) window.저장소새로받기(); }, 20000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) window.저장소새로받기(); });
    window.addEventListener("focus", () => window.저장소새로받기());
    window.addEventListener("pageshow", ㄴ => { if (ㄴ.persisted) window.저장소새로받기(); });
  }

  미리.댓글수.then(줄들 => {
    const 셈 = {};
    (줄들 || []).forEach(ㄱ => { 셈[ㄱ.post_id] = (셈[ㄱ.post_id] || 0) + (Number(ㄱ.n) || 0); });
    const 같나 = JSON.stringify(window.댓글수 || null) === JSON.stringify(셈);
    window.댓글수 = 셈;
    담기({ 댓글수: 셈 });
    if (!같나) 다시그리기();
  }).catch(() => {});

  const 새답 = Promise.all([미리.단원, 미리.글]).then(([단원들, 글들]) => {
    if (!Array.isArray(단원들) || !단원들.length) throw new Error("단원이 비어 왔다");
    if (!Array.isArray(글들)) throw new Error("글이 이상하게 왔다");
    return { 단원들, 글들 };
  });
  새답.then(ㄱ => { if (ㄱ.글들.length) 담기(ㄱ); }).catch(() => {});
  const 지난것 = 서랍();

  try {
    const 온것 = await Promise.race([새답.catch(오류 => { if (!지난것) throw 오류; return null; }), 쉬기(지난것 ? 300 : 3800).then(() => null)]);
    if (온것) { 끼우기(온것); 지켜보기(); return; }
    if (!지난것) throw new Error("너무 늦게 왔다");

    끼우기(지난것);
    지켜보기();
    새답.then(async ㄱ => {
      while (!window.앱다됐다) await 쉬기(50);
      let 바뀜 = JSON.stringify(ㄱ.단원들) !== JSON.stringify(지난것.단원들);
      if (바뀜) 나무바꾸기(ㄱ.단원들);
      if (로그인했나()) window.저장소새로받기();
      else if (글맞추기(ㄱ.글들)) 바뀜 = true;
      if (바뀜) 다시그리기();
    }).catch(() => {});
  } catch (오류) {
    옛파일로뜨기(오류.message);
    뒤늦게();
  }

  async function 뒤늦게() {
    let ㄱ = null;
    try { ㄱ = await 새답; } catch (오류) {}
    while (!ㄱ) {
      await 쉬기(20000);
      if (document.hidden) continue;
      try {
        const [단원들, 글들] = await Promise.all([받기(창.단원길), 받기(창.글길)]);
        if (Array.isArray(단원들) && 단원들.length && Array.isArray(글들) && 글들.length) { ㄱ = { 단원들, 글들 }; 담기(ㄱ); }
      } catch (오류) {   }
    }
    while (!window.앱다됐다) await 쉬기(50);
    if (!ㄱ.글들.length) return;
    window.저장소가원본 = true;
    window.동영상목록.length = 0;
    글맞추기(ㄱ.글들); 나무바꾸기(ㄱ.단원들);
    다시그리기(); 지켜보기();
    if (로그인했나()) window.저장소새로받기();
  }
})();
