
window.물음창 = function 물음창({ 제목, 설명, 칸이름, 값 = "", 자리글 = "", 숫자넷 = false, 보이게 = false, 하기글 = "확인", 넣으면, 아래단추 = [] }) {
  return new Promise(풀기 => {
    const 막 = document.createElement("div");
    막.className = "연결막 물음막";
    막.innerHTML =
      '<div class="연결창 물음창" role="dialog" aria-modal="true">' +
        '<h2 class="연결제목"></h2><p class="연결단원"></p>' +
        '<label class="연결칸"><span class="연결이름"></span><input type="text" spellcheck="false"></label>' +
        '<div class="물음아래"></div>' +
        '<p class="연결말"></p>' +
        '<div class="연결단추줄"><button class="연결취소" type="button">닫기</button>' +
        '<button class="연결하기" type="button"></button></div>' +
      '</div>';
    막.querySelector(".연결제목").textContent = 제목 || "";
    막.querySelector(".연결단원").textContent = 설명 || "";
    막.querySelector(".연결이름").textContent = 칸이름 || "";
    const 칸 = 막.querySelector("input");
    const 말 = 막.querySelector(".연결말");
    const 하기 = 막.querySelector(".연결하기");
    하기.textContent = 하기글;
    칸.value = 값; 칸.placeholder = 자리글;
    if (숫자넷) {
      칸.className = "비번칸" + (보이게 ? " 보임" : "");
      칸.inputMode = "numeric"; 칸.maxLength = 4; 칸.autocomplete = "off";
      칸.setAttribute("autocomplete", "off"); 칸.setAttribute("data-lpignore", "true");
      칸.name = "게시글번호-" + Date.now();
    } else {
      칸.maxLength = 100; 칸.autocomplete = "off";
    }
    let 도는중 = false;
    let 닫혔나 = false;
    const 뒤로닫기 = () => 닫기(null);
    const 닫기 = 결과 => { if (닫혔나) return; 닫혔나 = true; if (window.창자리) 창자리.걷기(뒤로닫기); 막.remove(); document.removeEventListener("keydown", 키); 풀기(결과); };
    const 말하기 = (글, 결) => { 말.textContent = 글 || ""; 말.style.color = 결 === "탈" ? "#e08b96" : 결 === "됨" ? "var(--악센트)" : ""; if (글) try { 말.scrollIntoView({ block: "nearest" }); } catch (오류) {} };
    async function 누름() {
      if (도는중) return;
      const 넣은것 = 칸.value.trim();
      if (숫자넷 && !/^[0-9]{4}$/.test(넣은것)) { 말하기("숫자 네 자리를 넣어라", "탈"); 칸.focus(); return; }
      if (!넣은것) { 말하기("비었다", "탈"); 칸.focus(); return; }
      도는중 = true; 하기.disabled = true; 말하기("…");
      try {
        const ㄹ = 넣으면 ? await 넣으면(넣은것) : { 됐나: true };
        if (ㄹ && ㄹ.됐나) { 말하기(ㄹ.말 || "됐다", "됨"); setTimeout(() => 닫기(ㄹ.값 !== undefined ? ㄹ.값 : 넣은것), ㄹ.말 ? 450 : 0); return; }
        말하기((ㄹ && ㄹ.말) || "안 됐다", "탈");
        if (숫자넷) 칸.value = "";
        칸.focus();
      } catch (오류) {
        말하기(String(오류 && 오류.message || 오류), "탈");
      } finally { 도는중 = false; 하기.disabled = false; }
    }
    const 아래칸 = 막.querySelector(".물음아래");
    아래단추.forEach(({ 글, 결, 누르면: 할일 }) => {
      const ㄷ = document.createElement("button");
      ㄷ.type = "button"; ㄷ.className = "물음아래단추" + (결 ? " " + 결 : ""); ㄷ.textContent = 글;
      ㄷ.addEventListener("click", async () => {
        if (도는중) return;
        도는중 = true; ㄷ.disabled = true;
        try { await 할일({ 값: 칸.value.trim(), 말하기, 닫기 }); }
        catch (오류) { 말하기(String(오류 && 오류.message || 오류), "탈"); }
        finally { 도는중 = false; ㄷ.disabled = false; }
      });
      아래칸.appendChild(ㄷ);
    });
    if (!아래단추.length) 아래칸.remove();

    const 키 = ㄴ => { if (ㄴ.key === "Escape") 닫기(null); };
    document.addEventListener("keydown", 키);
    칸.addEventListener("keydown", ㄴ => { if (ㄴ.key === "Enter") { ㄴ.preventDefault(); 누름(); } });
    if (숫자넷) 칸.addEventListener("input", () => {
      칸.value = 칸.value.replace(/\D/g, "").slice(0, 4);
      if (칸.value.length === 4) 누름();
    });
    하기.addEventListener("click", 누름);
    막.querySelector(".연결취소").addEventListener("click", () => 닫기(null));
    let 밖에서눌렀나 = false;
    막.addEventListener("pointerdown", ㄴ => { 밖에서눌렀나 = ㄴ.target === 막; });
    막.addEventListener("click", ㄴ => { if (ㄴ.target === 막 && 밖에서눌렀나) 닫기(null); });
    document.body.appendChild(막);
    if (window.창자리) 창자리.쌓기(뒤로닫기);
    setTimeout(() => { 칸.focus(); 칸.select(); }, 30);
  });
};

