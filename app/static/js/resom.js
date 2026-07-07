const contentData = {
  vtop_spa: {
    title: "브이탑 스파",
    image: "static/images/items/vtop_spa.png",
  },
  spa: {
    title: "해브나인",
    subButtons: [
      { id: "spaFacility", label: "스파시설" },
      { id: "convenienceFacility", label: "편의시설" },
    ],
    subContents: {
      spaFacility: {
        title: "스파시설",
        detail: [
          {
            name: "실내스파",
            desc: "편안한 온도와 아늑한 분위기의 실내스파 공간.",
            zones: [
              {
                zoneName: "힐링스파존",
                items: [
                  {
                    name: "바데풀",
                    desc: "인체 경락 부위에 따라 다양한 수압마사지를 즐길 수 있습니다",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/bade_pool.jpg",
                    location: "포레스트클럽 B2",
                  },
                  {
                    name: "짐풀",
                    desc: "시원하게 떨어지는 폭포를 보며 수중운동을 즐길 수 있습니다",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/gym_pool.jpg",
                    location: "포레스트클럽 B2",
                  },
                  {
                    name: "물에너지스파",
                    desc: "물에너지를 열로 바꾸는 '물가마'를 이용한 스파",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/water_energy_spa.jpg",
                    location: "포레스트클럽 B3",
                  },
                ],
              },
              {
                zoneName: "아쿠아플레이존",
                items: [
                  {
                    name: "아쿠아플레이",
                    desc: "보호자와 아이들이 함께 즐길 수 있는 놀이풀",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/aqua_play.jpg",
                    location: "포레스트클럽 B2",
                  },
                ],
              },
            ],
          },
          {
            name: "야외스파",
            zones: [
              {
                zoneName: "인피니티스파존",
                items: [
                  {
                    name: "인피니티풀",
                    desc: "숲을 바라보며 야외에서 즐기는 인피니티스파존",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/infinity_pool.jpg",
                    location: "",
                  },
                  {
                    name: "테마스파",
                    desc: "3개의 테마스파에는 천연 아로마 입욕제가 함유되어 있습니다",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/theme_spa.jpg",
                    location: "",
                  },
                  {
                    name: "인피니티 카바나",
                    desc: "천등산 자락이 조망되는 프라이빗한 공간",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/infinity_cabana.jpg",
                    location: "",
                  },
                ],
              },
              {
                zoneName: "밸리스파존",
                items: [
                  {
                    name: "프라이빗스톤스파",
                    desc: "커다란 돌을 깎고 속을 파내어 만든 특별한 스파",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/private_stone_spa.jpg",
                    location: "",
                  },
                  {
                    name: "이벤트스파",
                    desc: "피톤치드가 다량 함유된 편백나무 히노끼스파를 비롯한 3개의 스파",
                    hours:
                      "09:00 ~ 18:00 / 나이트 스파 (매주 토,일) 18:30~21:30",
                    image: "static/images/items/event_spa.jpg",
                    location: "",
                  },
                ],
              },
            ],
          },
        ],
      },
      convenienceFacility: {
        title: "편의시설",
        items: [
          {
            name: "버거스테이션",
            desc: "수제버거 브랜드 '버거 스테이션' 매장",
            hours: "10:00~18:00 (Last order 17:30)",
            image: "static/images/items/burger_station.jpg",
            location: "포레스트클럽 B2",
          },
          {
            name: "푸드 오클락",
            desc: "간편한 식사를 할 수 있도록 한식, 패스트푸드, 음료 등이 준비",
            hours: "10:00~18:00(Last order 17:30)",
            image: "static/images/items/food_oclock.jpg",
            location: "포레스트클럽 B2",
          },
          {
            name: "아쿠아바",
            desc: "반신욕을 하면서 간단한 음료를 즐길 수 있는 이색적 분위기의 바",
            hours: "10:00~18:00(Last order 17:30)",
            image: "static/images/items/aquabar.jpg",
            location: "포레스트클럽 B3",
          },
          {
            name: "아쿠아샵",
            desc: "물놀이 용품, 수영복 등을 구매할 수 있습니다. (수영복, 모자 대여 불가)",
            hours: "09:00~18:00",
            image: "static/images/items/aquashop.jpg",
            location: "포레스트클럽 1F 입장소",
          },
          {
            name: "의무실",
            desc: "응급조치가 이루어지는 곳입니다",
            hours: "09:00~18:00",
            image: "static/images/items/clinic.jpg",
            location: "포레스트클럽 B2",
          },
          {
            name: "수유실",
            desc: "영유아 동반 가족을 위한 공간",
            hours: "09:00~18:00",
            image: "static/images/items/nursing_room.jpg",
            location: "포레스트클럽 B2",
          },
        ],
      },
    },
  },
  onmidang: {
    title: "온미당",
    subButtons: [
      { id: "jjimjilFacility", label: "찜질시설" },
      { id: "convenienceFacility", label: "편의시설" },
    ],
    subContents: {
      jjimjilFacility: {
        title: "찜질시설",
        items: [
          {
            name: "온담(불가마)",
            desc: "황토 마감된 불가마로 고온의 열을 이용해 체내 독소 배출을 촉진시켜 체질 개선에 도움",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/ondam.jpg",
            location: "",
          },
          {
            name: "향담(편백사우나)",
            desc: "혈압과 맥박을 안정시키고 스트레스 해소를 돕는 피톤치드가 가득해 마치 숲에 온 듯한 산림욕 효과를 경험",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/hyangdam.jpg",
            location: "",
          },
          {
            name: "금담(소금방)",
            desc: "미네랄을 다량 함유해 면역력 증진 및 피부질환 완화에 도움을 주는 히말라야 소금 벽돌로 꾸며진 공간",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/geumdam.jpg",
            location: "",
          },
          {
            name: "물뜰(야외 풋스파)",
            desc: "수려한 풍광을 바라보며 야외 족욕을 즐겨보세요. 한 켠에는 혈액순환에 좋은 지압 길과 쉼을 위한 네트 벤치가 마련",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/mulddeul.png",
            location: "",
          },
        ],
      },
      convenienceFacility: {
        title: "편의시설",
        items: [
          {
            name: "밀담(도서관)",
            desc: "만화책, 에세이 등 다양한 서적과 편히 앉아 독서를 즐길 수 있는 빈백이 구비",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/mildam.jpg",
            location: "",
          },
          {
            name: "미담(실내 다이닝)",
            desc: "무인 편의점에서 가벼운 스낵을 즐기며 편안하게 휴식",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/midam.jpg",
            location: "",
          },
          {
            name: "사색(실내 휴식공간)",
            desc: "리클라이너에서 편안하게 자연과 교감하는 시간을 가져보세요",
            hours: "주중: 10:00 ~ 20:00, 주말: 10:00 ~ 22:00",
            image: "static/images/items/sasaek.jpg",
            location: "",
          },
        ],
      },
    },
  },
  food: {
    title: "식음시설",
    subButtons: [
      { id: "resomFnb", label: "포레스트 F&B" },
      { id: "lestryFnb", label: "레스트리 F&B" },
    ],
    subContents: {
      resomFnb: {
        title: "포레스트 F&B",
        items: [
          {
            name: "바비큐레스토랑 '더그릴 720'",
            desc: "주요메뉴 - 중식 : 샤브샤브 석식 : 소고기, 돼지고기, 소시지, 주류/음료",
            hours:
              "중식 : 11:00~14:00 (네이버 사전예약시 5프로 추가 할인)<br/>석식 : 17:00~21:30 (네이버 사전예약)",
            image: "static/images/items/thegrill720.jpg",
            location: "포레스트클럽 4F",
          },
          {
            name: "들밥애",
            desc: "주요메뉴 : 간장게장, 보리굴비, 꼬막무침 등",
            hours: "11:00~21:00(Last Order 20:30) / Break Time 15:00~17:00",
            image: "static/images/items/deulbapae.jpg",
            location: "포레스트클럽 3F",
          },
          {
            name: "BBQ치킨",
            desc: "주요메뉴 : 황금 올리브치킨, 황금 올리브치킨 양념, 스모크치킨",
            hours: "16:40~23:00(Last Order 22:30) / 배달 가능시간 17:00~",
            image: "static/images/items/bbqchicken.jpg",
            location: "포레스트클럽 3F",
          },
          {
            name: "분식 '부산어묵'",
            desc: "주요메뉴 : 분식, 어묵",
            hours: "11:00 ~ 21:00(Last Order 20:30)",
            image: "static/images/items/busanodeng.jpg",
            location: "포레스트클럽 3F",
          },
          {
            name: "선데이브리즈 브런치 카페&레스토랑",
            desc: "주요메뉴 : 브런치, 파스타 & 리조또, 샌드위치, 샐러드, 스테이크, 디저트(케이크), 커피, 스무디, 에이드, 생과일주스 등",
            hours: "09:00 - 21:00 (Last Order 20:30)",
            image: "static/images/items/sundaybreeze.jpg",
            location: "포레스트클럽 2F",
          },
          {
            name: "일식다이닝&이자카야 '모요우'",
            desc: "주요메뉴 : 사시미, 나베, 돈카츠, 우동, 돈부리 등",
            hours: "12:00~21:00 (Last Order 20:00)<br/>Break Time 15:00~17:00",
            image: "static/images/items/moyou.jpg",
            location: "포레스트클럽 2F",
          },
          {
            name: "CRAFT BEER '솔티맥주'",
            desc: "주요메뉴 : 수제맥주, 간단한 안주류",
            hours: "월-금 14:00~22:00 / 토, 일, 공휴일 11:00~22:00",
            image: "static/images/items/soltybeer.jpg",
            location: "포레스트클럽 2F",
          },
          {
            name: "카페 '도카롱'",
            desc: "주요메뉴 : 도카롱, 뚱카롱, 아메리카노, 스무디, 에이드 등",
            hours: "11:00~20:00 (매 주 수요일 휴무)",
            image: "static/images/items/dokarong.jpg",
            location: "포레스트클럽 1F",
          },
          {
            name: "KOREAN STYLE PUB '별채'",
            desc: "주요메뉴 : 해물파전, 빨간어묵, 녹두전, 황기녹두닭백숙, 닭볶음탕, 막걸리 등",
            hours: "15:00~22:00",
            image: "static/images/items/byeolchae.jpg",
            location: "14동 길목",
          },
          {
            name: "CABIN CAFE '별똥카페'",
            desc: "주요메뉴 : 커피, 한방차, 스낵류",
            hours: "10:00~21:00(일~목) / 10:00~22:00(금,토)",
            image: "static/images/items/byeolddongcafe.jpg",
            location: "포레스트 리솜 마루길 입구",
          },
          {
            name: "'드시옹' 룸 서비스",
            desc: "주요메뉴 : [조식] 밀박스 2종 (한식·양식) / [런치&디너] 시그니처 메뉴 막걸리 반상과 폭립, 샌드위치, 떡볶이, 치즈·소시지 플래터, 피쉬앤칩스, 크로플세트, 주류 등",
            hours:
              "조식 08:30~09:30 / 런치 12:00~15:00 / 디너 17:00~20:30 * 조식 사전 예약 15:30~20:30 (이용 전 예약 필수)",
            image: "static/images/items/deusion.jpg",
            location: "룸서비스",
          },
        ],
      },
      lestryFnb: {
        title: "레스트리 F&B",
        items: [
          {
            name: "몬도키친",
            desc: "<디너뷔페 사전 예약 이벤트><br/>대상 : 사전 예약 고객<br/>내용 : 5% 할인(리솜 회원은 추가 10% 할인 적용)<br/>*이용일 1일 전 사전예약에 한함(당일 예약 할인 불가)",
            hours:
              "조식 뷔페	: 매일(선착순입장) 07:30~11:00<br/>디너 뷔페 : 금~일 17:30~20:30<br/>*25.7.25~8.17 극성수기 기간 매일 운영 ",
            image: "static/images/items/mondokitchen.jpg",
            location: "레스트리 B1",
          },
          {
            name: "마묵라운지",
            desc: "주요메뉴 : 커피, 티, 과일 주스, 베이커리",
            hours:
              "월-목 8:00~19:00(Last Order 18:30)<br/>금-일 8:00~20:00(Last Order 19:30)",
            image: "static/images/items/mamooklounge.jpg",
            location: "레스트리 B2",
          },
          {
            name: "브이탑 가든 BBQ",
            desc: "주요메뉴 : BBQ 주류",
            hours: "행사 및 시즌별 상이",
            image: "static/images/items/vtopbbq.jpg",
            location: "레스트리 루프탑",
          },
        ],
      },
    },
  },
  culture: {
    title: "문화/편의시설",
    items: [
      {
        name: "고마워토토",
        desc: "실내 숲에서 제철 작물을 수확하고 직접 요리하며 자연과 친해지는 키즈 체험 콘텐츠 입니다.(사전예약)",
        hours: "09:00 ~ 17:40 (매주 화,수 휴무)",
        image: "static/images/items/toto.jpg",
        location: "포레스트클럽 1F",
      },
      {
        name: "프리미엄 키즈카페 '리틀마운틴'",
        desc: "스페이스 셔틀, 블록노블, 볼풀장, 그물놀이, 미디어 썰매 등 아이들의 호기심을 채워주는 재미있는 콘텐츠로 꾸며져 있는 있는 어린이 전용 공간",
        hours: "11:00 ~ 20:00 (매주 화요일 휴무)",
        image: "static/images/items/littlemountain.jpg",
        location: "레스트리 B1",
      },
      {
        name: "다락방(멀티방)",
        desc: "플레이스테이션, 닌텐도, 보드게임 등 최신 게임 부터 추억의 게임까지 다양하게 즐길 수 있는 복합오락공간",
        hours: "09:00 ~ 22:00",
        image: "static/images/items/darakbang.jpg",
        location: "포레스트클럽 3F",
      },
      {
        name: "추억사진관 '단락'",
        desc: "추억사진관 단락은 흑백 셀프 사진관입니다",
        hours: "10:00~19:00 (마지막 촬영 18:00) * 사전 예약 필수",
        image: "static/images/items/danrak.jpg",
        location: "포레스트클럽 1F",
      },
      {
        name: "Oh! ROCK 오락",
        desc: "스포츠 게임, 비디오 게임, 슈팅 게임 등을 즐길 수 있는 FUN ZONE",
        hours: "10:00 ~ 22:00",
        image: "static/images/items/ohrock.jpg",
        location: "포레스트클럽 3F",
      },
      {
        name: "수유실",
        desc: "소파 및 기저귀 교환대와 함께 정수기, 전자레인지, 세면대가 마련되어 있습니다",
        hours: "상시운영",
        image: "static/images/items/nursingroom.jpg",
        location: "포레스트클럽 2F 웰컴센터",
      },
      {
        name: "CU편의점",
        desc: "스낵, 주류, 음료 및 각종식품, 생필품 등을 판매",
        hours: "08:00~22:00 (금·토·공휴일 전일 24:00까지)",
        image: "static/images/items/cu.jpg",
        location: "포레스트클럽 (구. 스파센터) 3F",
      },
      {
        name: "The Stage 노래방",
        desc: "가족, 친구, 동료와 함께 여행의 즐거움을 더해주는 휴식 공간",
        hours: "18:00 ~ 24:00",
        image: "static/images/items/thestage.png",
        location: "포레스트클럽 2F",
      },
    ],
  },
  rest: {
    title: "무유공간",
    image: "static/images/items/rest.png",
  },
  trekking: {
    title: "트래킹코스",
    image: "static/images/items/trekking.png",
  },
};

