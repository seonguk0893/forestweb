async function loadNews() {
  try {
    const res = await fetch("/api/news");
    const newsList = await res.json();

    // 한 페이지당 보여줄 개수
    const itemsPerPage = 10;
    let currentPage = 1;

    const tbody = document.getElementById("news-list");
    const pagination = document.getElementById("pagination");

    // 테이블 렌더링 함수
    function renderTable(page) {
      tbody.innerHTML = "";
      const start = (page - 1) * itemsPerPage;
      const end = start + itemsPerPage;
      const pageItems = newsList.slice(start, end);

      pageItems.forEach((news) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${news.no}</td>
          <td><a href="${news.url}" target="_blank">${news.title}</a></td>
        `;
        tbody.appendChild(tr);
      });
    }

    // 페이지 버튼 렌더링 함수
    function renderPagination() {
      pagination.innerHTML = "";
      const totalPages = Math.ceil(newsList.length / itemsPerPage);

      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;
        btn.className =
          "px-3 py-1 mx-1 rounded border border-gray-400 bg-white text-green-700"; // 기본 스타일

        // 현재 페이지면 active 클래스 추가
        if (i === currentPage) btn.classList.add("active");

        btn.addEventListener("click", () => {
          currentPage = i;
          renderTable(currentPage);

          // 모든 버튼에서 active 제거 후 클릭한 버튼에 active 추가
          const allButtons = pagination.querySelectorAll("button");
          allButtons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });

        pagination.appendChild(btn);
      }
    }

    // 초기 렌더링
    renderTable(currentPage);
    renderPagination();
  } catch (err) {
    console.error("뉴스 로딩 실패:", err);
  }
}

window.onload = loadNews;
