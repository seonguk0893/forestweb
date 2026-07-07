// 버튼 클릭 시 선택 상태 적용
document.querySelectorAll(".option-group").forEach((group) => {
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    group
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
  });
});

document.getElementById("survey-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const family = document.querySelector("#family-group .selected")?.dataset
    .value;
  const purpose = document.querySelector("#purpose-group .selected")?.dataset
    .value;

  if (!(family && purpose)) {
    alert("모든 항목을 선택해주세요.");
    return;
  }

  const overlay = document.getElementById("loading-overlay");
  overlay.style.display = "flex";

  // 0.5초 정도 딜레이 후 페이지 이동
  setTimeout(() => {
    location.href = `content?family=${family}&purpose=${purpose}`;
  }, 5000);
});
