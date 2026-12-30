
const 수식 = (() => {

  let 준비됨 = false;
  let 부르는중 = null;

  function 파일하나(만들기, 넣을것) {
    return new Promise(풀기 => {
      const ㅇ = 만들기();
      ㅇ.onload = () => 풀기(true);
      ㅇ.onerror = () => 풀기(false);
      넣을것(ㅇ);
    });
  }

  function 부르기() {
    if (준비됨) return Promise.resolve(true);
    if (부르는중) return 부르는중;
    부르는중 = (async () => {
      const 판 = "1";
      await 파일하나(() => {
        const ㄹ = document.createElement("link");
        ㄹ.rel = "stylesheet";
        ㄹ.href = "자산/수식/katex.min.css?v=" + 판;
        return ㄹ;
      }, ㅇ => document.head.appendChild(ㅇ));
      const 됐나 = await 파일하나(() => {
        const ㅅ = document.createElement("script");
        ㅅ.src = "자산/수식/katex.min.js?v=" + 판;
        return ㅅ;
      }, ㅇ => document.head.appendChild(ㅇ));
      준비됨 = 됐나 && typeof window.katex !== "undefined";
      if (!준비됨) 부르는중 = null;
      return 준비됨;
    })();
    return 부르는중;
  }


  const 아래숫자 = "₀₁₂₃₄₅₆₇₈₉";

  const 낱개 = [
    ["½", "\\tfrac12"], ["⅓", "\\tfrac13"], ["¼", "\\tfrac14"], ["¾", "\\tfrac34"],
    ["²", "^2"], ["³", "^3"], ["⁴", "^4"], ["⁺", "^+"], ["⁻", "^-"],
    ["₀", "_0"], ["₁", "_1"], ["₂", "_2"], ["₃", "_3"], ["₄", "_4"],
    ["₅", "_5"], ["₆", "_6"], ["₇", "_7"], ["₈", "_8"], ["₉", "_9"],
    ["×", "\\times "], ["÷", "\\div "], ["−", "-"], ["·", "\\cdot "],
    ["∫", "\\int "], ["∑", "\\sum "], ["Σ", "\\sum "],
    ["Δ", "\\Delta "], ["θ", "\\theta "], ["π", "\\pi "], ["ω", "\\omega "],
    ["λ", "\\lambda "], ["μ", "\\mu "], ["α", "\\alpha "], ["β", "\\beta "],
    ["γ", "\\gamma "], ["ρ", "\\rho "], ["℃", "^{\\circ}\\mathrm{C}"], ["°", "^{\\circ}"],
    ["≈", "\\approx "], ["≠", "\\neq "], ["≤", "\\leq "], ["≥", "\\geq "], ["∞", "\\infty "]
  ];

  function 화학식인가(조각) {
    const ㄱ = 조각.trim();
    if (!/^[A-Z]/.test(ㄱ)) return false;
    if (/[+\-−×÷=^/·]/.test(ㄱ)) return false;
    return /^[A-Za-z()₀-₉]+$/.test(ㄱ) && /[₀-₉]/.test(ㄱ);
  }

  function 아래첨자풀기(글) {
    return 글.replace(/[₀-₉]+/g, ㅁ =>
      "_{" + ㅁ.split("").map(ㄱ => 아래숫자.indexOf(ㄱ)).join("") + "}");
  }

  function 라텍스로(조각) {
    if (화학식인가(조각)) {
      return 아래첨자풀기(조각.trim().replace(/([A-Za-z()]+)/g, "\\mathrm{$1}"));
    }

    let ㄱ = 조각;

    ㄱ = ㄱ.replace(/[A-Z](?:[A-Za-z()]+[₀-₉]+[A-Za-z()₀-₉]*|[₀-₉]+[A-Za-z()][A-Za-z()₀-₉]*)/g,
      ㅁ => 아래첨자풀기(ㅁ.replace(/([A-Za-z()]+)/g, "\\mathrm{$1}")));

    const 위숫자표 = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5",
                       "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-" };
    ㄱ = ㄱ.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]{2,}/g,
      ㅁ => "^{" + ㅁ.split("").map(ㄷ => 위숫자표[ㄷ]).join("") + "}");
    ㄱ = ㄱ.replace(/[₀-₉]{2,}/g,
      ㅁ => "_{" + ㅁ.split("").map(ㄷ => 아래숫자.indexOf(ㄷ)).join("") + "}");

    ㄱ = ㄱ.replace(/_([A-Za-z])([₀-₉]+)/g,
      (통째, 글, 숫자) => "_{" + 글 + 숫자.split("").map(ㄷ => 아래숫자.indexOf(ㄷ)).join("") + "}");

    ㄱ = ㄱ.replace(/([A-Za-z](?:_\{[^{}]*\}|_[A-Za-z0-9])?)⃗/g, "\\vec{$1}");

    const 숨김빗금 = "";
    ㄱ = ㄱ.replace(/√\s*\(([^()]+)\)/g, "\\sqrt{$1}");
    ㄱ = ㄱ.replace(/(\d*)\s*(k?m)\/(sec|s|h)([²³])?/g,
      (통째, 수, 길이, 시간, 제곱) =>
        (수 || "") + "\\mathrm{" + 길이 + 숨김빗금 + 시간 + "}" +
        (제곱 === "²" ? "^2" : (제곱 === "³" ? "^3" : "")));

    ㄱ = ㄱ.replace(/\(([^\s/(),.=+\-−×÷]+)\/([^\s/(),.=+\-−×÷]+)\)/g, "(\\frac{$1}{$2})");
    ㄱ = ㄱ.replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, "\\frac{$1}{$2}");
    ㄱ = ㄱ.replace(/\(([^()]+)\)\s*\/\s*([^\s/{},.=+-]+)/g, "\\frac{$1}{$2}");
    ㄱ = ㄱ.replace(/([^\s/{},.=+-]+)\s*\/\s*\(([^()]+)\)/g, "\\frac{$1}{$2}");
    ㄱ = ㄱ.replace(/((?:\d+\.\d+|[^\s/{},.=+\-−×÷])+)\/((?:\d+\.\d+|[^\s/{},.=+\-−×÷])+)/g, "\\frac{$1}{$2}");
    ㄱ = ㄱ.split(숨김빗금).join("/");

    ㄱ = ㄱ.replace(/(sin|cos|tan)(?![a-z])/g, "\\$1 ");
    ㄱ = ㄱ.replace(/\b(log|ln|exp)\b/g, "\\$1 ");

    ㄱ = ㄱ.replace(/√\s*([A-Za-z0-9₀-₉]+)/g, "\\sqrt{$1}");
    ㄱ = ㄱ.split("√").join("\\sqrt ");

    낱개.forEach(([ㅁ, ㄴ]) => { ㄱ = ㄱ.split(ㅁ).join(ㄴ); });
    return ㄱ;
  }


  const 수식글자 = /[₀-₉⁰-⁹²³½⅓¼¾×÷−√∫∑ΣΔθπωλμαβγρ°℃≈≠≤≥∞⃗\/=_]/;

  const 짧은수식 = /^(?:\d{1,3}(?:as|gh|at|gt|kx|ma|mv)|mg|ma|at|gt|kx|as|mv|gh|rF|Ft|Fs)$/;

  function 수식인가(토막) {
    if (!토막) return false;
    const ㄱ = 토막.trim();
    if (!ㄱ) return false;
    if (ㄱ.length === 1) return /^[A-Za-zθπωλμαβγρΔΣ∞]$/.test(ㄱ);
    return 짧은수식.test(ㄱ) || 수식글자.test(ㄱ);
  }
  const 덩어리 = /[A-Za-z0-9₀-₉⁰-⁹²³½⅓¼¾×÷−+\-/√∫∑ΣΔθπωλμαβγρ°℃≈≠≤≥∞⃗().,^_= ]{1,}/g;

  function 나누기(글) {
    const 조각들 = [];
    let 끝난데 = 0;
    let ㅁ;
    덩어리.lastIndex = 0;
    while ((ㅁ = 덩어리.exec(글)) !== null) {
      let 몸통 = ㅁ[0];
      const 앞군더더기 = 몸통.match(/^[\s,.]*/)[0];
      const 뒤군더더기 = 몸통.match(/[\s,.]*$/)[0];
      const 시작 = ㅁ.index + 앞군더더기.length;
      몸통 = 몸통.slice(앞군더더기.length, 몸통.length - 뒤군더더기.length);
      const 홑변수 = 수식인가(몸통) && !수식글자.test(몸통);
      if (!몸통 || (!홑변수 && !수식글자.test(몸통))) continue;
      if (시작 > 끝난데) 조각들.push({ 글: true, 값: 글.slice(끝난데, 시작) });
      몸통.split(/(\.\s+)/).forEach(조각 => {
        if (!조각) return;
        if (/^\.\s+$/.test(조각)) 조각들.push({ 글: true, 값: 조각 });
        else if (수식인가(조각)) 조각들.push({ 글: false, 값: 조각 });
        else 조각들.push({ 글: true, 값: 조각 });
      });
      끝난데 = 시작 + 몸통.length;
    }
    if (끝난데 < 글.length) 조각들.push({ 글: true, 값: 글.slice(끝난데) });
    return 조각들;
  }

  function 안전하게(글) {
    return 글.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  return {

    부르기,
    준비됐나() { return 준비됨; },
    라텍스로,

    그리기(글) {
      if (!준비됨 || !window.katex) return 안전하게(글);
      let 됨 = "";
      나누기(글).forEach(조각 => {
        if (조각.글) { 됨 += 안전하게(조각.값); return; }
        try {
          됨 += window.katex.renderToString(라텍스로(조각.값), {
            throwOnError: true, displayMode: false, output: "html"
          });
        } catch (오류) {
          됨 += 안전하게(조각.값);
        }
      });
      return 됨;
    }
  };
})();
