
const 회원관리 = (() => {
  const 칸 = document.getElementById("회원관리");
  if (!칸 || !window.회원) return { 열기() {}, 닫기() {} };

  const 등급이름 = { admin: "관리자", teacher: "선생님", member: "일반 회원" };
  let 명단 = [];
  let 학원탈 = false;
  let 학원들 = [];
  let 탭 = "";
  let 찾을말 = "";

  const 만들기 = (태그, 이름, 글) => { const ㄱ = document.createElement(태그); if (이름) ㄱ.className = 이름; if (글 != null) ㄱ.textContent = 글; return ㄱ; };
  const 날 = ㅅ => { const ㄷ = new Date(ㅅ); return ㄷ.getFullYear() + "." + String(ㄷ.getMonth() + 1).padStart(2, "0") + "." + String(ㄷ.getDate()).padStart(2, "0"); };

  async function 열기() {
    const ㅅ = 회원.상태();
    if (ㅅ.등급 !== "admin") return;
    try { 격자로(); } catch (오류) {}
    document.getElementById("격자보기").hidden = true;
    칸.hidden = false;
    if (window.관리판상태밀기) 관리판상태밀기("회원관리");
    window.scrollTo({ top: 0 });
    칸.replaceChildren(만들기("p", "회원말", "명단을 받는 중…"));
    try {
      [명단, 학원들] = await Promise.all([
        회원.부르기("/rest/v1/rpc/site_admin_members", { 방법: "POST", 몸: {} }).then(ㄹ => ㄹ || []),
        회원.학원부르기("학원관리_목록").then(ㄹ => { 학원탈 = !Array.isArray(ㄹ); return 학원탈 ? [] : ㄹ; }, () => { 학원탈 = true; return []; })]);
      그리기();
    } catch (오류) {
      칸.replaceChildren(만들기("p", "회원말 탈", "명단을 못 받았다 — " + 오류.message));
    }
  }

  function 닫기() { 칸.hidden = true; 칸.replaceChildren(); }

  function 그리기(말, 결) {
    const 나 = 회원.상태();
    칸.replaceChildren();

    const 띠 = 만들기("nav", "교과띠");
    const 셈 = 등급 => 명단.filter(ㅁ => !등급 || ㅁ.role === 등급).length;
    [["", "전체"], ["admin", "관리자"], ["teacher", "선생님"], ["member", "일반 회원"], ["학원", "채널"]].forEach(([값, 글]) => {
      const ㄷ = 만들기("button", "메뉴칸" + (탭 === 값 ? " 켜짐" : ""), 글 + " " + (값 === "학원" ? 학원들.length : 셈(값)));
      ㄷ.type = "button";
      ㄷ.addEventListener("click", () => { 탭 = 값; 그리기(); });
      띠.appendChild(ㄷ);
    });
    const 머리 = 만들기("div", "목록머리");
    머리.appendChild(띠);
    칸.appendChild(머리);

    const 윗줄 = 만들기("div", "판윗줄");
    const 길 = 만들기("div", "길줄"); 길.appendChild(만들기("span", "", "회원 관리"));
    if (탭 === "학원") 길.append(만들기("span", "길사이", "›"), 만들기("span", "", "채널"));
    윗줄.appendChild(길);
    칸.appendChild(윗줄);
    if (말 && 결 !== "됨") 칸.appendChild(만들기("p", "회원말" + (결 ? " " + 결 : ""), 말));
    if (탭 === "학원") return 학원그리기();

    const 표 = 만들기("div", "글표 회원표");
    표.innerHTML = '<div class="글표머리"><span class="칸번호">번호</span><span class="칸제목">닉네임</span>' +
                   '<span class="칸메일">메일</span><span class="칸작성일">가입일</span><span class="칸등급">등급</span></div>';
    const 말찾기 = 찾을말.trim().toLowerCase();
    const 보일것 = 명단
      .map((ㅁ, ㅅ) => ({ ...ㅁ, 번호: 명단.length - ㅅ }))
      .filter(ㅁ => (!탭 || ㅁ.role === 탭) &&
        (!말찾기 || (ㅁ.nickname || "").toLowerCase().includes(말찾기) || (ㅁ.email || "").toLowerCase().includes(말찾기)));
    보일것.forEach(ㅁ => {
      const 줄 = 만들기("div", "글표줄 회원줄");
      줄.appendChild(만들기("span", "칸번호", String(ㅁ.번호)));
      const 이름칸 = 만들기("span", "칸제목");
      이름칸.appendChild(만들기("span", "글제목", ㅁ.nickname || "(닉네임 없음)"));
      if (ㅁ.public_id === 나.이름표) 이름칸.appendChild(만들기("span", "글딱지", "나"));
      줄.appendChild(이름칸);
      줄.appendChild(만들기("span", "칸메일", ㅁ.email || ""));
      줄.appendChild(만들기("span", "칸작성일", 날(ㅁ.created_at)));
      const 등급칸 = 만들기("span", "칸등급");
      if (ㅁ.role === "admin" || ㅁ.public_id === 나.이름표) {
        등급칸.appendChild(만들기("span", "등급고정", 등급이름[ㅁ.role] || ㅁ.role));
      } else {
        const 고르개 = document.createElement("select");
        고르개.className = "단원고르개 등급고르개";
        고르개.setAttribute("aria-label", (ㅁ.nickname || "회원") + " 등급");
        [["member", "일반 회원"], ["teacher", "선생님"]].forEach(([값, 글]) => 고르개.appendChild(new Option(글, 값)));
        고르개.value = ㅁ.role;
        고르개.addEventListener("change", () => 등급바꾸기(ㅁ, 고르개));
        등급칸.appendChild(고르개);
      }
      줄.appendChild(등급칸);
      표.appendChild(줄);
    });
    if (!보일것.length) 표.appendChild(만들기("div", "글표빔", 말찾기 ? "찾는 회원이 없다" : "회원이 없다"));
    칸.appendChild(표);

    const 아랫줄 = 만들기("div", "판아랫줄");
    const 틀 = document.createElement("form");
    틀.className = "판찾기";
    틀.innerHTML = '<input type="search" placeholder="닉네임 · 메일 찾기" aria-label="회원 찾기"><button type="submit">검색</button>';
    const 입력 = 틀.querySelector("input");
    입력.value = 찾을말;
    틀.addEventListener("submit", ㄴ => { ㄴ.preventDefault(); 찾을말 = 입력.value; 그리기(); });
    아랫줄.appendChild(틀);
    칸.appendChild(아랫줄);
  }

  function 학원그리기() {
    const 관리자메일 = new Set(명단.filter(ㅁ => ㅁ.role === "admin").map(ㅁ => String(ㅁ.email || "").toLowerCase()));
    const 표 = 만들기("div", "글표 회원표 학원표");
    표.innerHTML = '<div class="글표머리"><span class="칸제목">채널</span><span class="칸메일">주인</span><span class="칸인원">인원</span>' +
                   '<span class="칸저장">저장</span><span class="칸한도">한도 (GB)</span><span class="칸작성일">만든 날</span><span class="칸상태">상태</span><span class="칸단추"></span></div>';
    학원들.forEach(ㅎ => {
      const 줄 = 만들기("div", "글표줄 회원줄");
      const 이름칸 = 만들기("span", "칸제목"); 이름칸.appendChild(만들기("span", "글제목", ㅎ.이름 || "(이름 없음)"));
      const 주인메일 = ㅎ.주인메일 || ㅎ.원장메일 || "";
      const 원장칸 = 만들기("span", "칸메일", [ㅎ.주인닉네임 || ㅎ.원장닉네임, 주인메일].filter(Boolean).join(" · "));
      const MB = Number(ㅎ.저장MB) || 0;
      const 한도없음 = ("한도MB" in ㅎ) ? ㅎ.한도MB == null : 관리자메일.has(String(주인메일).toLowerCase());
      const 한도MB = 한도없음 ? null : (Number(ㅎ.한도MB) >= 0 && ㅎ.한도MB != null ? Number(ㅎ.한도MB) : 1024);
      const 저장칸 = 만들기("span", "칸저장" + (!한도없음 && MB >= 한도MB ? " 넘침" : ""), 크기글(MB) + (한도없음 ? " · 한도 없음" : " / " + 크기글(한도MB)));
      const 한도칸 = 만들기("span", "칸한도");
      if (한도없음) 한도칸.appendChild(만들기("span", "흐린글", "—"));
      else {
        const 입력 = document.createElement("input");
        입력.type = "number"; 입력.min = "0"; 입력.max = "1024"; 입력.step = "0.5"; 입력.className = "한도입력";
        입력.value = String(Math.round(한도MB / 1024 * 100) / 100);
        입력.setAttribute("aria-label", (ㅎ.이름 || "채널") + " 저장 한도(GB)");
        const 저장단 = 만들기("button", "선생작은단추", "저장"); 저장단.type = "button";
        저장단.addEventListener("click", () => 한도바꾸기(ㅎ, 입력.value, 저장단));
        입력.addEventListener("keydown", 이 => { if (이.key === "Enter") 저장단.click(); });
        한도칸.append(입력, 저장단);
        if (ㅎ.기본한도 === false) {
          const 기본단 = 만들기("button", "선생작은단추", "기본으로"); 기본단.type = "button"; 기본단.title = "기본 1GB 로 되돌리기";
          기본단.addEventListener("click", () => 한도바꾸기(ㅎ, null, 기본단));
          한도칸.appendChild(기본단);
        } else 한도칸.appendChild(만들기("span", "한도기본", "기본"));
      }
      const 단추칸 = 만들기("span", "칸단추");
      if (!한도없음) {
        const ㄷ = 만들기("button", "선생작은단추" + (ㅎ.정지 ? "" : " 빨강"), ㅎ.정지 ? "정지 풀기" : "정지"); ㄷ.type = "button";
        ㄷ.addEventListener("click", () => 학원정지(ㅎ, ㄷ));
        단추칸.appendChild(ㄷ);
      }
      줄.append(이름칸, 원장칸, 만들기("span", "칸인원", (ㅎ.인원 || 0) + "명"), 저장칸, 한도칸,
        만들기("span", "칸작성일", ㅎ.만든때 ? 날(ㅎ.만든때) : ""), 만들기("span", "칸상태" + (ㅎ.정지 ? " 정지됨" : ""), ㅎ.정지 ? "정지" : "활성"), 단추칸);
      표.appendChild(줄);
    });
    if (!학원들.length) 표.appendChild(만들기("div", "글표빔", 학원탈 ? "채널 목록을 못 받았다 — 잠시 뒤에 다시 열어라" : "아직 채널이 없다"));
    칸.appendChild(표);
  }

  const 크기글 = MB => MB >= 1024 ? (Math.round(MB / 1024 * 100) / 100) + " GB" : MB + " MB";

  async function 한도바꾸기(ㅎ, GB글, ㄷ) {
    let MB = null;
    if (GB글 !== null) {
      const GB = Number(String(GB글).trim());
      if (!String(GB글).trim() || !isFinite(GB) || GB < 0 || GB > 1024) return 그리기("한도는 0 에서 1024 GB 사이로 넣어라", "탈");
      MB = Math.round(GB * 1024);
    }
    ㄷ.disabled = true;
    try {
      await 회원.학원부르기("학원관리_한도", { p_학원: ㅎ.학원, p_한도MB: MB });
      ㅎ.한도MB = MB == null ? 1024 : MB; ㅎ.기본한도 = MB == null;
      그리기("「" + (ㅎ.이름 || "채널") + "」 저장 한도 → " + (MB == null ? "기본 1 GB" : 크기글(MB)), "됨");
    } catch (오류) {
      그리기("못 바꿨다 — " + 오류.message, "탈");
    }
  }

  async function 학원정지(ㅎ, ㄷ) {
    const 정지 = !ㅎ.정지;
    if (정지 && !confirm("「" + (ㅎ.이름 || "채널") + "」 을 정지할까?\n그 사람 계정이 정지된다 — 런처 앱을 못 쓰고, 그 채널 사람들도 채널 자료가 안 보인다. 자료는 지워지지 않는다.")) return;
    ㄷ.disabled = true;
    try {
      await 회원.학원부르기("학원관리_정지", { p_학원: ㅎ.학원, p_정지: 정지 });
      ㅎ.정지 = 정지;
      그리기("「" + (ㅎ.이름 || "채널") + "」 → " + (정지 ? "정지" : "정지 풀림"), "됨");
    } catch (오류) {
      그리기("못 했다 — " + 오류.message, "탈");
    }
  }

  async function 등급바꾸기(ㅁ, 고르개) {
    const 새것 = 고르개.value;
    if (새것 === ㅁ.role) return;
    const 이름 = ㅁ.nickname || ㅁ.email || "이 회원";
    if (!confirm("「" + 이름 + "」 을 " + 등급이름[새것] + " (으)로 바꿀까?" +
                 (새것 === "teacher" ? "\n선생님은 영상을 올리고 제 글을 지울 수 있다." : "\n일반 회원은 글을 못 올린다."))) {
      고르개.value = ㅁ.role; return;
    }
    고르개.disabled = true;
    try {
      await 회원.부르기("/rest/v1/rpc/site_set_role", { 방법: "POST", 몸: { p_public_id: ㅁ.public_id, p_role: 새것 } });
      const 원본 = 명단.find(ㄱ => ㄱ.public_id === ㅁ.public_id); if (원본) 원본.role = 새것;
      try { const ㄹ = await 회원.부르기("/rest/v1/rpc/site_admin_members", { 방법: "POST", 몸: {} }); if (Array.isArray(ㄹ) && ㄹ.length) 명단 = ㄹ; } catch (오류) {}
      그리기("「" + 이름 + "」 → " + 등급이름[새것], "됨");
    } catch (오류) {
      고르개.value = ㅁ.role;
      그리기("못 바꿨다 — " + 오류.message, "탈");
    }
  }

  회원.듣기(ㅅ => { if (!칸.hidden && ㅅ.등급 !== "admin") { 닫기(); try { 홈으로(); } catch (오류) {} } });

  return { 열기, 닫기 };
})();
window.회원관리 = 회원관리;
