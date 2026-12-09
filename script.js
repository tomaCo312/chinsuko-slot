const chars = ["ち", "ん", "す", "こ", "う"];

const slot = document.getElementById("slot");
const button = document.getElementById("spinButton");

button.addEventListener("click", () => {

    let result = [];

    for (let i = 0; i < 5; i++) {
        const random =
            chars[Math.floor(Math.random() * chars.length)];

        result.push(random);
    }

    slot.textContent = result.join(" ");
});
