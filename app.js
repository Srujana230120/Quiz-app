document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    
    // State
    let currentView = 'HOME'; // HOME, QUIZ, RESULTS
    let activeQuiz = null;
    let currentQuestionIndex = 0;
    let userAnswers = []; // Array of selected option indices
    
    // Elements references (for current active view)
    let selectedOptionIndex = null;

    function renderHome() {
        currentView = 'HOME';
        activeQuiz = null;
        currentQuestionIndex = 0;
        userAnswers = [];

        const tpl = document.getElementById('tpl-home').content.cloneNode(true);
        const quizzesGrid = tpl.getElementById('quizzes-grid');
        
        quizzes.forEach(quiz => {
            const cardTpl = document.getElementById('tpl-quiz-card').content.cloneNode(true);
            cardTpl.querySelector('.quiz-title').textContent = quiz.title;
            cardTpl.querySelector('.quiz-desc').textContent = quiz.description;
            cardTpl.querySelector('.quiz-icon').textContent = quiz.icon;
            
            cardTpl.querySelector('.btn-start').addEventListener('click', () => {
                startQuiz(quiz);
            });
            
            quizzesGrid.appendChild(cardTpl);
        });

        tpl.getElementById('btn-random-quiz').addEventListener('click', () => {
            const randomQuiz = quizzes[Math.floor(Math.random() * quizzes.length)];
            startQuiz(randomQuiz);
        });

        mainContent.innerHTML = '';
        mainContent.appendChild(tpl);
    }

    function startQuiz(quiz) {
        activeQuiz = quiz;
        currentQuestionIndex = 0;
        userAnswers = [];
        renderQuestion();
    }

    function renderQuestion() {
        currentView = 'QUIZ';
        selectedOptionIndex = null;
        const question = activeQuiz.questions[currentQuestionIndex];

        const tpl = document.getElementById('tpl-question').content.cloneNode(true);
        
        // Header
        const progressPercentage = (currentQuestionIndex / activeQuiz.questions.length) * 100;
        tpl.getElementById('progress-bar').style.width = `${progressPercentage}%`;
        tpl.getElementById('question-indicator').textContent = `Question ${currentQuestionIndex + 1} of ${activeQuiz.questions.length}`;
        
        // Body
        tpl.getElementById('question-text').textContent = question.text;
        const optionsContainer = tpl.getElementById('options-container');
        
        const btnSubmit = tpl.getElementById('btn-submit');
        const btnNext = tpl.getElementById('btn-next');
        const feedbackMsg = tpl.getElementById('feedback-message');

        question.options.forEach((optText, index) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'option';
            optDiv.textContent = optText;
            
            optDiv.addEventListener('click', () => {
                if(btnSubmit.classList.contains('hidden') && btnNext.classList.contains('hidden') === false) return; // already submitted
                if(btnSubmit.classList.contains('hidden')) return;

                // Clear previously selected
                Array.from(optionsContainer.children).forEach(child => child.classList.remove('selected'));
                optDiv.classList.add('selected');
                selectedOptionIndex = index;
                btnSubmit.disabled = false;
            });
            
            optionsContainer.appendChild(optDiv);
        });

        btnSubmit.addEventListener('click', () => {
            if (selectedOptionIndex === null) return;
            
            userAnswers[currentQuestionIndex] = selectedOptionIndex;
            const isCorrect = selectedOptionIndex === question.correctOptionIndex;
            
            // UI Feedback
            btnSubmit.classList.add('hidden');
            btnNext.classList.remove('hidden');
            feedbackMsg.classList.remove('hidden');
            
            const options = Array.from(optionsContainer.children);
            options.forEach((opt, idx) => {
                opt.classList.add('disabled');
                if (idx === question.correctOptionIndex) {
                    opt.classList.add('correct');
                } else if (idx === selectedOptionIndex && !isCorrect) {
                    opt.classList.add('incorrect');
                }
            });

            if (isCorrect) {
                feedbackMsg.textContent = "✨ Correct!";
                feedbackMsg.className = "feedback-message success";
            } else {
                feedbackMsg.textContent = "❌ Incorrect!";
                feedbackMsg.className = "feedback-message error";
            }

            // Change Next btn logic if last question
            if (currentQuestionIndex === activeQuiz.questions.length - 1) {
                btnNext.textContent = "View Results";
            }
        });

        btnNext.addEventListener('click', () => {
            if (currentQuestionIndex < activeQuiz.questions.length - 1) {
                currentQuestionIndex++;
                renderQuestion();
            } else {
                renderResults();
            }
        });

        mainContent.innerHTML = '';
        mainContent.appendChild(tpl);
        
        // Trigger reflow to apply progress bar animation
        setTimeout(() => {
            const pb = document.getElementById('progress-bar');
            if(pb) {
                const newProgress = ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100;
                pb.style.width = `${newProgress}%`;
            }
        }, 50);
    }

    function renderResults() {
        currentView = 'RESULTS';
        
        let correctCount = 0;
        activeQuiz.questions.forEach((q, idx) => {
            if(q.correctOptionIndex === userAnswers[idx]) {
                correctCount++;
            }
        });

        const total = activeQuiz.questions.length;
        const percentage = Math.round((correctCount / total) * 100);

        const tpl = document.getElementById('tpl-results').content.cloneNode(true);
        
        tpl.getElementById('score-text').textContent = `${percentage}%`;
        
        let msg = "Good Effort!";
        if (percentage === 100) msg = "Perfect Score! 🎉";
        else if (percentage >= 70) msg = "Great Job! 👏";
        else if (percentage < 50) msg = "Keep practicing! 💪";
        
        tpl.getElementById('score-message').textContent = `You scored ${correctCount} out of ${total}. ${msg}`;

        // Review mapping
        const reviewContainer = tpl.getElementById('results-review');
        activeQuiz.questions.forEach((q, idx) => {
            const userAnswerIdx = userAnswers[idx];
            const isCorrect = userAnswerIdx === q.correctOptionIndex;
            
            const div = document.createElement('div');
            div.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            let html = `<p><strong>Q:</strong> ${q.text}</p>`;
            html += `<div class="review-meta">`;
            html += `<div>Your Answer: <span class="ans ${isCorrect ? 'ans-correct' : 'ans-incorrect'}">${q.options[userAnswerIdx]}</span></div>`;
            if (!isCorrect) {
                html += `<div>Correct Answer: <span class="ans ans-correct">${q.options[q.correctOptionIndex]}</span></div>`;
            }
            html += `</div>`;
            
            div.innerHTML = html;
            reviewContainer.appendChild(div);
        });

        tpl.getElementById('btn-home').addEventListener('click', renderHome);

        mainContent.innerHTML = '';
        mainContent.appendChild(tpl);

        // Animate circular progress
        setTimeout(() => {
            const circle = document.querySelector('.score-circle');
            if (circle) {
                // The animation logic updates the conic-gradient angle
                let angle = 0;
                const targetAngle = percentage * 3.6;
                const duration = 1000;
                const start = performance.now();
                
                function animateCircle(time) {
                    const elapsed = time - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // ease out
                    const easeProgress = 1 - Math.pow(1 - progress, 3);
                    
                    angle = easeProgress * targetAngle;
                    circle.style.background = `conic-gradient(var(--primary-color) ${angle}deg, rgba(255,255,255,0.1) ${angle}deg)`;
                    
                    if (progress < 1) {
                        requestAnimationFrame(animateCircle);
                    }
                }
                requestAnimationFrame(animateCircle);
            }
        }, 100);
    }

    // Initialize
    renderHome();
});
