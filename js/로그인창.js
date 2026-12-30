
(() => {
  if (!window.회원) return;

  const 단추 = document.getElementById("로그인단추");
  const 가입단 = document.getElementById("가입단추");
  const 막   = document.getElementById("로그인막");
  const 제목 = document.getElementById("로그인제목");
  const 설명 = document.getElementById("로그인설명");
  const 칸들 = {
    메일: [document.getElementById("메일칸"), document.getElementById("로그인메일")],
    비번: [document.getElementById("비번칸"), document.getElementById("로그인비번")],
    번호: [document.getElementById("번호칸"), document.getElementById("로그인번호")],
    별명: [document.getElementById("별명칸"), document.getElementById("로그인별명")],
  };
  const 밖의문칸 = document.getElementById("밖의문");
  const 말   = document.getElementById("로그인말");
  const 바꾸기 = document.getElementById("로그인바꾸기");
  const 하기 = document.getElementById("로그인하기");
  const 취소 = document.getElementById("로그인취소");
  if (!단추 || !막) return;

  const 등급이름 = { admin: "관리자", teacher: "선생님", member: "일반 회원" };

  const 로그인창차례 = ["로그인", "회원 가입", "비밀번호 찾기"];
  const 드롭바차례 = ["닉네임 바꾸기", "비밀번호 바꾸기", "초대 관리", "회원 관리", "게시글 비밀번호", "로그아웃"];
  const [글로그인, 글가입, 글찾기] = 로그인창차례;

  function 이름칸글(ㅅ) {
    if (!ㅅ.들어왔나) return 글로그인;
    return ㅅ.별명 || String(ㅅ.메일 || "").split("@")[0] || "회원";
  }
  const 채널줄들 = ㅅ => (ㅅ.채널 && Array.isArray(ㅅ.채널.목록)) ? ㅅ.채널.목록 : [];
  const 받은초대수 = ㅅ => 채널줄들(ㅅ).filter(ㄱ => !ㄱ.내것 && ㄱ.상태 === "초대").length;
  const 계정정지 = ㅅ => ㅅ.등급 !== "admin" && 채널줄들(ㅅ).some(ㄱ => ㄱ.내것 && ㄱ.정지);
  let 새비번제목 = "";
  let 걸음 = "로그인";
  let 받은메일 = "";
  const 번호열쇠 = "세진과학.번호기다림.v1";
  function 번호기억(ㄱ) { try { if (ㄱ) sessionStorage.setItem(번호열쇠, JSON.stringify(ㄱ)); else sessionStorage.removeItem(번호열쇠); } catch (오류) {} }
  function 기다리던걸음() {
    try {
      const ㄱ = JSON.parse(sessionStorage.getItem(번호열쇠) || "null");
      if (ㄱ && ㄱ.메일 && /^(가입|번호로그인)확인$/.test(ㄱ.걸음) && Date.now() - ㄱ.때 < 3600000) { 받은메일 = ㄱ.메일; return ㄱ.걸음; }
    } catch (오류) {}
    return "";
  }
  let 도는중 = false;

  function 말하기(글, 결) {
    말.textContent = 글 || "";
    말.style.color = 결 === "탈" ? "#e08b96" : 결 === "됨" ? "var(--악센트)" : "";
    if (글) try { 말.scrollIntoView({ block: "nearest" }); } catch (오류) {}
  }

  function 건너가기(글들) {
    바꾸기.replaceChildren();
    글들.forEach(([글, 갈곳]) => {
      const ㄱ = document.createElement("button");
      ㄱ.type = "button"; ㄱ.className = "글단추"; ㄱ.textContent = 글;
      ㄱ.addEventListener("click", () => { 말하기(""); 걸음보이기(갈곳); });
      바꾸기.appendChild(ㄱ);
    });
  }

  function 다시받기단추() {
    const ㄷ = document.createElement("button");
    ㄷ.type = "button"; ㄷ.className = "글단추"; ㄷ.textContent = "번호 다시 받기";
    ㄷ.addEventListener("click", async () => {
      if (도는중) return;
      ㄷ.disabled = true; 말하기("보내는 중…");
      const 그걸음 = 걸음;
      try {
        await (그걸음 === "가입확인" ? 회원.가입번호다시(받은메일) : 회원.번호받기(받은메일, false));
        번호기억({ 걸음: 그걸음, 메일: 받은메일, 때: Date.now() });
        if (걸음 === 그걸음) 말하기("새 번호를 보냈다. 맨 나중에 온 번호를 넣어라.", "됨");
      } catch (오류) { if (걸음 === 그걸음) 말하기(쉬운말(오류), "탈"); }
      finally { ㄷ.disabled = false; }
    });
    바꾸기.prepend(ㄷ);
  }

  const 문그림 = {
    google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-2.7-.4-3.9H24v7.1h12.1c-.2 1.8-1.6 4.5-4.5 6.3l6.9 5.3c4.1-3.8 6.6-9.3 6.6-14.8z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.3c-1.8 1.3-4.3 2.2-7.6 2.2-5.8 0-10.7-3.8-12.5-9.1l-7.1 5.5C8 41.2 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.5 28.5c-.5-1.4-.7-2.9-.7-4.5s.3-3.1.7-4.5l-7.1-5.5C2.9 17 2 20.4 2 24s.9 7 2.4 10z"/><path fill="#EA4335" d="M24 10.6c4.1 0 6.9 1.8 8.5 3.3l6.2-6C34.9 4.4 29.9 2 24 2 15.4 2 8 6.8 4.4 14l7.1 5.5c1.8-5.3 6.7-8.9 12.5-8.9z"/></svg>',
    kakao: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#3C1E1E" d="M24 7C13.5 7 5 13.7 5 22c0 5.3 3.5 10 8.8 12.6l-2.2 8.1c-.2.7.6 1.3 1.2.9l9.6-6.4c.5 0 1.1.1 1.6.1 10.5 0 19-6.7 19-15S34.5 7 24 7z"/></svg>'
  };
  let 문그렸나 = false;
  async function 밖의문칠하기() {
    if (!밖의문칸) return;
    const 보일걸음 = () => 걸음 === "로그인" || 걸음 === "가입";
    if (!보일걸음()) { 밖의문칸.hidden = true; return; }
    if (!문그렸나) {
      const 문들 = await 회원.밖의문들();
      if (!문들.length) { 밖의문칸.hidden = true; return; }
      밖의문칸.replaceChildren();
      문들.forEach(ㅁ => {
        const ㄷ = document.createElement("button");
        ㄷ.type = "button"; ㄷ.className = "밖의문단추 " + ㅁ;
        ㄷ.innerHTML = 문그림[ㅁ] || "";
        ㄷ.appendChild(document.createTextNode((회원.밖의문이름[ㅁ] || ㅁ) + " 계정으로 계속하기"));
        ㄷ.addEventListener("click", () => {
          if (ㅁ === "google" && /KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|\bLine\/|DaumApps/i.test(navigator.userAgent))
            return 말하기("이 앱 안에서는 구글이 로그인을 막는다. 앱 메뉴에서 「Safari로 열기」 나 「다른 브라우저로 열기」 를 눌러 다시 해라.", "탈");
          말하기((회원.밖의문이름[ㅁ] || ㅁ) + " 로 가는 중…"); 회원.밖으로가기(ㅁ);
        });
        밖의문칸.appendChild(ㄷ);
      });
      const 금 = document.createElement("div"); 금.className = "밖의금";
      금.appendChild(document.createElement("span")).textContent = "또는";
      밖의문칸.appendChild(금);
      문그렸나 = true;
    }
    밖의문칸.hidden = !보일걸음();
  }

  function 보일칸(...이름들) {
    Object.entries(칸들).forEach(([이름, [틀]]) => { 틀.hidden = !이름들.includes(이름); });
  }

  function 걸음보이기(새걸음) {
    걸음 = 새걸음;
    const ㅅ = 회원.상태();
    const [, 메일] = 칸들.메일, [, 비번] = 칸들.비번, [, 번호] = 칸들.번호, [, 별명] = 칸들.별명;
    비번.autocomplete = 걸음 === "가입" ? "new-password" : "current-password";
    취소.textContent = "닫기";
    if (!/확인$/.test(걸음)) 번호기억(null);
    if (걸음 === "로그인") {
      제목.textContent = 글로그인;
      설명.textContent = "처음이면 아래 「회원 가입」 을 눌러라. 강의는 로그인 없이도 볼 수 있다. (세도비 런처 계정도 그대로 쓴다)";
      보일칸("메일", "비번"); 하기.textContent = 글로그인;
      건너가기([[글가입, "가입"], [글찾기, "번호로그인"]]);
      setTimeout(() => (메일.value ? 비번 : 메일).focus(), 30);
    } else if (걸음 === "번호로그인") {
      제목.textContent = 글찾기;
      설명.textContent = "가입한 메일을 넣으면 여섯 자리 번호를 보낸다. 번호를 넣으면 바로 들어간다.";
      보일칸("메일"); 하기.textContent = "번호 받기";
      건너가기([["로그인으로 돌아가기", "로그인"], [글가입, "가입"]]);
      setTimeout(() => 메일.focus(), 30);
    } else if (걸음 === "번호로그인확인" || 걸음 === "가입확인") {
      제목.textContent = 걸음 === "가입확인" ? 글가입 + " — 메일 확인" : 글찾기;
      설명.textContent = 받은메일 + " 로 여섯 자리 번호를 보냈다. 메일함(스팸함도)을 봐라. 메일 앱에 다녀와도 된다.";
      보일칸("번호"); 하기.textContent = "확인";
      건너가기([["메일 다시 쓰기", 걸음 === "가입확인" ? "가입" : "번호로그인"]]);
      다시받기단추();
      번호기억({ 걸음, 메일: 받은메일, 때: Date.now() });
      번호.value = "";
      setTimeout(() => 번호.focus(), 30);
    } else if (걸음 === "가입") {
      제목.textContent = 글가입;
      설명.textContent = "메일과 새 비밀번호(여덟 자 이상)를 정해라. 메일로 확인 번호가 간다.";
      보일칸("메일", "비번"); 하기.textContent = "가입하기";
      건너가기([["로그인으로 돌아가기", "로그인"]]);
      setTimeout(() => 메일.focus(), 30);
    } else if (걸음 === "새비번") {
      제목.textContent = 새비번제목 || "새 비밀번호 정하기";
      설명.textContent = "새 비밀번호(여덟 자 이상)를 넣어라. 세도비 런처를 쓰면 거기도 이 비밀번호다.";
      보일칸("비번"); 하기.textContent = "바꾸기"; 취소.textContent = "나중에";
      비번.autocomplete = "new-password"; 비번.value = "";
      건너가기([]);
      setTimeout(() => 비번.focus(), 30);
    } else if (걸음 === "별명") {
      제목.textContent = "닉네임 정하기";
      설명.textContent = "댓글에 쓸 닉네임을 정해라.";
      보일칸("별명"); 하기.textContent = "정하기"; 취소.textContent = "나중에";
      건너가기(ㅅ.별명 ? [] : [["로그아웃하기", "나"]]);
      별명.value = ㅅ.별명 || (ㅅ.추천별명 || "").slice(0, 20);
      setTimeout(() => 별명.focus(), 30);
    } else {
      제목.textContent = ㅅ.별명 || "내 계정";
      설명.textContent = (등급이름[ㅅ.등급] || "일반 회원") + " · " + ㅅ.메일;
      보일칸(); 건너가기([]);
      하기.textContent = "로그아웃";
      하기.hidden = !!ㅅ.런처로그인;
    }
    if (걸음 !== "나") 하기.hidden = false;
    밖의문칠하기();
  }

  function 열기(처음걸음) {
    말하기("");
    const ㅅ = 회원.상태();
    if (!ㅅ.들어왔나) 걸음보이기(처음걸음 || "로그인");
    else if (ㅅ.나읽음 && !ㅅ.별명) 걸음보이기("별명");
    else 걸음보이기("나");
    띄우기();
  }
  function 띄우기() { if (막.hidden && window.창자리) 창자리.쌓기(닫기); 막.hidden = false; }
  function 닫기() {
    if (!막.hidden && window.창자리) 창자리.걷기(닫기);
    막.hidden = true; 도는중 = false; 하기.disabled = false; 칸들.비번[1].value = "";
    if (!회원.상태().들어왔나) { try { sessionStorage.removeItem("세진과학.받기로.v1"); } catch (오류) {} }
  }

  async function 들어온뒤() {
    const ㅅ = 회원.상태();
    if (ㅅ.나읽음 && !ㅅ.별명) { 말하기(""); 걸음보이기("별명"); }
    else { 말하기("들어왔다", "됨"); setTimeout(닫기, 500); }
  }

  async function 누름() {
    if (도는중) return;
    도는중 = true; 하기.disabled = true;
    const 메일 = 칸들.메일[1].value, 비번 = 칸들.비번[1].value;
    try {
      if (걸음 === "로그인") {
        말하기("들어가는 중…");
        await 회원.비번로그인(메일, 비번);
        await 들어온뒤();
      } else if (걸음 === "번호로그인") {
        말하기("보내는 중…");
        받은메일 = await 회원.번호받기(메일, false);
        말하기(""); 걸음보이기("번호로그인확인");
      } else if (걸음 === "번호로그인확인") {
        말하기("확인하는 중…");
        await 회원.번호넣기(받은메일, 칸들.번호[1].value);
        말하기(""); 새비번제목 = "새 비밀번호 정하기"; 걸음보이기("새비번");
      } else if (걸음 === "새비번") {
        말하기("바꾸는 중…");
        await 회원.비밀번호바꾸기(비번);
        말하기("바꿨다", "됨");
        setTimeout(들어온뒤, 500);
      } else if (걸음 === "가입") {
        말하기("가입하는 중…");
        const ㄹ = await 회원.가입하기(메일, 비번);
        받은메일 = String(메일).trim();
        말하기("");
        if (ㄹ.바로됨) await 들어온뒤(); else 걸음보이기("가입확인");
      } else if (걸음 === "가입확인") {
        말하기("확인하는 중…");
        await 회원.가입확인(받은메일, 칸들.번호[1].value);
        번호기억(null);
        if (비번) try { await 회원.비밀번호바꾸기(비번); } catch (오류) {   }
        await 들어온뒤();
      } else if (걸음 === "별명") {
        말하기("정하는 중…");
        await 회원.별명정하기(칸들.별명[1].value);
        말하기("정했다", "됨");
        setTimeout(닫기, 500);
      } else {
        await 회원.나가기();
        닫기();
      }
    } catch (오류) {
      if (걸음 === "로그인" && /가입 확인이 안 끝났다/.test(오류 && 오류.message)) {
        받은메일 = String(메일).trim();
        회원.가입번호다시(받은메일).catch(() => {
          if (걸음 === "가입확인" && !도는중) 말하기("가입 확인이 안 끝났다. 앞서 온 번호를 넣거나, 1분쯤 뒤에 「번호 다시 받기」 를 눌러라.", "탈");
        });
        걸음보이기("가입확인");
      }
      말하기(쉬운말(오류), "탈");
    } finally {
      도는중 = false; 하기.disabled = false;
    }
  }

  function 쉬운말(오류) {
    const ㄱ = String(오류 && 오류.message || 오류);
    if (/email rate limit|error sending/i.test(ㄱ)) return "지금은 확인 메일을 못 보낸다. 구글 단추가 보이면 그걸로 들어가고, 아니면 한 시간쯤 뒤에 다시 해라.";
    if (/rate limit|too many|seconds/i.test(ㄱ)) return "너무 자주 눌렀다. 1분쯤 있다가 다시 해라.";
    if (/expired|invalid.*otp|token has expired/i.test(ㄱ)) return "번호가 틀렸거나 시간이 지났다. 맨 나중에 온 번호인지 보고, 아니면 「번호 다시 받기」 를 눌러라.";
    if (/Failed to fetch|NetworkError|Load failed/i.test(ㄱ)) return "인터넷이 안 된다. 연결을 보고 다시 해라.";
    if (/password.*(short|characters|weak)/i.test(ㄱ)) return "비밀번호가 너무 쉽다. 여덟 자 이상, 글자와 숫자를 섞어라.";
    if (/unsupported provider|oauth (secret|provider)/i.test(ㄱ)) return "구글 로그인이 아직 안 열렸다. 메일과 비밀번호로 들어와라.";
    if (/access_denied|denied|cancel/i.test(ㄱ)) return "구글 쪽에서 취소했다. 다시 하려면 단추를 한 번 더 눌러라.";
    if (/redirect|not allowed for this/i.test(ㄱ)) return "구글에서 돌아올 주소가 안 맞다. 관리자한테 말해라.";
    return ㄱ;
  }

  하기.addEventListener("click", 누름);
  취소.addEventListener("click", 닫기);
  let 밖에서눌렀나 = false;
  막.addEventListener("pointerdown", ㄴ => { 밖에서눌렀나 = ㄴ.target === 막; });
  막.addEventListener("click", ㄴ => { if (ㄴ.target === 막 && 밖에서눌렀나 && !/확인$/.test(걸음)) 닫기(); });
  Object.values(칸들).forEach(([, 칸]) => 칸.addEventListener("keydown", ㄴ => {
    if (ㄴ.key === "Enter") { ㄴ.preventDefault(); 누름(); }
    if (ㄴ.key === "Escape") 닫기();
  }));
  칸들.번호[1].addEventListener("input", () => {
    const 칸 = 칸들.번호[1];
    칸.value = 칸.value.replace(/\D/g, "").slice(0, 6);
    if (칸.value.length === 6) 누름();
  });
  const 계정메뉴 = document.getElementById("계정메뉴");
  function 계정메뉴닫기() { if (계정메뉴) 계정메뉴.hidden = true; 단추.setAttribute("aria-expanded", "false"); }
  function 알림(글) { try { 쪽지(글); } catch (오류) { alert(글); } }
  function 계정메뉴열기() {
    const ㅅ = 회원.상태();
    계정메뉴.replaceChildren();
    const 머리 = document.createElement("div");
    머리.className = "계정머리";
    const 이름 = document.createElement("b"); 이름.textContent = ㅅ.별명 || String(ㅅ.메일 || "").split("@")[0] || "닉네임 없음";
    const 둘째 = document.createElement("span"); 둘째.className = "계정등급";
    const 채널이름들 = 채널줄들(ㅅ).filter(ㄱ => ㄱ.내것 || ㄱ.상태 === "활성").map(ㄱ => ㄱ.이름).filter(Boolean);
    둘째.textContent = ㅅ.등급 === "admin" ? "관리자" : (채널이름들.join(" · ") || (등급이름[ㅅ.등급] || "일반 회원"));
    const 메일 = document.createElement("div"); 메일.className = "계정메일"; 메일.textContent = ㅅ.메일 || "";
    머리.append(이름, 둘째, 메일);
    계정메뉴.appendChild(머리);
    const 금 = () => { const ㄱ = document.createElement("div"); ㄱ.className = "계정금"; 계정메뉴.appendChild(ㄱ); };
    금();
    const 할일 = {
      "닉네임 바꾸기": { 된다: true, 누르면: () => { 말하기(""); 걸음보이기("별명"); 제목.textContent = "닉네임 바꾸기"; 설명.textContent = "댓글에 나오는 이름이다. (세도비 런처를 쓰면 거기도 같이 바뀐다)"; 취소.textContent = "닫기"; 띄우기(); } },
      "비밀번호 바꾸기": { 된다: true, 누르면: () => { 말하기(""); 새비번제목 = "비밀번호 바꾸기"; 걸음보이기("새비번"); 취소.textContent = "닫기"; 띄우기(); } },
      "초대 관리": { 된다: !계정정지(ㅅ), 수: 받은초대수(ㅅ), 누르면: () => 관리창열기("초대관리") },
      "회원 관리": { 된다: ㅅ.등급 === "admin", 누르면: () => 관리창열기("회원관리") },
      "게시글 비밀번호": { 된다: true, 누르면: () => {
        if (ㅅ.등급 !== "teacher" && ㅅ.등급 !== "admin") return 알림("선생님이 자기 글에 거는 번호다. 비공개 강의는 목록에서 그 강의를 누르고 번호를 넣어라");
        if (window.비공개) 비공개.비번정하기();
      } },
      "로그아웃": { 된다: true, 결: "빨강", 누르면: async () => {
        try { await 회원.나가기(); } catch (오류) { 알림(오류.message); }
      } }
    };
    드롭바차례.forEach(글 => {
      const ㄱ = 할일[글];
      if (!ㄱ || !ㄱ.된다) return;
      if (글 === "로그아웃") 금();
      const ㄷ = document.createElement("button");
      ㄷ.type = "button"; ㄷ.setAttribute("role", "menuitem");
      ㄷ.className = "계정줄" + (ㄱ.결 ? " " + ㄱ.결 : "");
      ㄷ.textContent = 글;
      if (ㄱ.수) { const 배지 = document.createElement("span"); 배지.className = "계정배지"; 배지.textContent = String(ㄱ.수); ㄷ.appendChild(배지); }
      ㄷ.addEventListener("click", ㄴ => { ㄴ.stopPropagation(); 계정메뉴닫기(); ㄱ.누르면(); });
      계정메뉴.appendChild(ㄷ);
    });
    계정메뉴.hidden = false;
    단추.setAttribute("aria-expanded", "true");
  }
  단추.addEventListener("click", ㄴ => {
    const ㅅ = 회원.상태();
    if (!ㅅ.들어왔나) return 열기(기다리던걸음() || "로그인");
    if (ㅅ.나읽음 && !ㅅ.별명) return 열기();
    ㄴ.stopPropagation();
    if (계정메뉴 && 계정메뉴.hidden) 계정메뉴열기(); else 계정메뉴닫기();
  });
  document.addEventListener("click", ㄴ => { if (계정메뉴 && !계정메뉴.hidden && !계정메뉴.contains(ㄴ.target)) 계정메뉴닫기(); });
  document.addEventListener("keydown", ㄴ => { if (ㄴ.key === "Escape") 계정메뉴닫기(); });
  if (가입단) 가입단.addEventListener("click", () => 열기("가입"));

  async function 관리창열기(이름) {
    if (window.나중싣기) await 나중싣기(["js/" + 이름 + ".js"]);
    const 창 = window[이름];
    if (창 && typeof 창.열기 === "function") 창.열기();
    else 알림("창을 못 불러왔다 — 인터넷을 보고 다시 눌러라");
  }

  function 단추칠하기(ㅅ) {
    단추.textContent = 이름칸글(ㅅ);
    단추.title = ㅅ.들어왔나 ? 단추.textContent : "";
    const 초대수 = ㅅ.들어왔나 ? 받은초대수(ㅅ) : 0;
    if (초대수) {
      const 점 = document.createElement("span"); 점.className = "빨간점"; 점.setAttribute("aria-label", "받은 초대 " + 초대수);
      단추.appendChild(점); 단추.title += " — 받은 초대 " + 초대수;
    }
    단추.classList.toggle("들어옴", !!ㅅ.들어왔나);
    if (가입단) 가입단.hidden = true;
    document.body.classList.toggle("회원", !!ㅅ.들어왔나);
    document.body.dataset.등급 = ㅅ.들어왔나 ? (ㅅ.등급 || "member") : "";
  }
  회원.듣기(단추칠하기);
  단추칠하기(회원.상태());

  {
    const 할것 = 회원.처음할일 ? 회원.처음할일() : "";
    if (할것) {
      let 했나 = false;
      const 해보기 = ㅅ => {
        if (했나 || !ㅅ.들어왔나 || !ㅅ.이름표) return;
        했나 = true; 회원.할일끝(); 끄기();
        if (할것 === "member-admin") {
          if (ㅅ.등급 === "admin") 관리창열기("회원관리");
          else 알림("회원 관리는 관리자만 연다");
        } else if (할것 === "post-pin") {
          if (ㅅ.등급 === "teacher" || ㅅ.등급 === "admin") { if (window.비공개) 비공개.비번정하기(); }
          else 알림("게시글 비밀번호는 선생님 등급부터 쓴다");
        }
      };
      const 끄기 = 회원.듣기(ㅅ => setTimeout(() => 해보기(ㅅ), 0));
      setTimeout(() => { const ㅅ = 회원.상태(); if (ㅅ.들어왔나) 해보기(ㅅ); else if (!했나) 열기("로그인"); }, 3000);
    }
  }

  {
    const 받기열쇠 = "세진과학.받기로.v1";
    let 받기로 = ""; try { 받기로 = sessionStorage.getItem(받기열쇠) || ""; } catch (오류) {}
    if (받기로 && window.런처받기열림 !== true) { 받기로 = ""; try { sessionStorage.removeItem(받기열쇠); } catch (오류) {} }
    if (받기로) {
      let 갔나 = false;
      const 가기 = ㅅ => {
        if (갔나 || !ㅅ.들어왔나 || !ㅅ.나읽음) return false;
        갔나 = true; try { sessionStorage.removeItem(받기열쇠); } catch (오류) {}
        location.replace("download.html#start");
        return true;
      };
      if (!가기(회원.상태())) {
        const 끄기 = 회원.듣기(ㅅ => { if (가기(ㅅ)) 끄기(); });
        setTimeout(() => {
          if (갔나 || 회원.상태().들어왔나) return;
          열기(받기로 === "download-join" ? "가입" : "로그인");
          말하기("런처는 회원만 받을 수 있다 — 로그인하면 받기 쪽으로 돌아간다");
        }, 1500);
      }
    }
  }

  if (회원.밖의탈 && 회원.밖의탈()) {
    열기("로그인");
    말하기(쉬운말(회원.밖의탈()), "탈");
  } else if (회원.밖에서왔나 && 회원.밖에서왔나()) {
    const 끄기 = 회원.듣기(ㅅ => {
      if (!ㅅ.들어왔나 || !ㅅ.나읽음) return;
      끄기();
      if (!ㅅ.별명) 열기();
    });
  }
})();
