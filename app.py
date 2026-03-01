from flask import Flask, render_template, jsonify, request
import requests

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/data")
def github_data():
    username = request.args.get("username")

    if not username:
        return jsonify({"error": "No username provided"})

    # Contributions API
    contrib_url = f"https://github-contributions-api.jogruber.de/v4/{username}"
    contrib_data = requests.get(contrib_url).json()

    # Repositories API
    repo_url = f"https://api.github.com/users/{username}/repos"
    repos = requests.get(repo_url).json()

    repo_list = []
    for repo in repos:
        repo_list.append({
            "name": repo["name"],
            "url": repo["html_url"],
            "stars": repo["stargazers_count"]
        })

    return jsonify({
        "contributions": contrib_data["contributions"],
        "repos": repo_list
    })

if __name__ == "__main__":
    app.run(debug=True)