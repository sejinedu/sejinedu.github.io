
const 나무칸   = document.getElementById("나무칸");
const 격자보기 = document.getElementById("격자보기");
const 격자칸   = document.getElementById("격자");
const 목록머리 = document.getElementById("목록머리");
const 보기칸   = document.getElementById("보기");
const 화면칸   = document.getElementById("화면칸");
const 지금제목 = document.getElementById("지금제목");
const 지금강사 = document.getElementById("지금강사");
const 지금셈   = document.getElementById("지금셈");
const 지금길   = document.getElementById("지금길");
const 옆목록   = document.getElementById("옆목록");
const 좋아요단추 = document.getElementById("좋아요단추");
const 왼쪽칸   = document.getElementById("왼쪽");
const 뒷막     = document.getElementById("뒷막");
const 끄는것   = document.getElementById("끄는것");

let 고른아이디 = null;
let 지금영상   = null;
let 지금무리   = [];

const 셈 = ㅅ => (ㅅ || 0).toLocaleString("ko-KR");

function 있나(이름) {
  try { return typeof window[이름] !== "undefined" || eval("typeof " + 이름) !== "undefined"; }
  catch (오류) { return false; }
}


const 층머리칸 = document.getElementById("층머리");
const 미끄럼칸 = document.getElementById("미끄럼");
const 손질줄   = document.getElementById("손질줄");

let 경로 = [];


const 기본펼침깊이 = 2;
const 접은것 = new Set();
const 편것   = new Set();

function 펼쳐졌나(아이디, 깊이) {
  if (편것.has(아이디)) return true;
  if (접은것.has(아이디)) return false;
  return 깊이 < 기본펼침깊이;
}

function 펴고접기(아이디, 깊이) {
  if (펼쳐졌나(아이디, 깊이)) { 편것.delete(아이디); 접은것.add(아이디); }
  else { 접은것.delete(아이디); 편것.add(아이디); }
}

function 펴기(목록, 깊이, 담을곳) {
  목록.forEach(마디 => {
    담을곳.push({ 마디, 깊이 });
    if (마디.아래 && 마디.아래.length && 펼쳐졌나(마디.아이디, 깊이)) {
      펴기(마디.아래, 깊이 + 1, 담을곳);
    }
  });
  return 담을곳;
}

const 트리층인가 = () => 경로.length >= 2;

function 지금층목록() {
  if (!트리층인가()) return 나무.목록.map(마디 => ({ 마디, 깊이: 0 }));
  const ㅊ = 나무.찾기(경로[1]);
  return (ㅊ && ㅊ.마디.아래) ? 펴기(ㅊ.마디.아래, 0, []) : [];
}

function 지금층마디() {
  if (!트리층인가()) return null;
  const ㅊ = 나무.찾기(경로[1]);
  return ㅊ ? ㅊ.마디 : null;
}

function 왼쪽그리기(어디서) {
  const 마디 = 지금층마디();

  층머리칸.innerHTML = "";
  const 숫자딱지 = 수 => {
    const ㄱ = document.createElement("span");
    ㄱ.className = "개수";
    ㄱ.textContent = 수;
    return ㄱ;
  };
  if (마디) {

    const 이름 = document.createElement("button");
    이름.type = "button";
    이름.className = "층이름" + (고른아이디 === 경로[1] ? " 골랐음" : "");
    이름.classList.add("숫자붙음");
    이름.append(마디.이름);
    const 교과수 = 영상수(마디);
    if (교과수 > 0) 이름.appendChild(숫자딱지(교과수));
    이름.addEventListener("click", () => 고르기(경로[1], true));
    층머리칸.appendChild(이름);
  } else {
    const 이름 = document.createElement("div");
    이름.className = "층이름 뿌리 숫자붙음";
    이름.append("과목");
    const 전체수 = 나무.목록.reduce((합, ㅁ) => 합 + 영상수(ㅁ), 0);
    if (전체수 > 0) 이름.appendChild(숫자딱지(전체수));
    층머리칸.appendChild(이름);
  }

  손질줄.hidden = 트리층인가() || !파일로고치나;

  const 새목 = 목만들기(지금층목록());
  나무칸.replaceChildren(새목);

  if (어디서) {
    새목.classList.add(어디서 === "안" ? "안에서" : "밖에서");
    새목.addEventListener("animationend", () => 새목.classList.remove("안에서", "밖에서"), { once: true });
  }
  미끄럼칸.scrollTop = 0;
  과목메뉴그리기();
  if (window.순서손잡이 && !트리층인가()) 순서손잡이.왼쪽(나무칸);
}

function 목만들기(목록) {
  const 목 = document.createElement("ul");
  목.className = "목";
  const 뿌리층 = !트리층인가();

  if (목록.length === 0) {
    const ㅂ = document.createElement("li");
    ㅂ.className = "층빔";
    ㅂ.textContent = "아래에 단원이 없다.";
    목.appendChild(ㅂ);
    return 목;
  }

  목록.forEach(({ 마디, 깊이 }) => {
    const 아래있나 = !!(마디.아래 && 마디.아래.length);

    const 칸 = document.createElement("li");
    칸.className = "칸";

    const 상자 = document.createElement("div");
    상자.className = "상자" + (뿌리층 ? "" : " 깊이" + Math.min(깊이, 4));
    상자.dataset.아이디 = 마디.아이디;
    if (마디.아이디 === 고른아이디 || (뿌리층 && 마디.아이디 === 경로[0])) 상자.classList.add("골랐음");

    if (!뿌리층) {
      const 꺾쇠 = document.createElement("button");
      꺾쇠.type = "button";
      꺾쇠.className = "꺾쇠" + (아래있나 ? "" : " 빔");
      if (아래있나) {
        const 펴졌나 = 펼쳐졌나(마디.아이디, 깊이);
        꺾쇠.textContent = "▾";
        꺾쇠.classList.toggle("접힘", !펴졌나);
        꺾쇠.setAttribute("aria-expanded", 펴졌나 ? "true" : "false");
        꺾쇠.setAttribute("aria-label", 마디.이름 + (펴졌나 ? " 접기" : " 펴기"));
        꺾쇠.addEventListener("click", ㅇ => {
          ㅇ.stopPropagation();
          펴고접기(마디.아이디, 깊이);
          왼쪽그리기();
        });
        꺾쇠.addEventListener("pointerdown", ㅇ => ㅇ.stopPropagation());
      }
      상자.appendChild(꺾쇠);
    }

    const 글 = document.createElement("span");
    글.className = "글";
    글.textContent = 마디.이름;
    상자.appendChild(글);

    const 수 = 영상수(마디);
    if (수 > 0) {
      const 개수 = document.createElement("span");
      개수.className = "개수";
      개수.textContent = 수;
      상자.appendChild(개수);
    }

    if (false) {
      const 더 = document.createElement("span");
      더.className = "더들어감";
      더.textContent = "›";
      상자.appendChild(더);
    }

    상자.tabIndex = 0;
    상자.setAttribute("role", "button");
    상자.addEventListener("keydown", ㅇ => {
      if (ㅇ.key === "Enter" || ㅇ.key === " ") { ㅇ.preventDefault(); 고르기(마디.아이디, 아래있나); }
    });

    손붙이기(상자, 마디, 아래있나);
    칸.appendChild(상자);
    목.appendChild(칸);
  });

  return 목;
}

function 층들어가기(아이디) {
  const ㅊ = 나무.찾기(아이디);
  const 부모 = ㅊ && ㅊ.부모 ? ㅊ.부모.아이디 : null;
  경로 = 부모 ? [부모, 아이디] : [아이디];
  왼쪽그리기("밖");
  상태밀기();
}

function 층나가기() {
  if (!트리층인가()) return;
  경로 = [경로[0]];
  고른아이디 = 경로[0];
  격자그리기();
  왼쪽그리기("밖");
  상태밀기();
}

function 고르기(아이디, 아래있나) {
  고른아이디 = 아이디;
  격자그리기();
  격자로();

  if (!트리층인가() && 나무.목록.some(ㅁ => ㅁ.아이디 === 아이디)) {
    과목고르기(아이디);
    return;
  }

  왼쪽그리기();
  상태밀기();

  if (!아래있나) {
    const ㅊ = 나무.찾기(아이디);
    const 몇개 = (ㅊ && ㅊ.마디) ? 영상수(ㅊ.마디) : 0;
    if (몇개 > 0) 서랍닫기();
  }
}

function 영상수(마디) {
  const 아이디들 = new Set(나무.아래아이디들(마디));
  return window.동영상목록.filter(ㅇ => 아이디들.has(ㅇ.단원아이디)).length;
}


const 맥락메뉴 = document.getElementById("맥락메뉴");

function 메뉴닫기() { 맥락메뉴.hidden = true; 맥락메뉴.innerHTML = ""; }

function 메뉴띄우기(이름, 줄들, x, y) {
  맥락메뉴.innerHTML = "";

  const 이름표 = document.createElement("div");
  이름표.className = "메뉴이름";
  이름표.textContent = 이름;
  맥락메뉴.appendChild(이름표);

  줄들.forEach(([글, 결, 할일]) => {
    if (할일 === null) {
      const ㅅ = document.createElement("div");
      ㅅ.className = "메뉴안내";
      ㅅ.textContent = 글;
      맥락메뉴.appendChild(ㅅ);
      return;
    }
    const ㅂ = document.createElement("button");
    ㅂ.type = "button";
    ㅂ.className = "메뉴줄" + (결 ? " " + 결 : "");
    ㅂ.textContent = 글;
    ㅂ.addEventListener("click", () => { 메뉴닫기(); 할일(); });
    맥락메뉴.appendChild(ㅂ);
  });

  맥락메뉴.hidden = false;
  const 네 = 맥락메뉴.getBoundingClientRect();
  맥락메뉴.style.left = Math.max(8, Math.min(x, window.innerWidth  - 네.width  - 8)) + "px";
  맥락메뉴.style.top  = Math.max(8, Math.min(y, window.innerHeight - 네.height - 8)) + "px";
}

const 주인인가 = !!window.주인인가;
const 파일로고치나 = false;
document.querySelectorAll(".왼쪽속 .귀띔").forEach(ㄱ => { ㄱ.hidden = !파일로고치나; });

if (주인인가) document.body.classList.add("주인");


const 올리기단추 = document.getElementById("올리기");

if (올리기단추 && 주인인가) {
  올리기단추.hidden = false;
  올리기단추.addEventListener("click", async () => {
    올리기단추.disabled = true;
    const 옛글 = 올리기단추.textContent;
    올리기단추.textContent = "올리는 중…";
    try {
      const ㄷ = await fetch("/올리기", { method: "POST" });
      const 답 = await ㄷ.json();
      if (답 && 답.됐나) {
        올리기단추.textContent = "올렸다";
        쪽지(답.고친게없나
             ? "바뀐 게 없어서 판만 올렸다 (v" + 답.판 + ")"
             : "학생 사이트로 올렸다 (v" + 답.판 + ") — 몇 분 뒤 반영된다");
      } else {
        올리기단추.textContent = 옛글;
        쪽지("못 올렸다 — " + ((답 && 답.왜) || "까닭을 모르겠다"));
      }
    } catch (오류) {
      올리기단추.textContent = 옛글;
      쪽지("못 올렸다 — 서버가 안 켜져 있다");
    }
    setTimeout(() => { 올리기단추.disabled = false; 올리기단추.textContent = "올리기"; }, 2500);
  });
}

let 쓸어닫은때 = 0;

const 갈래들 = ["과학", "수학"];
const 갈래열쇠 = "세진과학.갈래.v1";
let 지금갈래 = "과학";
try {
  const ㄱ = localStorage.getItem(갈래열쇠);
  if (갈래들.indexOf(ㄱ) >= 0) 지금갈래 = ㄱ;
} catch (오류) {}

function 갈래맞나(마디) {
  return true;
}

