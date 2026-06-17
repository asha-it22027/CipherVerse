const questions = [
    {
        question: "What is the primary goal of cryptography?",
        options: ["To make messages longer", "To secure communication", "To delete data", "To increase internet speed"],
        answer: 1
    },
    {
        question: "Which of the following is a classical cipher?",
        options: ["AES", "RSA", "Caesar Cipher", "SHA-256"],
        answer: 2
    },
    {
        question: "In Caesar Cipher, if the shift is 3, 'A' becomes?",
        options: ["B", "C", "D", "E"],
        answer: 2
    },
    {
        question: "What type of cipher is the Vigenere Cipher?",
        options: ["Monoalphabetic", "Polyalphabetic", "Asymmetric", "Hash function"],
        answer: 1
    },
    {
        question: "Which machine was used by Germany in WWII to encrypt messages?",
        options: ["Enigma", "Turing", "Colossus", "Altair"],
        answer: 0
    },
    {
        question: "Cryptography with a single key for both encryption and decryption is called?",
        options: ["Asymmetric", "Symmetric", "Public Key", "Hybrid"],
        answer: 1
    },
    {
        question: "The process of converting ciphertext to plaintext is called?",
        options: ["Encryption", "Hashing", "Decryption", "Encoding"],
        answer: 2
    },
    {
        question: "What is the key in a Caesar Cipher?",
        options: ["A word", "A number", "A matrix", "A picture"],
        answer: 1
    },
    {
        question: "The Playfair cipher encrypts letters in?",
        options: ["Singles", "Pairs", "Triplets", "Quads"],
        answer: 1
    },
    {
        question: "Which cipher uses a matrix for its encryption process?",
        options: ["Caesar", "Vigenere", "Hill Cipher", "Morse Code"],
        answer: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

document.addEventListener('DOMContentLoaded', () => {
    const quizContainer = document.getElementById('quiz-container');
    const resultContainer = document.getElementById('result-container');
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const progressEl = document.getElementById('progress-bar-inner');
    const currentNumEl = document.getElementById('current-question-num');
    const totalNumEl = document.getElementById('total-questions');
    const scoreEl = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-btn');

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        quizContainer.style.display = 'block';
        resultContainer.style.display = 'none';
        totalNumEl.innerText = questions.length;
        showQuestion();
    }

    function showQuestion() {
        const q = questions[currentQuestionIndex];
        questionEl.innerText = q.question;
        optionsEl.innerHTML = '';
        currentNumEl.innerText = currentQuestionIndex + 1;
        
        const progress = ((currentQuestionIndex) / questions.length) * 100;
        progressEl.style.width = `${progress}%`;

        q.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = option;
            btn.onclick = () => selectOption(index);
            optionsEl.appendChild(btn);
        });
    }

    function selectOption(index) {
        if (index === questions[currentQuestionIndex].answer) {
            score++;
        }
        
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }

    function showResults() {
        progressEl.style.width = '100%';
        quizContainer.style.display = 'none';
        resultContainer.style.display = 'block';
        scoreEl.innerText = `${score} / ${questions.length}`;
    }

    restartBtn.onclick = startQuiz;

    startQuiz();
});
