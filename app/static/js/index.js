// 단지안내 모달 관련
const mapBtn = document.querySelector(".map-btn");
const mapModal = document.getElementById("map-modal");
const mapCloseBtn = document.getElementById("closeMapModal");

mapBtn.addEventListener("click", () => {
  mapModal.style.display = "block";
});

mapCloseBtn.addEventListener("click", () => {
  mapModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === mapModal) {
    mapModal.style.display = "none";
  }
});

// 이벤트 소식 모달 관련
document.addEventListener("DOMContentLoaded", () => {
  const eventBtn = document.getElementById("eventBtn");
  const eventModal = document.getElementById("eventModal");
  const closeEventModalBtn = document.getElementById("closeEventModal");
  const eventList = document.getElementById("eventList");

  if (!eventBtn || !eventModal || !closeEventModalBtn || !eventList) {
    console.error("❌ 이벤트 모달 관련 요소를 찾을 수 없습니다.");
    return;
  }

  eventBtn.addEventListener("click", async () => {
    eventModal.style.display = "block";
    eventList.innerHTML = `
      <div style="
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 1.5rem;
        color: #fff;
        font-family: 'Pretendard Variable', sans-serif;
        width: 100%;
        text-align: center;
        background-color: transparent;
      ">
        로딩중...
      </div>
    `;

    try {
      const res = await fetch("/api/events");
      const events = await res.json();

      console.log("[DEBUG] 받아온 이벤트 데이터:", events);

      eventList.innerHTML = "";

      if (!Array.isArray(events) || events.length === 0) {
        eventList.textContent = "이벤트 소식이 없습니다.";
        return;
      }

      events.forEach((event) => {
        const div = document.createElement("div");
        div.innerHTML = `
          <img src="${event.image}" alt="${event.title}" style="width: 100%; height: auto; border-radius: 10px;" />
          <h3 style="color: #111;">${event.title}</h3>
          <p style="color: #777;">${event.description}</p>
          <hr/>
        `;
        const img = div.querySelector("img");
        img.addEventListener("click", () => {
          window.open(event.link, "_blank"); // 새 탭으로 링크 열기
        });

        document.getElementById("eventList").appendChild(div);
      });
    } catch (error) {
      console.error("[ERROR] 이벤트 불러오기 실패:", error);
      eventList.textContent = "이벤트 소식을 불러오는 데 실패했습니다.";
    }
  });

  closeEventModalBtn.addEventListener("click", () => {
    eventModal.style.display = "none";
  });

  // 모달 외부 클릭 시 닫기
  window.addEventListener("click", (e) => {
    if (e.target === eventModal) {
      eventModal.style.display = "none";
    }
  });
});
