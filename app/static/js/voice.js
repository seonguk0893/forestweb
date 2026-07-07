document.getElementById("end-button").addEventListener("click", () => {
  const overlay = document.createElement("div");
  overlay.classList.add("dim-overlay");
  document.body.appendChild(overlay);

  const popup = document.createElement("div");
  popup.classList.add("exit-popup");
  popup.textContent = "체험을 종료합니다.";
  document.body.appendChild(popup);

  setTimeout(() => {
    popup.remove();
    overlay.remove();
    window.location.href = "/";
  }, 3000); // 5초 후 이동
});

const OLLAMA_API_URL = "/send_message";

document.addEventListener("DOMContentLoaded", function () {
  const voiceButton = document.getElementById("voice-input");

  voiceButton.addEventListener("click", startVoiceRecognition);
});

// 음성 인식 함수
const recognition = new (window.SpeechRecognition ||
  window.webkitSpeechRecognition)();
recognition.lang = "ko-KR";

recognition.onresult = function (event) {
  const transcript = event.results[0][0].transcript;
  console.log("음성 인식 결과:", transcript);
  sendMessage(transcript);
};

recognition.onerror = function (event) {
  console.error("음성 인식 오류:", event.error);
};

function startVoiceRecognition() {
  const voiceButton = document.getElementById("voice-input");

  // 음성 인식 시작 시 버튼에 active 클래스 추가
  voiceButton.classList.add("active");

  recognition.start(); // 음성 인식 시작
}

recognition.onend = function () {
  const voiceButton = document.getElementById("voice-input");

  // 음성 인식 종료 시 버튼에서 active 클래스 제거
  voiceButton.classList.remove("active");
};

function sendMessage(userInput) {
  if (!userInput) return;

  // "대답 생성 중..." 메시지 표시
  const loadingMessage = document.getElementById("loading-message");
  loadingMessage.innerHTML =
    '<span id="loading"></span> <div id="load">대답을 생성중입니다.</div>';
  loadingMessage.style.display = "block";

  fetch(OLLAMA_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: userInput }),
  })
    .then((response) => response.json())
    .then((data) => {
      const botReply =
        data.response || "⚠️ 오류 발생: 모델이 응답하지 않습니다.";

      let cleanText = botReply
        .replace(/<br>/g, "\n")
        .replace(/<\/?a[^>]*>/g, "");

      let lines = cleanText
        .split("\n")
        .filter((line) => line.trim() !== "" && !line.includes("🔗"));

      let finalText = lines.join(". ");

      finalText = finalText
        .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
        .trim();

      console.log("챗봇 응답:", finalText);

      speakText(finalText);

      // "대답 생성 중..." 메시지 숨기기
      setTimeout(() => {
        loadingMessage.style.display = "none";
      }, 500);
    })
    .catch((error) => {
      loadingMessage.textContent = "⚠️ 오류 발생: " + error;
    });
}

function speakText(text) {
  if (!window.speechSynthesis) {
    console.error("TTS 기능이 지원되지 않는 브라우저입니다.");
    return;
  }

  // 한국어 음성 찾기
  const voices = window.speechSynthesis.getVoices();
  const koreanVoice = voices.find((voice) => voice.lang === "ko-KR");

  text = text.replace(/([-]?\d+)\.(\d+)/g, "$1 점 $2");

  // 문장 단위로 나누기 (마침표, 느낌표, 물음표 기준)
  // 특수기호는 음성에서 제외
  const sentences = text
    .split(/([.!?])/)
    .filter((s) => s.trim().length > 0 && !/[.!?]/.test(s));

  // 기존 음성 멈추기
  window.speechSynthesis.cancel();

  sentences.forEach((sentence, index) => {
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = "ko-KR";
    utterance.rate = 1.1;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;

    if (koreanVoice) {
      utterance.voice = koreanVoice;
    }

    // 문장 간 자연스러운 텀 주기
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, index * (800 + Math.random() * 400));
  });
}