function 메뉴열기(마디, x, y) {
  if (!파일로고치나) return;
  메뉴띄우기(마디.이름, [
    ["동영상 링크 연결", "강조", () => 연결창열기(마디)],
    ["이름 바꾸기", "", () => 이름고치기(마디)],
    ["아래에 단원 추가", "", () => 아래더하기(마디)],
    ["삭제", "빨강", () => 마디지우기(마디)]
  ], x, y);
}


function 카드메뉴열기(ㅇ, x, y) {
  const 줄들 = [];

  const ㅅ = window.회원 ? 회원.상태() : {};
  const 지울수있나 = window.저장소가원본 && ㅇ.고유 &&
    (ㅅ.등급 === "admin" || (ㅅ.등급 === "teacher" && ㅇ.글쓴이 && ㅇ.글쓴이 === ㅅ.이름표));
  if (window.비공개 && 비공개.내것인가(ㅇ)) 줄들.push([ㅇ.비공개 ? "공개로 바꾸기" : "🔒 비공개로 바꾸기", "", () => 비공개.바꾸기(ㅇ)]);
  if (지울수있나 && window.댓글 && 댓글.글지우기) 줄들.push(["지우기", "빨강", () => 댓글.글지우기(ㅇ)]);

  if (!주인인가) { if (!줄들.length) return; 메뉴띄우기(ㅇ.제목 || "제목 없음", 줄들, x, y); return; }

  const 아이디 = (ㅇ.아이디 || "").trim();
  const 자막상태 = (아이디 && 있나("자막공장")) ? 자막공장.상태(아이디) : null;

  if (아이디 && 있나("자막공장") && (!자막상태 || 자막상태.상태 === "없음" || 자막상태.상태 === "터짐")) {
    줄들.push(["자막 만들기", "강조", () => {
      자막공장.만들기(아이디).then(() => 자막자리들고치기());
    }]);
  }

  if (!파일로고치나) {
  } else if (ㅇ.고유) {
    줄들.push(["동영상 수정", "", () => 연결창열기(null, ㅇ)]);
    줄들.push(["삭제", "빨강", () => 영상지우기(ㅇ)]);
  } else {
    줄들.push(["화면에서는 못 지운다 — js\\동영상.js 에 적힌 영상이다", "", null]);
  }

  if (!줄들.length) return;
  메뉴띄우기(ㅇ.제목 || "제목 없음", 줄들, x, y);
}

function 영상지우기(ㅇ) {
  const 어디 = 나무.길(ㅇ.단원아이디);
  let 물음 = "「" + (ㅇ.제목 || "제목 없음") + "」 을 목록에서 지운다.";
  if (ㅇ.강사) 물음 += "\n강사: " + ㅇ.강사;
  if (어디) 물음 += "\n단원: " + 어디.join(" › ");
  물음 += "\n\n★ 유튜브 영상 자체는 그대로 있다. 이 목록에서만 빠진다.\n\n지울까?";

  if (!confirm(물음)) return;

  if (!영상창고.지우기(ㅇ.고유)) { 쪽지("못 지웠다"); return; }

  const ㅈ = window.동영상목록.indexOf(ㅇ);
  if (ㅈ >= 0) window.동영상목록.splice(ㅈ, 1);
  if (지금영상 === ㅇ) 격자로();

  왼쪽그리기();
  격자그리기();
  쪽지("지웠다");
}

document.addEventListener("pointerdown", ㅇ => {
  if (!맥락메뉴.hidden && !맥락메뉴.contains(ㅇ.target)) 메뉴닫기();
}, true);
document.addEventListener("keydown", ㅇ => {
  if (ㅇ.key === "Escape") { 메뉴닫기(); 서랍닫기(); if (!연결막.hidden) 연결창닫기(); }
});
window.addEventListener("scroll", 메뉴닫기, true);


const 연결막   = document.getElementById("연결막");
const 연결단원 = document.getElementById("연결단원");
const 연결강사 = document.getElementById("연결강사");
const 연결제목칸 = document.getElementById("연결제목칸");
const 연결주소 = document.getElementById("연결주소");
const 연결말   = document.getElementById("연결말");
const 연결하기단추 = document.getElementById("연결하기");

let 연결할마디 = null;
let 고칠영상 = null;
let 제목손댔나 = false;
let 제목받는중 = null;

function 연결창열기(마디, 영상) {
  고칠영상 = 영상 || null;
  연결할마디 = 마디 || (영상 ? (나무.찾기(영상.단원아이디) || {}).마디 : null);
  if (!연결할마디) { 쪽지("그 단원을 못 찾았다"); return; }

  연결단원.textContent = (나무.길(연결할마디.아이디) || [연결할마디.이름]).join(" › ");
  document.getElementById("연결제목").textContent = 고칠영상 ? "동영상 수정" : "동영상 링크 연결";
  연결하기단추.textContent = 고칠영상 ? "고치기" : "연결";
  연결하기단추.disabled = false;
  연결말.textContent = "";
  연결말.className = "연결말";

  if (고칠영상) {
    연결강사.value = 고칠영상.강사 || "";
    연결제목칸.value = 고칠영상.제목 || "";
    연결주소.value = "https://youtu.be/" + (고칠영상.아이디 || "");
    제목손댔나 = true;
  } else {
    연결주소.value = "";
    연결제목칸.value = "";
    제목손댔나 = false;
  }

  연결막.hidden = false;
  연결강사.focus();
  연결강사.select();
}

연결제목칸.addEventListener("input", () => { 제목손댔나 = 연결제목칸.value.trim() !== ""; });

연결주소.addEventListener("input", () => {
  clearTimeout(제목받는중);
  제목받는중 = setTimeout(async () => {
    if (제목손댔나) return;
    const 아이디 = 영상창고.아이디뽑기(연결주소.value);
    if (!아이디) return;
    연결제목칸.placeholder = "유튜브에서 제목을 받아 오는 중…";
    const 제목 = await 영상창고.제목물어보기(아이디);
    연결제목칸.placeholder = "주소를 넣으면 유튜브 제목이 저절로 들어온다";
    if (!제목목손댔나값()) 연결제목칸.value = 제목 || "";
  }, 400);
});

function 제목목손댔나값() { return 제목손댔나; }

function 연결창닫기() {
  연결막.hidden = true;
  연결할마디 = null;
  고칠영상 = null;
}

function 연결말하기(글, 결) {
  연결말.textContent = 글;
  연결말.className = "연결말" + (결 ? " " + 결 : "");
}

async function 연결누름() {
  if (!연결할마디) return;

  const 강사 = 연결강사.value.trim();
  const 주소 = 연결주소.value.trim();

  if (!강사)  { 연결말하기("강사명을 넣어라.", "빨강"); 연결강사.focus(); return; }
  if (!주소)  { 연결말하기("동영상 주소를 넣어라.", "빨강"); 연결주소.focus(); return; }

  const 아이디 = 영상창고.아이디뽑기(주소);
  if (!아이디) {
    연결말하기("유튜브 주소가 아니다. 주소창에 있는 것을 그대로 붙여넣어라.", "빨강");
    연결주소.focus(); 연결주소.select();
    return;
  }

  if (!고칠영상 && 영상창고.이미있나(연결할마디.아이디, 아이디)) {
    연결말하기("이 단원에 그 영상은 이미 붙어 있다.", "빨강");
    return;
  }

  연결하기단추.disabled = true;
  연결하기단추.textContent = 고칠영상 ? "고치는 중" : "붙이는 중";

  let 제목 = 연결제목칸.value.trim();
  if (!제목) {
    연결말하기("유튜브에서 제목을 받아 오는 중…", "");
    제목 = (await 영상창고.제목물어보기(아이디)) || "";
  }
  제목 = 제목 || "제목 없음";

  if (고칠영상) {
    if (!영상창고.고치기(고칠영상.고유, { 강사, 제목, 아이디 })) {
      연결말하기("못 고쳤다. 브라우저 저장이 막혀 있다.", "빨강");
      연결하기단추.disabled = false;
      연결하기단추.textContent = "고치기";
      return;
    }
    고칠영상.강사 = 강사;
    고칠영상.제목 = 제목;
    고칠영상.아이디 = 아이디;
    const 보던것 = 지금영상 === 고칠영상;
    연결창닫기();
    왼쪽그리기(); 격자그리기();
    if (보던것) 격자로();
    쪽지("고쳤다 — " + 제목);
    return;
  }

  const 새것 = 영상창고.더하기({ 단원아이디: 연결할마디.아이디, 강사, 제목, 아이디 });

  if (!새것) {
    연결말하기("못 담았다. 브라우저 저장이 막혀 있다.", "빨강");
    연결하기단추.disabled = false;
    연결하기단추.textContent = "연결";
    return;
  }

  window.동영상목록.push(새것);

  const 어디 = 연결할마디.이름;
  연결창닫기();
  왼쪽그리기();
  격자그리기();
  쪽지("「" + 어디 + "」 에 붙였다 — " + 제목);

  if (있나("자막공장")) 자막공장.만들기(아이디).then(ㄱ => {
    자막자리들고치기();
    if (ㄱ.상태 === "터짐") 쪽지("자막은 못 만들었다 — " + ㄱ.글);
    else if (ㄱ.상태 === "도는중") 쪽지("자막 만들기 시작했다");
  });
}

연결하기단추.addEventListener("click", 연결누름);
document.getElementById("연결취소").addEventListener("click", 연결창닫기);
연결막.addEventListener("click", ㅇ => { if (ㅇ.target === 연결막) 연결창닫기(); });
[연결강사, 연결제목칸, 연결주소].forEach(칸 => 칸.addEventListener("keydown", ㅇ => {
  ㅇ.stopPropagation();
  if (ㅇ.key === "Enter") { ㅇ.preventDefault(); 연결누름(); }
  if (ㅇ.key === "Escape") { ㅇ.preventDefault(); 연결창닫기(); }
}));

function 이름고치기(마디) {
  const 상자 = 나무칸.querySelector('[data-아이디="' + CSS.escape(마디.아이디) + '"]');
  if (!상자) return;
  const 글 = 상자.querySelector(".글");
  const 칸 = document.createElement("input");
  칸.className = "고침칸";
  칸.value = 마디.이름;
  글.replaceWith(칸);
  칸.focus(); 칸.select();

  let 끝났나 = false;
  const 마치기 = 담을까 => {
    if (끝났나) return;
    끝났나 = true;
    if (담을까 && 칸.value.trim() && 칸.value.trim() !== 마디.이름) {
      나무.이름바꾸기(마디.아이디, 칸.value);
      쪽지("이름 바꿨다");
    }
    왼쪽그리기(); 격자그리기();
  };
  칸.addEventListener("keydown", ㅇ => {
    ㅇ.stopPropagation();
    if (ㅇ.key === "Enter") { ㅇ.preventDefault(); 마치기(true); }
    if (ㅇ.key === "Escape") { ㅇ.preventDefault(); 마치기(false); }
  });
  칸.addEventListener("blur", () => 마치기(true));
  칸.addEventListener("pointerdown", ㅇ => ㅇ.stopPropagation());
}

function 아래더하기(마디) {
  const 새아이디 = 나무.더하기(마디.아이디, "새 단원");
  if (!새아이디) return;

  if (경로.length === 0) 층들어가기(마디.아이디);
  else 왼쪽그리기();

  const 새마디 = 나무.찾기(새아이디);
  if (새마디) 이름고치기(새마디.마디);
}

function 마디지우기(마디) {
  const 딸린것 = new Set(나무.아래아이디들(마디));
  const 영상 = window.동영상목록.filter(ㅇ => 딸린것.has(ㅇ.단원아이디)).length;
  const 아래수 = 딸린것.size - 1;

  let 물음 = "「" + 마디.이름 + "」 을 지운다.";
  if (아래수 > 0) 물음 += "\n아래 단원 " + 아래수 + "개도 같이 없어진다.";
  if (영상 > 0) 물음 += "\n여기 매달린 강의 " + 영상 + "개가 갈 곳을 잃는다.";
  물음 += "\n\n지울까?";

  if (!confirm(물음)) return;
  나무.지우기(마디.아이디);
  if (고른아이디 && 딸린것.has(고른아이디)) 고른아이디 = null;
  경로 = 경로.filter(ㅇ => !딸린것.has(ㅇ));
  왼쪽그리기(); 격자그리기(); 격자로();
  쪽지("지웠다");
}

