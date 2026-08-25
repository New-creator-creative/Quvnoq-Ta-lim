/* =========================================
   🎓 QUVNOQ TA'LIM
   🧮 MATEMATIKA + 🇬🇧 INGLIZ TILI
   🛒 SHOP + 🌈 FON + ⚡ BONUS
========================================= */


/* =========================================
   💾 SAQLASH
========================================= */

let score =
    Number(localStorage.getItem("qm_score")) || 0;

let level =
    Number(localStorage.getItem("qm_level")) || 1;

let selectedSubject = null;
let selectedGrade = null;
let selectedTopic = null;

let currentQuestion = 0;
let questions = [];
let currentQuestionData = null;

const QUESTIONS_PER_GAME = 10;


/* =========================================
   🛒 SHOP
========================================= */

const SHOP = {

    /* 🧑‍🚀 QAHRAMONLAR */

    cat: {
        name: "Quvnoq mushuk",
        icon: "🐱",
        price: 100,
        type: "character"
    },

    car: {
        name: "Qizil mashina",
        icon: "🚗",
        price: 150,
        type: "character"
    },

    dog: {
        name: "Kuchukcha",
        icon: "🐶",
        price: 200,
        type: "character"
    },

    fox: {
        name: "Tulki",
        icon: "🦊",
        price: 300,
        type: "character"
    },

    panda: {
        name: "Panda",
        icon: "🐼",
        price: 400,
        type: "character"
    },

    unicorn: {
        name: "Unicorn",
        icon: "🦄",
        price: 600,
        type: "character"
    },

    rocket: {
        name: "Raketa",
        icon: "🚀",
        price: 800,
        type: "character"
    },

    king: {
        name: "Matematika qiroli",
        icon: "👑",
        price: 1000,
        type: "character"
    },


    /* 🌈 FONLAR */

    rainbow: {
        name: "Kamalak fon",
        icon: "🌈",
        price: 1500,
        type: "background"
    },

    space: {
        name: "Kosmik fon",
        icon: "🌌",
        price: 2000,
        type: "background"
    },

    castle: {
        name: "Sehrli qal'a",
        icon: "🏰",
        price: 3000,
        type: "background"
    },


    /* ⚡ BONUSLAR */

    hint: {
        name: "Yordam",
        icon: "💡",
        price: 50,
        type: "bonus"
    },

    extraLife: {
        name: "Qo'shimcha imkoniyat",
        icon: "❤️",
        price: 100,
        type: "bonus"
    },

    doublePoints: {
        name: "2× Ball",
        icon: "⚡",
        price: 200,
        type: "bonus"
    },

    mystery: {
        name: "Sirli quti",
        icon: "🎁",
        price: 300,
        type: "bonus"
    }
};


/* =========================================
   🎒 SOTIB OLINGANLAR
========================================= */

let purchasedItems =
    JSON.parse(
        localStorage.getItem("qm_purchased") || "[]"
    );

if (!Array.isArray(purchasedItems)) {
    purchasedItems = [];
}


let selectedCharacter =
    localStorage.getItem("qm_character") || "default";

let selectedBackground =
    localStorage.getItem("qm_background") || "default";


/* BONUSLAR */

let hintCount =
    Number(localStorage.getItem("qm_hint")) || 0;

let extraLife =
    Number(localStorage.getItem("qm_life")) || 0;

let doublePoints =
    Number(localStorage.getItem("qm_double")) || 0;


/* =========================================
   📚 YOSH / SINFLAR
========================================= */

const grades = [

    {
        id: "age3",
        title: "3 yosh",
        icon: "👶",
        subtitle: "Eng boshlang'ich"
    },

    {
        id: "age4",
        title: "4 yosh",
        icon: "🧒",
        subtitle: "Oddiy mashqlar"
    },

    {
        id: "age5",
        title: "5 yosh",
        icon: "🎈",
        subtitle: "Maktabga tayyorgarlik"
    },

    {
        id: "grade1",
        title: "1-sinf",
        icon: "🎒",
        subtitle: "Boshlang'ich"
    },

    {
        id: "grade2",
        title: "2-sinf",
        icon: "📗",
        subtitle: "Boshlang'ich"
    },

    {
        id: "grade3",
        title: "3-sinf",
        icon: "📘",
        subtitle: "Boshlang'ich"
    },

    {
        id: "grade4",
        title: "4-sinf",
        icon: "📙",
        subtitle: "Boshlang'ich"
    },

    {
        id: "grade5",
        title: "5-sinf",
        icon: "📕",
        subtitle: "O'rta daraja"
    },

    {
        id: "grade6",
        title: "6-sinf",
        icon: "📚",
        subtitle: "Yuqoriroq daraja"
    }

];


