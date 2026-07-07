from flask import Flask, render_template, request, jsonify, session # type: ignore
import requests
import datetime
import re
from bs4 import BeautifulSoup # type: ignore
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager
import time

app = Flask(__name__)
app.secret_key = "secret-key" 

# Ollama API 주소
OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "eeve-model:latest" #eeveai-model

# OpenWeatherMap API 정보
WEATHER_API_KEY = "2dc3123de16c3df61202dc8b4f9b0277"
WEATHER_API_URL = "http://api.openweathermap.org/data/2.5/weather"

CUSTOM_SCENARIOS = {}
FORBIDDEN_WORDS = set()

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/resom")
def resom():
    return render_template("resom.html")

@app.route("/survey")
def survey():
    return render_template("survey.html")

@app.route("/content")
def content():
    return render_template("content.html")

@app.route("/hoban")
def hoban():
    return render_template("hoban.html")

@app.route("/voice")
def voice():
    return render_template("voice.html")

@app.route("/voice_kids")
def voice_kids():
    return render_template("voice_kids.html")

@app.route("/kids")
def kids():
    return render_template("kids.html")

@app.route("/game1")
def game1():
    return render_template("game1.html")

@app.route("/game2")
def game2():
    return render_template("game2.html")

@app.route("/video")
def video():
    return render_template("video.html")

@app.route("/test")
def test():
    return render_template("test.html")


@app.route("/send_message", methods=["POST"])
def send_message():
    user_input = request.json.get("message")
    print("사용자 입력:", user_input)

    payload = {
        "model": MODEL_NAME,
        "prompt": user_input,
        "num_predict": 500,
        "num_ctx": 1024,
        "temperature": 0.6,
        "stream": False,
        "stop": ""
    }

    try:
        response = requests.post(OLLAMA_URL, json=payload)
        if response.status_code == 200:
            bot_reply = response.json().get("response", "")
        else:
            bot_reply = "⚠️ Ollama 응답 오류"
    except Exception as e:
        bot_reply = f"⚠️ 예외 발생: {str(e)}"

    return jsonify({"response": bot_reply})

@app.route("/api/events")
def api_events():
    events = crawl_events()
    return jsonify(events)

def crawl_events():
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-gpu")
    options.add_argument("--remote-debugging-port=9222")

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
    driver.get("https://www.resom.co.kr/forest/blog/event_new_list.asp")

    time.sleep(2)  # 렌더링 대기

    events = []

    try:
        items = driver.find_elements(By.XPATH, "/html/body/div[2]/div/section/div[2]/div[2]/div/ul/li")

        for i, item in enumerate(items, 1):
            a_tag = item.find_element(By.XPATH, "./div[1]/a[2]")  # 이미지가 포함된 링크
            detail_url = a_tag.get_attribute("href")
            img_url = a_tag.find_element(By.TAG_NAME, "img").get_attribute("src")
            title = item.find_element(By.XPATH, "./div[2]/h2").text
            desc = item.find_element(By.XPATH, "./div[2]/p[2]").text

            events.append({
                "image": img_url,
                "title": title,
                "description": desc,
                "link": detail_url  # ⬅️ 상세 페이지 링크 포함
            })

    except Exception as e:
        print(f"❌ 크롤링 실패: {e}")
    finally:
        if driver:
            driver.quit()

    return events



@app.route("/api/news")
def get_news():
    import requests
    from bs4 import BeautifulSoup
    from flask import jsonify

    base_url = "https://www.resom.co.kr/resom/blog/news_list.asp"
    news_data = []

    # 1~2페이지까지 크롤링 (필요 시 range 숫자 변경)
    for page in range(1, 3):
        url = f"{base_url}?gotopage1={page}&key=&gubun="
        res = requests.get(url)
        soup = BeautifulSoup(res.text, "html.parser")

        rows = soup.select("table tbody tr")

        for row in rows:
            no_tag = row.select_one("td.no")
            title_tag = row.select_one("td.tit a")
            room_tag = row.select_one("td.room")

            if not title_tag:
                continue

            no = no_tag.get_text(strip=True) if no_tag else ""
            title = title_tag.get_text(strip=True)
            link = "https://www.resom.co.kr/resom/blog/" + title_tag.get("href", "")
            room = room_tag.get_text(strip=True) if room_tag else ""

            news_data.append({
                "no": no,
                "title": title,
                "url": link,
                "room": room,
                "page": page
            })

    return jsonify(news_data)

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)