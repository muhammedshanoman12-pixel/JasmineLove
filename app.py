from flask import Flask, render_template
import os
import json
import urllib.request
import urllib.parse

app = Flask(__name__)

def send_telegram_notification():
    bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")

    if not bot_token or not chat_id:
        print("Telegram credentials are missing.")
        return

    message = "🌼 Someone just visited your Jasmine Love surprise website!"

    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"

    data = urllib.parse.urlencode({
        "chat_id": chat_id,
        "text": message
    }).encode("utf-8")

    try:
        request = urllib.request.Request(url, data=data)
        urllib.request.urlopen(request, timeout=5)
        print("Telegram notification sent!")
    except Exception as error:
        print("Telegram notification failed:", error)


@app.route("/")
def home():
    send_telegram_notification()
    return render_template("index.html")


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
