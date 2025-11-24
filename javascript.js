document.addEventListener("DOMContentLoaded", () => {

    // Team objects
    const team1 = { score: 0, wickets: 0, overs: 0 };
    const team2 = { score: 0, wickets: 0, overs: 0 };

    const maxOvers = 5;
    const maxWickets = 10;

    // DOM elements
    const team1ScoreElement = document.getElementById('team1-score');
    const team2ScoreElement = document.getElementById('team2-score');
    const team1WicketsElement = document.getElementById('team1-wickets');
    const team2WicketsElement = document.getElementById('team2-wickets');
    const team1OversElement = document.getElementById('team1-overs');
    const team2OversElement = document.getElementById('team2-overs');
    const commentaryElement = document.getElementById('commentary-text');

    const hitButton = document.getElementById('hit-button');
    const bowlButton = document.getElementById('bowl-button');

    // Update scoreboard
    function updateScoreboard() {
        team1ScoreElement.textContent = team1.score;
        team1WicketsElement.textContent = team1.wickets;
        team1OversElement.textContent = team1.overs;

        team2ScoreElement.textContent = team2.score;
        team2WicketsElement.textContent = team2.wickets;
        team2OversElement.textContent = team2.overs;
    }

    // Admin controls
    window.addRun = function (run = 1) {
        team1.score += run;
        commentaryElement.textContent = 'Added ${run} run(s).';
        updateScoreboard();
    };

    window.addWicket = function () {
        if (team1.wickets < maxWickets) {
            team1.wickets++;
            commentaryElement.textContent =' Wicket fallen! Total wickets: ${team1.wickets}';
        } else {
            commentaryElement.textContent =' All out!';
            alert("All wickets have fallen!");
        }
        updateScoreboard();
    };

    window.addOver = function () {
        if (team1.overs < maxOvers) {
            team1.overs++;
            commentaryElement.textContent =' Over completed: ${team1.overs}';
        } else {
            commentaryElement.textContent = 'Innings Over!';
            alert("Innings Over!");
        }
        updateScoreboard();
    };

    // Hit button (Team 1)
    hitButton.addEventListener("click", () => {
        const runs = Math.floor(Math.random() * 7);
        team1.score += runs;
        commentaryElement.textContent = 'Team 1 scored ${runs} run(s)!';
        updateScoreboard();
    });

    // Bowl button (Team 2)
    bowlButton.addEventListener("click", () => {
        const runs = Math.floor(Math.random() * 7);
        team2.score += runs;
        commentaryElement.textContent = 'Team 2 scored ${runs} run(s)!';
        updateScoreboard();
    });

    // Initial display
    updateScoreboard();
});