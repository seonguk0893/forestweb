document.getElementById("start-button").addEventListener("click", () => {
  document.getElementById("start-overlay").style.display = "none";
  document.getElementById("home-button").classList.remove("hidden");
  document.getElementById("game-title").classList.remove("hidden");
  document.getElementById("game-container").classList.remove("hidden");
  document.getElementById("timer-bar-container").classList.remove("hidden");

  // 퍼즐 이미지 로딩과 타이머 시작
  imgLeft.src = "static/images/resom1.png";
  imgRight.src = "static/images/resom1-1.png";

  startTimer();
});

let timerInterval;
let timerDuration = 60;
let timerRemaining = timerDuration;

function startTimer() {
  const bar = document.getElementById("timer-bar");
  const container = document.getElementById("timer-bar-container");
  container.classList.remove("hidden");
  timerRemaining = timerDuration;

  bar.style.width = "100%";

  clearInterval(timerInterval); // 기존 타이머 제거

  timerInterval = setInterval(() => {
    timerRemaining--;
    const percentage = (timerRemaining / timerDuration) * 100;
    bar.style.width = `${Math.max(0, percentage)}%`;

    // 색상 점점 빨개지게
    const red = 244 + (214 - 244) * (1 - timerRemaining / timerDuration); // 244 → 214
    const green = 162 + (40 - 162) * (1 - timerRemaining / timerDuration); // 162 → 40
    const blue = 97 + (40 - 97) * (1 - timerRemaining / timerDuration); // 97 → 40

    bar.style.backgroundColor = `rgb(${Math.round(red)}, ${Math.round(
      green
    )}, ${Math.round(blue)})`;

    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      bar.style.width = "0%";
      if (level === 3) {
        showPopup("🎉 모든 레벨이 끝났어요! 수고했어요!", false);
      } else {
        showPopup("⏰ 아쉽지만 시간이 다 지났어요. 다음 레벨로 넘어갈게요!");
      }
    }
  }, 1000);
}

const leftCanvas = document.getElementById("leftImage");
const rightCanvas = document.getElementById("rightImage");
const ctxLeft = leftCanvas.getContext("2d");
const ctxRight = rightCanvas.getContext("2d");
const message = document.getElementById("message");

let imgLeft = new Image();
let imgRight = new Image();
let level = 1;

let differences = [
  { x: 80, y: 45 },
  { x: 100, y: 275 },
  { x: 250, y: 170 },
  { x: 400, y: 45 },
  { x: 440, y: 325 },
];

const found = [];
const RADIUS = 25;

imgLeft.src = "static/images/resom1.png";
imgRight.src = "static/images/resom1-1.png";

imgLeft.onload = () => drawScaledImage(ctxLeft, imgLeft);
imgRight.onload = () => drawScaledImage(ctxRight, imgRight);

function drawScaledImage(ctx, img) {
  const canvas = ctx.canvas;
  const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
  const newWidth = img.width * scale;
  const newHeight = img.height * scale;
  const offsetX = (canvas.width - newWidth) / 2;
  const offsetY = (canvas.height - newHeight) / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
}

// 공통 클릭 이벤트 처리
function handleClick(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  let isCorrect = false; // 맞췄는지 여부

  for (let i = 0; i < differences.length; i++) {
    const diff = differences[i];
    const distance = Math.hypot(diff.x - clickX, diff.y - clickY);
    if (distance < RADIUS && !found.includes(i)) {
      found.push(i);
      markCircle(diff.x, diff.y);
      isCorrect = true; // 정답 처리
      if (found.length === differences.length) {
        if (found.length === differences.length) {
          clearInterval(timerInterval);
          if (level < 3) {
            showPopup("🎉 모두 맞췄어요! 다음 레벨로 넘어갈게요!");
          } else {
            showPopup("🎉 모든 레벨이 끝났어요! 수고했어요!", false); // 마지막 레벨 메시지
          }
        }
      }
      break; // 정답 찾았으면 루프 종료
    }
  }

  if (!isCorrect) {
    message.textContent = "틀렸어요! 다시 시도해보세요.";
  } else {
    message.textContent = "정답이에요!"; // 정답일 땐 메시지 제거
  }
}

function showPopup(messageText, goNext = true) {
  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popup-message");
  popupMessage.innerHTML = messageText;
  popup.classList.remove("hidden");

  setTimeout(() => {
    popup.classList.add("hidden");
    if (goNext) {
      nextLevel();
    }
  }, 3000);
}

leftCanvas.addEventListener("click", (e) => handleClick(e, leftCanvas));
rightCanvas.addEventListener("click", (e) => handleClick(e, rightCanvas));

function markCircle(x, y) {
  [ctxLeft, ctxRight].forEach((ctx) => {
    ctx.beginPath();
    ctx.strokeStyle = "red";
    ctx.lineWidth = 3;
    ctx.arc(x, y, RADIUS, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function nextLevel() {
  level++;

  if (level === 2) {
    imgLeft.src = "static/images/resom2.png";
    imgRight.src = "static/images/resom2-1.png";

    differences = [
      { x: 65, y: 65 },
      { x: 209, y: 409 },
      { x: 260, y: 140 },
      { x: 421, y: 241 },
      { x: 451, y: 382 },
    ];
  } else if (level === 3) {
    imgLeft.src = "static/images/resom3.png";
    imgRight.src = "static/images/resom3-1.png";

    differences = [
      { x: 114, y: 463 },
      { x: 217, y: 46 },
      { x: 318, y: 221 },
      { x: 417, y: 385 },
      { x: 458, y: 122 },
    ];
  } else {
    showPopup("🎉 모든 레벨이 끝났어요! 수고했어요!");
    return;
  }

  found.length = 0;
  message.textContent = "";

  imgLeft.onload = () => drawScaledImage(ctxLeft, imgLeft);
  imgRight.onload = () => drawScaledImage(ctxRight, imgRight);

  if (level <= 3) {
    startTimer();
  }
}
