function createCharacters(){
    const characters = [
        {name:'Murphy', level:10, health: 500},
        {name:'William', level:10, health: 500},
        {name:'Adam', level:15, health: 200},
        {name:'DVA', level:20, health: 300},
        {name:'Violet', level:10, health: 400},
    ];

    const charactersPowerUp = characters.map(char => ({
        name: char.name.toUpperCase(),
        level: char.level * 2,
        health: char.health * 3
    }));
    console.log("=== POWER UP ===");
    console.log(charactersPowerUp);
    

    const possibleWinners = charactersPowerUp.filter(char => char.health > 1000);
    return possibleWinners;

};

const possibleWinners = createCharacters();
console.log("=== FILTER HEALTH ====")
console.log(possibleWinners);

// Ex 2
const players = [
    { name: "ADC", score: 1000 },
    { name: "XB", score: 1500 },
    { name: "ProE", score: 1200 },
    { name: "Yena", score: 800 },
    { name: "Sami", score: 1800 }
];

function printLeaderBoard(players) {
    // Sắp xếp score từ cao xuống thấp
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

    // In bảng
    sortedPlayers.forEach((player, index) => {
        let medal = "";

        if (index === 0) {
            medal = "GOLD";
        } else if (index === 1) {
            medal = "SILVER";
        } else if (index === 2) {
            medal = "BRONZE";
        }

        console.log(`${medal} ${index + 1}. ${player.name} - ${player.score}`);
    });
}

printLeaderBoard(players);

