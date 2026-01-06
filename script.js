// JavaScript code here
scoreAEl = document.getElementById('score-a');
scoreBEl = document.getElementById('score-b');

function incrementScore(team, points) {
    // console.log(team, points);
    
    if (team === "a" & points === 1) {
        scoreAEl.textContent = parseInt(scoreAEl.textContent) + 1;
    } else if (team === "a" & points === 2) {
        scoreAEl.textContent = parseInt(scoreAEl.textContent) + 2;
    } else if (team === "a" & points === 3) {
        scoreAEl.textContent = parseInt(scoreAEl.textContent) + 3;
    }

    if (team === "b" & points === 1) {
        scoreBEl.textContent = parseInt(scoreBEl.textContent) + 1;
    } else if (team === "b" & points === 2) {
        scoreBEl.textContent = parseInt(scoreBEl.textContent) + 2;
    } else if (team === "b" & points === 3) {
        scoreBEl.textContent = parseInt(scoreBEl.textContent) + 3;
    }
}
function resetScores() {
    scoreAEl.textContent = "0";
    scoreBEl.textContent = "0";
}