document.getElementById("과목추가").addEventListener("click", () => {
  if (!파일로고치나) return;
  const 새아이디 = 나무.더하기(null, "새 과목");
  경로 = [];
  왼쪽그리기();
  const 새마디 = 나무.찾기(새아이디);
  if (새마디) 이름고치기(새마디.마디);
});


const 끌기시작거리 = 6;
const 꾹누르는시간 = 480;

function 손붙이기(상자, 마디, 아래있나) {
  const 아이디 = 마디.아이디;

  상자.addEventListener("contextmenu", ㅇ => {
    ㅇ.preventDefault();
    메뉴열기(마디, ㅇ.clientX, ㅇ.clientY);
  });

  상자.addEventListener("pointerdown", 시작 => {
    if (시작.button === 2) return;
    if (시작.target.closest(".꺾쇠")) return;
    if (시작.target.closest(".고침칸")) return;

    let 끌고있나 = false, 메뉴떴나 = false, 마지막 = null;

    const 흔들림봐줌 = 8;
    let 움직였나 = false;

    const 얼마나움직였나 = ㅇ =>
      Math.abs(ㅇ.clientX - 시작.clientX) > 흔들림봐줌 ||
      Math.abs(ㅇ.clientY - 시작.clientY) > 흔들림봐줌;

    const 꾹시계 = 파일로고치나 ? setTimeout(() => {
      if (끌고있나) return;
      메뉴떴나 = true;
      메뉴열기(마디, 시작.clientX, 시작.clientY);
    }, 꾹누르는시간) : null;

    const 움직임 = ㅇ => {
      if (얼마나움직였나(ㅇ)) 움직였나 = true;
      if (메뉴떴나) return;
      if (!끌고있나) {
        if (!파일로고치나) return;
        if (Math.abs(ㅇ.clientY - 시작.clientY) < 끌기시작거리 &&
            Math.abs(ㅇ.clientX - 시작.clientX) < 끌기시작거리) return;
        clearTimeout(꾹시계);
        끌고있나 = true;
        끄는것.textContent = 마디.이름;
        끄는것.hidden = false;
        document.body.classList.add("끄는중");
      }
      끄는것.style.left = ㅇ.clientX + "px";
      끄는것.style.top  = ㅇ.clientY + "px";

      나무칸.querySelectorAll(".상자").forEach(ㅅ => ㅅ.classList.remove("위로", "아래로", "안으로"));
      마지막 = null;

      const 밑 = document.elementFromPoint(ㅇ.clientX, ㅇ.clientY);
      const 목표상자 = 밑 && 밑.closest(".상자");
      if (!목표상자 || !목표상자.dataset.아이디) return;
      const 목표아이디 = 목표상자.dataset.아이디;
      if (목표아이디 === 아이디) return;

      const 네모 = 목표상자.getBoundingClientRect();
      const 비율 = (ㅇ.clientY - 네모.top) / 네모.height;
      const 자리 = 비율 < 0.28 ? "위" : (비율 > 0.72 ? "아래" : "안");
      목표상자.classList.add(자리 === "위" ? "위로" : 자리 === "아래" ? "아래로" : "안으로");
      마지막 = { 아이디: 목표아이디, 자리, 이름: 목표상자.querySelector(".글").textContent };
    };

    const 놓음 = () => {
      clearTimeout(꾹시계);
      window.removeEventListener("pointermove", 움직임);
      window.removeEventListener("pointerup", 놓음);
      window.removeEventListener("pointercancel", 놓음);
      끄는것.hidden = true;
      document.body.classList.remove("끄는중");
      나무칸.querySelectorAll(".상자").forEach(ㅅ => ㅅ.classList.remove("위로", "아래로", "안으로"));

      if (메뉴떴나) return;

      if (!끌고있나) {
        if (움직였나) return;
        if (Date.now() - 쓸어닫은때 < 450) return;
        고르기(아이디, 아래있나); return;
      }
      if (!마지막) return;

      if (나무.옮기기(아이디, 마지막.아이디, 마지막.자리)) {
        왼쪽그리기(); 격자그리기();
        쪽지(마지막.자리 === "안" ? "「" + 마지막.이름 + "」 안으로 넣었다" : "옮겼다");
      } else {
        쪽지("거기로는 못 옮긴다 (제 아래 단원이다)");
      }
    };

    window.addEventListener("pointermove", 움직임);
    window.addEventListener("pointerup", 놓음);
    window.addEventListener("pointercancel", 놓음);
  });
}


function 지금묶음() {
  if (!고른아이디) {
    const 딸린것 = new Set();
    나무.목록.forEach(ㅁ => 나무.아래아이디들(ㅁ).forEach(ㄱ => 딸린것.add(ㄱ)));
    return {
      목록: window.동영상목록.filter(ㅇ => 딸린것.has(ㅇ.단원아이디) && (!강사거르개 || (ㅇ.강사 || "").trim() === 강사거르개)),
      머리: "전체 강의", 아이디: "" };
  }
  const 마디 = 나무.찾기(고른아이디);
  if (!마디) return { 목록: [], 머리: "", 아이디: "" };
  const 딸린것 = new Set(나무.아래아이디들(마디.마디));
  const 조상 = (나무.조상들 && 나무.조상들(고른아이디)) || [];
  조상.slice(2).forEach(ㄱ => 딸린것.add(ㄱ));
  return {
    목록: window.동영상목록.filter(ㅇ => 딸린것.has(ㅇ.단원아이디)),
    머리: (나무.길(고른아이디) || [마디.마디.이름]).join(" › "),
    아이디: 고른아이디
  };
}

function 숫자들고치기() {
  document.querySelectorAll(".카드아래[data-영상]").forEach(줄 => {
    const 아이디 = 줄.dataset.영상;
    if (!아이디) return;
    const ㅅ = 기록소.읽기(아이디);
    const 조회칸 = 줄.querySelector(".조회셈");
    const 하트칸 = 줄.querySelector(".하트");
    const 표칸 = 줄.classList.contains("글표줄");
    if (조회칸) 조회칸.textContent = (표칸 ? "" : "조회 ") + 셈(ㅅ.조회);
    if (하트칸) {
      하트칸.textContent = (표칸 ? "" : "♥ ") + 셈(ㅅ.좋아요);
      하트칸.classList.toggle("내가", !!ㅅ.내좋아요);
    }
  });
  if (!보기칸.hidden && 지금영상 && 지금영상.아이디) {
    const ㅅ = 기록소.읽기(지금영상.아이디.trim());
    지금셈.textContent = "조회수 " + 셈(ㅅ.조회);
    좋아요단추.textContent = "♥ " + 셈(ㅅ.좋아요);
    좋아요단추.setAttribute("aria-pressed", String(!!ㅅ.내좋아요));
    좋아요단추.classList.toggle("눌림", !!ㅅ.내좋아요);
  }
}

const 조회순 = 목록 => 목록.slice().sort((ㄱ, ㄴ) =>
  기록소.읽기((ㄴ.아이디 || "").trim()).조회 - 기록소.읽기((ㄱ.아이디 || "").trim()).조회);

