// ============================================
// 1. QUESTION BANK
// ============================================
const QUESTION_BANK = [
    // Web Security
    {
        id: 1,
        category: 'web',
        difficulty: 'easy',
        question: 'What does "XSS" stand for in cybersecurity?',
        options: [
            'Extra Secure System',
            'Cross-Site Scripting',
            'XML Security Standard',
            'Extended Security Suite'
        ],
        correct: 1,
        explanation: 'XSS (Cross-Site Scripting) is a vulnerability where attackers inject malicious scripts into trusted websites.'
    },
    {
        id: 2,
        category: 'web',
        difficulty: 'medium',
        question: 'What is the primary purpose of a Content Security Policy (CSP)?',
        options: [
            'To speed up website loading',
            'To prevent XSS attacks',
            'To encrypt user data',
            'To block all external resources'
        ],
        correct: 1,
        explanation: 'CSP is a security standard that helps prevent XSS attacks by specifying which content sources are trusted.'
    },
    {
        id: 3,
        category: 'web',
        difficulty: 'hard',
        question: 'Which HTTP method is considered "idempotent" and should not change server state?',
        options: ['POST', 'PUT', 'DELETE', 'GET'],
        correct: 3,
        explanation: 'GET requests are idempotent and should only retrieve data without modifying server state.'
    },

    // Networking
    {
        id: 4,
        category: 'network',
        difficulty: 'easy',
        question: 'What is the primary function of a firewall?',
        options: [
            'To speed up internet connection',
            'To block unauthorized network access',
            'To store passwords securely',
            'To backup user data'
        ],
        correct: 1,
        explanation: 'A firewall monitors and controls incoming/outgoing network traffic based on predetermined security rules.'
    },
    {
        id: 5,
        category: 'network',
        difficulty: 'medium',
        question: 'What is a DDoS attack?',
        options: [
            'Direct Download of Software',
            'Distributed Denial of Service',
            'Data Destruction System',
            'Dynamic Domain Security'
        ],
        correct: 1,
        explanation: 'DDoS attacks flood a target server with traffic to make it unavailable to legitimate users.'
    },
    {
        id: 6,
        category: 'network',
        difficulty: 'hard',
        question: 'Which protocol is used for secure remote shell access?',
        options: ['Telnet', 'FTP', 'SSH', 'HTTP'],
        correct: 2,
        explanation: 'SSH (Secure Shell) provides encrypted remote access to systems, unlike Telnet which transmits in plaintext.'
    },

    // Cryptography
    {
        id: 7,
        category: 'crypto',
        difficulty: 'easy',
        question: 'What is encryption?',
        options: [
            'Deleting sensitive data',
            'Converting data into unreadable format',
            'Making data publicly available',
            'Copying data to multiple locations'
        ],
        correct: 1,
        explanation: 'Encryption transforms plaintext into ciphertext, making it unreadable without the correct key.'
    },
    {
        id: 8,
        category: 'crypto',
        difficulty: 'medium',
        question: 'What is the difference between symmetric and asymmetric encryption?',
        options: [
            'Symmetric uses one key, asymmetric uses two keys',
            'Asymmetric is faster than symmetric',
            'Symmetric is more secure than asymmetric',
            'There is no difference'
        ],
        correct: 0,
        explanation: 'Symmetric encryption uses a single key for both encryption and decryption, while asymmetric uses public/private key pairs.'
    },
    {
        id: 9,
        category: 'crypto',
        difficulty: 'expert',
        question: 'What is a "man-in-the-middle" attack?',
        options: [
            'An attack where someone intercepts communication',
            'A physical attack on network hardware',
            'An attack on the operating system kernel',
            'A type of social engineering attack'
        ],
        correct: 0,
        explanation: 'MITM attacks involve intercepting and potentially altering communication between two parties without their knowledge.'
    },

    // Malware
    {
        id: 10,
        category: 'malware',
        difficulty: 'easy',
        question: 'What is ransomware?',
        options: [
            'A type of antivirus software',
            'Malware that encrypts files for ransom',
            'A type of firewall',
            'A hardware security device'
        ],
        correct: 1,
        explanation: 'Ransomware is malware that encrypts the victim\'s files and demands a ransom payment for the decryption key.'
    },
    {
        id: 11,
        category: 'malware',
        difficulty: 'medium',
        question: 'What is a "zero-day" vulnerability?',
        options: [
            'A vulnerability that has existed for 0 days',
            'A vulnerability unknown to the vendor',
            'A vulnerability that is easy to fix',
            'A vulnerability in older software'
        ],
        correct: 1,
        explanation: 'A zero-day vulnerability is unknown to the software vendor, giving them zero days to patch it before it\'s exploited.'
    },
    {
        id: 12,
        category: 'malware',
        difficulty: 'hard',
        question: 'What is the "kill chain" in cybersecurity?',
        options: [
            'A way to physically destroy hardware',
            'A model describing the stages of a cyber attack',
            'A type of antivirus protection',
            'A programming language for security'
        ],
        correct: 1,
        explanation: 'The Cyber Kill Chain is a model that describes the stages of a cyber attack, from reconnaissance to action.'
    },

    // Social Engineering
    {
        id: 13,
        category: 'social',
        difficulty: 'easy',
        question: 'What is phishing?',
        options: [
            'A type of fishing sport',
            'A fraudulent attempt to steal sensitive information',
            'A secure authentication method',
            'A type of firewall'
        ],
        correct: 1,
        explanation: 'Phishing is a social engineering attack where criminals impersonate legitimate entities to steal sensitive information.'
    },
    {
        id: 14,
        category: 'social',
        difficulty: 'medium',
        question: 'What is pretexting in social engineering?',
        options: [
            'A type of password attack',
            'Creating a fabricated scenario to steal information',
            'A secure communication protocol',
            'A type of encryption'
        ],
        correct: 1,
        explanation: 'Pretexting involves creating a fabricated scenario to manipulate victims into revealing sensitive information.'
    },
    {
        id: 15,
        category: 'social',
        difficulty: 'hard',
        question: 'What is the principle of "least privilege"?',
        options: [
            'Giving users only the minimum access needed',
            'Giving all users full access',
            'A social engineering technique',
            'A type of encryption algorithm'
        ],
        correct: 0,
        explanation: 'The principle of least privilege means users and systems should only have the minimum permissions required to function.'
    },

    // General Knowledge
    {
        id: 16,
        category: 'general',
        difficulty: 'easy',
        question: 'What is 2FA (Two-Factor Authentication)?',
        options: [
            'Two files accessed',
            'Two-factor authentication',
            'Two firewall applications',
            'Two-factor authorization'
        ],
        correct: 1,
        explanation: '2FA adds an extra security layer by requiring two different authentication factors to verify identity.'
    },
    {
        id: 17,
        category: 'general',
        difficulty: 'medium',
        question: 'What is the OWASP Top 10?',
        options: [
            'Top 10 programming languages',
            'Top 10 web application security risks',
            'Top 10 antivirus software',
            'Top 10 encryption algorithms'
        ],
        correct: 1,
        explanation: 'OWASP Top 10 is a standard awareness document for developers about the most critical web application security risks.'
    },
    {
        id: 18,
        category: 'general',
        difficulty: 'hard',
        question: 'What is the "CIA Triad" in information security?',
        options: [
            'Central Intelligence Agency',
            'Confidentiality, Integrity, Availability',
            'Certified Information Auditor',
            'Computer Intrusion Analysis'
        ],
        correct: 1,
        explanation: 'The CIA Triad is the foundation of information security: Confidentiality, Integrity, and Availability.'
    },
    {
        id: 19,
        category: 'web',
        difficulty: 'medium',
        question: 'What is SQL Injection?',
        options: [
            'A type of database backup',
            'A web security vulnerability allowing malicious SQL queries',
            'A secure database connection method',
            'A type of encryption'
        ],
        correct: 1,
        explanation: 'SQL Injection allows attackers to execute malicious SQL queries through user input, potentially exposing or modifying data.'
    },
    {
        id: 20,
        category: 'network',
        difficulty: 'medium',
        question: 'What is a VPN used for?',
        options: [
            'Faster internet speed',
            'Creating a secure, private network connection',
            'Blocking all websites',
            'Deleting browsing history'
        ],
        correct: 1,
        explanation: 'A VPN creates an encrypted tunnel, protecting data privacy and securing internet connections.'
    },
    {
        id: 21,
        category: 'general',
        difficulty: 'easy',
        question: 'What should you do if you receive a suspicious email?',
        options: [
            'Reply immediately',
            'Click on all links to verify',
            'Report it and don\'t click anything',
            'Forward to all your contacts'
        ],
        correct: 2,
        explanation: 'Never interact with suspicious emails. Report them and delete them immediately.'
    },
    {
        id: 22,
        category: 'crypto',
        difficulty: 'expert',
        question: 'What is "quantum computing" threat to cryptography?',
        options: [
            'It makes encryption stronger',
            'It can break current encryption methods',
            'It has no effect on encryption',
            'It only affects physical security'
        ],
        correct: 1,
        explanation: 'Quantum computers could theoretically break RSA and ECC encryption by solving factorization problems efficiently.'
    },
    {
        id: 23,
        category: 'malware',
        difficulty: 'hard',
        question: 'What is a "rootkit"?',
        options: [
            'A type of antivirus software',
            'A tool for resetting passwords',
            'A type of malware that hides deep in the system',
            'A network monitoring tool'
        ],
        correct: 2,
        explanation: 'Rootkits are malicious software designed to hide their presence and maintain privileged access to a system.'
    },
    {
        id: 24,
        category: 'social',
        difficulty: 'medium',
        question: 'What is "tailgating" in physical security?',
        options: [
            'Following someone through a secure door without authorization',
            'A type of cyber attack',
            'A secure authentication method',
            'A physical security alarm system'
        ],
        correct: 0,
        explanation: 'Tailgating is a social engineering technique where an unauthorized person follows an authorized person into a restricted area.'
    },
    {
        id: 25,
        category: 'web',
        difficulty: 'expert',
        question: 'What is the purpose of a Web Application Firewall (WAF)?',
        options: [
            'To speed up web applications',
            'To filter and monitor HTTP traffic to protect web apps',
            'To store web application data',
            'To manage user passwords'
        ],
        correct: 1,
        explanation: 'A WAF protects web applications by filtering and monitoring HTTP traffic, blocking common attacks like SQLi and XSS.'
    },
    {
        id: 26,
        category: 'network',
        difficulty: 'easy',
        question: 'What is a strong password practice?',
        options: [
            'Using your birthday',
            'Using a passphrase with mixed characters',
            'Using "password123"',
            'Using the same password everywhere'
        ],
        correct: 1,
        explanation: 'Strong passwords use a mix of uppercase, lowercase, numbers, and special characters. Passphrases are even better.'
    },
    {
        id: 27,
        category: 'general',
        difficulty: 'medium',
        question: 'What is "social engineering"?',
        options: [
            'Engineering social networks',
            'Psychological manipulation to access information',
            'A type of software engineering',
            'A security certification'
        ],
        correct: 1,
        explanation: 'Social engineering is the psychological manipulation of people to divulge confidential information or perform actions.'
    },
    {
        id: 28,
        category: 'crypto',
        difficulty: 'medium',
        question: 'What is the purpose of a "salt" in password hashing?',
        options: [
            'To make passwords taste better',
            'To add randomness to prevent rainbow table attacks',
            'To encrypt passwords',
            'To compress passwords'
        ],
        correct: 1,
        explanation: 'A salt is random data added to passwords before hashing to ensure unique hashes, defeating rainbow table attacks.'
    },
    {
        id: 29,
        category: 'malware',
        difficulty: 'medium',
        question: 'What is "malware" short for?',
        options: [
            'Malicious Software',
            'Malformed Ware',
            'Manual Software',
            'Malfunctioning Wear'
        ],
        correct: 0,
        explanation: 'Malware is a broad term for any software designed to damage, disrupt, or gain unauthorized access to systems.'
    },
    {
        id: 30,
        category: 'general',
        difficulty: 'expert',
        question: 'What is the "GDPR" and what does it protect?',
        options: [
            'A programming language',
            'A data protection regulation for EU citizens',
            'A type of encryption standard',
            'A network protocol'
        ],
        correct: 1,
        explanation: 'GDPR (General Data Protection Regulation) is a comprehensive data protection law that gives EU citizens control over their data.'
    }
];

