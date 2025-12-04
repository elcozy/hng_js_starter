// question bank?
// {
//     question: "What is the capital of Nigeria?",
//     choices: ["Ibadan", "Lagos", "Abuja", "Lafia"],
//     answer: 2,
// },

const question_bank = [
    // question_desc
    // question_options
    // answer
    {
        question: "What is the capital of Nigeria?",
        choices: ["Ibadan", "Lagos", "Abuja", "Lafia"],
        answer: 2,
    },
    {
        question: "Who was the first President of Nigeria?",
        choices: [
            "Nnamdi Azikiwe",
            "Olusegun Obasanjo",
            "Muhammadu Buhari",
            "Ahmadou Ahidjo",
        ],
        answer: 0,
    },
    {
        question:
            "Which of these is the largest city in Nigeria by population?",
        choices: ["Abuja", "Port Harcourt", "Lagos", "Kano"],
        answer: 2,
    },
    {
        question: "What is the official language of Nigeria?",
        choices: ["French", "Yoruba", "Hausa", "English"],
        answer: 3,
    },
    {
        question: "Which Nigerian state is known as the 'coal city'?",
        choices: ["Enugu", "Kaduna", "Kano", "Ogun"],
        answer: 0,
    },
    {
        question: "Which river is the longest in Nigeria?",
        choices: ["Niger River", "Benue River", "Zambezi River", "Volta River"],
        answer: 0,
    },
    {
        question: "What is the national currency of Nigeria?",
        choices: ["Naira", "Cedi", "Shilling", "Pound"],
        answer: 0,
    },
    {
        question: "Which Nigerian musician is known as 'Afrobeat King'?",
        choices: ["Fela Kuti", "Burna Boy", "Wizkid", "Davido"],
        answer: 0,
    },
    {
        question:
            "In which year did Nigeria gain its independence from Britain?",
        choices: ["1960", "1957", "1970", "1949"],
        answer: 0,
    },
    {
        question: "What is the national animal of Nigeria?",
        choices: ["Lion", "Eagle", "Elephant", "Horse"],
        answer: 1,
    },
    {
        question: "Which of these is the most widely spoken Nigerian language?",
        choices: ["Igbo", "Hausa", "Yoruba", "Pidgin English"],
        answer: 3,
    },
    {
        question: "Who is the founder of the Nigerian independence movement?",
        choices: [
            "Nnamdi Azikiwe",
            "Obafemi Awolowo",
            "Sani Abacha",
            "Herbert Macaulay",
        ],
        answer: 3,
    },
    {
        question: "Which Nigerian state is the 'Home of Hospitality'?",
        choices: ["Delta", "Kano", "Enugu", "Benue"],
        answer: 0,
    },
    {
        question: "Which Nigerian state is known as the 'Farming State'?",
        choices: ["Ogun", "Kwara", "Kaduna", "Benue"],
        answer: 3,
    },
    {
        question: "Which famous Nigerian author wrote 'Things Fall Apart'?",
        choices: ["Chinua Achebe", "Wole Soyinka", "Ngozi Adichie", "Ben Okri"],
        answer: 0,
    },
    {
        question: "What is the largest ethnic group in Nigeria?",
        choices: ["Yoruba", "Hausa", "Igbo", "Fulani"],
        answer: 1,
    },
    {
        question: "What is the name of Nigeria's national football team?",
        choices: [
            "Super Eagles",
            "Black Stars",
            "Bafana Bafana",
            "Indomitable Lions",
        ],
        answer: 0,
    },
    {
        question: "Which Nigerian city is famous for its large oil refineries?",
        choices: ["Port Harcourt", "Kano", "Abuja", "Lagos"],
        answer: 0,
    },
    {
        question: "Which Nigerian state is home to the Ogbunike Caves?",
        choices: ["Anambra", "Ogun", "Benue", "Enugu"],
        answer: 3,
    },
    {
        question:
            "Which year did Nigeria host the African Cup of Nations (AFCON) for the first time?",
        choices: ["1980", "1994", "2000", "2013"],
        answer: 0,
    },
];

