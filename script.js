let teamCounter = 0;
let matchHistory = [];
function addTeam() {

    let teamName = document.getElementById("teamName").value.trim();

    if (teamName === "") {
        alert("Enter a team name");
        return;
    }

    let teams = document.querySelectorAll("#teamList li");

    for (let team of teams) {
        if (team.textContent.toLowerCase() === teamName.toLowerCase()) {
            alert("Team already exists");
            return;
        }
    }

    let newTeam = document.createElement("li");
    newTeam.textContent = teamName;

    document.getElementById("teamList").appendChild(newTeam);

    teamCounter++;
    document.getElementById("teamCount").textContent = teamCounter;

    updateLeagueTable(teamName);

    document.getElementById("teamName").value = "";
   updateDashboard();
}

function clearTeams() {

    document.getElementById("teamList").innerHTML = "";
    document.getElementById("fixtureList").innerHTML = "";

    let table = document.getElementById("leagueTable");

    while (table.rows.length > 1) {
        table.deleteRow(1);
    }

    teamCounter = 0;
    document.getElementById("teamCount").textContent = teamCounter;
    localStorage.removeItem("leagueData");
}


function generateFixtures() {

    let teams = document.querySelectorAll("#teamList li");

    let fixtureList = document.getElementById("fixtureList");

    fixtureList.innerHTML = "";

    for (let i = 0; i < teams.length; i++) {

        for (let j = i + 1; j < teams.length; j++) {

            let fixture = document.createElement("li");

let home = teams[i].textContent;
let away = teams[j].textContent;
let alreadyPlayed = matchHistory.some(function(match) {

    return (
        (match.home === home &&
         match.away === away)

        ||

        (match.home === away &&
         match.away === home)
    );

});
if (alreadyPlayed) {
    continue;
updateDashboard();
}

fixture.id = "fixture_" + home + "_" + away;

fixture.textContent = home + " vs " + away;

            fixtureList.appendChild(fixture);
        }
    }
}

function updateLeagueTable(teamName) {

    let table = document.getElementById("leagueTable");

    let row = table.insertRow();

    row.id = "team_" + teamName;

    row.insertCell(0).textContent = "-"; // Position
    row.insertCell(1).textContent = teamName; // Team
    row.insertCell(2).textContent = 0; // P
    row.insertCell(3).textContent = 0; // W
    row.insertCell(4).textContent = 0; // D
    row.insertCell(5).textContent = 0; // L
    row.insertCell(6).textContent = 0; // GF
    row.insertCell(7).textContent = 0; // GA
    row.insertCell(8).textContent = 0; // GD
    row.insertCell(9).textContent = 0; // Pts
}