function 올린날(ㅇ) {
  const 제목 = ㅇ.제목 || "";
  const ㅁ = 제목.match(/^(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/) || 제목.match(/^(\d{4})\s+(\d{1,2})\/(\d{1,2})/);
  return ㅁ ? new Date(+ㅁ[1], +ㅁ[2] - 1, +ㅁ[3]).getTime() : 0;
}
function 날짜글(때) {
  if (!때) return "";
  const ㄷ = new Date(때);
  return ㄷ.getFullYear() + "." + String(ㄷ.getMonth() + 1).padStart(2, "0") + "." + String(ㄷ.getDate()).padStart(2, "0");
}
const 새글순 = 목록 => 목록
  .map((ㅇ, ㅅ) => ({ ㅇ, ㅅ, 때: 올린날(ㅇ) }))
  .sort((ㄱ, ㄴ) => (ㄴ.때 - ㄱ.때) || (ㄴ.ㅅ - ㄱ.ㅅ))
  .map(ㅈ => ㅈ.ㅇ);

function 과목메뉴그리기() {
  const 지금과목 = 경로[0] || null;
  ["머리과목", "과목띠"].forEach(자리 => {
    const 칸 = document.getElementById(자리);
    if (!칸) return;
    칸.innerHTML = "";
    나무.목록.forEach(ㅁ => {
      const ㄷ = document.createElement("button");
      ㄷ.type = "button";
      ㄷ.className = "메뉴칸" + (지금과목 === ㅁ.아이디 ? " 켜짐" : "");
      ㄷ.textContent = ㅁ.이름;
      ㄷ.dataset.아이디 = ㅁ.아이디;
      ㄷ.addEventListener("click", () => 과목고르기(ㅁ.아이디));
      칸.appendChild(ㄷ);
    });
    칸.dataset.부모 = "";
    const 켠것 = 칸.querySelector(".켜짐");
    if (켠것 && 칸.scrollWidth > 칸.clientWidth) 칸.scrollLeft = Math.max(0, 켠것.offsetLeft - 칸.offsetLeft - 16);
    if (window.순서손잡이) 순서손잡이.위메뉴(칸);
  });
}

function 강사띠그리기() {
  const 띠 = document.createElement("nav");
  띠.className = "교과띠 강사띠";
  띠.setAttribute("aria-label", "강사");
  const 셈판 = new Map();
  (window.동영상목록 || []).forEach(ㅇ => { const ㄱ = (ㅇ.강사 || "").trim(); if (ㄱ) 셈판.set(ㄱ, (셈판.get(ㄱ) || 0) + 1); });
  const 탭 = (글, 켜짐, 누르면) => {
    const ㄷ = document.createElement("button");
    ㄷ.type = "button";
    ㄷ.className = "메뉴칸" + (켜짐 ? " 켜짐" : "");
    ㄷ.textContent = 글;
    ㄷ.addEventListener("click", 누르면);
    띠.appendChild(ㄷ);
  };
  탭("전체", !강사거르개, () => 강사고르기(""));
  [...셈판.entries()].sort((ㄱ, ㄴ) => ㄴ[1] - ㄱ[1] || ㄱ[0].localeCompare(ㄴ[0], "ko"))
    .forEach(([이름]) => 탭(이름, 강사거르개 === 이름, () => 강사고르기(이름)));
  return 띠;
}

function 교과띠그리기() {
  const 과목 = 경로[0] ? 나무.찾기(경로[0]) : null;
  if (!과목) return 강사띠그리기();
  const 띠 = document.createElement("nav");
  띠.className = "교과띠";
  띠.setAttribute("aria-label", "세부 과목");
  띠.dataset.부모 = 과목.마디.아이디;
  const 탭 = (글, 켜짐, 누르면, 아이디) => {
    const ㄷ = document.createElement("button");
    ㄷ.type = "button";
    ㄷ.className = "메뉴칸" + (켜짐 ? " 켜짐" : "");
    ㄷ.textContent = 글;
    if (아이디) ㄷ.dataset.아이디 = 아이디;
    ㄷ.addEventListener("click", 누르면);
    띠.appendChild(ㄷ);
  };
  탭("전체", !경로[1], () => 과목고르기(과목.마디.아이디));
  (과목.마디.아래 || []).forEach(ㅁ => 탭(ㅁ.이름, 경로[1] === ㅁ.아이디, () => 교과고르기(ㅁ.아이디), ㅁ.아이디));
  if (window.순서손잡이) 순서손잡이.위메뉴(띠);
  return 띠;
}

function 과목고르기(아이디) {
  찾을말 = ""; 지금쪽 = 1;
  강사거르개 = "";
  고른아이디 = 아이디;
  경로 = [아이디];
  메뉴닫기(); 서랍닫기();
  격자로();
  왼쪽그리기();
  격자그리기();
  상태밀기();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function 교과고르기(아이디) {
  찾을말 = ""; 지금쪽 = 1;
  강사거르개 = "";
  const ㅊ = 나무.찾기(아이디);
  고른아이디 = 아이디;
  경로 = [ㅊ && ㅊ.부모 ? ㅊ.부모.아이디 : (경로[0] || 아이디), 아이디];
  메뉴닫기();
  격자로();
  왼쪽그리기("밖");
  격자그리기();
  상태밀기();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function 격자그리기() {
  const 옛찾기 = 격자칸.querySelector(".판찾기 input");
  const 치던말 = 옛찾기 && document.activeElement === 옛찾기 && 옛찾기.value !== 찾을말 ? 옛찾기.value : null;
  격자칸.innerHTML = "";
  목록머리.innerHTML = "";
  과목메뉴그리기();

  const 묶음 = 지금묶음();
  지금무리 = 새글순(묶음.목록);

  const 띠 = 교과띠그리기();
  if (띠) {
    목록머리.appendChild(띠);
    const 켠것 = 띠.querySelector(".켜짐");
    if (켠것) 띠.scrollLeft = Math.max(0, 켠것.offsetLeft - 띠.offsetLeft - 16);
  }


  if (false && 묶음.아이디 && 주인인가) {
    const 아 = document.createElement("div");
    아.className = "단원아이디";
    아.textContent = "단원 아이디  " + 묶음.아이디;
    목록머리.appendChild(아);
  }


  게시판표그리기(묶음);
  if (치던말 !== null) {
    const 새찾기 = 격자칸.querySelector(".판찾기 input");
    if (새찾기) { 새찾기.value = 치던말; 새찾기.focus({ preventScroll: true }); }
  }

  const 지금아이디들 = 지금무리.map(ㅇ => (ㅇ.아이디 || "").trim()).filter(Boolean);
  if (있나("자막공장")) 자막공장.물어보기(지금아이디들);
  길이물어보기(지금아이디들);
  if (있나("기록소") && 기록소.여럿물어보기) 기록소.여럿물어보기(지금아이디들);
}

const 쪽크기 = 30;
let 지금쪽 = 1, 쪽묶음 = "", 찾을말 = "";
let 강사거르개 = "";
function 강사고르기(이름) {
  고른아이디 = null; 경로 = []; 지금영상 = null;
  강사거르개 = 이름 || "";
  찾을말 = ""; 지금쪽 = 1;
  메뉴닫기();
  격자로();
  격자그리기();
  상태밀기();
  window.scrollTo({ top: 0 });
}

function 글때(ㅇ) {
  const ㄷ = ㅇ.올린때 ? Date.parse(ㅇ.올린때) : 0;
  return ㄷ || 올린날(ㅇ);
}
function 표날짜(때) {
  if (!때) return "";
  const ㄷ = new Date(때), 지금 = new Date();
  if (ㄷ.toDateString() === 지금.toDateString())
    return String(ㄷ.getHours()).padStart(2, "0") + ":" + String(ㄷ.getMinutes()).padStart(2, "0");
  return 날짜글(때);
}
function 교과이름(단원아이디) {
  const 조상 = (나무.조상들 && 나무.조상들(단원아이디)) || [];
  const 교과 = 조상[1] || (조상.length === 1 ? 단원아이디 : null);
  const ㅊ = 교과 ? 나무.찾기(교과) : null;
  return ㅊ ? ㅊ.마디.이름 : "";
}

const 자물쇠그림 = '<svg class="자물쇠" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

function 게시판표그리기(묶음) {
  if (쪽묶음 !== (묶음.아이디 || "")) { 쪽묶음 = 묶음.아이디 || ""; 지금쪽 = 1; }
  const 번호표 = new Map();
  새글순(window.동영상목록).slice().reverse().forEach((ㅇ, ㅅ) => 번호표.set(ㅇ, ㅅ + 1));
  const 말 = 찾을말.trim().toLowerCase();
  const 보일것 = 말 ? 지금무리.filter(ㅇ => (ㅇ.제목 || "").toLowerCase().includes(말) || (ㅇ.강사 || "").toLowerCase().includes(말)) : 지금무리;
  const 쪽수 = Math.max(1, Math.ceil(보일것.length / 쪽크기));
  if (지금쪽 > 쪽수) 지금쪽 = 쪽수;
  const 이쪽 = 보일것.slice((지금쪽 - 1) * 쪽크기, 지금쪽 * 쪽크기);

  const 윗줄 = document.createElement("div");
  윗줄.className = "판윗줄";
  const 오른쪽 = document.createElement("div");
  오른쪽.className = "판윗오른쪽";
  오른쪽.append(글쓰기단추());
  윗줄.append(길줄만들기(묶음), 오른쪽);
  격자칸.appendChild(윗줄);

  const 표 = document.createElement("div");
  표.className = "글표";
  표.innerHTML = '<div class="글표머리"><span class="칸번호">번호</span><span class="칸제목">제목</span>' +
                 '<span class="칸작성자">작성자</span><span class="칸작성일">작성일</span><span class="칸조회">조회수</span><span class="칸추천">좋아요</span></div>';
  const 새는글 = ㄱ => String(ㄱ).replace(/[&<>"]/g, ㅊ => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ㅊ]);
  이쪽.forEach(ㅇ => {
    const 아이디 = (ㅇ.아이디 || "").trim();
    const ㅅ = 기록소.읽기(아이디);
    const 댓 = (window.댓글수 && window.댓글수[ㅇ.고유]) || 0;
    const 딱지 = 교과이름(ㅇ.단원아이디);
    const 잠김 = !!ㅇ.잠김 && !아이디;
    const 공개글 = ㅇ.비공개 ? 자물쇠그림 + "비공개" : "공개";
    const 공개딱지 = !window.저장소가원본 || !ㅇ.고유 ? "" :
      (window.비공개 && 비공개.내것인가(ㅇ)
        ? '<button type="button" class="공개딱지 누름' + (ㅇ.비공개 ? " 잠금" : "") + '" title="눌러서 ' + (ㅇ.비공개 ? "공개로" : "비공개로") + ' 바꾸기">' + 공개글 + '</button>'
        : '<span class="공개딱지' + (ㅇ.비공개 ? " 잠금" : "") + '">' + 공개글 + '</span>');
    const 줄 = document.createElement("a");
    줄.className = "글표줄 카드아래";
    줄.href = "#";
    if (아이디) 줄.dataset.영상 = 아이디;
    줄.innerHTML =
      '<span class="칸번호">' + (번호표.get(ㅇ) || "") + '</span>' +
      '<span class="칸제목">' + 공개딱지 + (딱지 ? '<span class="글딱지">' + 새는글(딱지) + '</span>' : "") +
        '<span class="글제목">' + 새는글(ㅇ.제목 || "제목 없음") + '</span>' +
        (댓 ? '<span class="댓글셈">[' + 댓 + ']</span>' : "") + '</span>' +
      '<span class="칸작성자">' + (ㅇ.강사 ? '<button type="button" class="작성자누르기" title="이 강사의 강의 전체">' + 새는글(ㅇ.강사) + '</button>' : "") + '</span>' +
      '<span class="칸작성일">' + 표날짜(글때(ㅇ)) + '</span>' +
      '<span class="칸조회 조회셈">' + (잠김 ? "–" : 셈(ㅅ.조회)) + '</span>' +
      '<span class="칸추천 하트' + (ㅅ.내좋아요 && !잠김 ? " 내가" : "") + '">' + (잠김 ? "–" : 셈(ㅅ.좋아요)) + '</span>';
    줄.addEventListener("click", ㄴ => {
      ㄴ.preventDefault();
      if (ㄴ.target.closest(".작성자누르기")) { 강사고르기((ㅇ.강사 || "").trim()); return; }
      if (ㄴ.target.closest(".공개딱지.누름")) { if (window.비공개) 비공개.바꾸기(ㅇ); return; }
      if (!(ㅇ.아이디 || "").trim() && ㅇ.잠김) {
        if (window.비공개) {
          const 앞 = JSON.stringify(지금상태());
          비공개.열기(ㅇ).then(됐나 => { if (됐나 && (ㅇ.아이디 || "").trim() && 앞 === JSON.stringify(지금상태())) 틀기(ㅇ); });
        }
        return;
      }
      if ((ㅇ.아이디 || "").trim()) 틀기(ㅇ);
    });
    줄.addEventListener("contextmenu", ㄴ => { ㄴ.preventDefault(); 카드메뉴열기(ㅇ, ㄴ.clientX, ㄴ.clientY); });
    표.appendChild(줄);
  });
  if (!이쪽.length) {
    const 빔 = document.createElement("div");
    빔.className = "글표빔";
    빔.textContent = 말 ? "찾는 글이 없다" : "아직 올린 강의가 없다";
    표.appendChild(빔);
  }
  격자칸.appendChild(표);

  const 아랫줄 = document.createElement("div");
  아랫줄.className = "판아랫줄";
  const 찾기틀 = document.createElement("form");
  찾기틀.className = "판찾기";
  찾기틀.innerHTML = '<input type="search" placeholder="제목 · 작성자 찾기" aria-label="게시판 찾기"><button type="submit">검색</button>';
  const 찾기칸 = 찾기틀.querySelector("input");
  찾기칸.value = 찾을말;
  찾기틀.addEventListener("submit", ㄴ => { ㄴ.preventDefault(); 찾을말 = 찾기칸.value; 지금쪽 = 1; 격자그리기(); });
  아랫줄.appendChild(찾기틀);
  격자칸.appendChild(아랫줄);

  if (쪽수 > 1) {
    const 쪽줄 = document.createElement("nav");
    쪽줄.className = "쪽줄";
    쪽줄.setAttribute("aria-label", "쪽");
    const 무리시작 = Math.floor((지금쪽 - 1) / 10) * 10 + 1;
    const 쪽단추 = (글, 쪽, 켜짐) => {
      const ㄷ = document.createElement("button");
      ㄷ.type = "button"; ㄷ.textContent = 글;
      if (켜짐) ㄷ.className = "켜짐";
      ㄷ.addEventListener("click", () => { 지금쪽 = 쪽; 격자그리기(); 격자보기.scrollIntoView({ block: "start" }); });
      쪽줄.appendChild(ㄷ);
    };
    if (무리시작 > 1) { 쪽단추("«", 1); 쪽단추("‹", 무리시작 - 1); }
    for (let ㅈ = 무리시작; ㅈ <= Math.min(쪽수, 무리시작 + 9); ㅈ++) 쪽단추(String(ㅈ), ㅈ, ㅈ === 지금쪽);
    if (무리시작 + 9 < 쪽수) { 쪽단추("›", 무리시작 + 10); 쪽단추("»", 쪽수); }
    격자칸.appendChild(쪽줄);
  }
}

function 길줄만들기(묶음) {
  const 줄 = document.createElement("div");
  줄.className = "길줄";
  const 과목 = 경로[0] ? 나무.찾기(경로[0]) : null;
  const 교과 = 경로[1] ? 나무.찾기(경로[1]) : null;
  if (!과목) { 줄.textContent = 묶음.머리 || "전체 강의"; return 줄; }
  const 글 = ㄱ => { const ㅅ = document.createElement("span"); ㅅ.textContent = ㄱ; 줄.appendChild(ㅅ); };
  const 사이 = () => { const ㅅ = document.createElement("span"); ㅅ.className = "길사이"; ㅅ.textContent = "›"; 줄.appendChild(ㅅ); };
  글(과목.마디.이름);
  if (!교과) return 줄;
  사이(); 글(교과.마디.이름);
  const 아래 = 교과.마디.아래 || [];
  if (!아래.length) return 줄;
  사이();
  const 고르개 = document.createElement("select");
  고르개.className = "단원고르개";
  고르개.setAttribute("aria-label", "단원");
  고르개.appendChild(new Option("단원 전체", 교과.마디.아이디));
  (function 걷기(가지, 깊이) {
    가지.forEach(ㅁ => {
      const 조상 = (나무.조상들(ㅁ.아이디) || []).slice(2);
      const 딸린 = new Set([...나무.아래아이디들(ㅁ), ...조상]);
      const 수 = window.동영상목록.filter(ㅇ => 딸린.has(ㅇ.단원아이디)).length;
      고르개.appendChild(new Option("   ".repeat(깊이) + ㅁ.이름 + (수 ? "  (" + 수 + ")" : ""), ㅁ.아이디));
      if (ㅁ.아래) 걷기(ㅁ.아래, 깊이 + 1);
    });
  })(아래, 0);
  고르개.value = 고른아이디 || 교과.마디.아이디;
  고르개.addEventListener("change", () => {
    고른아이디 = 고르개.value;
    찾을말 = ""; 지금쪽 = 1;
    격자그리기();
    상태밀기();
    const 새고르개 = 목록머리.parentNode.querySelector(".단원고르개");
    if (새고르개) 새고르개.focus({ preventScroll: true });
  });
  줄.appendChild(고르개);
  return 줄;
}

function 글쓰기단추() {
  const ㄷ = document.createElement("button");
  ㄷ.type = "button";
  ㄷ.className = "글쓰기단추";
  ㄷ.textContent = "✎ 글쓰기";
  const 원본 = document.getElementById("영상올리기단추");
  ㄷ.hidden = !(원본 && 원본.dataset.된다 === "1");
  ㄷ.addEventListener("click", () => { if (원본) 원본.click(); });
  return ㄷ;
}

function 카드만들기(ㅇ) {
  const 아이디 = (ㅇ.아이디 || "").trim();
  const 비었나 = 아이디 === "";
  const 숫자 = 기록소.읽기(아이디);

  const 카드 = document.createElement("button");
  카드.type = "button";
  카드.className = "카드" + (비었나 ? " 막힘" : "");

  const 그림 = document.createElement("div");
  그림.className = "카드그림";
  if (비었나) {
    const 없음 = document.createElement("span");
    없음.className = "없음";
    없음.textContent = "유튜브 아이디를 아직 안 넣었다";
    그림.appendChild(없음);
    카드.disabled = true;
  } else {
    const 사진 = document.createElement("img");
    사진.src = "https://i.ytimg.com/vi/" + 아이디 + "/hqdefault.jpg";
    사진.alt = "";
    사진.loading = "lazy";
    사진.draggable = false;
    그림.appendChild(사진);

    const 길이딱지 = document.createElement("span");
    길이딱지.className = "영상길이";
    길이딱지.dataset.영상 = 아이디;
    길이딱지.hidden = true;
    그림.appendChild(길이딱지);
    길이딱지칠하기(길이딱지, 아이디);

    카드.addEventListener("click", () => 틀기(ㅇ));
  }

  const 글칸 = document.createElement("div");
  글칸.className = "카드글";

  const 제목 = document.createElement("div");
  제목.className = "카드제목";
  제목.textContent = ㅇ.제목 || "제목 없음";

  const 아래 = document.createElement("div");
  아래.className = "카드아래";
  if (!비었나) 아래.dataset.영상 = 아이디;
  const 단원길 = 나무.길(ㅇ.단원아이디) || [];
  const 끝단원 = 단원길.length ? 단원길[단원길.length - 1] : "";
  const 날 = 날짜글(올린날(ㅇ));
  const 새는글 = ㄱ => String(ㄱ).replace(/[&<>"]/g, ㅊ => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ㅊ]);
  카드.classList.add("글줄");
  아래.innerHTML =
    (끝단원 ? '<span class="글단원">' + 새는글(끝단원) + '</span>' : "") +
    '<span class="강사이름">' + 새는글(ㅇ.강사 || "") + '</span>' +
    (날 ? '<span class="글날">' + 날 + '</span>' : "") +
    (비었나 ? "" : '<span class="조회셈">조회 ' + 셈(숫자.조회) + '</span>' +
                   '<span class="하트' + (숫자.내좋아요 ? " 내가" : "") + '">♥ ' + 셈(숫자.좋아요) + '</span>');

  글칸.appendChild(제목);
  글칸.appendChild(아래);

  if (!비었나) {
    const 자막자리 = document.createElement("div");
    자막자리.className = "자막자리";
    자막자리.dataset.영상 = 아이디;
    글칸.appendChild(자막자리);
    자막자리칠하기(자막자리, 아이디);
  }

  카드.appendChild(그림);
  카드.appendChild(글칸);

  카드.addEventListener("contextmenu", ㄴ => {
    ㄴ.preventDefault();
    카드메뉴열기(ㅇ, ㄴ.clientX, ㄴ.clientY);
  });
  카드끌기붙이기(카드, ㅇ);
  return 카드;
}


function 카드끌기붙이기(카드, ㅇ) {
  카드.addEventListener("dragstart", ㅇ2 => ㅇ2.preventDefault());

  let 카드움직였나 = false;
  카드.addEventListener("click", ㅈ => {
    if (카드움직였나) { ㅈ.stopPropagation(); ㅈ.preventDefault(); }
  }, true);

  카드.addEventListener("pointerdown", 시작 => {
    if (시작.button === 2) return;
    카드움직였나 = false;

    let 끌고있나 = false, 메뉴떴나 = false, 목표상자 = null;

    const 꾹시계 = 주인인가 ? setTimeout(() => {
      if (끌고있나) return;
      메뉴떴나 = true;
      카드메뉴열기(ㅇ, 시작.clientX, 시작.clientY);
    }, 꾹누르는시간) : null;

    const 움직임 = ㅁ => {
      if (Math.abs(ㅁ.clientX - 시작.clientX) > 8 ||
          Math.abs(ㅁ.clientY - 시작.clientY) > 8) 카드움직였나 = true;
      if (메뉴떴나) return;
      if (!끌고있나) {
        if (!파일로고치나) return;
        if (Math.abs(ㅁ.clientY - 시작.clientY) < 끌기시작거리 &&
            Math.abs(ㅁ.clientX - 시작.clientX) < 끌기시작거리) return;
        clearTimeout(꾹시계);
        if (!ㅇ.고유) {
          메뉴떴나 = true;
          쪽지("이 영상은 js\\동영상.js 에 적혀 있어서 화면에서는 못 옮긴다");
          return;
        }
        끌고있나 = true;
        끄는것.textContent = ㅇ.제목 || "영상";
        끄는것.hidden = false;
        document.body.classList.add("끄는중", "영상끄는중");
        if (window.innerWidth <= 900) 서랍열기();
      }
      끄는것.style.left = ㅁ.clientX + "px";
      끄는것.style.top  = ㅁ.clientY + "px";

      나무칸.querySelectorAll(".상자").forEach(ㅅ => ㅅ.classList.remove("안으로"));
      목표상자 = null;

      const 밑 = document.elementFromPoint(ㅁ.clientX, ㅁ.clientY);
      const 상자 = 밑 && 밑.closest(".상자");
      if (상자 && 상자.dataset.아이디 && 상자.dataset.아이디 !== ㅇ.단원아이디) {
        상자.classList.add("안으로");
        목표상자 = 상자;
      }
    };

    const 놓음 = () => {
      clearTimeout(꾹시계);
      window.removeEventListener("pointermove", 움직임);
      window.removeEventListener("pointerup", 놓음);
      window.removeEventListener("pointercancel", 놓음);
      끄는것.hidden = true;
      document.body.classList.remove("끄는중", "영상끄는중");
      나무칸.querySelectorAll(".상자").forEach(ㅅ => ㅅ.classList.remove("안으로"));

      if (메뉴떴나 || !끌고있나) return;

      if (!목표상자) { 쪽지("단원 위에 놓아야 옮겨진다"); return; }

      const 새단원 = 목표상자.dataset.아이디;
      if (!영상창고.옮기기(ㅇ.고유, 새단원)) { 쪽지("못 옮겼다"); return; }

      ㅇ.단원아이디 = 새단원;
      const 길 = 나무.길(새단원);
      왼쪽그리기(); 격자그리기();
      쪽지("「" + (길 ? 길[길.length - 1] : "그 단원") + "」 으로 옮겼다");
    };

    window.addEventListener("pointermove", 움직임);
    window.addEventListener("pointerup", 놓음);
    window.addEventListener("pointercancel", 놓음);
  });
}


const 길이창고 = {};
let 길이물은적 = 0;
let 길이시계 = null;

function 초를시각으로(초) {
  초 = Math.round(초);
  const ㅅ = Math.floor(초 / 3600);
  const ㅂ = Math.floor((초 % 3600) / 60);
  const ㅊ = 초 % 60;
  const 두자리 = ㄴ => (ㄴ < 10 ? "0" + ㄴ : "" + ㄴ);
  return ㅅ > 0 ? (ㅅ + ":" + 두자리(ㅂ) + ":" + 두자리(ㅊ)) : (ㅂ + ":" + 두자리(ㅊ));
}

function 길이딱지칠하기(딱지, 아이디) {
  const 초 = 길이창고[아이디];
  if (!초) { 딱지.hidden = true; return; }
  딱지.textContent = 초를시각으로(초);
  딱지.hidden = false;
}

function 길이딱지들고치기() {
  document.querySelectorAll(".영상길이").forEach(딱지 => 길이딱지칠하기(딱지, 딱지.dataset.영상));
}

let 길이파일읽었나 = false;

async function 길이파일읽기() {
  if (길이파일읽었나) return;
  길이파일읽었나 = true;
  try {
    const ㄷ = await fetch("자료/길이.json?v=" + window.판);
    if (!ㄷ.ok) return;
    const 답 = await ㄷ.json();
    let 새것 = 0;
    Object.keys(답).forEach(ㅇ => {
      if (답[ㅇ] > 0 && !길이창고[ㅇ]) { 길이창고[ㅇ] = 답[ㅇ]; 새것++; }
    });
    if (새것) 길이딱지들고치기();
  } catch (오류) {   }
}

async function 길이물어보기(아이디들) {
  await 길이파일읽기();
  const 모르는것 = [...new Set(아이디들.filter(ㅇ => ㅇ && !길이창고[ㅇ]))];
  if (!모르는것.length) { 길이물은적 = 0; return; }
  if (!주인인가 || location.protocol === "file:") return;

  try {
    const ㄷ = await fetch("/영상/길이?v=" + 모르는것.join(","), { cache: "no-store" });
    if (!ㄷ.ok) return;
    const 답 = await ㄷ.json();
    let 새것 = 0;
    Object.keys(답).forEach(ㅇ => { if (답[ㅇ] > 0) { 길이창고[ㅇ] = 답[ㅇ]; 새것++; } });
    if (새것) 길이딱지들고치기();

    const 아직 = 모르는것.filter(ㅇ => !길이창고[ㅇ]);
    clearTimeout(길이시계);
    if (아직.length && 길이물은적 < 10) {
      길이물은적++;
      길이시계 = setTimeout(() => 길이물어보기(아직), 2500);
    } else {
      길이물은적 = 0;
    }
  } catch (오류) {   }
}


function 자막자리칠하기(자리, 아이디) {
  if (!있나("자막공장")) { 자리.innerHTML = ""; return; }
  const ㄱ = 자막공장.상태(아이디);

  if (!ㄱ || ㄱ.상태 === "있음") { 자리.innerHTML = ""; return; }

  if (ㄱ.상태 === "기다림") {
    let 글칸 = 자리.querySelector(".자막칸.기다림 .자막글");
    if (!글칸) {
      자리.innerHTML = '<div class="자막칸 기다림"><div class="자막글"></div></div>';
      글칸 = 자리.querySelector(".자막글");
    }
    글칸.textContent = "자막 " + ㄱ.글;
    return;
  }

  if (ㄱ.상태 === "도는중") {
    let 찬것 = 자리.querySelector(".자막찬것");
    if (!찬것) {
      자리.innerHTML =
        '<div class="자막칸 도는중">' +
        '<div class="자막글"></div>' +
        '<div class="자막게이지"><div class="자막찬것"></div></div></div>';
      찬것 = 자리.querySelector(".자막찬것");
    }
    자리.querySelector(".자막글").innerHTML =
      "자막 만드는 중 · " + ㄱ.글 + " <b>" + ㄱ.진행 + "%</b>";
    찬것.style.width = ㄱ.진행 + "%";
    return;
  }

  if (ㄱ.상태 === "터짐") {
    if (!자리.querySelector(".다시단추")) {
      자리.innerHTML = '<div class="자막칸 터짐"><div class="자막글"></div></div>';
      const 다시 = document.createElement("button");
      다시.type = "button";
      다시.className = "자막만들기단추 다시단추";
      다시.textContent = "다시 만들기";
      다시.addEventListener("click", ㅇ => {
        ㅇ.stopPropagation();
        자막공장.만들기(아이디).then(() => 자막자리들고치기());
      });
      다시.addEventListener("pointerdown", ㅇ => ㅇ.stopPropagation());
      자리.querySelector(".자막칸").appendChild(다시);
    }
    자리.querySelector(".자막글").textContent = "자막 못 만들었다 — " + ㄱ.글;
    return;
  }

  if (자리.querySelector(".자막만들기단추")) return;
  자리.innerHTML = "";
  const 통 = document.createElement("div");
  통.className = "자막칸 없음";
  const ㅂ = document.createElement("button");
  ㅂ.type = "button";
  ㅂ.className = "자막만들기단추";
  ㅂ.textContent = "자막 만들기";
  ㅂ.addEventListener("click", ㅇ => {
    ㅇ.stopPropagation();
    자막공장.만들기(아이디).then(() => 자막자리들고치기());
  });
  ㅂ.addEventListener("pointerdown", ㅇ => ㅇ.stopPropagation());
  통.appendChild(ㅂ);
  자리.appendChild(통);
}

function 자막자리들고치기() {
  document.querySelectorAll(".자막자리").forEach(자리 => {
    자막자리칠하기(자리, 자리.dataset.영상);
  });
}

function 안내(글, 잔글) {
  const 통 = document.createElement("p");
  통.className = "빈목록";
  통.textContent = 글;
  if (잔글) {
    const ㅅ = document.createElement("span");
    ㅅ.className = "빈잔글";
    ㅅ.textContent = 잔글;
    통.appendChild(ㅅ);
  }
  return 통;
}


document.getElementById("지금제목").addEventListener("contextmenu", ㄴ => {
  if (!지금영상) return;
  ㄴ.preventDefault();
  카드메뉴열기(지금영상, ㄴ.clientX, ㄴ.clientY);
});

const 글메뉴단추 = document.getElementById("글메뉴단추");
function 글메뉴단추칠하기() {
  if (!글메뉴단추) return;
  const ㅅ = window.회원 ? 회원.상태() : {};
  글메뉴단추.hidden = !(지금영상 && 지금영상.고유 && window.저장소가원본 &&
    (ㅅ.등급 === "admin" || (ㅅ.등급 === "teacher" && 지금영상.글쓴이 && 지금영상.글쓴이 === ㅅ.이름표)));
}
if (글메뉴단추) 글메뉴단추.addEventListener("click", ㄴ => {
  ㄴ.stopPropagation();
  if (!지금영상) return;
  const ㅂ = 글메뉴단추.getBoundingClientRect();
  카드메뉴열기(지금영상, ㅂ.left, ㅂ.bottom + 6);
});
if (window.회원 && 회원.듣기) 회원.듣기(글메뉴단추칠하기);

function 관리판닫기() {
  if (window.회원관리 && typeof window.회원관리.닫기 === "function") window.회원관리.닫기();
  if (window.초대관리 && typeof window.초대관리.닫기 === "function") window.초대관리.닫기();
}

function 격자로() {
  관리판닫기();
  if (window.댓글) 댓글.닫기();
  보기칸.hidden = true;
  격자보기.hidden = false;
  document.body.classList.remove("보는중");
  자막.떼기();
  재생기.끄기();
  찾기줄.hidden = true;
  찾기칸.value = "";
  찾은것.innerHTML = "";
  지금영상 = null;
}

function 틀기(ㅇ) {
  관리판닫기();
  지금영상 = ㅇ;
  글메뉴단추칠하기();
  const 아이디 = ㅇ.아이디.trim();
  if (있나("기록소") && 기록소.여럿물어보기) 기록소.여럿물어보기([아이디]);

  재생기.틀기(아이디, ㅇ.제목);

  지금제목.textContent = ㅇ.제목 || "";
  const 작성일칸 = document.getElementById("지금작성일");
  if (작성일칸) { const 때 = 글때(ㅇ); 작성일칸.textContent = 때 ? "작성일 " + 날짜글(때) : ""; }
  document.getElementById("지금강사이름").textContent = ㅇ.강사 || "";
  지금강사.hidden = !ㅇ.강사;
  const 길 = 나무.길(ㅇ.단원아이디);
  지금길.textContent = 길 ? 길.join(" › ") : "";

  기록소.조회올리기(아이디);
  숫자칠하기();

  격자보기.hidden = true;
  보기칸.hidden = false;
  document.body.classList.add("보는중");
  옆목록그리기();
  상태밀기();
  window.scrollTo({ top: 0, behavior: "smooth" });

  자막붙여보기(아이디);
  if (window.댓글) 댓글.열기(ㅇ);
}

function 자막붙여보기(아이디) {
  찾기줄.hidden = true;
  찾은것.innerHTML = "";
  영상밑줄.hidden = false;
  const 자막통칸 = 영상밑줄.querySelector(".크기통");
  자막통칸.hidden = true;
  자막.붙이기(아이디).then(묶음 => {
    if (!묶음) return;
    찾기줄.hidden = false;
    찾기셈.textContent = "";
    자막통칸.hidden = false;
    자막단추칠하기();
  });
}

const 영상밑줄 = document.getElementById("영상밑줄");
document.getElementById("전체단추").addEventListener("click", () => 재생기.전체화면());


const 자막끄기단추 = document.getElementById("자막끄기");

function 자막단추칠하기() {
  const 켜짐 = 자막.켜졌나();
  자막끄기단추.textContent = 켜짐 ? "자막 켬" : "자막 끔";
  자막끄기단추.setAttribute("aria-pressed", 켜짐 ? "true" : "false");
  자막끄기단추.classList.toggle("꺼짐", !켜짐);
  const 합친단추 = document.getElementById("자막크기단추");
  if (합친단추) 합친단추.classList.toggle("꺼짐", !켜짐);
}

자막끄기단추.addEventListener("click", () => { 자막.켜고끄기(); 자막단추칠하기(); });


const 자막크기단추 = document.getElementById("자막크기단추");
const 크기판 = document.getElementById("크기판");

자막크기단추.addEventListener("click", ㅇ => {
  ㅇ.stopPropagation();
  크기판.hidden = !크기판.hidden;
  if (!크기판.hidden) 크기판그리기();
});

document.addEventListener("click", ㅇ => {
  if (!크기판.hidden && !크기판.contains(ㅇ.target) && ㅇ.target !== 자막크기단추) 크기판.hidden = true;
});

document.addEventListener("keydown", ㅇ => {
  if (ㅇ.key === "Escape" && !크기판.hidden) { 크기판.hidden = true; 자막크기단추.focus(); }
});

function 크기판그리기() {
  크기판.innerHTML = "";

  const 크기머리 = document.createElement("div");
  크기머리.className = "판머리";
  크기머리.textContent = "자막 크기";
  크기판.appendChild(크기머리);

  const 크기줄 = document.createElement("div");
  크기줄.className = "높이줄";
  const 크기옮기기 = 쪽 => {
    const 목록 = 자막.크기목록();
    let 자리 = 목록.findIndex(ㅋ => Math.abs(ㅋ.값 - 자막.지금크기()) < 0.01);
    if (자리 < 0) 자리 = Math.max(0, 목록.findIndex(ㅋ => Math.abs(ㅋ.값 - 1) < 0.01));
    자리 = Math.max(0, Math.min(목록.length - 1, 자리 + 쪽));
    자막.크기바꾸기(목록[자리].값);
    크기판그리기();
  };
  const 크기단추 = (글자, 쪽, 라벨) => {
    const ㅂ = document.createElement("button");
    ㅂ.type = "button";
    ㅂ.className = "높이단추";
    ㅂ.textContent = 글자;
    ㅂ.setAttribute("aria-label", 라벨);
    ㅂ.addEventListener("click", ㅈ => { ㅈ.stopPropagation(); 크기옮기기(쪽); });
    return ㅂ;
  };
  크기줄.appendChild(크기단추("↓", -1, "자막 작게"));
  const 크기이름 = document.createElement("span");
  크기이름.className = "높이이름";
  const ㅋ지금 = 자막.크기목록().find(ㅋ => Math.abs(ㅋ.값 - 자막.지금크기()) < 0.01);
  크기이름.textContent = ㅋ지금 ? String(ㅋ지금.이름).split("·")[0].trim() : Math.round(자막.지금크기() * 100) + "%";
  크기줄.appendChild(크기이름);
  크기줄.appendChild(크기단추("↑", +1, "자막 크게"));
  크기판.appendChild(크기줄);

  const 높이머리 = document.createElement("div");
  높이머리.className = "판머리 위줄";
  높이머리.textContent = "자막 위치";
  크기판.appendChild(높이머리);

  const 높이줄 = document.createElement("div");
  높이줄.className = "높이줄";

  const 높이옮기기 = 쪽 => {
    const 목록 = 자막.높이목록();
    let 자리 = 목록.findIndex(ㄱ => Math.abs(ㄱ.값 - 자막.지금높이()) < 0.01);
    if (자리 < 0) 자리 = 0;
    자리 = Math.max(0, Math.min(목록.length - 1, 자리 + 쪽));
    자막.높이바꾸기(목록[자리].값);
    크기판그리기();
  };

  const 높이단추 = (글자, 쪽, 라벨) => {
    const ㅂ = document.createElement("button");
    ㅂ.type = "button";
    ㅂ.className = "높이단추";
    ㅂ.textContent = 글자;
    ㅂ.setAttribute("aria-label", 라벨);
    ㅂ.addEventListener("click", ㅈ => { ㅈ.stopPropagation(); 높이옮기기(쪽); });
    return ㅂ;
  };

  높이줄.appendChild(높이단추("↓", -1, "자막 내리기"));

  const 지금이름 = document.createElement("span");
  지금이름.className = "높이이름";
  const ㅎ = 자막.높이목록().find(ㄱ => Math.abs(ㄱ.값 - 자막.지금높이()) < 0.01);
  지금이름.textContent = ㅎ ? ㅎ.이름 : (자막.지금높이() + "%");
  높이줄.appendChild(지금이름);

  높이줄.appendChild(높이단추("↑", +1, "자막 올리기"));
  크기판.appendChild(높이줄);

  const 켬줄 = document.createElement("div");
  켬줄.className = "켬끔줄 위줄";
  const 켜짐 = 자막.켜졌나();
  const 켬단 = document.createElement("button");
  켬단.type = "button";
  켬단.className = "켬끔단추" + (켜짐 ? " 켜짐" : "");
  켬단.setAttribute("aria-pressed", 켜짐 ? "true" : "false");
  켬단.innerHTML = '<span class="켬끔글">자막</span><span class="켬끔스위치" aria-hidden="true"><span></span></span><span class="켬끔상태">' + (켜짐 ? "켬" : "끔") + '</span>';
  켬단.addEventListener("click", ㅈ => { ㅈ.stopPropagation(); 자막.켜고끄기(); 자막단추칠하기(); 크기판그리기(); });
  켬줄.appendChild(켬단);
  크기판.appendChild(켬줄);
}


const 찾기줄 = document.getElementById("찾기줄");
const 찾기칸 = document.getElementById("찾기칸");
const 찾기셈 = document.getElementById("찾기셈");
const 찾은것 = document.getElementById("찾은것");

const 시각글 = 초 => {
  초 = Math.floor(초);
  const ㅅ = Math.floor(초 / 3600), ㅂ = Math.floor((초 % 3600) / 60), ㅊ = 초 % 60;
  return (ㅅ ? ㅅ + ":" + String(ㅂ).padStart(2, "0") : ㅂ) + ":" + String(ㅊ).padStart(2, "0");
};

let 찾기시계 = null;
찾기칸.addEventListener("input", () => {
  clearTimeout(찾기시계);
  찾기시계 = setTimeout(찾기, 180);
});
let 찾을자리 = -1;
function 찾은것닫기() { 찾은것.innerHTML = ""; 찾을자리 = -1; 찾기칸.setAttribute("aria-expanded", "false"); }
function 찾을자리칠하기() {
  const 줄들 = [...찾은것.querySelectorAll(".찾은줄")];
  줄들.forEach((ㄱ, ㅈ) => { ㄱ.classList.toggle("고름", ㅈ === 찾을자리); ㄱ.setAttribute("aria-selected", ㅈ === 찾을자리 ? "true" : "false"); });
  if (줄들[찾을자리]) 줄들[찾을자리].scrollIntoView({ block: "nearest" });
}
찾기칸.addEventListener("keydown", ㅇ => {
  ㅇ.stopPropagation();
  const 줄들 = 찾은것.querySelectorAll(".찾은줄");
  if (ㅇ.key === "ArrowDown" && 줄들.length) { ㅇ.preventDefault(); 찾을자리 = Math.min(줄들.length - 1, 찾을자리 + 1); 찾을자리칠하기(); }
  else if (ㅇ.key === "ArrowUp" && 줄들.length) { ㅇ.preventDefault(); 찾을자리 = Math.max(0, 찾을자리 - 1); 찾을자리칠하기(); }
  else if (ㅇ.key === "Enter" && 줄들.length) { ㅇ.preventDefault(); (줄들[Math.max(0, 찾을자리)]).click(); }
  else if (ㅇ.key === "Escape") { 찾은것닫기(); }
});
document.addEventListener("pointerdown", ㅇ => { if (!ㅇ.target.closest("#찾기줄")) 찾은것닫기(); });
찾기칸.addEventListener("focus", () => { if (찾기칸.value.trim() && !찾은것.children.length) 찾기(); });

function 찾기() {
  const 말 = 찾기칸.value.trim();
  찾은것.innerHTML = "";
  const 줄들 = 자막.줄들();

  찾을자리 = -1;
  찾기칸.setAttribute("aria-expanded", "false");
  if (!말) return;

  const 걸린것 = [];
  for (const ㄱ of 줄들) {
    if (ㄱ.글.includes(말)) 걸린것.push(ㄱ);
    if (걸린것.length >= 80) break;
  }

  if (!걸린것.length) {
    const 빔 = document.createElement("div");
    빔.className = "찾은빔";
    빔.textContent = "찾는 말이 없다";
    찾은것.appendChild(빔);
  }
  찾기칸.setAttribute("aria-expanded", 걸린것.length ? "true" : "false");

  걸린것.forEach(ㄱ => {
    const ㅂ = document.createElement("button");
    ㅂ.type = "button";
    ㅂ.className = "찾은줄";

    const 때 = document.createElement("span");
    때.className = "찾은때";
    때.textContent = 시각글(ㄱ.시작);
    ㅂ.appendChild(때);

    const 글 = document.createElement("span");
    글.className = "찾은글";
    const ㅈ = ㄱ.글.indexOf(말);
    글.append(ㄱ.글.slice(0, ㅈ));
    const 빛 = document.createElement("mark");
    빛.textContent = ㄱ.글.substr(ㅈ, 말.length);
    글.appendChild(빛);
    글.append(ㄱ.글.slice(ㅈ + 말.length));
    ㅂ.appendChild(글);

    ㅂ.setAttribute("role", "option");
    ㅂ.addEventListener("click", () => {
      재생기.뛰기(Math.max(0, ㄱ.시작 - 0.6));
      찾은것닫기();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    찾은것.appendChild(ㅂ);
  });
}

function 숫자칠하기() {
  if (!지금영상) return;
  const 숫자 = 기록소.읽기(지금영상.아이디.trim());
  지금셈.textContent = "조회수 " + 셈(숫자.조회);
  좋아요단추.textContent = "♥ " + 셈(숫자.좋아요);
  좋아요단추.setAttribute("aria-pressed", 숫자.내좋아요 ? "true" : "false");
  좋아요단추.classList.toggle("눌림", 숫자.내좋아요);
}

function 옆목록그리기() {
  옆목록.innerHTML = "";
  const 머리 = document.createElement("div");
  머리.className = "옆머리";
  머리.textContent = "같은 단원의 다른 강의";
  옆목록.appendChild(머리);

  const 남은것 = 지금무리.filter(ㅇ => ㅇ !== 지금영상);
  if (남은것.length === 0) {
    const ㅂ = document.createElement("p");
    ㅂ.className = "옆빔";
    ㅂ.textContent = "이 단원에는 이 강의뿐이다.";
    옆목록.appendChild(ㅂ);
    return;
  }

  남은것.forEach(ㅇ => {
    const 아이디 = (ㅇ.아이디 || "").trim();
    const 비었나 = 아이디 === "";
    const 숫자 = 기록소.읽기(아이디);

    const 줄 = document.createElement("button");
    줄.type = "button";
    줄.className = "옆줄" + (비었나 ? " 막힘" : "");

    const 그림 = document.createElement("div");
    그림.className = "옆그림";
    if (비었나) {
      const 없 = document.createElement("span");
      없.className = "없음";
      없.textContent = "아이디 없음";
      그림.appendChild(없);
      줄.disabled = true;
    } else {
      const 사진 = document.createElement("img");
      사진.src = "https://i.ytimg.com/vi/" + 아이디 + "/mqdefault.jpg";
      사진.alt = ""; 사진.loading = "lazy"; 사진.draggable = false;
      그림.appendChild(사진);
      줄.addEventListener("click", () => 틀기(ㅇ));
    }

    const 속 = document.createElement("div");
    속.className = "옆속";
    속.innerHTML =
      '<div class="옆제목"></div>' +
      '<div class="옆아래"><span class="강사이름"></span>' +
      (비었나 ? "" : '<span>조회 ' + 셈(숫자.조회) + '</span>') + '</div>';
    속.querySelector(".옆제목").textContent = ㅇ.제목 || "제목 없음";
    속.querySelector(".강사이름").textContent = ㅇ.강사 || "";

    줄.appendChild(그림);
    줄.appendChild(속);
    옆목록.appendChild(줄);
  });
}

좋아요단추.addEventListener("click", () => {
  if (!지금영상) return;
  기록소.좋아요누르기(지금영상.아이디.trim());
  숫자칠하기();
});

document.getElementById("뒤로").addEventListener("click", () => history.back());


let 되돌리는중 = false;

function 지금상태() {
  return {
    세진: 1,
    경로: [...경로],
    고른: 고른아이디,
    봄: 지금영상 ? 지금영상.아이디 : null,
    강사: 강사거르개
  };
}

function 상태밀기() {
  if (되돌리는중) return;
  if (history.state && history.state.빈칸) { try { history.replaceState(지금상태(), ""); } catch (오류) {} return; }
  try { if (JSON.stringify(history.state) === JSON.stringify(지금상태())) return; } catch (오류) {}
  try { history.pushState(지금상태(), ""); } catch (오류) {   }
}

window.관리판상태밀기 = function (판) {
  if (되돌리는중) return;
  try {
    if (history.state && history.state.판 === 판) return;
    history[history.state && history.state.빈칸 ? "replaceState" : "pushState"]({ ...지금상태(), 판 }, "");
  } catch (오류) {}
};

window.창자리 = (() => {
  const 창들 = [];
  let 건너뛸때 = 0;
  const 적기 = (ㄱ, 새로) => { try { history[새로 ? "pushState" : "replaceState"](ㄱ, ""); } catch (오류) {} };
  const 벗기기 = ㅅ => { const { 창, 빈칸, ...남 } = ㅅ || {}; return 남; };
  return {
    쌓기(닫기) {
      const 앞 = history.state || 지금상태(), 빈칸이었나 = !!앞.빈칸;
      창들.push({ 닫기, 밑: JSON.stringify(벗기기(앞)) });
      적기({ ...벗기기(앞), 창: 1 }, !빈칸이었나);
    },
    걷기(닫기) {
      const ㅈ = 창들.findIndex(ㄱ => ㄱ.닫기 === 닫기);
      if (ㅈ < 0) return;
      창들.splice(ㅈ, 1);
      if (!history.state || !history.state.창) return;
      적기({ ...벗기기(history.state), 빈칸: 1 }, false);
      setTimeout(() => { if (history.state && history.state.빈칸 && !창들.length) { 건너뛸때 = Date.now(); history.back(); } }, 300);
    },
    뒤로(ㅅ) {
      if (Date.now() - 건너뛸때 < 1000) { 건너뛸때 = 0; return true; }
      if (!창들.length) return false;
      const ㄱ = 창들.pop();
      ㄱ.닫기();
      return JSON.stringify(벗기기(ㅅ)) === ㄱ.밑;
    },
    벗기기
  };
})();

function 상태입히기(ㅅ) {
  되돌리는중 = true;
  try {
    const 앞자리 = (고른아이디 || "") + "|" + 강사거르개;
    메뉴닫기(); 연결창닫기(); 서랍닫기();

    경로 = (ㅅ && ㅅ.경로) ? [...ㅅ.경로] : [];
    고른아이디 = ㅅ ? (ㅅ.고른 || null) : null;
    강사거르개 = (ㅅ && ㅅ.강사) || "";
    const 끊긴곳 = 경로.findIndex(ㄱ => !나무.찾기(ㄱ));
    if (끊긴곳 >= 0) 경로 = 경로.slice(0, 끊긴곳);
    if (고른아이디 && !나무.찾기(고른아이디)) 고른아이디 = 경로[경로.length - 1] || null;

    if (앞자리 !== (고른아이디 || "") + "|" + 강사거르개) { 찾을말 = ""; 지금쪽 = 1; }

    const 볼것 = ㅅ && ㅅ.봄
      ? window.동영상목록.find(ㅇ => (ㅇ.아이디 || "").trim() === ㅅ.봄)
      : null;
    if (!볼것) 격자로();
    왼쪽그리기();
    격자그리기();
    if (볼것) 틀기(볼것);
  } finally {
    되돌리는중 = false;
  }
}

if (window.visualViewport) {
  const ㅂ = window.visualViewport, ㄷ = document.documentElement.style;
  const 맞추기 = () => {
    if (ㅂ.scale > 1.01) return;
    ㄷ.setProperty("--보임위", Math.max(0, ㅂ.offsetTop) + "px"); ㄷ.setProperty("--보임높이", ㅂ.height + "px");
  };
  ㅂ.addEventListener("resize", 맞추기); ㅂ.addEventListener("scroll", 맞추기); 맞추기();
}

window.addEventListener("popstate", ㅇ => { if (!창자리.뒤로(ㅇ.state)) 상태입히기(ㅇ.state); });

let 앞상태 = history.state && history.state.세진 ? history.state : null;
try {
  const 적은것 = sessionStorage.getItem("세진과학.돌아올자리");
  sessionStorage.removeItem("세진과학.돌아올자리");
  if (!앞상태 && 적은것 && /(^#|&)(access_token|error)/.test(location.hash)) { const ㄱ = JSON.parse(적은것); if (ㄱ && ㄱ.세진) 앞상태 = ㄱ; }
} catch (오류) {}
if (앞상태) { 앞상태 = 창자리.벗기기(앞상태); try { history.replaceState(앞상태, ""); } catch (오류) {} }
else try { history.replaceState(지금상태(), ""); } catch (오류) {}

function 뒤로가기() { history.back(); }


function 홈으로() {
  찾을말 = ""; 지금쪽 = 1;
  강사거르개 = "";
  고른아이디 = null;
  지금영상 = null;
  경로 = [];
  메뉴닫기(); 서랍닫기();
  격자로();
  왼쪽그리기("밖"); 격자그리기();
  상태밀기();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("홈으로").addEventListener("click", 홈으로);


const 폭잡이 = document.getElementById("폭잡이");
const 폭열쇠 = "세진과학.왼쪽폭.v1";
const 처음폭 = 290, 가장좁게 = 190, 가장넓게 = 620;

function 폭넣기(값, 담을까) {
  const ㅍ = Math.max(가장좁게, Math.min(가장넓게, Math.round(값)));
  document.documentElement.style.setProperty("--왼쪽폭", ㅍ + "px");
  if (담을까) { try { localStorage.setItem(폭열쇠, String(ㅍ)); } catch (오류) {   } }
  return ㅍ;
}

(function 담긴폭쓰기() {
  try {
    const ㄱ = parseInt(localStorage.getItem(폭열쇠), 10);
    if (ㄱ) 폭넣기(ㄱ, false);
  } catch (오류) {   }
})();

폭잡이.addEventListener("pointerdown", 시작 => {
  시작.preventDefault();
  폭잡이.setPointerCapture(시작.pointerId);
  폭잡이.classList.add("잡힘");
  document.body.classList.add("폭조절중");

  const 움직임 = ㅇ => 폭넣기(ㅇ.clientX, false);
  const 놓음 = ㅇ => {
    window.removeEventListener("pointermove", 움직임);
    window.removeEventListener("pointerup", 놓음);
    window.removeEventListener("pointercancel", 놓음);
    폭잡이.classList.remove("잡힘");
    document.body.classList.remove("폭조절중");
    폭넣기(ㅇ.clientX, true);
  };
  window.addEventListener("pointermove", 움직임);
  window.addEventListener("pointerup", 놓음);
  window.addEventListener("pointercancel", 놓음);
});

폭잡이.addEventListener("dblclick", () => {
  폭넣기(처음폭, true);
  쪽지("폭을 처음으로 되돌렸다");
});

폭잡이.addEventListener("keydown", ㅇ => {
  const 지금 = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--왼쪽폭"), 10) || 처음폭;
  if (ㅇ.key === "ArrowLeft")  { ㅇ.preventDefault(); 폭넣기(지금 - 10, true); }
  if (ㅇ.key === "ArrowRight") { ㅇ.preventDefault(); 폭넣기(지금 + 10, true); }
});


const 서랍단추 = document.getElementById("서랍단추");
function 서랍열기() { 왼쪽칸.classList.add("열림"); 뒷막.hidden = false; }
function 서랍닫기() { 왼쪽칸.classList.remove("열림"); 뒷막.hidden = true; }
서랍단추.addEventListener("click", () => {
  if (왼쪽칸.classList.contains("열림")) 서랍닫기(); else 서랍열기();
});
뒷막.addEventListener("click", 서랍닫기);


(function 서랍끌기붙이기() {
  const 잠글거리 = 8;
  const 옆세로비 = 1.2;
  const 닫을비율 = 0.3;
  const 홱기준 = 0.5;
  const 나가기거리 = 55;
  const 나가는거리끝 = 110;

  let 첫x = 0, 첫y = 0, 첫때 = 0;
  let 방향 = null;
  let 서랍이었나 = false;
  let 잡았나 = false;
  let 마지막옆 = 0;

  const 서랍폭 = () => 왼쪽칸.getBoundingClientRect().width || 300;

  function 손따라(옆) {
    const 옮김 = 옆 < 0 ? 옆 : 옆 * 0.25;
    왼쪽칸.style.transform = "translateX(" + 옮김 + "px)";
    const 남은 = Math.max(0, 1 + Math.min(0, 옆) / 서랍폭());
    뒷막.style.opacity = String(남은);
  }

  function 놓아주기() {
    왼쪽칸.classList.remove("손따라감");
    왼쪽칸.style.transform = "";
    뒷막.style.opacity = "";
  }

  let 뒷장 = null;

  function 뒷장깔기() {
    if (뒷장 || !트리층인가()) return;
    뒷장 = document.createElement("div");
    뒷장.className = "뒷장";
    뒷장.innerHTML = 나무.목록.map(ㅁ =>
      '<div class="상자 뒷장칸"><span class="글">' +
      String(ㅁ.이름 || "").replace(/&/g, "&amp;").replace(/</g, "&lt;") +
      '</span></div>').join("");
    미끄럼칸.insertBefore(뒷장, 나무칸);
  }

  function 뒷장치우기() {
    if (뒷장) { 뒷장.remove(); 뒷장 = null; }
  }

  function 목록되돌리기() {
    뒷장치우기();
    나무칸.classList.remove("손따라감");
    나무칸.style.transform = "";
    나무칸.style.opacity = "";
  }

  function 목록치우기() {
    뒷장치우기();
    나무칸.classList.remove("손따라감");
    나무칸.style.transform = "";
    나무칸.style.opacity = "";
  }

  const 쓸기받는폭 = 900;
  const 쓸기쓰나 = () => window.innerWidth <= 쓸기받는폭;

  왼쪽칸.addEventListener("pointerdown", ㅇ => {
    잡았나 = false;
    if (!쓸기쓰나()) return;
    첫x = ㅇ.clientX; 첫y = ㅇ.clientY; 첫때 = Date.now();
    방향 = null; 잡았나 = true; 마지막옆 = 0;
    서랍이었나 = 왼쪽칸.classList.contains("열림");
  }, { passive: true });

  왼쪽칸.addEventListener("pointermove", ㅇ => {
    if (!잡았나) return;
    const 옆 = ㅇ.clientX - 첫x;
    const 세로 = ㅇ.clientY - 첫y;
    마지막옆 = 옆;

    if (!방향) {
      if (Math.abs(옆) < 잠글거리 && Math.abs(세로) < 잠글거리) return;
      방향 = (Math.abs(옆) > Math.abs(세로) * 옆세로비) ? "옆" : "세로";
      if (방향 === "옆" && 서랍이었나) 왼쪽칸.classList.add("손따라감");
    }
    if (방향 !== "옆") return;

    if (옆 > 0 && 트리층인가()) {
      뒷장깔기();
      const 민만큼 = Math.min(옆, 나가는거리끝);
      나무칸.classList.add("손따라감");
      나무칸.style.transform = "translateX(" + 민만큼 + "px)";
      나무칸.style.opacity = String(Math.max(0.25, 1 - 민만큼 / (나가는거리끝 * 1.3)));
      if (뒷장) {
        const 몫 = 민만큼 / 나가는거리끝;
        뒷장.style.transform = "translateX(" + (-26 * (1 - 몫)) + "%)";
        뒷장.style.opacity = String(Math.min(1, 0.15 + 몫));
      }
    }
    if (서랍이었나) 손따라(옆);
  }, { passive: true });

  function 손뗌() {
    if (!잡았나) return;
    잡았나 = false;
    const 옆 = 마지막옆;
    const 걸린때 = Math.max(1, Date.now() - 첫때);
    const 빠르기 = Math.abs(옆) / 걸린때;

    if (방향 !== "옆") { 놓아주기(); return; }

    if (서랍이었나) {
      놓아주기();
      const 닫을까 = (옆 < -서랍폭() * 닫을비율) || (옆 < -20 && 빠르기 > 홱기준);
      if (닫을까) { 쓸어닫은때 = Date.now(); 목록되돌리기(); 서랍닫기(); return; }
    }

    if (옆 > 나가기거리 && 트리층인가()) {
      쓸어닫은때 = Date.now();
      목록치우기();
      층나가기();
      return;
    }
    목록되돌리기();
  }

  ["pointerup", "pointercancel"].forEach(이름 =>
    왼쪽칸.addEventListener(이름, 손뗌, { passive: true }));
})();


const 시작판 = window.판;
const 업데이트단추 = document.getElementById("업데이트");
const 업막 = document.getElementById("업막");
const 업글 = document.getElementById("업글");
const 찬것 = document.getElementById("찬것");
const 쪽지칸 = document.getElementById("쪽지");

document.getElementById("판표시").textContent = "v" + 시작판;

let 업도는중 = false, 쪽지시계 = null;

function 쪽지(글) {
  쪽지칸.textContent = 글;
  쪽지칸.hidden = false;
  requestAnimationFrame(() => 쪽지칸.classList.add("뜸"));
  clearTimeout(쪽지시계);
  쪽지시계 = setTimeout(() => {
    쪽지칸.classList.remove("뜸");
    setTimeout(() => { 쪽지칸.hidden = true; }, 250);
  }, 2400);
}

const 게이지 = ㅍ => { 찬것.style.width = ㅍ + "%"; };
const 쉬기 = ㅁ => new Promise(ㄱ => setTimeout(ㄱ, ㅁ));

function 판다시읽기() {
  return new Promise(풀기 => {
    const ㅅ = document.createElement("script");
    ㅅ.src = "js/판.js?t=" + Date.now();
    ㅅ.onload  = () => { const 새 = window.판; ㅅ.remove(); 풀기(새); };
    ㅅ.onerror = () => { ㅅ.remove(); 풀기(null); };
    document.head.appendChild(ㅅ);
    setTimeout(() => 풀기(null), 6000);
  });
}

let 새판알림 = null;

function 새판떴다(새판) {
  if (업데이트단추.classList.contains("새판")) return;
  업데이트단추.classList.add("새판");
  const 글칸 = document.getElementById("업데이트글");
  if (글칸) 글칸.textContent = "업데이트 v" + 새판; else 업데이트단추.textContent = "업데이트 v" + 새판;
  업데이트단추.title = "새 판 v" + 새판 + " 이 나왔다. 눌러라.";
}

async function 새판있나보기() {
  if (업도는중 || document.hidden) return;
  const 새판 = await 판다시읽기();
  window.판 = 시작판;
  if (새판 && 새판 !== 시작판) {
    새판떴다(새판);
    clearInterval(새판알림);
    새판알림 = null;
  }
}

새판알림 = setInterval(새판있나보기, 20000);
setTimeout(새판있나보기, 3000);

업데이트단추.addEventListener("click", async () => {
  if (업도는중) return;
  업도는중 = true;
  업데이트단추.disabled = true;

  const 새판 = await 판다시읽기();

  if (새판 === 시작판) {
    쪽지("이미 최신이다 (v" + 시작판 + ")");
    업도는중 = false; 업데이트단추.disabled = false;
    return;
  }

  게이지(0);
  업막.hidden = false;
  await 쉬기(30);
  게이지(60);

  if (새판 === null) {
    업글.textContent = "확인을 못 했다. 그냥 새로 받는다";
    게이지(100); await 쉬기(600); location.reload(); return;
  }

  업글.textContent = "v" + 새판 + " 받는 중";
  게이지(100);
  await 쉬기(700);
  location.reload();
});

if (있나("자막공장")) 자막공장.바뀌면알려줘(자막자리들고치기);

if (있나("기록소") && 기록소.바뀌면알려줘) 기록소.바뀌면알려줘(숫자들고치기);

if (있나("자막공장")) 자막공장.다되면알려줘(아이디 => {
  if (있나("자막")) 자막.잊기(아이디);
  if (있나("자막") && !보기칸.hidden && 지금영상 && 지금영상.아이디.trim() === 아이디) {
    자막붙여보기(아이디);
  }
});


if (앞상태) {
  상태입히기(앞상태);
  if (앞상태.봄 && !지금영상) try { history.replaceState(지금상태(), ""); } catch (오류) {}
} else { 왼쪽그리기(); 격자그리기(); }

window.앱다됐다 = true;


(async function 로그인알림() {
  if (!주인인가) return;
  let 답;
  try {
    const ㄷ = await fetch("/로그인", { cache: "no-store" });
    if (!ㄷ.ok) return;
    답 = await ㄷ.json();
  } catch (오류) { return; }
  if (!답 || 답.로그인했나) return;

  const 띠 = document.createElement("div");
  띠.className = "로그인알림띠";
  띠.setAttribute("role", "status");
  const 만료됐나 = String(답.왜 || "").indexOf("만료") >= 0;
  띠.innerHTML =
    '<b>' + (만료됐나 ? '로그인이 만료됐다' : '지금 로그인 안 됨') + '</b>' +
    '<span>고치기·올리기가 막혀 있다. 보기만 된다.</span>' +
    '<span class="어떻게">런처(세도비)에서 「세진 과학」 을 눌러 ' +
    (만료됐나 ? '다시 로그인해라.' : '켜면 로그인된다.') + '</span>';
  document.body.appendChild(띠);
  document.body.classList.add("로그인안됨");
})();