/* =========================================
   🧮 MATEMATIKA MAVZULARI
========================================= */

const mathTopics = {

    age3: [
        ["🔢", "Sonlar", "1-10"],
        ["🎨", "Ranglar", "Ajratish"],
        ["🔺", "Shakllar", "Oddiy shakllar"],
        ["📏", "Katta-kichik", "Taqqoslash"]
    ],

    age4: [
        ["🔢", "Sonlar", "1-20"],
        ["➕", "Qo'shish", "Oddiy qo'shish"],
        ["➖", "Ayirish", "Oddiy ayirish"],
        ["🔷", "Shakllar", "Geometriya"]
    ],

    age5: [
        ["🔢", "Sonlar", "1-50"],
        ["➕", "Qo'shish", "Misollar"],
        ["➖", "Ayirish", "Misollar"],
        ["📏", "Taqqoslash", "Katta-kichik"]
    ],

    grade1: [
        ["➕", "Qo'shish", "20 ichida"],
        ["➖", "Ayirish", "20 ichida"],
        ["🔢", "Sonlar", "100 gacha"],
        ["📐", "Shakllar", "Geometriya"]
    ],

    grade2: [
        ["➕", "Qo'shish", "100 ichida"],
        ["➖", "Ayirish", "100 ichida"],
        ["✖️", "Ko'paytirish", "Boshlang'ich"],
        ["➗", "Bo'lish", "Boshlang'ich"]
    ],

    grade3: [
        ["✖️", "Ko'paytirish", "Jadval"],
        ["➗", "Bo'lish", "Bo'lish"],
        ["🍕", "Kasrlar", "Boshlang'ich"],
        ["📐", "Geometriya", "Perimetr"]
    ],

    grade4: [
        ["✖️", "Ko'paytirish", "Katta sonlar"],
        ["➗", "Bo'lish", "Katta sonlar"],
        ["🍕", "Kasrlar", "Oddiy kasrlar"],
        ["📐", "Geometriya", "Yuza va perimetr"]
    ],

    grade5: [
        ["🔢", "Sonlar", "Natural sonlar"],
        ["🍕", "Kasrlar", "Kasrlar"],
        ["📊", "Foiz", "Foizlar"],
        ["📐", "Geometriya", "Yuza"]
    ],

    grade6: [
        ["➗", "Kasrlar", "Amallar"],
        ["📊", "Foiz", "Foizli masalalar"],
        ["❌", "Tenglamalar", "Tenglamalar"],
        ["📐", "Geometriya", "Murakkab masalalar"]
    ]

};


/* =========================================
   🇬🇧 INGLIZ TILI MAVZULARI
========================================= */

const englishTopics = {

    age3: [
        ["🔤", "Alphabet", "A-Z"],
        ["🎨", "Colors", "Ranglar"],
        ["🐶", "Animals", "Hayvonlar"],
        ["🍎", "Fruits", "Mevalar"]
    ],

    age4: [
        ["🔤", "Alphabet", "Harflar"],
        ["🔢", "Numbers", "1-10"],
        ["🎨", "Colors", "Ranglar"],
        ["🐱", "Animals", "Hayvonlar"]
    ],

    age5: [
        ["🔢", "Numbers", "1-20"],
        ["👨‍👩‍👧", "Family", "Oila"],
        ["🎨", "Colors", "Ranglar"],
        ["🍎", "Fruits", "Mevalar"]
    ],

    grade1: [
        ["🔤", "Alphabet", "A-Z"],
        ["🔢", "Numbers", "1-20"],
        ["👋", "Greetings", "Salomlashish"],
        ["🎨", "Colors", "Ranglar"]
    ],

    grade2: [
        ["👨‍👩‍👧", "Family", "Oila"],
        ["🐶", "Animals", "Hayvonlar"],
        ["🍎", "Food", "Ovqatlar"],
        ["🏠", "House", "Uy"]
    ],

    grade3: [
        ["📚", "Vocabulary", "Lug'at"],
        ["👤", "Pronouns", "Olmoshlar"],
        ["🟢", "To be", "am/is/are"],
        ["⏰", "Time", "Vaqt"]
    ],

    grade4: [
        ["🟢", "Present Simple", "Hozirgi zamon"],
        ["📚", "Vocabulary", "Lug'at"],
        ["❓", "Questions", "Savollar"],
        ["👨‍👩‍👧", "Family", "Oila"]
    ],

    grade5: [
        ["🟢", "Present Simple", "Present Simple"],
        ["🔵", "Present Continuous", "Present Continuous"],
        ["📚", "Vocabulary", "Lug'at"],
        ["✍️", "Grammar", "Grammatika"]
    ],

    grade6: [
        ["🟢", "Present Simple", "Present Simple"],
        ["🔵", "Present Continuous", "Present Continuous"],
        ["🟣", "Past Simple", "Past Simple"],
        ["📖", "Reading", "Matn o'qish"]
    ]

};


