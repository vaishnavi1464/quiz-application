 const quizData = [
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                answer: "Cascading Style Sheets",
                explanation: "CSS stands for Cascading Style Sheets, which is used to style and layout web pages."
            },
            
            {
                question: "Which property is used to change the background color in CSS?",
                options: [
                    "bgcolor",
                    "background-color",
                    "color",
                    "background"
                ],
                answer: "background-color",
                explanation: "The background-color property sets the background color of an element."
            },
            {
                question: "How do you select an element with id 'demo' in CSS?",
                options: [
                    ".demo",
                    "#demo",
                    "demo",
                    "*demo"
                ],
                answer: "#demo",
                explanation: "In CSS, the # symbol is used to select elements by their id attribute."
            },
            {
                question: "Which of the following is NOT a JavaScript framework?",
                options: [
                    "React",
                    "Angular",
                    "Vue",
                    "CSS"
                ],
                answer: "CSS",
                explanation: "CSS is a style sheet language, not a JavaScript framework."
            },
            
            {
                question: "Which HTML attribute is used to define inline styles?",
                options: [
                    "class",
                    "font",
                    "styles",
                    "style"
                ],
                answer: "style",
                explanation: "The style attribute is used to add inline CSS styles to HTML elements."
            },
            {
                question: "Which CSS property controls the text size?",
                options: [
                    "font-style",
                    "text-size",
                    "font-size",
                    "text-style"
                ],
                answer: "font-size",
                explanation: "The font-size property sets the size of the text."
            },
            
            {
                question: "Which method is used to add a new element at the end of an array in JavaScript?",
                options: [
                    "push()",
                    "pop()",
                    "shift()",
                    "unshift()"
                ],
                answer: "push()",
                explanation: "The push() method adds new items to the end of an array and returns the new length."
            }
        ];

        // DOM elements
        const startScreen = document.getElementById('start-screen');
        const questionContainer = document.getElementById('question-container');
        const resultContainer = document.getElementById('result-container');
        const questionNumber = document.getElementById('question-number');
        const questionElement = document.getElementById('question');
        const optionsContainer = document.getElementById('options-container');
        const progressBar = document.getElementById('progress-bar');
        const timerElement = document.getElementById('timer');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');
        const startBtn = document.getElementById('start-btn');
        const restartBtn = document.getElementById('restart-btn');
        const scoreElement = document.getElementById('score');
        const resultsReview = document.getElementById('results-review');

        // Quiz state
        let currentQuestion = 0;
        let score = 0;
        let userAnswers = new Array(quizData.length).fill(null);
        let timeLeft = 60;
        let timer;

        // Initialize quiz
        function initQuiz() {
            startScreen.style.display = 'none';
            questionContainer.style.display = 'block';
            startTimer();
            showQuestion();
        }

        // Start timer
        function startTimer() {
            timer = setInterval(() => {
                timeLeft--;
                timerElement.innerHTML = `<i class="fas fa-clock"></i> Time: ${timeLeft}s`;
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    endQuiz();
                }
            }, 1000);
        }

        // Show question
        function showQuestion() {
            const question = quizData[currentQuestion];
            questionNumber.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            questionElement.textContent = question.question;
            
            // Update progress bar
            const progress = ((currentQuestion) / quizData.length) * 100;
            progressBar.style.width = `${progress}%`;
            
            // Clear previous options
            optionsContainer.innerHTML = '';
            
            // Create new options
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                if (userAnswers[currentQuestion] === option) {
                    optionElement.classList.add('selected');
                }
                
                optionElement.innerHTML = `
                    <div class="option-prefix">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option}</div>
                `;
                
                optionElement.addEventListener('click', () => selectOption(option, optionElement));
                optionsContainer.appendChild(optionElement);
            });
            
            // Update buttons
            prevBtn.disabled = currentQuestion === 0;
            nextBtn.style.display = currentQuestion < quizData.length - 1 ? 'block' : 'none';
            submitBtn.style.display = currentQuestion === quizData.length - 1 ? 'block' : 'none';
        }

        // Select option
        function selectOption(option, optionElement) {
            // Remove selected class from all options
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            optionElement.classList.add('selected');
            
            // Store user's answer
            userAnswers[currentQuestion] = option;
        }

        // Next question
        function nextQuestion() {
            if (currentQuestion < quizData.length - 1) {
                currentQuestion++;
                showQuestion();
            }
        }

        // Previous question
        function prevQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                showQuestion();
            }
        }

        // End quiz
        function endQuiz() {
            clearInterval(timer);
            questionContainer.style.display = 'none';
            resultContainer.style.display = 'block';
            
            // Calculate score
            score = 0;
            quizData.forEach((question, index) => {
                if (userAnswers[index] === question.answer) {
                    score++;
                }
            });
            
            // Update score
            scoreElement.textContent = `${score}/${quizData.length}`;
            
            // Generate detailed results review
            generateResultsReview();
        }

        // Generate detailed results review
        function generateResultsReview() {
            resultsReview.innerHTML = '';
            
            quizData.forEach((question, index) => {
                const isCorrect = userAnswers[index] === question.answer;
                const reviewItem = document.createElement('div');
                reviewItem.classList.add('review-item');
                
                reviewItem.innerHTML = `
                    <div class="review-status ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? '✓ Correct' : '✗ Incorrect'} - Question ${index + 1}
                    </div>
                    <div class="review-question">${question.question}</div>
                    <div class="review-answer">
                        <div class="answer-box user-answer">
                            <span class="answer-label">Your Answer:</span>
                            <span class="${isCorrect ? 'correct' : 'incorrect'}">${userAnswers[index] || 'Not answered'}</span>
                        </div>
                        <div class="answer-box correct-answer">
                            <span class="answer-label">Correct Answer:</span>
                            <span class="correct">${question.answer}</span>
                        </div>
                    </div>
                    <div class="explanation">${question.explanation}</div>
                `;
                
                resultsReview.appendChild(reviewItem);
            });
        }
         // Event listeners
        startBtn.addEventListener('click', initQuiz);
        nextBtn.addEventListener('click', nextQuestion);
        prevBtn.addEventListener('click', prevQuestion);
        submitBtn.addEventListener('click', endQuiz);
        restartBtn.addEventListener('click', restartQuiz);