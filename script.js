
const footballTeam = [
    {
        team : "Real Madrid",
        year : 1902,
        headCoach : "Xavi Alonso",
        players : [
            {
                name : "Thibaut Courtois",
                position: "goalkeeper",
            },

            {
                name : "Andriy Lunin",
                position: "goalkeeper",
            },

            {
                name : "Dani Carvajal",
                position: "defender",
            },

            {
                name : "Éder Militão",
                position: "defender",
            },

            {
                name : "David Alaba",
                position: "defender",
            },

            {
                name : "Antonio Rüdiger",
                position: "defender",
            },

            {
                name : "Federico Valverde",
                position: "midfielder",
                isCaptain : "capitan"
            },

            {
                name : "Eduardo Camavinga",
                position: "midfielder",
            },

            {
                name : "Jude Bellingham",
                position: "midfielder",
            },

            {
                name : "Arda Güler",
                position: "midfielder",
            },

            {
                name : "Vinícius Júnior",
                position: "forward",
            },

            {
                name : "Kylian Mbappé",
                position: "forward",
            },

            {
                name : "Rodrygo",
                position: "forward",
            },
        ]
    }
];

const teamInfo = footballTeam[0];

document.getElementById("team").textContent = teamInfo.team;
document.getElementById("year").textContent = teamInfo.year;
document.getElementById("head-coach").textContent = teamInfo.headCoach;

const playerCards = document.getElementById("player-cards");

teamInfo.players.forEach(player => {
    const div = document.createElement("div");
    div.className = "mb-10 mt-5 text-lg text-neutral-900 bg-white/10 backdrop-blur-xl w-[170px] m-auto rounded-md shadow-lg/30 shadaw-cyan-500/50 font-bold transition duration-500 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer";
    div.innerHTML = `
        <h3 class="font-semibold text-m text-neutral-900 text-shadow-lg">${player.name}</h3>
        <p class="text-m text-green-950 text-shadow-lg">${player.position}</p>
        ${player.isCaptain ? `<span class="text-white text-xs font-bold">${player.isCaptain}</span>` : ""}
    `;
    playerCards.appendChild(div);
});


const players = document.getElementById("players");

function filterPlayer(genre) {
    const current =
    genre === "all"
    ?teamInfo.players
    :teamInfo.players.filter(gene => gene.position === genre);

    return current
    .map(({name, position, isCaptain }) => {
        return `<div class="mb-10 mt-5 text-lg text-neutral-900 bg-white/10 backdrop-blur-xl w-[170px] m-auto rounded-md shadow-lg/30 shadaw-cyan-500/50 font-bold transition duration-500 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer">
        <h3 class="font-semibold text-m text-neutral-900 text-shadow-lg">${name}</h3>
        <p class="text-m text-green-950 text-shadow-lg">${position}</p>
        ${isCaptain ? `<span class="text-white text-xs font-bold">${isCaptain}</span>` : ""}
        </div>`
    }).join(" ")
}

players.addEventListener("change", () => {
    playerCards.innerHTML = filterPlayer(players.value)
});