/* =========================================
   🇬🇧 INGLIZ TILI SAVOLLARI
========================================= */

const englishQuestions = {

    age3: [
        {
            q: "Apple 🍎 nima?",
            a: "Olma",
            options: ["Olma", "Mushuk", "Uy"]
        },
        {
            q: "Cat 🐱 nima?",
            a: "Mushuk",
            options: ["It", "Mushuk", "Qush"]
        },
        {
            q: "Red ❤️ qaysi rang?",
            a: "Qizil",
            options: ["Qizil", "Ko'k", "Yashil"]
        }
    ],

    age4: [
        {
            q: "One nechchi?",
            a: "1",
            options: ["1", "2", "3"]
        },
        {
            q: "Dog 🐶 nima?",
            a: "It",
            options: ["Mushuk", "It", "Ot"]
        },
        {
            q: "Blue qaysi rang?",
            a: "Ko'k",
            options: ["Sariq", "Ko'k", "Qizil"]
        }
    ],

    age5: [
        {
            q: "Two nechchi?",
            a: "2",
            options: ["1", "2", "5"]
        },
        {
            q: "Mother nima?",
            a: "Ona",
            options: ["Ota", "Ona", "Aka"]
        },
        {
            q: "Green qaysi rang?",
            a: "Yashil",
            options: ["Yashil", "Qora", "Oq"]
        }
    ],

    grade1: [
        {
            q: "Hello! qanday tarjima qilinadi?",
            a: "Salom!",
            options: ["Salom!", "Xayr!", "Rahmat!"]
        },
        {
            q: "Five nechchi?",
            a: "5",
            options: ["4", "5", "6"]
        },
        {
            q: "Book nima?",
            a: "Kitob",
            options: ["Qalam", "Kitob", "Stol"]
        }
    ],

    grade2: [
        {
            q: "Father nima?",
            a: "Ota",
            options: ["Ona", "Ota", "Singil"]
        },
        {
            q: "House nima?",
            a: "Uy",
            options: ["Maktab", "Uy", "Mashina"]
        },
        {
            q: "Bird nima?",
            a: "Qush",
            options: ["Qush", "Baliq", "It"]
        }
    ],

    grade3: [
        {
            q: "I ___ a student.",
            a: "am",
            options: ["am", "is", "are"]
        },
        {
            q: "She ___ happy.",
            a: "is",
            options: ["am", "is", "are"]
        },
        {
            q: "They ___ friends.",
            a: "are",
            options: ["am", "is", "are"]
        }
    ],

    grade4: [
        {
            q: "He ___ to school every day.",
            a: "goes",
            options: ["go", "goes", "going"]
        },
        {
            q: "I ___ football.",
            a: "play",
            options: ["plays", "play", "playing"]
        },
        {
            q: "She ___ English.",
            a: "speaks",
            options: ["speak", "speaks", "speaking"]
        }
    ],

    grade5: [
        {
            q: "I ___ reading now.",
            a: "am",
            options: ["am", "is", "are"]
        },
        {
            q: "He ___ TV every evening.",
            a: "watches",
            options: ["watch", "watches", "watching"]
        },
        {
            q: "They ___ playing football.",
            a: "are",
            options: ["am", "is", "are"]
        }
    ],

    grade6: [
        {
            q: "Yesterday I ___ to school.",
            a: "went",
            options: ["go", "went", "going"]
        },
        {
            q: "She ___ English every day.",
            a: "studies",
            options: ["study", "studies", "studied"]
        },
        {
            q: "They ___ dinner now.",
            a: "are having",
            options: [
                "have",
                "are having",
                "had"
            ]
        }
    ]

};


/* =========================================
   🔧 YORDAMCHI
========================================= */

function randomNumber(min, max) {

    return Math.floor(
        Math.random() *
        (max - min + 1)
    ) + min;
}


function shuffle(array) {

    return array.sort(
        () => Math.random() - 0.5
    );
}