const 비공개 = (() => {
  const 빈것 = { 열기: async () => false, 다시받기: async () => null, 바꾸기() {}, 비번정하기: async () => false, 비번있나: async () => false, 내것인가: () => false };
  if (!window.회원) return 빈것;

  const 서랍열쇠 = "세진과학.게시글비번.v1";
  const 기억읽기 = () => { try { return JSON.parse(sessionStorage.getItem(서랍열쇠) || "{}") || {}; } catch (오류) { return {}; } };
  const 기억쓰기 = (글쓴이, 번호) => {
    try { const ㄱ = 기억읽기(); if (번호) ㄱ[글쓴이] = 번호; else delete ㄱ[글쓴이]; sessionStorage.setItem(서랍열쇠, JSON.stringify(ㄱ)); }
    catch (오류) {   }
  };

  const 날시각 = ㅅ => { const ㄷ = new Date(ㅅ); return String(ㄷ.getHours()).padStart(2, "0") + ":" + String(ㄷ.getMinutes()).padStart(2, "0"); };
  const 선생님인가 = ㅅ => ㅅ.들어왔나 && (ㅅ.등급 === "teacher" || ㅅ.등급 === "admin");
  function 내것인가(ㅇ) {
    const ㅅ = 회원.상태();
    if (!window.저장소가원본 || !ㅇ || !ㅇ.고유 || !ㅅ.들어왔나) return false;
    return ㅅ.등급 === "admin" || (ㅅ.등급 === "teacher" && !!ㅇ.글쓴이 && ㅇ.글쓴이 === ㅅ.이름표);
  }

  let 있나기억 = null;
  회원.듣기(() => { 있나기억 = null; });
  async function 비번있나() {
    if (!선생님인가(회원.상태())) return false;
    if (있나기억 !== null) return 있나기억;
    try { 있나기억 = !!(await 회원.부르기("/rest/v1/rpc/site_has_pin", { 방법: "POST", 몸: {} })); }
    catch (오류) { 있나기억 = false; }
    return 있나기억;
  }

  async function 내비번() {
    try { const ㄱ = await 회원.부르기("/rest/v1/rpc/site_my_pin", { 방법: "POST", 몸: {} }); return typeof ㄱ === "string" ? ㄱ : ""; }
    catch (오류) { return ""; }
  }

  async function 비번넣기(번호) {
    await 회원.부르기("/rest/v1/rpc/site_set_pin", { 방법: "POST", 몸: { p_pin: 번호 } });
    있나기억 = true;
  }

  async function 전체비공개({ 값, 말하기 }) {
    const ㅅ = 회원.상태();
    const 내것 = (window.동영상목록 || []).filter(ㅇ => ㅇ.고유 && ㅇ.글쓴이 && ㅇ.글쓴이 === ㅅ.이름표);
    const 남은 = 내것.filter(ㅇ => !ㅇ.비공개).length;
    if (!내것.length) return 말하기("내가 올린 글이 없다", "탈");
    if (!남은) return 말하기("내 글 " + 내것.length + "편이 벌써 다 비공개다", "됨");
    if (!(await 비번있나())) {
      if (!/^[0-9]{4}$/.test(값)) return 말하기("비밀번호 네 자리부터 넣어라", "탈");
      await 비번넣기(값);
    }
    if (!confirm("내 글 " + 남은 + "편을 전부 비공개로 바꿀까?\n학생은 비밀번호를 넣어야 본다. (하나씩 다시 공개로 돌릴 수 있다)")) return;
    const 바꾼수 = await 회원.부르기("/rest/v1/rpc/site_my_posts_private", { 방법: "POST", 몸: {} });
    내것.forEach(ㅇ => { ㅇ.비공개 = true; ㅇ.잠김 = false; });
    try { 격자그리기(); } catch (오류) {}
    말하기("내 글 " + (Number(바꾼수) || 남은) + "편을 비공개로 바꿨다", "됨");
  }

  async function 비번정하기() {
    if (!선생님인가(회원.상태())) return false;
    const [있다, 지금번호] = await Promise.all([비번있나(), 내비번()]);
    const 됨 = await 물음창({
      제목: "게시글 비밀번호",
      설명: 지금번호
        ? "지금 비밀번호다. 새로 넣으면 그걸로 바뀐다 — 내 비공개 글 전부에 새 비밀번호가 걸린다."
        : 있다
          ? "비밀번호가 정해져 있는데, 예전 방식이라 숫자를 못 보여 준다. 새로 한 번 넣으면 다음부터 보인다."
          : "숫자 네 자리. 비공개로 올린 내 글을 학생이 열 때 이 번호를 넣는다.",
      칸이름: "비밀번호 (숫자 네 자리)",
      값: 지금번호, 자리글: "0000", 숫자넷: true, 보이게: true, 하기글: "정하기",
      넣으면: async 번호 => {
        if (번호 === 지금번호) return { 됐나: true };
        await 비번넣기(번호);
        return { 됐나: true, 말: "바꿨다 — 이제 " + 번호 };
      },
      아래단추: [{ 글: "🔒 내 글 전체 비공개", 결: "잠금", 누르면: 전체비공개 }]
    });
    return 됨 !== null;
  }

  async function 부름(ㅇ, 번호) {
    return 회원.부르기("/rest/v1/rpc/site_open_post", { 방법: "POST", 몸: { p_post: ㅇ.고유, p_pin: 번호 || null } });
  }
  function 채우기(ㅇ, ㄹ) {
    ㅇ.아이디 = ㄹ.youtube_id || "";
    ㅇ.본문 = ㄹ.body || "";
    ㅇ.열린댓글 = Array.isArray(ㄹ.comments) ? ㄹ.comments : [];
    if (ㄹ.captions && ㅇ.아이디 && typeof 자막 !== "undefined" && 자막.넣기) 자막.넣기(ㅇ.아이디, ㄹ.captions);
  }

  async function 열기(ㅇ) {
    if (!ㅇ || !ㅇ.고유) return false;
    const 기억 = 기억읽기()[ㅇ.글쓴이 || ""];
    if (기억) {
      try {
        const ㄹ = await 부름(ㅇ, 기억);
        if (ㄹ && ㄹ.됐나) { 채우기(ㅇ, ㄹ); return true; }
        if (ㄹ && !ㄹ.잠김) 기억쓰기(ㅇ.글쓴이 || "", null);
      } catch (오류) {   }
    }
    const 됨 = await 물음창({
      제목: "🔒 비공개 강의",
      설명: "「" + (ㅇ.강사 || "선생님") + "」 선생님이 비밀번호를 걸어 둔 강의다. 선생님께 받은 번호를 넣어라. 모르면 선생님께 물어봐라 — 회원 가입과는 상관없다.",
      칸이름: "비밀번호 (숫자 네 자리)", 자리글: "0000", 숫자넷: true, 하기글: "열기",
      넣으면: async 번호 => {
        const ㄹ = await 부름(ㅇ, 번호);
        if (ㄹ && ㄹ.됐나) { 채우기(ㅇ, ㄹ); 기억쓰기(ㅇ.글쓴이 || "", 번호); return { 됐나: true }; }
        if (ㄹ && ㄹ.잠김) return { 됐나: false, 말: "너무 많이 틀렸다. " + (ㄹ.풀림 ? 날시각(ㄹ.풀림) + " 에 " : "10분 뒤에 ") + "다시 해라." + (회원.상태().들어왔나 ? "" : " 같은 와이파이에서 다른 사람이 틀려도 같이 잠긴다 — 데이터로 바꾸거나 로그인하면 바로 넣을 수 있다.") };
        if (ㄹ && ㄹ.남은 !== undefined) return { 됐나: false, 말: "틀렸다 — " + ㄹ.남은 + "번 더 틀리면 10분 동안 잠긴다." };
        return { 됐나: false, 말: (ㄹ && ㄹ.왜) || "못 열었다" };
      }
    });
    return 됨 !== null;
  }

  async function 다시받기(ㅇ) {
    try {
      const ㄹ = await 부름(ㅇ, 기억읽기()[ㅇ.글쓴이 || ""]);
      if (ㄹ && ㄹ.됐나) { 채우기(ㅇ, ㄹ); return ㄹ; }
    } catch (오류) {}
    return null;
  }

  async function 바꾸기(ㅇ) {
    if (!내것인가(ㅇ)) return;
    const 비공개로 = !ㅇ.비공개;
    const ㅅ = 회원.상태();
    if (비공개로 && ㅇ.글쓴이 === ㅅ.이름표 && !(await 비번있나())) {
      if (!(await 비번정하기())) return;
    }
    try {
      await 회원.부르기("/rest/v1/site_posts?id=eq." + ㅇ.고유, {
        방법: "PATCH", 몸: { is_private: 비공개로 }, 머리: { Prefer: "return=minimal" }
      });
      ㅇ.비공개 = 비공개로;
      ㅇ.잠김 = false;
      try { 쪽지(비공개로 ? "🔒 비공개로 바꿨다" : "공개로 바꿨다"); } catch (오류) {}
      try { 격자그리기(); } catch (오류) {}
    } catch (오류) {
      const ㄱ = String(오류.message || 오류);
      alert(/비밀번호를 먼저/.test(ㄱ) ? "그 선생님이 게시글 비밀번호를 아직 안 정했다 — 비공개로 못 바꾼다." : "못 바꿨다 — " + ㄱ);
    }
  }

  let 받은이 = null;
  async function 새로받기() {
    const ㅅ = 회원.상태();
    const 누구 = ㅅ.들어왔나 ? (ㅅ.이름표 || "") + "|" + (ㅅ.등급 || "") : "";
    if (!window.저장소가원본 || !ㅅ.들어왔나 || !ㅅ.이름표 || 누구 === 받은이) return;
    if (!(window.동영상목록 || []).some(ㅇ => ㅇ.잠김)) { 받은이 = 누구; return; }
    받은이 = 누구;
    try {
      const 줄들 = await 회원.부르기("/rest/v1/site_posts_view?select=id,body,youtube_id,is_private,locked&is_private=is.true");
      let 바뀜 = false;
      (줄들 || []).forEach(ㄱ => {
        const ㅇ = window.동영상목록.find(ㅁ => ㅁ.고유 === ㄱ.id);
        if (!ㅇ || ㄱ.locked || !ㅇ.잠김) return;
        ㅇ.아이디 = ㄱ.youtube_id || ""; ㅇ.본문 = ㄱ.body || ""; ㅇ.잠김 = false; 바뀜 = true;
      });
      if (바뀜) { try { 격자그리기(); } catch (오류) {} }
    } catch (오류) { 받은이 = null; }
  }
  회원.듣기(() => { 새로받기(); try { if (document.querySelector(".글표")) 격자그리기(); } catch (오류) {} });
  새로받기();

  return { 열기, 다시받기, 바꾸기, 비번정하기, 비번있나, 내것인가 };
})();
window.비공개 = 비공개;
