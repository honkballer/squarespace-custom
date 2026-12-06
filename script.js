
let sentences = [];
let previousIndex = -1;

const card = document.getElementById("card");
const sentence = document.getElementById("sentence");

async function loadSentences() {
    try {
        const response = await fetch("sentences.txt", {
            cache: "no-cache"
        });

        if (!response.ok) {
            throw new Error("Unable to load sentences.");
        }

        const text = await response.text();

        sentences = text
            .split(/\r?\n/)
            .map(line => line.trim())
            .filter(line => line.length > 0);

        if (sentences.length === 0) {
            throw new Error("No sentences found.");
        }

        showRandomSentence();

    } catch (error) {
        sentence.textContent = "No sentences available.";
        console.error(error);
    }
}

function showRandomSentence() {
    if (sentences.length === 0) return;

    let index;

    do {
        index = Math.floor(Math.random() * sentences.length);
    } while (
        index === previousIndex &&
        sentences.length > 1
    );

    sentence.textContent = sentences[index];
    previousIndex = index;
}

card.addEventListener("click", showRandomSentence);

loadSentences();
