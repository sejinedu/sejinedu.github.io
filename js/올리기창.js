
(() => {
  if (!window.회원) return;
  const 단추 = document.getElementById("영상올리기단추");
  const 막 = document.getElementById("올리기막");
  if (!단추 || !막) return;
  const 주소칸 = document.getElementById("올리기주소");
  const 제목칸 = document.getElementById("올리기제목칸");
  const 단원칸 = document.getElementById("올리기단원");
  const 본문칸 = document.getElementById("올리기본문");
  const 말 = document.getElementById("올리기말");
  const 하기 = document.getElementById("올리기하기");
  const 취소 = document.getElementById("올리기취소");

  let 제목손댔나 = false;
  let 물은아이디 = "";
  let 도는중 = false;

  const 올릴수있나 = ㅅ => window.저장소가원본 && ㅅ.들어왔나 && (ㅅ.등급 === "teacher" || ㅅ.등급 === "admin");
  function 단추칠하기(ㅅ) {
    const 된다 = !!올릴수있나(ㅅ);
    단추.hidden = true;
    단추.dataset.된다 = 된다 ? "1" : "";
    document.querySelectorAll(".글쓰기단추").forEach(ㄱ => { ㄱ.hidden = !된다; });
  }
  회원.듣기(단추칠하기);
  단추칠하기(회원.상태());

  function 말하기(글, 결) {
    말.textContent = 글 || "";
    말.style.color = 결 === "탈" ? "#e08b96" : 결 === "됨" ? "var(--악센트)" : "";
  }

  function 단원칸채우기(고를것) {
    단원칸.replaceChildren();
    const 빈것 = new Option("— 단원을 골라라 —", "");
    단원칸.appendChild(빈것);
    (function 걷기(가지, 깊이) {
      (가지 || []).forEach(ㅁ => {
        const 줄 = new Option("  ".repeat(깊이) + (깊이 ? "└ " : "") + ㅁ.이름, ㅁ.아이디);
        단원칸.appendChild(줄);
        걷기(ㅁ.아래, 깊이 + 1);
      });
    })(나무.목록, 0);
    단원칸.value = 고를것 || "";
  }

  function 열기() {
    말하기("");
    주소칸.value = ""; 제목칸.value = ""; 본문칸.value = "";
    const 공개칸 = 막.querySelector('input[name="올리기공개"][value="공개"]');
    if (공개칸) 공개칸.checked = true;
    제목손댔나 = false; 물은아이디 = "";
    let 지금단원 = "";
    try { 지금단원 = (typeof 고른아이디 !== "undefined" && 고른아이디) || ""; } catch (오류) {}
    const 과목칸 = document.getElementById("올리기과목");
    if (과목칸 && window.과목단원고르개) 과목단원고르개(과목칸, document.getElementById("올리기세부"), 단원칸, 지금단원);
    else 단원칸채우기(지금단원);
    막.hidden = false;
    setTimeout(() => 주소칸.focus(), 30);
  }
  function 닫기() { 막.hidden = true; }

  async function 제목채우기() {
    const 아이디 = 영상창고.아이디뽑기(주소칸.value);
    if (!아이디) { if (주소칸.value.trim()) 말하기("유튜브 링크가 아닌 것 같다", "탈"); return; }
    if (아이디 === 물은아이디) return;
    물은아이디 = 아이디;
    const 이미 = (window.동영상목록 || []).find(ㅇ => (ㅇ.아이디 || "").trim() === 아이디);
    말하기(이미 ? "★ 이 영상은 벌써 올라가 있다 — 「" + 이미.제목 + "」" : "유튜브에서 제목을 받는 중…", 이미 ? "탈" : "");
    const 제목 = await 영상창고.제목물어보기(아이디);
    if (아이디 !== 물은아이디) return;
    if (!이미) 말하기(제목 ? "" : "제목을 못 받았다. 직접 적어라");
    if (제목 && !제목손댔나) 제목칸.value = 제목;
  }

  async function 올리기() {
    if (도는중) return;
    const 아이디 = 영상창고.아이디뽑기(주소칸.value);
    const 제목 = 제목칸.value.trim();
    if (!아이디) { 말하기("유튜브 링크를 넣어라", "탈"); 주소칸.focus(); return; }
    if (!제목) { 말하기("제목을 적어라", "탈"); 제목칸.focus(); return; }
    if (!단원칸.value) { 말하기("과목과 세부 과목을 골라라", "탈"); 단원칸.focus(); return; }
    도는중 = true; 하기.disabled = true;
    const 풀기 = () => { 도는중 = false; 하기.disabled = false; };
    const 고른공개 = 막.querySelector('input[name="올리기공개"]:checked');
    const 비공개로 = !!(고른공개 && 고른공개.value === "비공개");
    let 올라갔나 = false;
    try {
      if (비공개로 && window.비공개 && !(await 비공개.비번있나())) {
        말하기("비공개로 올리려면 게시글 비밀번호부터 정해야 한다");
        if (!(await 비공개.비번정하기())) { 말하기("비밀번호를 안 정해서 못 올렸다 — 공개로 바꾸거나 비밀번호를 정해라", "탈"); 풀기(); return; }
      }
      말하기("올리는 중…");
      const 몸 = { title: 제목, unit_id: 단원칸.value, youtube_id: 아이디, body: 본문칸.value };
      if (비공개로) 몸.is_private = true;
      const 새것 = await 회원.부르기("/rest/v1/site_posts?select=id", {
        방법: "POST",
        몸,
        머리: { Prefer: "return=representation" }
      });
      const 번호 = 새것 && 새것[0] && 새것[0].id;
      올라갔나 = true;
      const 줄 = (await 회원.부르기("/rest/v1/site_posts_view?select=id,unit_id,title,body,youtube_id,created_at,author_id,author_name&id=eq." + 번호))[0];
      const 영상 = {
        고유: 줄.id, 단원아이디: 줄.unit_id || "", 강사: 줄.author_name || "", 제목: 줄.title,
        아이디: 줄.youtube_id, 본문: 줄.body || "", 글쓴이: 줄.author_id, 올린때: 줄.created_at,
        비공개: 비공개로, 잠김: false
      };
      if (!window.동영상목록.some(ㅇ => ㅇ.고유 === 영상.고유)) window.동영상목록.push(영상);
      말하기("올렸다", "됨");
      setTimeout(() => {
        닫기(); 풀기();
        try { 격자그리기(); 틀기(영상); } catch (오류) { location.reload(); }
      }, 400);
    } catch (오류) {
      if (올라갔나) {
        말하기("올렸다 — 새로고침하면 보인다", "됨");
        setTimeout(() => { 닫기(); 풀기(); if (window.저장소새로받기) window.저장소새로받기(); }, 1500);
        return;
      }
      풀기();
      const ㄱ = String(오류.message || 오류);
      말하기(/row-level|permission|42501/i.test(ㄱ) ? "올릴 권한이 없다 — 선생님 등급이어야 한다" : "못 올렸다 — " + ㄱ, "탈");
    }
  }

  let 시계 = 0;
  주소칸.addEventListener("input", () => { clearTimeout(시계); 시계 = setTimeout(제목채우기, 350); });
  주소칸.addEventListener("paste", () => setTimeout(제목채우기, 30));
  제목칸.addEventListener("input", () => { 제목손댔나 = true; });
  하기.addEventListener("click", 올리기);
  취소.addEventListener("click", 닫기);
  let 밖에서눌렀나 = false;
  막.addEventListener("pointerdown", ㄴ => { 밖에서눌렀나 = ㄴ.target === 막; });
  막.addEventListener("click", ㄴ => { if (ㄴ.target === 막 && 밖에서눌렀나) 닫기(); });
  막.addEventListener("keydown", ㄴ => { if (ㄴ.key === "Escape") 닫기(); });
  단추.addEventListener("click", 열기);
})();