function makeAnswers(correct) {

    const result = new Set();

    result.add(correct);

    while (result.size < 3) {

        const difference =
            randomNumber(1, 10);

        const fake =
            Math.random() < 0.5
                ? correct + difference
                : correct - difference;

        if (fake >= 0) {
            result.add(fake);
        }
    }

    return shuffle([...result]);
}


/* =========================================
   🖥️ SCREEN
========================================= */

function showScreen(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.add("hidden");

        });

    const screen =
        document.getElementById(id);

    if (screen) {
        screen.classList.remove("hidden");
    }

    updateScore();
}


/* =========================================
   ⭐ TOKEN / BALL
========================================= */

function updateScore() {

    [
        "homeScore",
        "gameScore",
        "shopScore"
    ].forEach(id => {

        const el =
            document.getElementById(id);

        if (el) {
            el.textContent = score;
        }

    });
}


function addScore(amount) {

    score += amount;

    localStorage.setItem(
        "qm_score",
        score
    );

    updateScore();
}


/* =========================================
   🎒 DARAJA
========================================= */

function renderGrades() {

    const container =
        document.getElementById(
            "gradeGrid"
        );

    container.innerHTML = "";

    grades.forEach(grade => {

        const button =
            document.createElement(
                "button"
            );

        button.className =
            "grade-card";

        button.innerHTML = `
            <div class="grade-icon">
                ${grade.icon}
            </div>

            <div class="grade-title">
                ${grade.title}
            </div>

            <div class="grade-subtitle">
                ${grade.subtitle}
            </div>
        `;

        button.onclick = () => {

            selectedGrade =
                grade.id;

            renderTopics();

            showScreen(
                "topicScreen"
            );
        };

        container.appendChild(button);
    });
}


/* =========================================
   📖 MAVZULAR
========================================= */

function renderTopics() {

    const container =
        document.getElementById(
            "topicGrid"
        );

    const title =
        document.getElementById(
            "topicTitle"
        );

    const description =
        document.getElementById(
            "topicDescription"
        );

    container.innerHTML = "";

    const topics =
        selectedSubject === "math"
            ? mathTopics[selectedGrade]
            : englishTopics[selectedGrade];

    title.textContent =
        selectedSubject === "math"
            ? "🧮 Matematika mavzulari"
            : "🇬🇧 Ingliz tili mavzulari";

    description.textContent =
        "Mavzuni tanlang 👇";

    topics.forEach((topic, index) => {

        const button =
            document.createElement(
                "button"
            );

        button.className =
            "topic-card";

        button.innerHTML = `
            <div class="topic-icon">
                ${topic[0]}
            </div>

            <h3>
                ${topic[1]}
            </h3>

            <p>
                ${topic[2]}
            </p>
        `;

        button.onclick = () => {

            selectedTopic = index;

            startGame();
        };

        container.appendChild(button);
    });
}


/* =========================================
   🧮 MATEMATIKA SAVOLI
========================================= */

function createMathQuestion() {

    let a;
    let b;
    let answer;
    let question;

    if (
        selectedGrade === "age3" ||
        selectedGrade === "age4" ||
        selectedGrade === "age5" ||
        selectedGrade === "grade1"
    ) {

        a = randomNumber(1, 10);
        b = randomNumber(1, 10);

        if (
            Math.random() < 0.5
        ) {

            answer = a + b;

            question =
                `${a} + ${b} = ?`;

        } else {

            if (b > a) {
                [a, b] = [b, a];
            }

            answer = a - b;

            question =
                `${a} − ${b} = ?`;
        }

    } else if (
        selectedGrade === "grade2" ||
        selectedGrade === "grade3"
    ) {

        a = randomNumber(2, 12);
        b = randomNumber(2, 10);

        if (
            Math.random() < 0.5
        ) {

            answer = a * b;

            question =
                `${a} × ${b} = ?`;

        } else {

            answer = a;

            question =
                `${a * b} ÷ ${b} = ?`;
        }

    } else {

        a = randomNumber(10, 50);
        b = randomNumber(2, 10);

        if (
            Math.random() < 0.5
        ) {

            answer = a + b;

            question =
                `${a} + ${b} = ?`;

        } else {

            answer = a * b;

            question =
                `${a} × ${b} = ?`;
        }
    }

    return {

        question: question,

        answer: answer,

        answers:
            makeAnswers(answer)
    };
}


/* =========================================
   🎮 O'YIN
========================================= */

