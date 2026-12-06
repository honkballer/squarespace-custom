
let sentences = [];

const cards = Array.from(
    document.querySelectorAll(".card")
);

const displayed = cards.map(() => null);

async function loadSentences() {
    try {
        const response = await fetch("sentences.txt", {
            cache: "no-cache"
        });

        if (!response.ok) {
            throw new Error("Unable to load sentences.");
        }

        const text = await response.text();

        sentences = [...new Set(
            text
                .split(/\r?\n/)
                .map(line => line.trim())
                .filter(line => line.length > 0)
        )];

        if (sentences.length === 0) {
            throw new Error("No sentences found.");
        }

        cards.forEach((card, index) => {
            showRandomSentence(index);
        });

    } catch (error) {
        cards.forEach(card => {
            card.querySelector("span").textContent =
                "No sentences available.";
        });

        console.error(error);
    }
}

function showRandomSentence(cardIndex) {
    if (sentences.length === 0) return;

    // Exclude all currently displayed sentences.
    let available = sentences.filter(
        sentence => !displayed.includes(sentence)
    );

    // If no unused sentences remain, avoid duplicates
    // on the other cards wherever possible.
    if (available.length === 0) {
        available = sentences.filter(sentence =>
            !displayed.some((value, index) =>
                index !== cardIndex && value === sentence
            )
        );
    }

    // Fallback for very small sentence collections.
    if (available.length === 0) {
        available = sentences.filter(
            sentence => sentence !== displayed[cardIndex]
        );
    }

    if (available.length === 0) {
        available = sentences;
    }

    const randomIndex = Math.floor(
        Math.random() * available.length
    );

    const selected = available[randomIndex];

    displayed[cardIndex] = selected;

    cards[cardIndex].querySelector("span").textContent =
        selected;
}

cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        showRandomSentence(index);
    });
});

loadSentences();

function shuffleAll() {
    if (sentences.length === 0) return;

    const previous = [...displayed];

    let available = sentences.filter(
        sentence => !previous.includes(sentence)
    );

    // Use the existing selection logic if there
    // are not enough completely new sentences.
    if (available.length < cards.length) {
        cards.forEach((card, index) => {
            showRandomSentence(index);
        });
        return;
    }

    cards.forEach((card, index) => {
        const randomIndex = Math.floor(
            Math.random() * available.length
        );

        const selected = available.splice(
            randomIndex, 1
        )[0];

        displayed[index] = selected;
        card.querySelector("span").textContent = selected;
    });
}

document.getElementById("shuffle-all")
    .addEventListener("click", shuffleAll);