function saveResult() {

    let homeTeam = document.getElementById("homeTeam").value.trim();
    let awayTeam = document.getElementById("awayTeam").value.trim();
    let fixtureExists =
    document.getElementById("fixture_" + homeTeam + "_" + awayTeam) ||
    document.getElementById("fixture_" + awayTeam + "_" + homeTeam);

if (!fixtureExists) {
    alert("Fixture already played or does not exist");
    return;
}
    let homeGoals = Number(document.getElementById("homeGoals").value);
    let awayGoals = Number(document.getElementById("awayGoals").value);

    let homeRow = document.getElementById("team_" + homeTeam);
    let awayRow = document.getElementById("team_" + awayTeam);

    if (!homeRow || !awayRow) {
        alert("One or both teams do not exist");
        return;
    }

    // Played
    homeRow.cells[2].textContent = Number(homeRow.cells[2].textContent) + 1;
    awayRow.cells[2].textContent = Number(awayRow.cells[2].textContent) + 1;


    // Goals For
    homeRow.cells[6].textContent = Number(homeRow.cells[6].textContent) + homeGoals;
    awayRow.cells[6].textContent = Number(awayRow.cells[6].textContent) + awayGoals;


    // Goals Against
    homeRow.cells[7].textContent = Number(homeRow.cells[7].textContent) + awayGoals;
    awayRow.cells[7].textContent = Number(awayRow.cells[7].textContent) + homeGoals;


    // Result
    if (homeGoals > awayGoals) {

        homeRow.cells[3].textContent = Number(homeRow.cells[3].textContent) + 1;
        homeRow.cells[9].textContent = Number(homeRow.cells[9].textContent) + 3;

        awayRow.cells[5].textContent = Number(awayRow.cells[5].textContent) + 1;

    } else if (homeGoals < awayGoals) {

        awayRow.cells[3].textContent = Number(awayRow.cells[3].textContent) + 1;
        awayRow.cells[9].textContent = Number(awayRow.cells[9].textContent) + 3;

        homeRow.cells[5].textContent = Number(homeRow.cells[5].textContent) + 1;

    } else {

        homeRow.cells[4].textContent = Number(homeRow.cells[4].textContent) + 1;
        awayRow.cells[4].textContent = Number(awayRow.cells[4].textContent) + 1;

        homeRow.cells[9].textContent = Number(homeRow.cells[9].textContent) + 1;
        awayRow.cells[9].textContent = Number(awayRow.cells[9].textContent) + 1;
    }


    // Goal Difference
    homeRow.cells[8].textContent =
        Number(homeRow.cells[6].textContent) -
        Number(homeRow.cells[7].textContent);

    awayRow.cells[8].textContent =
        Number(awayRow.cells[6].textContent) -
        Number(awayRow.cells[7].textContent);


   sortLeagueTable();
updateChampionBanner();
updateTableColors();

matchHistory.push({
    home: homeTeam,
    homeGoals: homeGoals,
    away: awayTeam,
    awayGoals: awayGoals
});

displayHistory();

let leagueName =
    document.getElementById("leagueName").value.trim();

localStorage.setItem(
    leagueName + "_history",
    JSON.stringify(matchHistory)
);

saveLeague();
refreshLeagueList();
let fixture1 =
    document.getElementById(
        "fixture_" + homeTeam + "_" + awayTeam
    );

let fixture2 =
    document.getElementById(
        "fixture_" + awayTeam + "_" + homeTeam
    );
console.log("fixture_" + homeTeam + "_" + awayTeam);
console.log(document.getElementById("fixture_" + homeTeam + "_" + awayTeam));
if (fixture1) {
    fixture1.remove();
}

if (fixture2) {
    fixture2.remove();
}
updateDashboard();

alert("Match recorded and saved!");
}
function sortLeagueTable() {

    let table = document.getElementById("leagueTable");

    let rows = Array.from(table.rows).slice(1);

    rows.sort(function(a, b) {

        let pointsA = Number(a.cells[9].textContent);
        let pointsB = Number(b.cells[9].textContent);

        if (pointsB !== pointsA) {
            return pointsB - pointsA;
        }

        let gdA = Number(a.cells[8].textContent);
        let gdB = Number(b.cells[8].textContent);

        if (gdB !== gdA) {
            return gdB - gdA;
        }

        let gfA = Number(a.cells[6].textContent);
        let gfB = Number(b.cells[6].textContent);

        return gfB - gfA;
    });


    for (let row of rows) {
        table.appendChild(row);
    }


    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].textContent = i + 1;
    }
}
function saveLeague() {

    console.log("SAVE CLICKED");

    let table = document.getElementById("leagueTable");

    let rows = Array.from(table.rows).slice(1);

    let data = [];

    rows.forEach(function(row) {

        let teamData = [];

        for (let cell of row.cells) {
            teamData.push(cell.textContent);
        }

        data.push(teamData);

    });

   let leagueName =
    document.getElementById("leagueName").value.trim();

if (leagueName === "") {
    alert("Enter league name");
    return;
}

localStorage.setItem(
    leagueName,
    JSON.stringify(data)
);

    console.log(localStorage.getItem("leagueData"));

    alert("League saved 💾");
refreshLeagueList();
}

function loadLeague() {

    let leagueName =
    document.getElementById("leagueName").value.trim();

let savedData =
    localStorage.getItem(leagueName);
    console.log(savedData);
    if (!savedData) {
        return;
    }

    let data = JSON.parse(savedData);

    let table = document.getElementById("leagueTable");
    while (table.rows.length > 1) {
    table.deleteRow(1);
    updateChampionBanner();
    updateTableColors();
}

document.getElementById("teamList").innerHTML = "";
    data.forEach(function(team) {

        let row = table.insertRow();

        row.id = "team_" + team[1];

        team.forEach(function(value) {

            let cell = row.insertCell();

            cell.textContent = value;

        });

    });

    teamCounter = data.length;

    document.getElementById("teamCount").textContent = teamCounter;

    data.forEach(function(team){
        let li = document.createElement("li");
        li.textContent = team[1];
        document.getElementById("teamList").appendChild(li);
    });
}
let savedHistory = localStorage.getItem("matchHistory");