function startGame() {

    currentQuestion = 0;

    questions = [];

    for (
        let i = 0;
        i < QUESTIONS_PER_GAME;
        i++
    ) {

        if (
            selectedSubject === "math"
        ) {

            questions.push(
                createMathQuestion()
            );

        } else {

            const list =
                englishQuestions[
                    selectedGrade
                ];

            const item =
                list[
                    i % list.length
                ];

            questions.push({

                question: item.q,

                answer: item.a,

                answers:
                    shuffle(
                        [...item.options]
                    )

            });
        }
    }

    showScreen(
        "gameScreen"
    );

    loadQuestion();
}


/* =========================================
   ❓ SAVOL
========================================= */

function loadQuestion() {

    if (
        currentQuestion >=
        QUESTIONS_PER_GAME
    ) {

        finishGame();

        return;
    }

    currentQuestionData =
        questions[
            currentQuestion
        ];

    document.getElementById(
        "questionNumber"
    ).textContent =
        currentQuestion + 1;

    document.getElementById(
        "levelNumber"
    ).textContent =
        level;

    document.getElementById(
        "question"
    ).textContent =
        currentQuestionData.question;

    document.getElementById(
        "gameMessage"
    ).textContent =
        "Javobni tanla 👇";

    document.getElementById(
        "nextButton"
    ).classList.add(
        "hidden"
    );

    document.getElementById(
        "progressFill"
    ).style.width =
        (
            (
                currentQuestion + 1
            )
            /
            QUESTIONS_PER_GAME
            *
            100
        ) + "%";

    renderAnswers();
}


/* =========================================
   🔘 JAVOBLAR
========================================= */

function renderAnswers() {

    const container =
        document.getElementById(
            "answers"
        );

    container.innerHTML = "";

    const colors = [
        "red",
        "blue",
        "green"
    ];

    currentQuestionData
        .answers
        .forEach(
            (answer, index) => {

                const button =
                    document.createElement(
                        "button"
                    );

                button.className =
                    `answer ${colors[index]}`;

                button.textContent =
                    answer;

                button.onclick = () => {

                    checkAnswer(
                        answer,
                        button
                    );
                };

                container.appendChild(
                    button
                );
            }
        );
}


/* =========================================
   💡 YORDAM BONUSI
========================================= */

function useHint() {

    if (hintCount <= 0) {

        alert(
            "💡 Sizda Yordam bonusi yo'q!"
        );

        return;
    }

    hintCount--;

    localStorage.setItem(
        "qm_hint",
        hintCount
    );

    const buttons =
        document.querySelectorAll(
            ".answer"
        );

    buttons.forEach(
        button => {

            if (
                String(button.textContent)
                !==
                String(
                    currentQuestionData.answer
                )
            ) {

                button.disabled = true;
                button.style.opacity = "0.35";
            }
        }
    );

    alert(
        "💡 Noto'g'ri javoblardan ba'zilari olib tashlandi!"
    );
}


/* =========================================
   ⚡ 2× BALL
========================================= */

function getRewardAmount() {

    if (doublePoints > 0) {

        doublePoints--;

        localStorage.setItem(
            "qm_double",
            doublePoints
        );

        return 20;
    }

    return 10;
}


/* =========================================
   ❤️ QO'SHIMCHA IMKONIYAT
========================================= */

function useExtraLife() {

    if (extraLife <= 0) {
        return false;
    }

    extraLife--;

    localStorage.setItem(
        "qm_life",
        extraLife
    );

    return true;
}


/* =========================================
   🎁 SIRLI QUTI
========================================= */

function useMysteryBox() {

    const reward =
        randomNumber(
            50,
            500
        );

    addScore(reward);

    alert(
        `🎁 Sirli qutidan ${reward} ⭐ chiqdi!`
    );
}


/* =========================================
   ✅ JAVOBNI TEKSHIRISH
========================================= */

function checkAnswer(
    answer,
    button
) {

    const buttons =
        document.querySelectorAll(
            ".answer"
        );

    buttons.forEach(
        btn => {
            btn.disabled = true;
        }
    );

    const message =
        document.getElementById(
            "gameMessage"
        );

    if (
        String(answer) ===
        String(
            currentQuestionData.answer
        )
    ) {

        const reward =
            getRewardAmount();

        addScore(reward);

        message.textContent =
            `🎉 To'g'ri! +${reward} ⭐`;

        button.classList.add(
            "correct-animation"
        );

    } else {

        message.textContent =
            `❌ Noto'g'ri! To'g'ri javob: ${currentQuestionData.answer}`;

        button.classList.add(
            "wrong-animation"
        );
    }

    document.getElementById(
        "nextButton"
    ).classList.remove(
        "hidden"
    );
}


/* =========================================
   ➡️ KEYINGI SAVOL
========================================= */

function nextQuestion() {

    currentQuestion++;

    loadQuestion();
}


