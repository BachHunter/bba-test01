let powerUp = "flower";
let effect = '';

if(powerUp ==='mushroom'){
    effect = 'Mario becomes Super!';
} else if (powerUp === 'flower'){
    effect = 'Mario can shoot fireball!';
} else if (powerUp === 'star'){
    effect = 'Mario is invincible!';
} else if (powerUp === 'none'){
    effect = 'Mario is normal';
} else {
    effect = 'Unknow power-up';
};

console.log(effect);