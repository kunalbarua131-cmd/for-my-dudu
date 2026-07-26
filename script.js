// 15 Questions Data
const quizData = [
    {
        q: "1. What do I like the most?",
        opts: ["A. Sleeping", "B. Eating", "C. Shopping", "D. Travelling"],
        ans: "D. Travelling"
    },
    {
        q: "2. What’s my favorite way to spend time with you?",
        opts: ["A. Watching movies", "B. Going on a date", "C. Talking for hours", "D. Any time together (only both of us)"],
        ans: "D. Any time together (only both of us)"
    },
    {
        q: "3. If I say “I’m fine,” what does it usually mean?",
        opts: ["A. I’m really fine", "B. I want you to ask again", "C. I’m angry", "D. I want food"],
        ans: "C. I’m angry"
    },
    {
        q: "4. What should you never forget?",
        opts: ["A. My birthday", "B. Our anniversary", "C. Special dates", "D. All of the above"],
        ans: "D. All of the above"
    },
    {
        q: "5. What makes me feel most loved?",
        opts: ["A. Sweet messages", "B. Quality time", "C. Hugs", "D. All of the above"],
        ans: "D. All of the above"
    },
    {
        q: "6. If we disagree, what’s the best way to solve it?",
        opts: ["A. Stop talking", "B. Shout", "C. Talk calmly and understand each other", "D. Block each other"],
        ans: "C. Talk calmly and understand each other"
    },
    {
        q: "7. What’s my favorite season?",
        opts: ["A. Summer", "B. Winter", "C. Monsoon", "D. Spring"],
        ans: "C. Monsoon"
    },
    {
        q: "8. Which emoji do I use the most?",
        opts: ["A. 🥲", "B. 😂", "C. 🥹", "D. 😒"],
        ans: "D. 😒"
    },
    {
        q: "9. What annoys me the most?",
        opts: ["A. Being ignored", "B. Being late", "C. Loud noises", "D. Messy rooms"],
        ans: "A. Being ignored"
    },
    {
        q: "10. My dream date would be:",
        opts: ["A. Beach walk", "B. Movie night", "C. Candlelight dinner", "D. Road trip"],
        ans: "A. Beach walk"
    },
    {
        q: "11. Which dessert do I like the most?",
        opts: ["A. Ice cream", "B. Cake", "C. Brownie", "D. Rasgulla"],
        ans: "B. Cake"
    },
    {
        q: "12. What’s my favorite drink?",
        opts: ["A. Coffee", "B. Tea", "C. Juice", "D. Soft drink"],
        ans: "A. Coffee"
    },
    {
        q: "13. If I win a lottery, I’ll probably:",
        opts: ["A. Shop a lot", "B. Travel the world", "C. Save the money", "D. Help animals"],
        ans: "D. Help animals"
    },
    {
        q: "14. Which pet would I choose?",
        opts: ["A. Dog", "B. Cat", "C. Rabbit", "D. Bird"],
        ans: "A. Dog"
    },
    {
        q: "15. What is the special day I proposed to you? ❤️",
        opts: ["A. 14 Feb 2023", "B. 23 Sept 2023", "C. 01 Jan 2024", "D. 15 Aug 2023"],
        ans: "B. 23 Sept 2023"
    }
];

let currentQ = 0;
let userScore = 0;

// Initialize Quiz
function loadQuestion() {
    const qBox = document.getElementById('questionBox');
    const optsBox = document.getElementById('optionsBox');
    const errBox = document.getElementById('quizError');
    errBox.innerText = "";

    if (currentQ < quizData.length) {
        qBox.innerText = quizData[currentQ].q;
        optsBox.innerHTML = "";

        quizData[currentQ].opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.classList.add('opt-btn');
            btn.innerText = opt;
            btn.onclick = () => checkAnswer(opt);
            optsBox.appendChild(btn);
        });
    } else {
        // Finished Quiz Check
        if (userScore === quizData.length) {
            document.getElementById('quizScreen').classList.add('hidden');
            document.getElementById('mainContent').classList.remove('hidden');
            createHearts();
        } else {
            qBox.innerText = "Quiz Completed!";
            optsBox.innerHTML = `<button class="opt-btn" style="text-align:center" onclick="resetQuiz()">Try Again 🔄</button>`;
            errBox.innerText = `You scored ${userScore}/15. You need 15/15 to unlock Bubu's letter!`;
        }
    }
}

function checkAnswer(selectedOpt) {
    if (selectedOpt === quizData[currentQ].ans) {
        userScore++;
        document.getElementById('score').innerText = userScore;
    }
    currentQ++;
    loadQuestion();
}

function resetQuiz() {
    currentQ = 0;
    userScore = 0;
    document.getElementById('score').innerText = userScore;
    loadQuestion();
}

// Slide Navigation
let currentSlide = 1;
const totalSlides = 6;

function changeSlide(direction) {
    document.getElementById(`slide${currentSlide}`).classList.remove('active-slide');
    currentSlide += direction;

    if (currentSlide < 1) currentSlide = 1;
    if (currentSlide > totalSlides) currentSlide = totalSlides;

    document.getElementById(`slide${currentSlide}`).classList.add('active-slide');
    document.getElementById('currentSlideNum').innerText = currentSlide;

    // Button states
    document.getElementById('prevBtn').disabled = (currentSlide === 1);
    document.getElementById('nextBtn').disabled = (currentSlide === totalSlides);
}

// Floating Hearts Background
function createHearts() {
    const bgHearts = document.getElementById('bgHearts');
    const heartSymbols = ['❤️', '💖', '✨', '🌸', '💕'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        bgHearts.appendChild(heart);

        setTimeout(() => { heart.remove(); }, 6000);
    }, 400);
}

function sendLove() {
    alert("🤗 Unlimited Hugs & Kisses Sent to Dudu! ❤️\n(Ab khadoos boyfriend jaldi se bike chalana sikha do!) 😜");
}

// On Load
window.onload = () => {
    document.getElementById('totalQ').innerText = quizData.length;
    loadQuestion();
    document.getElementById('prevBtn').disabled = true;
};