if (savedHistory) {
    matchHistory = JSON.parse(savedHistory);
    displayHistory();
}
window.onload = function() {

    loadLeague();
    updateDashboard();

};
function displayHistory() {

    let list = document.getElementById("matchHistory");

    list.innerHTML = "";

    matchHistory.forEach(function(match, index){

        let li = document.createElement("li");

        li.textContent =
            (index + 1) + ". " +
            match.home + " " +
            match.homeGoals +
            " - " +
            match.awayGoals +
            " " +
            match.away;

        list.appendChild(li);
    });
}

function refreshLeagueList() {

    let container = document.getElementById("leagueCards");

    container.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);
        if (key.endsWith("_status")) {
    continue;
}

        if (
            key !== "matchHistory" &&
            !key.endsWith("_history")
        ) {

            let card = document.createElement("div");

            card.className = "league-card";

            let leagueData =
                JSON.parse(localStorage.getItem(key));

            let teams =
                leagueData ? leagueData.length : 0;

            let leader =
                teams > 0
                ? leagueData[0][1]
                : "No Teams";

            let history =
                JSON.parse(
                    localStorage.getItem(key + "_history")
                    || "[]"
                );

            let matches =
                history.length;
    let statusKey = key + "_status";

let status =
    localStorage.getItem(statusKey);

if (!status) {

    status = "Active";

    localStorage.setItem(
        statusKey,
        status
    );

}
console.log(
    "League:",
    key,
    "Status key:",
    key + "_status",
    "Value:",
    status
);
            let totalFixtures =
                (teams * (teams - 1)) / 2;

            let progress =
                totalFixtures > 0
                ? Math.round(
                    (matches / totalFixtures) * 100
                )
                : 0;

card.innerHTML = `

    <h3>🏆 ${key}</h3>

    <p>👥 Teams: ${teams}</p>

    <p>⚽ Matches Played: ${matches}</p>

   <p>📌 Status: ${
    status === "Active" ? "🟢 Active" :
    status === "Paused" ? "⏸️ Paused" :
    "🏆 Completed"
}</p>
    <p>👑 Leader: ${leader}</p>

    <p>📊 Progress: ${progress}%</p>

    <button class="status-btn">
        🔄 Change Status
    </button>

    <button class="open-btn">
        Open League
    </button>

    <button class="delete-btn">
        🗑 Delete
    </button>

    <button class="rename-btn">
        ✏️ Rename
    </button>

`;
card.querySelector(".status-btn").onclick = function () {
    console.log("Button key:", key);
    changeLeagueStatus(key);
};
card.querySelector(".delete-btn").onclick = function () {
    deleteLeague(key);
};
card.querySelector(".rename-btn").onclick = function () {
    renameLeague(key);
};
card.querySelector(".open-btn").onclick = function () {
    openLeague(key);
};
            container.appendChild(card);

        }
    }
}


function loadSelectedLeague() {

    let select =
        document.getElementById("savedLeagues");

    let leagueName = select.value;

    document.getElementById("leagueName").value =
        leagueName;

    loadLeague();
}


function exportLeague() {

    let leagueName =
        document.getElementById("leagueName").value.trim();

    let data =
        localStorage.getItem(leagueName);

    if (!data) {
        alert("League not found");
        return;
    }

    let blob = new Blob(
        [data],
        { type: "application/json" }
    );

    let link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        leagueName + ".json";

    link.click();
}