const buttons = document.querySelectorAll(".category-buttons button");
const content = document.getElementById("categoryContent");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const cat = button.dataset.category;
    const data = contentData[cat];
    if (!data) return;

    if (data.subButtons) {
      const subButtonsHtml = data.subButtons
        .map(
          (btn) =>
            `<button class="sub-btn" data-sub="${btn.id}">${btn.label}</button>`
        )
        .join("");

      content.innerHTML = `
        <div class="sub-buttons">${subButtonsHtml}</div>
        <div id="subContent"></div>
      `;

      // 서브 버튼 이벤트 추가
      const subButtons = content.querySelectorAll(".sub-btn");
      const subContent = document.getElementById("subContent");

      subButtons.forEach((subBtn) => {
        subBtn.addEventListener("click", () => {
          subButtons.forEach((b) => b.classList.remove("active"));
          subBtn.classList.add("active");

          const subId = subBtn.dataset.sub;
          const subData = data.subContents[subId];
          if (!subData) return;

          let contentHtml = ``;

          if (subData.detail) {
            subData.detail.forEach((detailItem) => {
              contentHtml += `<h3>${detailItem.name}</h3>`;
              detailItem.zones.forEach((zone) => {
                contentHtml += `<h4>${zone.zoneName}</h4>`;
                const zoneItemsHtml = zone.items
                  .map(
                    (item) => `
                        <div class="facility-card">
                          <img src="${item.image}" alt="${item.name}" class="facility-image" />
                          <div class="facility-info">
                            <h3>${item.name}</h3>
                            <p>${item.desc}</p>
                            <span class="facility-info2">${item.location}</span><br>
                            <span class="facility-info2">${item.hours}</span>
                          </div>
                        </div>
                      `
                  )
                  .join("");
                contentHtml += `<div class="facility-scroll">${zoneItemsHtml}</div>`;
              });
            });
          }

          if (subData.items) {
            const itemsHtml = subData.items
              .map(
                (item) => `
                  <div class="facility-card">
                    <img src="${item.image}" alt="${item.name}" class="facility-image" />
                    <div class="facility-info">
                      <h4>${item.name}</h4>
                      <p>${item.desc}</p>
                      <span class="facility-info2">${item.location}</span><br>
                      <span class="facility-info2">${item.hours}</span>
                    </div>
                  </div>
                `
              )
              .join("");
            contentHtml += `<div class="facility-scroll">${itemsHtml}</div>`;
          }
          subContent.innerHTML = contentHtml;
        });
      });
      if (subButtons.length > 0) {
        subButtons[0].click();
      }
    } else if (data.items) {
      // subButtons 없고 바로 items가 있는 경우 (ex: 문화/편의시설)
      let contentHtml = data.items
        .map(
          (item) => `
            <div class="facility-card">
              <img src="${item.image}" alt="${item.name}" class="facility-image" />
              <div class="facility-info">
                <h4>${item.name}</h4>
                <p>${item.desc}</p>
                <span class="facility-info2">${item.location}</span><br>
                <span class="facility-info2">${item.hours}</span>
              </div>
            </div>
          `
        )
        .join("");
      content.innerHTML = `<div class="facility-scroll">${contentHtml}</div>`;
    } else {
      content.innerHTML = `
        <img src="${data.image}" alt="${data.title}"/>
      `;
    }
  });
});
