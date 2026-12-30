
const 순서손잡이 = (() => {
  const 관리자인가 = () => window.저장소가원본 && window.회원 && 회원.상태().등급 === "admin";
  let 방금끌었나 = 0;

  document.addEventListener("click", ㄴ => {
    if (Date.now() - 방금끌었나 < 350) { ㄴ.stopPropagation(); ㄴ.preventDefault(); }
  }, true);

  function 말(글) { try { 쪽지(글); } catch (오류) { console.log(글); } }

  async function 저장(부모, 아이디들) {
    try {
      await 회원.부르기("/rest/v1/rpc/site_units_reorder", {
        방법: "POST", 몸: { p_parent: 부모 || null, p_ids: 아이디들 }
      });
      return true;
    } catch (오류) {
      말("순서를 못 바꿨다 — " + 오류.message);
      return false;
    }
  }

  function 나무에반영(부모, 아이디들) {
    const 새줄 = 아이디들.map(ㄱ => 나무.찾기(ㄱ)).filter(Boolean);
    새줄.forEach(ㅊ => { const ㅈ = ㅊ.형제.indexOf(ㅊ.마디); if (ㅈ >= 0) ㅊ.형제.splice(ㅈ, 1); });
    const 담을곳 = 부모 ? (() => { const ㅍ = 나무.찾기(부모).마디; return (ㅍ.아래 = ㅍ.아래 || []); })() : 나무.목록;
    담을곳.splice(0, 담을곳.length, ...새줄.map(ㅊ => ㅊ.마디).concat(담을곳));
  }

  function 다시그리기() {
    try { 왼쪽그리기(); 격자그리기(); } catch (오류) { location.reload(); }
  }

  function 끌기붙이기(항목, 쪽, 놓으면) {
    if (항목.dataset.손잡이) return;
    항목.dataset.손잡이 = "1";
    항목.addEventListener("touchmove", ㅌ => { if (document.body.classList.contains("순서끄는중") && ㅌ.cancelable) ㅌ.preventDefault(); }, { passive: false });
    항목.addEventListener("pointerdown", 시작 => {
      if (!관리자인가() || 시작.button !== 0) return;
      const 손가락 = 시작.pointerType !== "mouse";
      let 끄는중 = false, 그림자 = null, 꾹 = null;
      const 형제들 = () => [...(쪽 === "세로" ? 항목.closest("ul") : 항목.parentElement)
        .querySelectorAll(쪽 === "세로" ? ".상자[data-아이디]" : ".메뉴칸[data-아이디]")];
      const 시작하기 = () => {
        끄는중 = true;
        항목.classList.add("끌리는중");
        document.body.classList.add("순서끄는중");
        그림자 = 항목.cloneNode(true);
        그림자.className = (항목.className || "") + " 끌림그림자";
        const ㅂ = 항목.getBoundingClientRect();
        그림자.style.width = ㅂ.width + "px";
        document.body.appendChild(그림자);
        try { 항목.setPointerCapture(시작.pointerId); } catch (오류) {}
      };
      if (손가락) 꾹 = setTimeout(시작하기, 380);

      const 움직임 = ㅁ => {
        const 옆 = ㅁ.clientX - 시작.clientX, 아래 = ㅁ.clientY - 시작.clientY;
        if (!끄는중) {
          if (손가락) { if (Math.hypot(옆, 아래) > 10) { clearTimeout(꾹); 끝(); } return; }
          if (Math.hypot(옆, 아래) < 6) return;
          시작하기();
        }
        ㅁ.preventDefault();
        그림자.style.left = (ㅁ.clientX + 8) + "px";
        그림자.style.top = (ㅁ.clientY + 8) + "px";
        document.querySelectorAll(".놓일자리").forEach(ㄱ => ㄱ.classList.remove("놓일자리", "앞", "뒤"));
        const 밑 = document.elementFromPoint(ㅁ.clientX, ㅁ.clientY);
        const 과녁 = 밑 && 밑.closest("[data-아이디]");
        if (과녁 && 과녁 !== 항목) {
          const ㅂ = 과녁.getBoundingClientRect();
          const 앞인가 = 쪽 === "가로" ? ㅁ.clientX < ㅂ.left + ㅂ.width / 2 : ㅁ.clientY < ㅂ.top + ㅂ.height / 2;
          과녁.classList.add("놓일자리", 앞인가 ? "앞" : "뒤");
        }
      };
      const 놓음 = async ㅁ => {
        clearTimeout(꾹);
        if (!끄는중) return 끝();
        방금끌었나 = Date.now();
        const 과녁 = document.querySelector(".놓일자리");
        const 앞인가 = 과녁 && 과녁.classList.contains("앞");
        끝();
        if (손가락 && Math.hypot(ㅁ.clientX - 시작.clientX, ㅁ.clientY - 시작.clientY) < 10) {
          if (window.단원메뉴열기) window.단원메뉴열기(항목.dataset.아이디, ㅁ.clientX, ㅁ.clientY + 12);
          return;
        }
        if (!과녁) return;
        await 놓으면(항목, 과녁, 앞인가, 형제들());
      };
      const 끝 = () => {
        clearTimeout(꾹);
        항목.classList.remove("끌리는중");
        document.body.classList.remove("순서끄는중");
        if (그림자) { 그림자.remove(); 그림자 = null; }
        document.querySelectorAll(".놓일자리").forEach(ㄱ => ㄱ.classList.remove("놓일자리", "앞", "뒤"));
        window.removeEventListener("pointermove", 움직임);
        window.removeEventListener("pointerup", 놓음);
        window.removeEventListener("pointercancel", 끝);
      };
      window.addEventListener("pointermove", 움직임, { passive: false });
      window.addEventListener("pointerup", 놓음);
      window.addEventListener("pointercancel", 끝);
    });
    항목.addEventListener("contextmenu", ㄴ => {
      if (!관리자인가()) return;
      ㄴ.preventDefault();
      if (document.body.classList.contains("순서끄는중")) ㄴ.stopPropagation();
    });
  }

  const 줄세우기 = (형제들, 끈것, 과녁, 앞인가) => {
    const 차례 = 형제들.map(ㄱ => ㄱ.dataset.아이디).filter(ㄱ => ㄱ !== 끈것.dataset.아이디);
    let 자리 = 차례.indexOf(과녁.dataset.아이디);
    if (자리 < 0) 자리 = 차례.length; else if (!앞인가) 자리++;
    차례.splice(자리, 0, 끈것.dataset.아이디);
    return 차례;
  };

  function 왼쪽(나무칸) {
    나무칸.querySelectorAll(".상자[data-아이디]").forEach(상자 => 끌기붙이기(상자, "세로", async (끈것, 과녁, 앞인가, 형제들) => {
      if (!과녁.closest("#나무칸")) return;
      const 차례 = 줄세우기(형제들, 끈것, 과녁, 앞인가);
      if (await 저장(null, 차례)) { 나무에반영(null, 차례); 다시그리기(); 말("과목 순서를 바꿨다"); }
    }));
  }

  function 위메뉴(칸) {
    const 부모 = 칸.dataset.부모 || "";
    칸.querySelectorAll(".메뉴칸[data-아이디]").forEach(단 => 끌기붙이기(단, "가로", async (끈것, 과녁, 앞인가, 형제들) => {
      if (부모 && 과녁.closest(".머리메뉴, .과목띠") && 과녁.dataset.아이디) {
        const 새부모 = 과녁.dataset.아이디;
        const 새과목 = 나무.찾기(새부모);
        if (!새과목 || 새과목.부모 || 새부모 === 부모) return;
        const 차례 = (새과목.마디.아래 || []).map(ㅁ => ㅁ.아이디).concat(끈것.dataset.아이디);
        if (await 저장(새부모, 차례)) { 나무에반영(새부모, 차례); 다시그리기(); 말("「" + 끈것.textContent + "」 을 「" + 새과목.마디.이름 + "」 으로 옮겼다"); }
        return;
      }
      if (과녁.closest("#나무칸")) {
        if (!부모) return;
        const 새부모 = 과녁.dataset.아이디;
        if (새부모 === 부모) return;
        const 새과목 = 나무.찾기(새부모);
        if (!새과목 || 새과목.부모) return;
        const 차례 = (새과목.마디.아래 || []).map(ㅁ => ㅁ.아이디).concat(끈것.dataset.아이디);
        if (await 저장(새부모, 차례)) {
          나무에반영(새부모, 차례);
          다시그리기();
          말("「" + 끈것.textContent + "」 을 「" + 새과목.마디.이름 + "」 으로 옮겼다");
        }
        return;
      }
      if (!과녁.closest(".머리메뉴, .과목띠, .교과띠")) return;
      const 차례 = 줄세우기(형제들, 끈것, 과녁, 앞인가);
      if (await 저장(부모 || null, 차례)) {
        나무에반영(부모 || null, 차례);
        다시그리기();
        말(부모 ? "세부 교과 순서를 바꿨다" : "과목 순서를 바꿨다");
      }
    }));
  }

  return { 왼쪽, 위메뉴 };
})();
window.순서손잡이 = 순서손잡이;

try {
  과목메뉴그리기();
  if (!트리층인가()) 순서손잡이.왼쪽(document.getElementById("나무칸"));
} catch (오류) {   }
