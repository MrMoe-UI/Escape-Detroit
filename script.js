let health = 100;
let food = 50;
let fuel = 50;
let money = 25;
let morale = 75;
let distance = 100;
let gameOver = false;

function updateStats() {
    document.getElementById("health").textContent = health;
    document.getElementById("food").textContent = food;
    document.getElementById("fuel").textContent = fuel;
    document.getElementById("money").textContent = money;
    document.getElementById("morale").textContent = morale;
    document.getElementById("distance").textContent = distance;

    checkGameOver();
}

function setStory(message) {
    document.getElementById("story").textContent = message;
}

function randomEvent() {
    const events = [
        "A burned-out car blocks the road. You lose time and morale.",
        "You find an abandoned gas can near an old station.",
        "A stranger warns you about a dangerous checkpoint ahead.",
        "You hear sirens in the distance. Nobody knows who is driving them.",
        "You find canned food inside a damaged corner store.",
        "A storm rolls over the city, making the roads harder to see."
    ];

    return events[Math.floor(Math.random() * events.length)];
}

function travel() {
    if (gameOver) return;

    fuel -= 15;
    food -= 10;
    morale -= 8;
    health -= 5;
    distance -= 12; 

    let event = randomEvent();

    if (event.includes("gas")) fuel += 10;
    if (event.includes("food")) food += 10;
    if (event.includes("checkpoint")) money -= 5;

    setStory("You drive deeper through the red-lit streets toward the border. " + event);
    updateStats();
}

function scavenge() {
    if (gameOver) return;

    food += Math.floor(Math.random() * 15) + 5;
    money += Math.floor(Math.random() * 10);
    health -= 5;
    morale -= 3;

    setStory("You search through dark buildings and broken storefronts. You find supplies, but the city takes a toll on you.");
    updateStats();
}

function rest() {
    if (gameOver) return;

    health += 15;
    morale += 10;
    food -= 10;

    setStory("You hide for the night in an abandoned building. Every sound outside feels too close.");
    updateStats();
}

function trade() {
    if (gameOver) return;

    if (money >= 10) {
        money -= 10;
        food += 15;
        fuel += 10;
        setStory("You trade with nervous survivors near an old parking lot. They give you food and fuel, but nobody stays long.");
    } else {
        morale -= 10;
        setStory("You try to trade, but you do not have enough money. The survivors leave you behind.");
    }

    updateStats();
}

function checkGameOver() {
    if (gameOver) return;

    if (distance <= 0) {
        gameOver = true;
        distance = 0;
        setStory("You reach the border crossing. The lights of Canada shine across the river. You escaped Detroit.");
        updateDisplayOnly();
        endGame("You're safe for now...");
        return;
    }

    if (health <= 0) {
        gameOver = true;
        health = 0;
        setStory("Your health reaches zero. The city claims another survivor.");
        updateDisplayOnly();
        endGame("You died. Restart?");
        return;
    }

    if (food <= 0) {
        gameOver = true;
        food = 0;
        setStory("You run out of food. Hunger slows you down until you cannot continue.");
        updateDisplayOnly();
        endGame("You died. Restart?");
        return;
    }

    if (fuel <= 0 && distance > 0) {
        gameOver = true;
        fuel = 0;
        setStory("Your fuel runs out before reaching the border. You are stranded in the nightmare.");
        updateDisplayOnly();
        endGame("You died. Restart?");
        return;
    }

    if (morale <= 0) {
        gameOver = true;
        morale = 0;
        setStory("Your morale breaks. You give up before reaching Canada.");
        updateDisplayOnly();
        endGame("You died. Restart?");
        return;
    }
}

function updateDisplayOnly() {
    document.getElementById("health").textContent = health;
    document.getElementById("food").textContent = food;
    document.getElementById("fuel").textContent = fuel;
    document.getElementById("money").textContent = money;
    document.getElementById("morale").textContent = morale;
    document.getElementById("distance").textContent = distance;
}

function endGame(message) {
    disableButtons();

    setTimeout(function () {
        let restart = confirm(message);

        if (restart) {
            restartGame();
        }
    }, 200);
}

function disableButtons() {
    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        if (!button.classList.contains("restart-btn")) {
            button.disabled = true;
        }
    });
}

function restartGame() {
    health = 100;
    food = 50;
    fuel = 50;
    money = 25;
    morale = 75;
    distance = 100;
    gameOver = false;

    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = false;
    });

    setStory("You are in Detroit. Supplies are low, the roads are dangerous, and Canada is your best chance.");
    updateDisplayOnly();
}

updateStats();