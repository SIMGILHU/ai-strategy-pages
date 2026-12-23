const Q = [
  ["오팀장", "안내 화면을 이번 주에 공개할지 정해 주세요", "업무 카드 · 1시간 전쯤"],
  ["작업자 B", "시험 업무 B 결과를 봐 주세요", "결과 확인 · 6분 전"],
  ["작업자 E", "「새 폴더에 쓸 권한 요청」을 확인해 주세요", "확인 요청 · 2분 전"],
  ["오비서", "시험 발표를 금요일로 미뤄도 될까요?", "질문 · 12분 전"],
];
const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s), B = document.body;
const P = new URLSearchParams(location.search);
$("#rows").innerHTML = Q.map((q, i) => `<li><button data-i="${i}"><i>${i + 1}</i><b>${q[1].replace(/「.+?」\S*/, "<q>$&</q>")}</b><span><em>${q[0]}</em>${q[2]}</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></li>`).join("");
function who(i) {
  B.dataset.who = i;
  $("#no").textContent = i + 1; $("#nm").textContent = Q[i][0]; $("#mt").textContent = Q[i][2];
  $("#ln").innerHTML = Q[i][1].replace(/「.+?」\S*/, "<q>$&</q>");
  $("#nx").textContent = `다음은 ${Q[(i + 1) % 4][0]}`;
  $$(".pin").forEach((p) => { const n = +p.dataset.p, on = n === i; p.classList.toggle("on", on); p.innerHTML = `<b><i>${n + 1}</i>${on ? `<span>${Q[n][0]}</span>` : ""}</b>`; p.setAttribute("aria-label", `${n + 1}번 ${Q[n][0]}`); });
  $$("#rows button").forEach((b) => b.toggleAttribute("aria-current", +b.dataset.i === i));
}
function go(s) {
  if (s === "home" && B.dataset.screen === "home" && innerWidth < 700) s = "all";
  B.dataset.screen = s;
  $$(".dock button").forEach((b) => b.toggleAttribute("aria-current", b.dataset.tab === ({ all: "home", form: "work" }[s] || s)));
  const now = s === "form" ? 1 : 2;
  $("#posts").innerHTML = [[1010, 1364, "접수 3건"], [902, 1088, "기준서"], [904, 960, "제작"], [908, 812, "검수"], [912, 664, "결재"], [900, 424, "보고"]].map((a, i) => `<a class="${i % 5 ? "" : "in"}" style="--px:${a[0]};--py:${a[1]}"${i === now ? ' aria-current="page"' : ""}><b>${a[2]}</b></a>`).join("");
  $$(".paper").forEach((x) => (x.scrollTop = 0));
  try { history.replaceState(null, "", `?screen=${s}&who=${B.dataset.who}`); } catch {}
}
const want = P.get("screen");
who(+(P.get("who") || 0) % 4); B.dataset.screen = ""; go(["home", "decide", "work", "all", "form"].includes(want) ? want : "home");
document.addEventListener("click", (e) => {
  const p = e.target.closest(".pin"), r = e.target.closest("#rows button"), g = e.target.closest("[data-go]");
  if (p) { who(+p.dataset.p); return; }
  if (r) { who(+r.dataset.i); if (B.dataset.screen !== "home") go("home"); return; }
  if (e.target.closest("#nx")) return who((+B.dataset.who + 1) % 4);
  if (g) { if (g.dataset.w) who(+g.dataset.w); else if (B.dataset.screen === "all") who(0); go(g.dataset.go); }
});
$("#rows").addEventListener("pointerover", (e) => { const r = e.target.closest("button"); if (r && matchMedia("(hover:hover)").matches) who(+r.dataset.i); });
requestAnimationFrame(() => requestAnimationFrame(() => B.classList.add("ready")));