// ============================================
// 2. QUIZ ENGINE
// ============================================
class QuizEngine {
    constructor() {
        this.questions = [];
        this.currentIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.answered = false;
        this.timer = null;
        this.timeLeft = 15;
        this.selectedDifficulty = 'all';
        this.selectedCategory = 'all';
        this.userAnswers = [];
        this.categoryScores = {};
    }

    // Filter questions based on difficulty and category
    filterQuestions() {
        let filtered = [...QUESTION_BANK];
        
        if (this.selectedDifficulty !== 'all') {
            filtered = filtered.filter(q => q.difficulty === this.selectedDifficulty);
        }
        
        if (this.selectedCategory !== 'all') {
            filtered = filtered.filter(q => q.category === this.selectedCategory);
        }

        // Shuffle and limit to 10
        return this.shuffleArray(filtered).slice(0, 10);
    }

    shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    startQuiz(difficulty, category) {
        this.selectedDifficulty = difficulty;
        this.selectedCategory = category;
        this.questions = this.filterQuestions();
        this.currentIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.userAnswers = [];
        this.categoryScores = {};
        
        // If no questions, use default
        if (this.questions.length === 0) {
            this.questions = this.shuffleArray([...QUESTION_BANK]).slice(0, 10);
        }
        
        return this.questions.length;
    }