/* =========================================
   🏆 O'YIN TUGADI
========================================= */

function finishGame() {

    level++;

    localStorage.setItem(
        "qm_level",
        level
    );

    addScore(50);

    document.getElementById(
        "question"
    ).textContent =
        "🎉 Tabriklaymiz!";

    document.getElementById(
        "answers"
    ).innerHTML = "";

    document.getElementById(
        "gameMessage"
    ).textContent =
        "🏆 Bosqich tugadi! +50 ⭐";

    const next =
        document.getElementById(
            "nextButton"
        );

    next.classList.remove(
        "hidden"
    );

    next.textContent =
        "🔄 Yana o'ynash";
}


/* =========================================
   🌈 FONNI QO'LLASH
========================================= */

function applyBackground() {

    const body =
        document.body;

    body.style.background = "";

    if (
        selectedBackground ===
        "rainbow"
    ) {

        body.style.background =
            "linear-gradient(135deg,#ff9ecb,#ffd43b,#74c0fc)";
    }

    else if (
        selectedBackground ===
        "space"
    ) {

        body.style.background =
            "linear-gradient(135deg,#141e30,#243b55)";
    }

    else if (
        selectedBackground ===
        "castle"
    ) {

        body.style.background =
            "linear-gradient(135deg,#845ef7,#d0bfff,#74c0fc)";
    }

    else {

        body.style.background =
            "linear-gradient(135deg,#74c0fc,#ff9ecb)";
    }
}


/* =========================================
   🧑‍🚀 QAHRAMON
========================================= */

function updateCharacter() {

    const item =
        SHOP[selectedCharacter];

    const icon =
        item
            ? item.icon
            : "🐰";

    const home =
        document.getElementById(
            "homeCharacter"
        );

    const game =
        document.getElementById(
            "gameCharacter"
        );

    if (home) {
        home.textContent =
            icon;
    }

    if (game) {
        game.textContent =
            icon;
    }
}


/* =========================================
   💾 SAVE
========================================= */

function saveGame() {

    localStorage.setItem(
        "qm_score",
        score
    );

    localStorage.setItem(
        "qm_level",
        level
    );

    localStorage.setItem(
        "qm_purchased",
        JSON.stringify(
            purchasedItems
        )
    );

    localStorage.setItem(
        "qm_character",
        selectedCharacter
    );

    localStorage.setItem(
        "qm_background",
        selectedBackground
    );

    localStorage.setItem(
        "qm_hint",
        hintCount
    );

    localStorage.setItem(
        "qm_life",
        extraLife
    );

    localStorage.setItem(
        "qm_double",
        doublePoints
    );
}


/* =========================================
   🛒 SHOP CHIZISH
========================================= */

function renderShop(
    category = "characters"
) {

    const container =
        document.getElementById(
            "shopItems"
        );

    if (!container) return;

    container.innerHTML = "";

    let items =
        Object.entries(SHOP)
        .filter(
            ([id, item]) => {

                if (
                    category ===
                    "characters"
                ) {
                    return (
                        item.type ===
                        "character"
                    );
                }

                if (
                    category ===
                    "backgrounds"
                ) {
                    return (
                        item.type ===
                        "background"
                    );
                }

                return (
                    item.type ===
                    "bonus"
                );
            }
        );


    items.forEach(
        ([id, item]) => {

            const owned =
                purchasedItems
                    .includes(id);

            const selected =
                id ===
                selectedCharacter
                ||
                id ===
                selectedBackground;

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "shop-card";

            let buttonText =
                "🛒 Sotib olish";

            if (selected) {

                buttonText =
                    "✅ Tanlangan";

            } else if (owned) {

                buttonText =
                    "⭐ Tanlash";
            }


            card.innerHTML = `

                <div class="shop-card-icon">
                    ${item.icon}
                </div>

                <h3>
                    ${item.name}
                </h3>

                <div class="shop-price">
                    ⭐ ${item.price}
                </div>

                ${
                    item.type === "bonus"
                        ? `
                            <p>
                                ⚡ Bonus
                            </p>
                        `
                        : ""
                }

                <button
                    class="shop-buy"
                    data-id="${id}"
                >
                    ${buttonText}
                </button>
            `;


            container.appendChild(
                card
            );
        }
    );


    container
        .querySelectorAll(
            ".shop-buy"
        )
        .forEach(
            button => {

                button.onclick = () => {

                    buyShopItem(
                        button.dataset.id
                    );

                };
            }
        );
}


/* =========================================
   💰 SOTIB OLISH
========================================= */

