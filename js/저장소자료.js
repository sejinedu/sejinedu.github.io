
window.저장소가원본 = false;
window.저장소창구 = { 주소: "https://burwsvkcaiqfiymdptex.supabase.co/rest/v1/", 공개열쇠: "" };
window.저장소준비 = (async () => {
  const 주소 = window.저장소창구.주소;
  const 공개열쇠 = "sb_publishable_Yxaq9Rbth3NUmcREMwlbSg_qaXpoLVy";
  window.저장소창구.공개열쇠 = 공개열쇠;
  const 받기 = async 길 => {
    const ㄷ = await fetch(주소 + 길, { headers: { apikey: 공개열쇠 }, cache: "no-store" });
    if (!ㄷ.ok) throw new Error(길.split("?")[0] + " → " + ㄷ.status);
    return ㄷ.json();
  };
  const 시작 = Date.now();
  try {
    const 글칸 = "id,unit_id,title,body,youtube_id,created_at,author_id,author_name";
    const [단원들, 글들] = await Promise.all([
      받기("site_units?select=id,parent_id,name,sort&order=sort.asc,created_at.asc"),
      받기("site_posts_view?select=" + 글칸 + ",is_private,locked&order=created_at.asc")
        .catch(() => 받기("site_posts_view?select=" + 글칸 + "&order=created_at.asc"))
    ]);
    if (!Array.isArray(단원들) || !단원들.length) throw new Error("단원이 비어 왔다");
    if (Date.now() - 시작 > 3800) throw new Error("너무 늦게 왔다");

    const 마디들 = new Map(단원들.map(ㄷ => [ㄷ.id, { 아이디: ㄷ.id, 이름: ㄷ.name }]));
    const 뿌리 = [];
    단원들.forEach(ㄷ => {
      const 나 = 마디들.get(ㄷ.id);
      const 위 = ㄷ.parent_id && 마디들.get(ㄷ.parent_id);
      if (위) (위.아래 = 위.아래 || []).push(나);
      else 뿌리.push(나);
    });

    window.첫단원나무 = 뿌리;
    window.붙인영상묶음 = {
      시각: Date.now(),
      목록: 글들.map(ㄱ => ({
        고유: ㄱ.id,
        단원아이디: ㄱ.unit_id || "",
        강사: ㄱ.author_name || "",
        제목: ㄱ.title || "",
        아이디: ㄱ.youtube_id || "",
        본문: ㄱ.body || "",
        글쓴이: ㄱ.author_id,
        올린때: ㄱ.created_at,
        비공개: !!ㄱ.is_private,
        잠김: !!ㄱ.locked
      }))
    };
    window.저장소가원본 = true;

    const 글자리 = "site_posts_view?select=" + 글칸 + ",is_private,locked&order=created_at.asc";
    const 줄로 = ㄱ => ({
      고유: ㄱ.id, 단원아이디: ㄱ.unit_id || "", 강사: ㄱ.author_name || "", 제목: ㄱ.title || "",
      아이디: ㄱ.youtube_id || "", 본문: ㄱ.body || "", 글쓴이: ㄱ.author_id, 올린때: ㄱ.created_at,
      비공개: !!ㄱ.is_private, 잠김: !!ㄱ.locked
    });
    let 받는중 = false;
    window.저장소새로받기 = async () => {
      if (받는중 || !window.저장소가원본 || !Array.isArray(window.동영상목록)) return;
      받는중 = true;
      try {
        const 새것 = window.회원 && 회원.상태().들어왔나
          ? await 회원.부르기("/rest/v1/" + 글자리)
          : await 받기(글자리);
        if (!Array.isArray(새것)) return;
        const 목록 = window.동영상목록;
        if (!새것.length && 목록.length) return;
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
          ["제목", "단원아이디", "강사", "비공개", "잠김", "아이디", "본문"].forEach(칸 => {
            if (비번으로열었다 && (칸 === "잠김" || 칸 === "아이디" || 칸 === "본문")) return;
            if (ㅇ[칸] !== 새[칸]) { ㅇ[칸] = 새[칸]; 바뀜 = true; }
          });
          if (새.잠김 && !비번으로열었다) delete ㅇ.열린댓글;
        });
        if (바뀜) { try { 격자그리기(); } catch (오류) {} }
      } catch (오류) {   }
      finally { 받는중 = false; }
    };
    setInterval(() => { if (!document.hidden) window.저장소새로받기(); }, 20000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) window.저장소새로받기(); });
    window.addEventListener("focus", () => window.저장소새로받기());
    window.addEventListener("pageshow", ㄴ => { if (ㄴ.persisted) window.저장소새로받기(); });
    fetch(주소 + "rpc/site_comment_counts", { method: "POST", headers: { apikey: 공개열쇠, "Content-Type": "application/json" }, body: "{}", cache: "no-store" })
      .then(ㄷ => { if (!ㄷ.ok) throw new Error(ㄷ.status); return ㄷ.json(); })
      .then(줄들 => (줄들 || []).map(ㄱ => ({ post_id: ㄱ.post_id, n: Number(ㄱ.n) || 0 })))
      .catch(() => 받기("site_comments_view?select=post_id").then(줄들 => (줄들 || []).map(ㄱ => ({ post_id: ㄱ.post_id, n: 1 }))))
      .then(줄들 => {
      const 셈 = {};
      (줄들 || []).forEach(ㄱ => { 셈[ㄱ.post_id] = (셈[ㄱ.post_id] || 0) + ㄱ.n; });
      window.댓글수 = 셈;
      try { if (typeof 격자그리기 === "function" && document.querySelector(".글표")) 격자그리기(); } catch (오류) {}
    }).catch(() => {});
  } catch (오류) {
    console.warn("저장소를 못 불러 옛 파일로 뜬다 —", 오류.message);
    const 옛 = window.첫단원나무 || [];
    if (옛.length && !String(옛[0].아이디 || "").startsWith("과목묶음:"))
      window.첫단원나무 = [{ 아이디: "과목묶음:고등 과학", 이름: "고등 과학", 아래: 옛 }];
  }
})();
