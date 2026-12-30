
const 회원 = (() => {
  const 주소 = "https://burwsvkcaiqfiymdptex.supabase.co";
  const 공개열쇠 = "sb_publishable_Yxaq9Rbth3NUmcREMwlbSg_qaXpoLVy";
  const 서랍열쇠 = "세진과학.로그인.v1";

  let 표 = null;
  let 나 = null;
  let 나읽음 = false;
  let 채널 = null;
  const 듣는이 = new Set();

  function 서랍읽기() {
    try { return JSON.parse(localStorage.getItem(서랍열쇠) || "null"); } catch (오류) { return null; }
  }
  function 서랍쓰기(ㄱ) {
    try {
      if (ㄱ) localStorage.setItem(서랍열쇠, JSON.stringify(ㄱ));
      else localStorage.removeItem(서랍열쇠);
    } catch (오류) {   }
  }

  function 알리기() { 듣는이.forEach(ㅎ => { try { ㅎ(상태()); } catch (오류) {} }); }
  function 상태() {
    return {
      들어왔나: !!표,
      메일: 표 && 표.user ? 표.user.email : "",
      별명: 나 ? 나.nickname : null,
      등급: 나 ? 나.role : (표 ? "member" : null),
      이름표: 나 ? 나.public_id : null,
      표낡음: !!(표 && 표.expires_at < Date.now() / 1000),
      나읽음,
      추천별명: (표 && 표.user && 표.user.이름) || "",
      런처로그인: !!(표 && 표.서버표),
      채널: 채널 || null
    };
  }

  async function 부르기(길, { 방법 = "GET", 몸, 표붙임 = true, 머리 = {}, 끊기 } = {}) {
    const 머리들 = { apikey: 공개열쇠, "Content-Type": "application/json", ...머리 };
    if (표붙임 && 표) 머리들.Authorization = "Bearer " + 표.access_token;
    if (!끊기 && 길.startsWith("/auth/") && window.AbortSignal && AbortSignal.timeout) 끊기 = AbortSignal.timeout(30000);
    let ㄷ, 글;
    try {
      ㄷ = await fetch(주소 + 길, { method: 방법, headers: 머리들, body: 몸 ? JSON.stringify(몸) : undefined, signal: 끊기 });
      글 = await ㄷ.text();
    } catch (오류) {
      if (오류 && 오류.name === "AbortError") throw 오류;
      throw new Error(오류 && 오류.name === "TimeoutError" ? "서버가 답이 없다. 잠시 뒤에 다시 해라." : "인터넷이 안 된다. 연결을 보고 다시 해라.");
    }
    let 값 = null;
    try { 값 = 글 ? JSON.parse(글) : null; } catch (오류) { 값 = 글; }
    if (!ㄷ.ok) {
      const 말 = (값 && (값.msg || 값.message || 값.error_description || 값.error)) || ("서버가 " + ㄷ.status + " 로 답했다");
      const 탈 = new Error(말); 탈.상태 = ㄷ.status; 탈.값 = 값;
      throw 탈;
    }
    return 값;
  }

  function 표담기(ㄹ) {
    표 = {
      access_token: ㄹ.access_token,
      refresh_token: ㄹ.refresh_token,
      expires_at: ㄹ.expires_at || Math.floor(Date.now() / 1000) + (ㄹ.expires_in || 3600),
      user: ㄹ.user ? { id: ㄹ.user.id, email: ㄹ.user.email } : (표 && 표.user)
    };
    서랍쓰기(표);
  }

  async function 서버표받기() {
    if (!window.주인인가) return false;
    try {
      const ㄷ = await fetch("/로그인/표", { cache: "no-store" });
      if (!ㄷ.ok) return false;
      const ㄱ = await ㄷ.json();
      if (!ㄱ.됐나 || !ㄱ.토큰) return false;
      표 = { access_token: ㄱ.토큰, expires_at: Math.floor(Date.now() / 1000) + (ㄱ.남은초 || 600),
             user: { id: ㄱ.누구, email: ㄱ.메일 }, 서버표: true };
      return true;
    } catch (오류) { return false; }
  }

  let 새로받는중 = null;
  function 표챙기기() {
    if (!표) return Promise.resolve(false);
    if (표.expires_at - 60 > Date.now() / 1000) return Promise.resolve(true);
    return 새로받는중 || (새로받는중 = 표새로받기().finally(() => { 새로받는중 = null; }));
  }
  async function 표새로받기() {
    if (표.서버표) { if (await 서버표받기()) return true; 표 = null; 나 = null; 나읽음 = false; 알리기(); return false; }
    const 담긴 = 서랍읽기();
    if (담긴 && 담긴.refresh_token && 담긴.refresh_token !== 표.refresh_token) {
      if (!담긴.user || !표.user || 담긴.user.id !== 표.user.id) { 나 = null; 채널 = null; 나읽음 = false; 채널읽은때 = 0; }
      표 = 담긴;
      if (표.expires_at - 60 > Date.now() / 1000) return true;
    }
    try {
      표담기(await 부르기("/auth/v1/token?grant_type=refresh_token",
        { 방법: "POST", 몸: { refresh_token: 표.refresh_token }, 표붙임: false,
          끊기: window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined }));
      return true;
    } catch (오류) {
      if (![400, 401, 403].includes(오류.상태)) return false;
      표 = null; 나 = null; 나읽음 = false; 서랍쓰기(null); 알리기();
      return false;
    }
  }

  async function 나읽기() {
    if (!(await 표챙기기())) return null;
    try {
      const ㄹ = await 부르기("/rest/v1/rpc/site_me", { 방법: "POST", 몸: {} });
      나 = (Array.isArray(ㄹ) && ㄹ[0]) || null; 나읽음 = true;
    } catch (오류) { 나 = null; 나읽음 = false; }
    알리기();
    await 채널읽기();
    return 나;
  }

  async function 채널읽기() {
    if (!(await 표챙기기())) { 채널 = null; return; }
    try {
      const ㄹ = await 부르기("/rest/v1/rpc/" + encodeURIComponent("채널_목록"), { 방법: "POST", 몸: {} });
      채널 = ㄹ && Array.isArray(ㄹ.목록) ? ㄹ : null;
    } catch (오류) { 채널 = null; }
    알리기();
  }
  let 채널읽은때 = 0;
  async function 채널다시() {
    if (!표 || Date.now() - 채널읽은때 < 30000) return;
    채널읽은때 = Date.now();
    if (!(await 표챙기기())) return;
    const 앞 = JSON.stringify([나, 채널]);
    let 새나 = 나, 새채널 = 채널;
    try { const ㄹ = await 부르기("/rest/v1/rpc/site_me", { 방법: "POST", 몸: {} }); 새나 = (Array.isArray(ㄹ) && ㄹ[0]) || 나; 나읽음 = true; } catch (오류) {}
    try { const ㄹ = await 부르기("/rest/v1/rpc/" + encodeURIComponent("채널_목록"), { 방법: "POST", 몸: {} }); if (ㄹ && Array.isArray(ㄹ.목록)) 새채널 = ㄹ; } catch (오류) {}
    if (!표) return;
    if (JSON.stringify([새나, 새채널]) === 앞) return;
    나 = 새나; 채널 = 새채널; 알리기();
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) 채널다시(); });
  window.addEventListener("focus", 채널다시);
  setInterval(() => { if (!document.hidden) 채널다시(); }, 60000);

  function 학원부르기(이름, 몸 = {}) {
    return 표붙여부르기("/rest/v1/rpc/" + encodeURIComponent(이름), { 방법: "POST", 몸 });
  }

  async function 비밀번호바꾸기(새비번) {
    if (String(새비번 || "").length < 8) throw new Error("비밀번호는 여덟 자 이상으로 해라");
    if (!(await 표챙기기())) throw new Error(표 ? "로그인 확인이 잠깐 안 된다 — 잠시 뒤에 다시 해라" : "로그인이 풀렸다. 다시 들어와라");
    try {
      await 부르기("/auth/v1/user", { 방법: "PUT", 몸: { password: 새비번 } });
    } catch (오류) {
      if (/reauth|nonce/i.test(오류.message)) throw new Error("로그인한 지 오래돼서 확인이 더 필요하다 — 로그아웃했다가 다시 들어와서 바꿔라");
      if (/same|different from the old/i.test(오류.message)) throw new Error("지금 비밀번호와 같다. 다른 걸로 해라");
      throw 오류;
    }
  }

  const 밖의문이름 = { google: "구글", kakao: "카카오" };
  let 열린문 = null;
  async function 밖의문들() {
    if (열린문) return 열린문;
    if (window.주인인가) return (열린문 = []);
    try {
      const ㄹ = await 부르기("/auth/v1/settings", { 표붙임: false });
      열린문 = Object.keys(밖의문이름).filter(ㅁ => ㄹ && ㄹ.external && ㄹ.external[ㅁ]);
    } catch (오류) { return []; }
    return 열린문;
  }
  function 밖으로가기(어디) {
    const 돌아올곳 = location.origin + location.pathname;
    try { sessionStorage.setItem("세진과학.돌아올자리", JSON.stringify(history.state)); } catch (오류) {}
    location.href = 주소 + "/auth/v1/authorize?provider=" + encodeURIComponent(어디) +
                    "&redirect_to=" + encodeURIComponent(돌아올곳);
  }

  let 밖의탈 = "";
  function 주소에온표() {
    const 뒤 = String(location.hash || "").replace(/^#/, "");
    if (!/(^|&)access_token=|(^|&)error/.test(뒤)) return null;
    const ㄱ = new URLSearchParams(뒤);
    try { history.replaceState(history.state, "", location.pathname + location.search); } catch (오류) { location.hash = ""; }
    if (ㄱ.get("error") || ㄱ.get("error_description")) {
      밖의탈 = ㄱ.get("error_description") || ㄱ.get("error");
      return null;
    }
    if (!ㄱ.get("access_token")) return null;
    return { access_token: ㄱ.get("access_token"), refresh_token: ㄱ.get("refresh_token"),
             expires_in: Number(ㄱ.get("expires_in") || 3600) };
  }

  async function 사람읽기() {
    try {
      const ㄹ = await 부르기("/auth/v1/user");
      if (ㄹ && ㄹ.id) {
        const ㅁ = ㄹ.user_metadata || {};
        표.user = { id: ㄹ.id, email: ㄹ.email, 이름: ㅁ.full_name || ㅁ.name || "" };
        서랍쓰기(표);
      }
    } catch (오류) {   }
  }

  async function 번호받기(메일, 가입인가) {
    메일 = String(메일 || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(메일)) throw new Error("메일 주소를 다시 봐라");
    try {
      await 부르기("/auth/v1/otp", { 방법: "POST", 몸: { email: 메일, create_user: !!가입인가 }, 표붙임: false });
    } catch (오류) {
      if (!가입인가 && /signups? not allowed|not found|user not found/i.test(오류.message))
        throw new Error("가입 안 된 메일이다. 처음이면 「회원 가입」 을 눌러라");
      throw 오류;
    }
    return 메일;
  }

  async function 비번로그인(메일, 비번) {
    메일 = String(메일 || "").trim();
    if (!메일 || !비번) throw new Error("메일과 비밀번호를 넣어라");
    try {
      표담기(await 부르기("/auth/v1/token?grant_type=password", {
        방법: "POST", 몸: { email: 메일, password: 비번 }, 표붙임: false
      }));
    } catch (오류) {
      if (/invalid login|invalid_credentials|invalid grant/i.test(오류.message)) throw new Error("메일이나 비밀번호가 틀렸다. 처음이면 「회원 가입」, 구글로 가입했으면 구글 단추로 들어가라");
      if (/not confirmed/i.test(오류.message)) throw new Error("가입 확인이 안 끝났다. 메일로 온 번호를 넣어라");
      throw 오류;
    }
    await 나읽기();
    return 상태();
  }

  async function 가입하기(메일, 비번) {
    메일 = String(메일 || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(메일)) throw new Error("메일 주소를 다시 봐라");
    if (String(비번 || "").length < 8) throw new Error("비밀번호는 여덟 자 이상으로 해라");
    const ㄹ = await 부르기("/auth/v1/signup", { 방법: "POST", 몸: { email: 메일, password: 비번 }, 표붙임: false });
    const 사람 = ㄹ && (ㄹ.user || ㄹ);
    if (사람 && !ㄹ.access_token && Array.isArray(사람.identities) && 사람.identities.length === 0)
      throw new Error("이미 가입된 메일이다. 「로그인」 이나 구글로 들어가라 — 비밀번호를 모르면 「비밀번호 찾기」");
    if (ㄹ && ㄹ.access_token) { 표담기(ㄹ); await 나읽기(); return { 바로됨: true }; }
    return { 바로됨: false };
  }

  async function 가입번호다시(메일) {
    await 부르기("/auth/v1/resend", { 방법: "POST", 몸: { type: "signup", email: String(메일).trim() }, 표붙임: false });
  }

  async function 가입확인(메일, 번호) {
    번호 = String(번호 || "").replace(/\D/g, "");
    if (번호.length !== 6) throw new Error("여섯 자리 번호를 넣어라");
    표담기(await 부르기("/auth/v1/verify", {
      방법: "POST", 몸: { type: "signup", email: String(메일).trim(), token: 번호 }, 표붙임: false
    }));
    await 나읽기();
    return 상태();
  }

  async function 번호넣기(메일, 번호) {
    번호 = String(번호 || "").replace(/\D/g, "");
    if (번호.length !== 6) throw new Error("여섯 자리 번호를 넣어라");
    표담기(await 부르기("/auth/v1/verify", {
      방법: "POST", 몸: { type: "email", email: String(메일).trim(), token: 번호 }, 표붙임: false
    }));
    await 나읽기();
    return 상태();
  }

  async function 별명정하기(별명) {
    별명 = String(별명 || "").trim().replace(/\s+/g, " ");
    if (별명.length < 2 || 별명.length > 20) throw new Error("닉네임은 두 글자에서 스무 글자까지다");
    if (!(await 표챙기기())) throw new Error(표 ? "로그인 확인이 잠깐 안 된다 — 잠시 뒤에 다시 해라" : "로그인이 풀렸다. 다시 들어와라");
    try {
      await 부르기("/rest/v1/site_members?user_id=eq." + encodeURIComponent(표.user.id),
        { 방법: "PATCH", 몸: { nickname: 별명 }, 머리: { Prefer: "return=minimal" } });
    } catch (오류) {
      if (오류.값 && 오류.값.code === "23505") throw new Error("이미 쓰는 닉네임이다. 다른 걸 골라라");
      throw 오류;
    }
    await 나읽기();
    return 상태();
  }

  async function 나가기() {
    if (표 && 표.서버표) throw new Error("이 화면은 런처 로그인을 쓴다. 로그아웃은 런처에서 해라");
    try { await 런처세션건너뛰기(); } catch (오류) {}
    try { if (표) await 부르기("/auth/v1/logout?scope=local", { 방법: "POST" }); } catch (오류) {   }
    표 = null; 나 = null; 나읽음 = false; 채널 = null; 서랍쓰기(null); 알리기();
  }

  const 런처기기열쇠 = "세진과학.런처기기.v1";
  const 건너뛸열쇠 = "세진과학.건너뛸런처세션.v1";
  const 받은런처열쇠 = "세진과학.받은런처세션.v1";
  const 런처주소 = "http://127.0.0.1:8779/hompi-pass";
  const 담긴값 = ㅋ => { try { return localStorage.getItem(ㅋ) || ""; } catch (오류) { return ""; } };
  const 담기 = (ㅋ, ㄱ) => { try { if (ㄱ) localStorage.setItem(ㅋ, ㄱ); else localStorage.removeItem(ㅋ); } catch (오류) {} };
  const 런처기기인가 = () => !window.주인인가 && location.origin === "https://sejinedu.github.io" && 담긴값(런처기기열쇠) === "1";

  let 런처가켰나 = false;
  let 처음할일 = "";
  {
    const ㅁ = /^#(download|download-join)$/.exec(location.hash || "");
    if (ㅁ) {
      if (window.런처받기열림 === true) try { sessionStorage.setItem("세진과학.받기로.v1", ㅁ[1]); } catch (오류) {}
      try { history.replaceState(history.state, "", location.pathname + location.search); } catch (오류) { location.hash = ""; }
    }
  }
  {
    const ㅁ = /^#(launcher|member-admin|post-pin)$/.exec(location.hash || "");
    if (ㅁ) {
      런처가켰나 = true;
      처음할일 = ㅁ[1] === "launcher" ? "" : ㅁ[1];
      if (!window.주인인가) 담기(런처기기열쇠, "1");
      try { history.replaceState(history.state, "", location.pathname + location.search); } catch (오류) { location.hash = ""; }
    }
  }

  async function 런처에묻기() {
    const 끊개 = new AbortController();
    const 시계 = setTimeout(() => 끊개.abort(), 2500);
    try {
      const ㄷ = await fetch(런처주소, { headers: { "x-sedobi-hompi": "1" }, cache: "no-store", signal: 끊개.signal });
      if (!ㄷ.ok && ㄷ.status !== 429) return null;
      return await ㄷ.json();
    } catch (오류) { return null; }
    finally { clearTimeout(시계); }
  }

  let 마지막물음 = 0;
  async function 런처로들어오기() {
    if (표 || !런처기기인가()) return false;
    if (Date.now() - 마지막물음 < 15000) return false;
    마지막물음 = Date.now();
    const ㄹ = await 런처에묻기();
    if (!ㄹ || !ㄹ.로그인 || !ㄹ.세션 || !ㄹ.token_hash) return false;
    if (ㄹ.세션 === 담긴값(건너뛸열쇠)) return false;
    if (표) return false;
    try {
      const 답 = await 부르기("/auth/v1/verify", { 방법: "POST", 몸: { type: "magiclink", token_hash: ㄹ.token_hash }, 표붙임: false });
      if (!답 || !답.access_token) return false;
      표담기(답);
      if (!표.user || !표.user.id) await 사람읽기();
      담기(받은런처열쇠, ㄹ.세션);
      담기(건너뛸열쇠, "");
      await 나읽기();
      return true;
    } catch (오류) { return false; }
  }

  async function 런처세션건너뛰기() {
    if (!런처기기인가()) return;
    let 세션 = 담긴값(받은런처열쇠);
    if (!세션) { const ㄹ = await 런처에묻기(); if (ㄹ && ㄹ.로그인 && ㄹ.세션) 세션 = ㄹ.세션; }
    if (세션) 담기(건너뛸열쇠, 세션);
    담기(받은런처열쇠, "");
  }

  document.addEventListener("visibilitychange", () => { if (!document.hidden) 런처로들어오기(); });
  window.addEventListener("storage", ㄴ => {
    if (ㄴ.key !== 서랍열쇠 || (표 && 표.서버표)) return;
    const 새 = 서랍읽기();
    const 같은가 = !!(새 && 표 && 새.user && 표.user && 새.user.id === 표.user.id);
    if (!새 && !표) return;
    표 = 새;
    if (같은가) return;
    나 = null; 채널 = null; 나읽음 = false; 채널읽은때 = 0;
    알리기();
    if (표) 나읽기();
  });
  const 서버표다시 = () => { if (!표 && window.주인인가) 서버표받기().then(됐나 => { if (됐나) 나읽기(); }); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) 서버표다시(); });
  window.addEventListener("focus", 서버표다시);
  window.addEventListener("focus", () => 런처로들어오기());

  function 듣기(ㅎ) { 듣는이.add(ㅎ); return () => 듣는이.delete(ㅎ); }

  async function 표붙여부르기(길, 거리 = {}) {
    const 있었나 = !!표, 됐나 = await 표챙기기();
    if (!됐나 && 있었나 && !표 && 거리.방법 && 거리.방법 !== "GET" && !/rpc\/site_open_post$/.test(길))
      throw new Error("로그인이 풀렸다 — 다시 로그인해라");
    if (됐나 || !표) return 부르기(길, 거리);
    if (!거리.방법 || 거리.방법 === "GET" || /rpc\/site_open_post$/.test(길)) return 부르기(길, { ...거리, 표붙임: false });
    throw new Error("로그인 확인이 잠깐 안 된다 — 잠시 뒤에 다시 해라");
  }

  const 밖에서온표 = 주소에온표();
  let 밖에서왔나 = !!밖에서온표;
  if (밖에서온표) {
    표담기(밖에서온표);
    사람읽기().then(나읽기);
  } else if (window.주인인가) {
    서버표받기().then(됐나 => { if (됐나) 나읽기(); else { 표 = 서랍읽기(); if (표) 나읽기(); } });
  } else {
    표 = 서랍읽기();
    if (표) 나읽기();
    else 런처로들어오기();
  }
  if (런처가켰나 && !처음할일 && !표) setTimeout(() => {
    try { 쪽지("크롬이 「로컬 네트워크 기기 접근」 을 물으면 「허용」 — 런처 로그인을 이어받는 길이다"); } catch (오류) {}
  }, 800);

  return { 상태, 비번로그인, 가입하기, 가입확인, 가입번호다시, 번호받기, 번호넣기, 별명정하기, 나가기, 나읽기, 듣기,
           밖의문들, 밖으로가기, 밖의문이름, 밖에서왔나: () => 밖에서왔나, 밖의탈: () => 밖의탈,
           비밀번호바꾸기, 채널읽기, 학원부르기,
           처음할일: () => 처음할일, 할일끝: () => { 처음할일 = ""; },
           부르기: 표붙여부르기 };
})();
window.회원 = 회원;