function buyShopItem(id) {

    const item =
        SHOP[id];

    if (!item) return;


    /* OLDIN OLINGAN */

    if (
        purchasedItems
            .includes(id)
    ) {

        if (
            item.type ===
            "bonus"
        ) {

            activateBonus(id);

        } else {

            selectItem(id);
        }

        return;
    }


    /* ⭐ TOKEN TEKSHIRISH */

    if (
        score <
        item.price
    ) {

        alert(
            `❌ Ball yetarli emas!\n\n` +
            `Kerak: ${item.price} ⭐\n` +
            `Sizda: ${score} ⭐`
        );

        return;
    }


    /* 💰 TO'LOV */

    score -=
        item.price;


    purchasedItems.push(
        id
    );


    /* ⚡ BONUS */

    if (
        item.type ===
        "bonus"
    ) {

        activateBonus(id);

    }


    /* 🧑‍🚀 QAHRAMON */

    if (
        item.type ===
        "character"
    ) {

        selectedCharacter =
            id;
    }


    /* 🌈 FON */

    if (
        item.type ===
        "background"
    ) {

        selectedBackground =
            id;

        applyBackground();
    }


    saveGame();

    updateScore();

    updateCharacter();

    renderShop(
        getActiveShopTab()
    );

    renderInventory();


    alert(
        `🎉 ${item.name} olindi!`
    );
}


/* =========================================
   ⚡ BONUSNI FAOLLASHTIRISH
========================================= */

function activateBonus(id) {

    if (
        id === "hint"
    ) {

        hintCount++;

        alert(
            "💡 Yordam bonusi qo'shildi!"
        );
    }


    else if (
        id === "extraLife"
    ) {

        extraLife++;

        alert(
            "❤️ Qo'shimcha imkoniyat qo'shildi!"
        );
    }


    else if (
        id === "doublePoints"
    ) {

        doublePoints += 5;

        alert(
            "⚡ 2× Ball bonusi qo'shildi!\n5 ta savolda ishlaydi."
        );
    }


    else if (
        id === "mystery"
    ) {

        useMysteryBox();
    }

    saveGame();
}


/* =========================================
   🎯 TANLASH
========================================= */

function selectItem(id) {

    const item =
        SHOP[id];

    if (!item) return;


    if (
        item.type ===
        "character"
    ) {

        selectedCharacter =
            id;
    }


    if (
        item.type ===
        "background"
    ) {

        selectedBackground =
            id;

        applyBackground();
    }


    saveGame();

    updateCharacter();

    renderShop(
        getActiveShopTab()
    );

    renderInventory();
}


/* =========================================
   📂 SHOP TAB
========================================= */

function getActiveShopTab() {

    const tab =
        document.querySelector(
            ".shop-tab.active"
        );

    return tab
        ? tab.dataset.shopTab
        : "characters";
}


document
    .querySelectorAll(
        ".shop-tab"
    )
    .forEach(tab => {

        tab.onclick = () => {

            document
                .querySelectorAll(
                    ".shop-tab"
                )
                .forEach(
                    t =>
                        t.classList
                            .remove(
                                "active"
                            )
                );

            tab.classList.add(
                "active"
            );

            renderShop(
                tab.dataset.shopTab
            );
        };

    });


/* =========================================
   🎒 INVENTAR
========================================= */

function renderInventory() {

    const container =
        document.getElementById(
            "inventoryItems"
        );

    if (!container) return;

    container.innerHTML = "";


    if (
        purchasedItems.length === 0
    ) {

        container.innerHTML = `

            <div
                style="
                    grid-column:1/-1;
                    text-align:center;
                    padding:30px;
                "
            >

                <div
                    style="
                        font-size:65px;
                    "
                >
                    🎒
                </div>

                <h3>
                    Inventar bo'sh
                </h3>

                <p>
                    Do'kondan biror narsa ol!
                </p>

            </div>
        `;

        return;
    }


    purchasedItems.forEach(
        id => {

            const item =
                SHOP[id];

            if (!item) return;


            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "inventory-card";


            const selected =
                id ===
                selectedCharacter
                ||
                id ===
                selectedBackground;


            card.innerHTML = `

                <div class="inventory-icon">
                    ${item.icon}
                </div>

                <h3>
                    ${item.name}
                </h3>

                ${
                    item.type === "bonus"

                        ? `
                            <p>
                                ⚡ Bonus
                            </p>

                            <button
                                class="inventory-select"
                                data-bonus="${id}"
                            >
                                ⚡ Ishlatish
                            </button>
                        `

                        : `
                            <button
                                class="
                                    inventory-select
                                    ${
                                        selected
                                            ? "inventory-selected"
                                            : ""
                                    }
                                "
                                data-id="${id}"
                            >
                                ${
                                    selected
                                        ? "✅ Tanlangan"
                                        : "⭐ Tanlash"
                                }
                            </button>
                        `
                }
            `;


            container.appendChild(
                card
            );
        }
    );


    container
        .querySelectorAll(
            "[data-id]"
        )
        .forEach(
            button => {

                button.onclick = () => {

                    selectItem(
                        button.dataset.id
                    );
                };

            }
        );


    container
        .querySelectorAll(
            "[data-bonus]"
        )
        .forEach(
            button => {

                button.onclick = () => {

                    activateBonus(
                        button.dataset.bonus
                    );

                    renderInventory();
                };

            }
        );
}