    getCurrentQuestion() {
        return this.questions[this.currentIndex] || null;
    }

    getTotalQuestions() {
        return this.questions.length;
    }

    answerQuestion(selectedIndex) {
        if (this.answered) return null;
        
        const question = this.getCurrentQuestion();
        const isCorrect = selectedIndex === question.correct;
        
        this.answered = true;
        this.userAnswers.push({
            questionId: question.id,
            selected: selectedIndex,
            correct: isCorrect
        });

        // Initialize category score if not exists
        if (!this.categoryScores[question.category]) {
            this.categoryScores[question.category] = { correct: 0, total: 0 };
        }
        this.categoryScores[question.category].total++;

        if (isCorrect) {
            this.score += this.getPointsForDifficulty(question.difficulty);
            this.correctCount++;
            this.categoryScores[question.category].correct++;
        } else {
            this.wrongCount++;
        }

        return { isCorrect, selectedIndex };
    }

    getPointsForDifficulty(difficulty) {
        const points = { easy: 10, medium: 20, hard: 30, expert: 50 };
        return points[difficulty] || 10;
    }

    goToNext() {
        if (this.currentIndex < this.questions.length - 1) {
            this.currentIndex++;
            this.answered = false;
            this.timeLeft = 15;
            return true;
        }
        return false;
    }