const questions_selected = [];
let curr_question = 0;
const createQuestionCard = () => {
    console.log("createQuiz");

    const question_number = document.getElementById("question_number");
    const current_question = document.getElementById("current_question");
    const quiz_question_container = document.createElement("div");
    const question_title = document.createElement("h1");
    const question_choices = document.createElement("div");

    if (question_number)
        question_number.textContent = `Question ${curr_question + 1} / ${
            question_bank.length
        }`;
    //add classnames
    quiz_question_container.className = "quiz_question_container";
    question_title.className = "question_title";
    question_choices.className = "question_choices";

    const randomIdx = Math.floor(
        Math.random() * (question_bank.length - 0) + 0
    );
    console.log(randomIdx, Math.floor(randomIdx));
    const selectedQuestion = question_bank[curr_question];
    // const selectedQuestion = question_bank[randomIdx];

    question_title.textContent = selectedQuestion.question;

    const shuffle = (arr) => {
        // return arr;
        return [...arr].sort(() => Math.random() - 0.5);
    };
    console.log(selectedQuestion.choices);
    //loop and eventslisters.

    const test3 = [1, 2, 3, 4, 5, 6, 7, "string"];

    const test4 = test3.map((e, i) => {
        return `${e}` + "added";
        // console.log({ e, i });
    });
    console.log(test3, test4);

    let text = "";
    let i = 0;
    let isValid = true;

    // while (isValid) {
    //     text += "The number is " + i;
    //     i++;
    //     if(date ===12:00){
    //         isValid =  false
    //     }
    // }

    // for (let i = 0; i < ; i++) {
    //     text += "The number is " + i + "<br>";
    // }

    // memoize, lazyload,  --> promise, async function (Lukuman)

    // test3.forEach(()=>)

    shuffle(selectedQuestion.choices).forEach((val, idx) => {
        const btn = document.createElement("button");
        btn.textContent = val;
        // btn.onclick =(()=>{ })

        btn.addEventListener("click", () => {
            const findItemIdx = selectedQuestion.choices.findIndex(
                (curr) => curr === val
            );
            const isAnswerCorrect = findItemIdx === selectedQuestion.answer;
            console.log("Answer Correct:", isAnswerCorrect);
        });
        question_choices.appendChild(btn);
    });

    quiz_question_container.appendChild(question_title);
    quiz_question_container.appendChild(question_choices);

    // replace current question
    if (current_question) {
        current_question.innerHTML = "";
        current_question.appendChild(quiz_question_container);
    }
};
const createQuiz = () => {
    const prev_btn = document.getElementById("prev_btn");
    const next_btn = document.getElementById("next_btn");

    prev_btn?.addEventListener("click", () => {
        if (curr_question === 0) return;
        curr_question -= 1;
        // curr_question--;
        // curr_question = curr_question - 1;

        console.log(curr_question);
        createQuestionCard();
    });
    next_btn?.addEventListener("click", () => {
        if (curr_question === question_bank.length - 1) return;

        curr_question += 1;
        // curr_question++;
        // curr_question = curr_question + 1;
        console.log(curr_question);
        createQuestionCard();
    });
    createQuestionCard();
};

createQuiz();

// spread operation array
const spreadOpreator = () => {
    // const shuffle = (arr) => {
    // return [...arr].sort(() => Math.random() - 0.5);
    const arr1 = [1, 2, 45, 6, 6];
    const arr2 = [796, 67, 4564, 4, 467];

    const arr3 = [...arr1, ...arr2]; // [1, 2, 45, 6, 6,796, 67, 4564, 4, 467]
    const arr4 = [arr1, arr2]; //[[1, 2, 45, 6, 6], [796, 67, 4564, 4, 467]]

    console.log("arr1", arr1);
    console.log("arr2", arr2);
    console.log("arr3", arr3, arr3.length);
    console.log("arr4", arr4, arr4.length);
    // };
};
// spreadOpreator();
//end of spread operator

const numb = 9;
const bkTick = `hello worlds ${numb}`;

const bkTickdd = "hello worlds" + numb;
