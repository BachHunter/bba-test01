let playerName = "Mario";
let currentLives = 3;
const coinsLevel = {
    level1: 25,
    level2: 30,
    level3: 45
};

const sumCoin = (coinsLevel.level1 + coinsLevel.level2 + coinsLevel.level3);
const avgCoin = sumCoin / 3;

console.log(` Số coin TB là: ${avgCoin} `);

const coinRemain = sumCoin % 3;
console.log(` Số coin dư là: ${coinRemain} `);