document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  const userFamily = params.get("family");
  const userPurpose = params.get("purpose");

  const greetingEl = document.getElementById("greeting");
  const userInfoTextEl = document.getElementById("user-info-text");
  const listContainer = document.getElementById("recommendation-list");

  if (!(userFamily && userPurpose)) {
    alert("사용자 정보가 부족합니다. 설문을 다시 진행해주세요.");
    location.href = "/survey";
    return;
  }

  greetingEl.textContent = `고객님을 위한 맞춤 리조트 시설 추천입니다!`;
  userInfoTextEl.textContent = `가족구성: ${userFamily} / 방문목적: ${userPurpose}`;

  const imageMap = {
    // spa
    "브이탑 스파": "static/images/items/vtop_spa.jpg",
    바데풀: "static/images/items/bade_pool.jpg",
    짐풀: "static/images/items/gym_pool.jpg",
    물에너지스파: "static/images/items/water_energy_spa.jpg",
    인피니티풀: "static/images/items/infinity_pool.jpg",
    프라이빗스톤스파: "static/images/items/private_stone_spa.jpg",
    아쿠아플레이: "static/images/items/aqua_play.jpg",
    테마스파: "static/images/items/theme_spa.jpg",
    이벤트스파: "static/images/items/event_spa.jpg",
    아쿠아바: "static/images/items/aquabar.jpg",
    버거스테이션: "static/images/items/burger_station.jpg",
    "인피니티 카바나": "static/images/items/infinity_cabana.jpg",
    "푸드 오클락": "static/images/items/food_oclock.jpg",

    // onmidang
    "온담(불가마)": "static/images/items/ondam.jpg",
    "향담(편백사우나)": "static/images/items/hyangdam.jpg",
    "금담(소금방)": "static/images/items/geumdam.jpg",
    "물뜰(야외 풋스파)": "static/images/items/mulddeul.png",
    "밀담(도서관)": "static/images/items/mildam.jpg",
    "사색(실내 휴식공간)": "static/images/items/sasaek.jpg",
    "미담(실내 다이닝)": "static/images/items/midam.jpg",

    // food
    "카페 도카롱": "static/images/items/dokarong.jpg",
    솔티맥주: "static/images/items/soltybeer.jpg",
    "더그릴 720": "static/images/items/thegrill720.jpg",
    BBQ치킨: "static/images/items/bbqchicken.jpg",
    모요우: "static/images/items/moyou.jpg",
    "선데이브리즈 브런치": "static/images/items/sundaybreeze.jpg",
    "분식 부산어묵": "static/images/items/busanodeng.jpg",
    별채: "static/images/items/byeolchae.jpg",
    "CABIN CAFE 별똥카페": "static/images/items/byeolddongcafe.jpg",
    "프라이빗 다이닝": "static/images/items/deusion.jpg",
    들밥애: "static/images/items/deulbapae.jpg",
    도카롱: "static/images/items/dokarong.jpg",
    "'드시옹' 룸 서비스": "static/images/items/deusion.jpg",
    몬도키친: "static/images/items/mondokitchen.jpg",
    마묵라운지: "static/images/items/mamooklounge.jpg",
    "브이탑 가든 BBQ": "static/images/items/vtopbbq.jpg",

    // culture
    "추억사진관 단락": "static/images/items/danrak.jpg",
    "다락방(멀티방)": "static/images/items/darakbang.jpg",
    "Oh! ROCK 오락": "static/images/items/ohrock.jpg",
    "The Stage 노래방": "static/images/items/thestage.png",
    고마워토토: "static/images/items/toto.jpg",
    "키즈카페 '리틀마운틴'": "static/images/items/littlemountain.jpg",

    // rest
    무유공간: "static/images/items/free_space.jpg",

    // trekking
    "트레킹 코스": "static/images/items/trekkingcourse.png",
  };

  const resortMap = {
    spa: [
      "바데풀",
      "짐풀",
      "물에너지스파",
      "아쿠아플레이",
      "인피니티풀",
      "프라이빗스톤스파",
      "테마스파",
      "이벤트스파",
      "아쿠아바",
      "버거스테이션",
      "인피니티 카바나",
      "아쿠아바",
      "푸드 오클락",
      "브이탑 스파",
    ],
    onmidang: [
      "온담(불가마)",
      "향담(편백사우나)",
      "금담(소금방)",
      "물뜰(야외 풋스파)",
      "밀담(도서관)",
      "사색(실내 휴식공간)",
      "미담(실내 다이닝)",
      "사색(실내 휴식공간)",
    ],
    food: [
      "카페 도카롱",
      "솔티맥주",
      "더그릴 720",
      "BBQ치킨",
      "모요우",
      "선데이브리즈 브런치",
      "분식 부산어묵",
      "별채",
      "CABIN CAFE 별똥카페",
      "프라이빗 다이닝",
      "들밥애",
      "도카롱",
      "'드시옹' 룸 서비스",
      "몬도키친",
      "마묵라운지",
      "브이탑 가든 BBQ",
    ],
    culture: [
      "고마워토토",
      "추억사진관 단락",
      "다락방(멀티방)",
      "Oh! ROCK 오락",
      "The Stage 노래방",
      "키즈카페 '리틀마운틴'",
    ],
    rest: ["무유공간"],
    trekking: ["트레킹 코스"],
  };

  let candidateItems = [];

  if (userPurpose === "식도락") {
    candidateItems = resortMap.food;
  } else if (userPurpose === "액티비티") {
    candidateItems = [
      ...resortMap.culture,
      ...resortMap.rest,
      ...resortMap.trekking,
    ];
  } else if (userPurpose === "휴양") {
    candidateItems = [...resortMap.spa, ...resortMap.onmidang];
  } else if (userPurpose === "기념일") {
    candidateItems = [
      ...resortMap.spa,
      ...resortMap.onmidang,
      ...resortMap.food,
      ...resortMap.rest,
    ];
  }

  // 중복 제거
  candidateItems = [...new Set(candidateItems)];

  // 후보에서 5개 랜덤 선택
  for (let i = candidateItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidateItems[i], candidateItems[j]] = [
      candidateItems[j],
      candidateItems[i],
    ];
  }
  const topRecommendations = candidateItems.slice(0, 5);

  listContainer.innerHTML = topRecommendations
    .map((item) => {
      const imgSrc = imageMap[item] || "images/default.jpg";
      return `
        <li class="recommend-item">
          <img src="${imgSrc}" alt="${item}" class="recommend-img" />
          <span>${item}</span>
        </li>
      `;
    })
    .join("");

  const labels = document.querySelectorAll(".recommend-item span");
  labels.forEach((label) => {
    if (label.textContent.trim().length > 11) {
      label.style.fontSize = "18px";
    }
  });
});

const detailBtn = document.getElementById("detail-btn");
detailBtn.addEventListener("click", () => {
  window.location.href = "/resom";
});