function importLeague() {

    let file =
        document.getElementById("importFile").files[0];

    if (!file) {
        alert("Choose a file first");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(event) {

        let data = event.target.result;

        let leagueName =
            file.name.replace(".json", "");

        localStorage.setItem(
            leagueName,
            data
        );

        refreshLeagueList();

        alert(
            leagueName +
            " imported successfully"
        );
    };

    reader.readAsText(file);
}

function openLeague(name) {

    document.getElementById("leagueName").value =
        name;

    loadLeague();

    let history =
        localStorage.getItem(name + "_history");

    if (history) {

        matchHistory =
            JSON.parse(history);

    } else {

        matchHistory = [];

    }

    displayHistory();

    generateFixtures();

    updateDashboard();

    updateChampionBanner();

    updateTableColors();

    alert("🏆 " + name + " loaded!");
}

function updateChampionBanner() {

    let table =
        document.getElementById("leagueTable");

    if (table.rows.length <= 1) return;

    let leader =
        table.rows[1].cells[1].textContent;

    document.getElementById(
        "championBanner"
    ).textContent =
        "🏆 Current Leader: " + leader;
}

function updateTableColors() {
    console.log("COLORS RUNNING");
    let table =
        document.getElementById("leagueTable");

    let rows =
        Array.from(table.rows).slice(1);

    rows.forEach(row => {
        row.className = "";
    });

    if (rows.length >= 1)
        rows[0].classList.add("gold");

    if (rows.length >= 2)
        rows[1].classList.add("silver");

    if (rows.length >= 3)
        rows[2].classList.add("bronze");

    if (rows.length >= 2) {
        rows[rows.length - 1]
            .classList.add("relegation");

        rows[rows.length - 2]
            .classList.add("relegation");
    }
}
function updateDashboard() {

    document.getElementById(
        "totalTeamsStat"
    ).textContent = teamCounter;

    document.getElementById(
        "matchesStat"
    ).textContent = matchHistory.length;

    let totalGoals = 0;

    matchHistory.forEach(function(match){

        totalGoals +=
            match.homeGoals +
            match.awayGoals;

    });

    document.getElementById(
        "goalsStat"
    ).textContent = totalGoals;

    document.getElementById(
        "fixturesStat"
    ).textContent =
        document.getElementById(
            "fixtureList"
        ).children.length;
}
function loadLeagueList() {

    let dropdown =
        document.getElementById("savedLeagues");

    if (!dropdown) {
        return;
    }

    dropdown.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);

        if (
            key !== "matchHistory" &&
            !key.endsWith("_history")
        ) {

            let option =
                document.createElement("option");

            option.value = key;
            option.textContent = key;

            dropdown.appendChild(option);
        }
    }
}

window.onload = function () {
    refreshLeagueList();

    let savedHistory =
        localStorage.getItem("matchHistory");

    if (savedHistory) {
        matchHistory = JSON.parse(savedHistory);
        displayHistory();
    }

    updateDashboard();
};

function deleteLeague(name) {

    let confirmDelete =
        confirm(
            "Move " + name + " to trash?"
        );

    if (!confirmDelete) {
        return;
    }


    let leagueData =
        localStorage.getItem(name);

    let historyData =
        localStorage.getItem(
            name + "_history"
        );

    let statusData =
        localStorage.getItem(
            name + "_status"
        );


    localStorage.setItem(
        "trash_" + name,
        JSON.stringify({
            league: leagueData,
            history: historyData,
            status: statusData
        })
    );


    localStorage.removeItem(name);

    localStorage.removeItem(
        name + "_history"
    );

    localStorage.removeItem(
        name + "_status"
    );


    refreshLeagueList();

}

function renameLeague(oldName) {

    let newName = prompt(
        "Enter new league name:",
        oldName
    );


    if (!newName || newName === oldName) {
        return;
    }


    let leagueData =
        localStorage.getItem(oldName);

    let historyData =
        localStorage.getItem(
            oldName + "_history"
        );


    localStorage.setItem(
        newName,
        leagueData
    );


    if (historyData) {

        localStorage.setItem(
            newName + "_history",
            historyData
        );

    }


    localStorage.removeItem(oldName);

    localStorage.removeItem(
        oldName + "_history"
    );


    refreshLeagueList();

}

function changeLeagueStatus(name) {

    console.log("Received name:", name);

    let current =
        localStorage.getItem(name + "_status") || "Active";

    console.log("Current status:", current);


    let next;

    if (current === "Active") {
        next = "Paused";
    }
    else if (current === "Paused") {
        next = "Completed";
    }
    else {
        next = "Active";
    }


    localStorage.setItem(
        name + "_status",
        next
    );


    console.log("New status:", next);


    refreshLeagueList();

}


console.log("Status function loaded");