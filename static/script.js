function loadData() {
    const username = document.getElementById("username").value;
    const grid = document.getElementById("grid");
    const projects = document.getElementById("projects");
    const status = document.getElementById("status");

    if (!username) {
        alert("Please enter a username");
        return;
    }

    grid.innerHTML = "";
    projects.innerHTML = "";
    status.innerText = "Loading data...";

    fetch(`/data?username=${username}`)
        .then(res => res.json())
        .then(data => {
            status.innerText = `Showing data for ${username}`;

            let currentStreak = 0;
            let longestStreak = 0;
            let tempStreak = 0;

            // MONTH LABELS
            const monthsDiv = document.getElementById("months");
            monthsDiv.innerHTML = "";
            const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
            monthNames.forEach(m => {
                const span = document.createElement("span");
                span.innerText = m;
                monthsDiv.appendChild(span);
            });

            // CONTRIBUTIONS + STREAKS
            data.contributions.forEach(day => {
                const d = document.createElement("div");
                d.classList.add("day");

                if (day.count > 0) {
                    tempStreak++;
                    longestStreak = Math.max(longestStreak, tempStreak);

                    if (day.count <= 3) d.classList.add("level-1");
                    else if (day.count <= 6) d.classList.add("level-2");
                    else if (day.count <= 9) d.classList.add("level-3");
                    else d.classList.add("level-4");
                } else {
                    tempStreak = 0;
                }

                d.title = `${day.date}: ${day.count} contributions`;
                grid.appendChild(d);
            });

            // CURRENT STREAK (from today backwards)
            for (let i = data.contributions.length - 1; i >= 0; i--) {
                if (data.contributions[i].count > 0) currentStreak++;
                else break;
            }

            document.getElementById("currentStreak").innerText = currentStreak;
            document.getElementById("longestStreak").innerText = longestStreak;

            // PROJECTS
            data.repos.forEach(repo => {
                const li = document.createElement("li");
                li.innerHTML = `<a href="${repo.url}" target="_blank">
                                ${repo.name}</a>`;
                projects.appendChild(li);
            });
        });
}