/* =========================================
   🏆 BOSQICHLAR
========================================= */

function renderLevels() {

    const container =
        document.getElementById(
            "levelsContainer"
        );

    if (!container) return;

    container.innerHTML = "";


    for (
        let i = 1;
        i <= 100;
        i++
    ) {

        const unlocked =
            i <= level;

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "level-card";

        card.innerHTML = `

            <div
                style="
                    font-size:35px;
                "
            >
                ${
                    unlocked
                        ? "🏆"
                        : "🔒"
                }
            </div>

            <div>

                <h3>
                    ${i}-bosqich
                </h3>

                <p>
                    ${
                        unlocked
                            ? "Ochilgan"
                            : "Yopiq"
                    }
                </p>

            </div>
        `;

        container.appendChild(
            card
        );
    }
}


/* =========================================
   🖱️ FAN TANLASH
========================================= */

document
    .querySelectorAll(
        ".subject-card"
    )
    .forEach(
        button => {

            button.onclick = () => {

                selectedSubject =
                    button.dataset.subject;

                renderGrades();

                showScreen(
                    "gradeScreen"
                );
            };

        }
    );


/* =========================================
   ▶️ O'YNASH
========================================= */

document
    .getElementById(
        "playButton"
    )
    .onclick = () => {

        showScreen(
            "subjectScreen"
        );
    };


/* =========================================
   🏠 ORQAGA
========================================= */

document
    .getElementById(
        "backSubjectHome"
    )
    .onclick = () => {

        showScreen(
            "homeScreen"
        );
    };


document
    .getElementById(
        "backGradeSubject"
    )
    .onclick = () => {

        showScreen(
            "subjectScreen"
        );
    };


document
    .getElementById(
        "backTopicGrade"
    )
    .onclick = () => {

        showScreen(
            "gradeScreen"
        );
    };


document
    .getElementById(
        "backHomeButton"
    )
    .onclick = () => {

        showScreen(
            "homeScreen"
        );
    };


document
    .querySelectorAll(
        ".backButton"
    )
    .forEach(
        button => {

            button.onclick = () => {

                showScreen(
                    "homeScreen"
                );
            };

        }
    );


/* =========================================
   ➡️ KEYINGI SAVOL
========================================= */

document
    .getElementById(
        "nextButton"
    )
    .onclick = () => {

        if (
            currentQuestion >=
            QUESTIONS_PER_GAME
        ) {

            startGame();

        } else {

            nextQuestion();
        }
    };


/* =========================================
   🛒 DO'KON
========================================= */

document
    .getElementById(
        "shopButton"
    )
    .onclick = () => {

        renderShop(
            "characters"
        );

        document
            .querySelectorAll(
                ".shop-tab"
            )
            .forEach(
                tab =>
                    tab.classList
                        .remove(
                            "active"
                        )
            );

        const firstTab =
            document.querySelector(
                '[data-shop-tab="characters"]'
            );

        if (firstTab) {
            firstTab.classList.add(
                "active"
            );
        }

        showScreen(
            "shopScreen"
        );
    };


/* =========================================
   🎒 INVENTAR
========================================= */

document
    .getElementById(
        "inventoryButton"
    )
    .onclick = () => {

        renderInventory();

        showScreen(
            "inventoryScreen"
        );
    };


/* =========================================
   🏆 BOSQICHLAR
========================================= */

document
    .getElementById(
        "levelsButton"
    )
    .onclick = () => {

        renderLevels();

        showScreen(
            "levelsScreen"
        );
    };


/* =========================================
   🚀 BOSHLASH
========================================= */

updateScore();

updateCharacter();

applyBackground();

renderShop(
    "characters"
);

renderInventory();

renderLevels();

showScreen(
    "homeScreen"
);