    isQuizComplete() {
        return this.currentIndex >= this.questions.length - 1 && this.answered;
    }

    getResults() {
        const total = this.questions.length;
        return {
            score: this.score,
            correct: this.correctCount,
            wrong: this.wrongCount,
            total: total,
            accuracy: Math.round((this.correctCount / total) * 100),
            categoryScores: this.categoryScores,
            userAnswers: this.userAnswers
        };
    }

    startTimer(callback) {
        this.stopTimer();
        this.timeLeft = 15;
        this.timer = setInterval(() => {
            this.timeLeft--;
            callback(this.timeLeft);
            if (this.timeLeft <= 0) {
                this.stopTimer();
                // Auto-select wrong answer (time's up)
                if (!this.answered) {
                    // Find the correct answer index
                    const question = this.getCurrentQuestion();
                    // Select a random wrong answer
                    const wrongOptions = question.options
                        .map((_, idx) => idx)
                        .filter(idx => idx !== question.correct);
                    const randomWrong = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
                    callback(null, randomWrong, true);
                }
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    getCategoryIcon(category) {
        const icons = {
            web: '🌐',
            network: '🔗',
            crypto: '🔐',
            malware: '🦠',
            social: '👤',
            general: '📖'
        };
        return icons[category] || '📚';
    }

    getDifficultyEmoji(difficulty) {
        const emojis = {
            easy: '🟢',
            medium: '🟡',
            hard: '🔴',
            expert: '💀'
        };
        return emojis[difficulty] || '🎯';
    }
}

// ============================================
// 3. UI CONTROLLER
// ============================================
class UIController {
    constructor() {
        this.quiz = new QuizEngine();
        this.isDark = true;
        this.scores = this.loadScores();
        
        // DOM Elements
        this.elements = {
            startScreen: document.getElementById('startScreen'),
            quizScreen: document.getElementById('quizScreen'),
            resultsScreen: document.getElementById('resultsScreen'),
            leaderboardScreen: document.getElementById('leaderboardScreen'),
            
            // Start
            startBtn: document.getElementById('startBtn'),
            diffBtns: document.querySelectorAll('.diff-btn'),
            categorySelect: document.getElementById('categorySelect'),
            totalQuestions: document.getElementById('totalQuestions'),
            totalCategories: document.getElementById('totalCategories'),
            totalDifficulties: document.getElementById('totalDifficulties'),
            
            // Quiz
            questionText: document.getElementById('questionText'),
            questionNumber: document.getElementById('questionNumber'),
            optionsContainer: document.getElementById('optionsContainer'),
            progressFill: document.getElementById('progressFill'),
            progressText: document.getElementById('progressText'),
            currentScore: document.getElementById('currentScore'),
            timerDisplay: document.getElementById('timerDisplay'),
            questionCategory: document.getElementById('questionCategory'),
            questionDifficulty: document.getElementById('questionDifficulty'),
            feedbackContainer: document.getElementById('feedbackContainer'),
            feedback: document.getElementById('feedback'),
            feedbackIcon: document.getElementById('feedbackIcon'),
            feedbackTitle: document.getElementById('feedbackTitle'),
            feedbackExplanation: document.getElementById('feedbackExplanation'),
            nextBtn: document.getElementById('nextBtn'),
            quitBtn: document.getElementById('quitBtn'),
            
            // Results
            finalScore: document.getElementById('finalScore'),
            correctCount: document.getElementById('correctCount'),
            wrongCount: document.getElementById('wrongCount'),
            accuracy: document.getElementById('accuracy'),
            resultsIcon: document.getElementById('resultsIcon'),
            resultsTitle: document.getElementById('resultsTitle'),
            resultsSubtitle: document.getElementById('resultsSubtitle'),
            categoryBreakdown: document.getElementById('categoryBreakdown'),
            playAgainBtn: document.getElementById('playAgainBtn'),
            saveScoreBtn: document.getElementById('saveScoreBtn'),
            
            // Leaderboard
            leaderboardBtn: document.getElementById('leaderboardBtn'),
            closeLeaderboard: document.getElementById('closeLeaderboard'),
            leaderboardList: document.getElementById('leaderboardList'),
            clearLeaderboardBtn: document.getElementById('clearLeaderboardBtn'),
            
            // Theme
            themeToggle: document.getElementById('themeToggle')
        };

        this.init();
    }

    init() {
        this.updateStatsPreview();
        this.setupEventListeners();
        this.loadTheme();
    }

    setupEventListeners() {
        // Start
        this.elements.startBtn.addEventListener('click', () => this.startQuiz());
        
        this.elements.diffBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.elements.diffBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.updateStatsPreview();
            });
        });
        
        this.elements.categorySelect.addEventListener('change', () => this.updateStatsPreview());
        
        // Theme
        this.elements.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Quiz Controls
        this.elements.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.elements.quitBtn.addEventListener('click', () => this.quitQuiz());
        
        // Results
        this.elements.playAgainBtn.addEventListener('click', () => this.goToStart());
        this.elements.saveScoreBtn.addEventListener('click', () => this.saveScore());
        
        // Leaderboard
        this.elements.leaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.elements.closeLeaderboard.addEventListener('click', () => this.hideLeaderboard());
        this.elements.clearLeaderboardBtn.addEventListener('click', () => this.clearLeaderboard());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const index = parseInt(e.key) - 1;
                this.selectOption(index);
            }
            if (e.key === 'Enter' && !this.elements.nextBtn.disabled) {
                this.nextQuestion();
            }
        });
    }

    // ===== Stats Preview =====
    updateStatsPreview() {
        const difficulty = document.querySelector('.diff-btn.active')?.dataset.diff || 'all';
        const category = this.elements.categorySelect.value;
        
        let filtered = [...QUESTION_BANK];
        if (difficulty !== 'all') {
            filtered = filtered.filter(q => q.difficulty === difficulty);
        }
        if (category !== 'all') {
            filtered = filtered.filter(q => q.category === category);
        }
        
        const categories = new Set(filtered.map(q => q.category));
        const difficulties = new Set(filtered.map(q => q.difficulty));
        
        this.elements.totalQuestions.textContent = filtered.length > 0 ? Math.min(filtered.length, 10) : 0;
        this.elements.totalCategories.textContent = categories.size;
        this.elements.totalDifficulties.textContent = difficulties.size;
    }

    // ===== Start Quiz =====
    startQuiz() {
        const difficulty = document.querySelector('.diff-btn.active')?.dataset.diff || 'all';
        const category = this.elements.categorySelect.value;
        
        const total = this.quiz.startQuiz(difficulty, category);
        if (total === 0) {
            alert('No questions found for the selected filters. Try different options.');
            return;
        }
        
        this.showScreen('quiz');
        this.renderQuestion();
    }

    // ===== Render Question =====
    renderQuestion() {
        const question = this.quiz.getCurrentQuestion();
        if (!question) return;
        
        const total = this.quiz.getTotalQuestions();
        const index = this.quiz.currentIndex;
        
        // Progress
        const progress = ((index) / total) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.progressText.textContent = `${index + 1} / ${total}`;
        this.elements.currentScore.textContent = this.quiz.score;
        
        // Question
        this.elements.questionNumber.textContent = `Question ${index + 1}`;
        this.elements.questionText.textContent = question.question;
        
        // Category & Difficulty
        this.elements.questionCategory.textContent = 
            `${this.quiz.getCategoryIcon(question.category)} ${question.category.charAt(0).toUpperCase() + question.category.slice(1)}`;
        this.elements.questionDifficulty.textContent = 
            `${this.quiz.getDifficultyEmoji(question.difficulty)} ${question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}`;
        
        // Options
        const letters = ['A', 'B', 'C', 'D'];
        this.elements.optionsContainer.innerHTML = '';
        question.options.forEach((option, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.dataset.index = idx;
            btn.innerHTML = `
                <span class="option-letter">${letters[idx]}</span>
                <span>${option}</span>
            `;
            btn.addEventListener('click', () => this.selectOption(idx));
            this.elements.optionsContainer.appendChild(btn);
        });
        
        // Reset feedback
        this.elements.feedbackContainer.style.display = 'none';
        this.elements.nextBtn.disabled = true;
        this.quiz.answered = false;
        
        // Start timer
        this.elements.timerDisplay.textContent = '15s';
        this.elements.timerDisplay.className = 'stat-badge timer-badge';
        this.quiz.startTimer((timeLeft, autoSelected, timedOut) => {
            this.elements.timerDisplay.textContent = `${timeLeft}s`;
            if (timeLeft <= 5) {
                this.elements.timerDisplay.className = 'stat-badge timer-badge danger';
            } else if (timeLeft <= 10) {
                this.elements.timerDisplay.className = 'stat-badge timer-badge warning';
            } else {
                this.elements.timerDisplay.className = 'stat-badge timer-badge';
            }
            if (timedOut) {
                this.elements.timerDisplay.textContent = '⏰';
                // Auto-select wrong answer
                this.selectOption(autoSelected, true);
            }
        });
    }

    // ===== Select Option =====
    selectOption(index, isTimeout = false) {
        if (this.quiz.answered) return;
        
        const result = this.quiz.answerQuestion(index);
        if (!result) return;
        
        const { isCorrect, selectedIndex } = result;
        const question = this.quiz.getCurrentQuestion();
        const buttons = this.elements.optionsContainer.querySelectorAll('.option-btn');
        
        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);
        
        // Highlight correct/wrong
        buttons.forEach((btn, idx) => {
            if (idx === question.correct) {
                btn.classList.add('correct');
            } else if (idx === selectedIndex && !isCorrect) {
                btn.classList.add('wrong');
            }
        });
        
        // Show feedback
        this.elements.feedbackContainer.style.display = 'block';
        this.elements.feedback.className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
        this.elements.feedbackIcon.textContent = isCorrect ? '✅' : '❌';
        this.elements.feedbackTitle.textContent = isTimeout ? '⏰ Time\'s Up!' : (isCorrect ? 'Correct! 🎉' : 'Incorrect! 😅');
        this.elements.feedbackTitle.style.color = isCorrect ? 'var(--success)' : 'var(--danger)';
        this.elements.feedbackExplanation.textContent = question.explanation;
        
        // Update score
        this.elements.currentScore.textContent = this.quiz.score;
        
        // Enable next button
        this.elements.nextBtn.disabled = false;
        
        // Stop timer
        this.quiz.stopTimer();
    }

    // ===== Next Question =====
    nextQuestion() {
        if (this.quiz.goToNext()) {
            this.renderQuestion();
        } else {
            this.showResults();
        }
    }

    // ===== Show Results =====
    showResults() {
        this.quiz.stopTimer();
        const results = this.quiz.getResults();
        
        this.showScreen('results');
        
        // Overall stats
        this.elements.finalScore.textContent = results.score;
        this.elements.correctCount.textContent = results.correct;
        this.elements.wrongCount.textContent = results.wrong;
        this.elements.accuracy.textContent = `${results.accuracy}%`;
        
        // Icon and message
        let icon, title, subtitle;
        if (results.accuracy >= 90) {
            icon = '🏆';
            title = 'Outstanding!';
            subtitle = 'You\'re a cybersecurity expert!';
        } else if (results.accuracy >= 70) {
            icon = '🌟';
            title = 'Great Job!';
            subtitle = 'You have solid security knowledge!';
        } else if (results.accuracy >= 50) {
            icon = '📚';
            title = 'Good Effort!';
            subtitle = 'Keep learning about cybersecurity!';
        } else {
            icon = '🔐';
            title = 'Keep Going!';
            subtitle = 'Review the basics and try again!';
        }
        
        this.elements.resultsIcon.textContent = icon;
        this.elements.resultsTitle.textContent = title;
        this.elements.resultsSubtitle.textContent = subtitle;
        
        // Category breakdown
        this.elements.categoryBreakdown.innerHTML = '';
        const categoryNames = {
            web: '🌐 Web Security',
            network: '🔗 Networking',
            crypto: '🔐 Cryptography',
            malware: '🦠 Malware',
            social: '👤 Social Engineering',
            general: '📖 General Knowledge'
        };
        
        for (const [cat, data] of Object.entries(results.categoryScores)) {
            const div = document.createElement('div');
            div.className = 'category-item';
            const percent = Math.round((data.correct / data.total) * 100);
            div.innerHTML = `
                <span class="category-name">${categoryNames[cat] || cat}</span>
                <span class="category-score">${data.correct}/${data.total} (${percent}%)</span>
            `;
            this.elements.categoryBreakdown.appendChild(div);
        }
        
        if (Object.keys(results.categoryScores).length === 0) {
            this.elements.categoryBreakdown.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No category data available.</p>';
        }
    }

    // ===== Quit Quiz =====
    quitQuiz() {
        if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
            this.quiz.stopTimer();
            this.goToStart();
        }
    }

    // ===== Go to Start =====
    goToStart() {
        this.showScreen('start');
        this.updateStatsPreview();
    }

    // ===== Save Score =====
    saveScore() {
        const results = this.quiz.getResults();
        const name = prompt('Enter your name for the leaderboard:');
        if (!name || name.trim() === '') return;
        
        const scoreData = {
            name: name.trim(),
            score: results.score,
            correct: results.correct,
            total: results.total,
            accuracy: results.accuracy,
            date: new Date().toISOString()
        };
        
        this.scores.push(scoreData);
        this.scores.sort((a, b) => b.score - a.score);
        if (this.scores.length > 50) this.scores = this.scores.slice(0, 50);
        
        this.saveScores();
        alert('🎉 Score saved successfully!');
        this.showLeaderboard();
    }

    // ===== Leaderboard =====
    showLeaderboard() {
        this.showScreen('leaderboard');
        this.renderLeaderboard();
    }

    hideLeaderboard() {
        this.showScreen('start');
        this.updateStatsPreview();
    }

    renderLeaderboard() {
        const list = this.elements.leaderboardList;
        if (this.scores.length === 0) {
            list.innerHTML = '<p class="empty-message">No scores yet. Be the first to play!</p>';
            return;
        }
        
        list.innerHTML = '';
        this.scores.forEach((score, index) => {
            const div = document.createElement('div');
            div.className = 'leaderboard-item';
            if (index === 0) div.classList.add('top1');
            else if (index === 1) div.classList.add('top2');
            else if (index === 2) div.classList.add('top3');
            
            const medals = ['🥇', '🥈', '🥉'];
            const rank = index < 3 ? medals[index] : `#${index + 1}`;
            
            const date = new Date(score.date);
            const dateStr = date.toLocaleDateString();
            
            div.innerHTML = `
                <span class="leaderboard-rank">${rank}</span>
                <span class="leaderboard-name">${score.name}</span>
                <span class="leaderboard-score">⭐ ${score.score}</span>
                <span class="leaderboard-date">${score.correct}/${score.total} • ${dateStr}</span>
            `;
            list.appendChild(div);
        });
    }

    clearLeaderboard() {
        if (confirm('Are you sure you want to clear all scores?')) {
            this.scores = [];
            this.saveScores();
            this.renderLeaderboard();
        }
    }

    // ===== Score Storage =====
    loadScores() {
        try {
            const data = localStorage.getItem('cyberQuizScores');
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    saveScores() {
        try {
            localStorage.setItem('cyberQuizScores', JSON.stringify(this.scores));
        } catch (e) {
            console.error('Failed to save scores:', e);
        }
    }

    // ===== Screen Management =====
    showScreen(screen) {
        const screens = ['start', 'quiz', 'results', 'leaderboard'];
        screens.forEach(s => {
            const el = document.getElementById(`${s}Screen`);
            if (el) el.style.display = s === screen ? 'block' : 'none';
        });
    }

    // ===== Theme =====
    toggleTheme() {
        this.isDark = !this.isDark;
        document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
        this.elements.themeToggle.textContent = this.isDark ? '🌙' : '☀️';
        localStorage.setItem('cyberQuizTheme', this.isDark ? 'dark' : 'light');
    }

    loadTheme() {
        const saved = localStorage.getItem('cyberQuizTheme');
        if (saved) {
            this.isDark = saved === 'dark';
            document.documentElement.setAttribute('data-theme', saved);
            this.elements.themeToggle.textContent = this.isDark ? '🌙' : '☀️';
        }
    }
}

// ============================================
// 4. INITIALIZE APP
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const app = new UIController();
    window.quizApp = app; // For debugging
});