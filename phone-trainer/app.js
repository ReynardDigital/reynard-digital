// Phone Number Trainer App
// All data stored locally - no external transmission

class PhoneTrainerApp {
    constructor() {
        this.contacts = [];
        this.stats = {
            score: 0,
            streak: 0,
            bestStreak: 0,
            gamesPlayed: 0,
            correctAnswers: 0,
            totalAnswers: 0
        };
        this.achievements = [
            { id: 'first_contact', name: 'Getting Started', icon: '🎯', description: 'Add your first contact', unlocked: false },
            { id: 'five_contacts', name: 'Building Network', icon: '📱', description: 'Add 5 contacts', unlocked: false },
            { id: 'first_perfect', name: 'Perfect!', icon: '⭐', description: 'Get your first answer perfect', unlocked: false },
            { id: 'streak_5', name: 'On Fire!', icon: '🔥', description: 'Get 5 correct in a row', unlocked: false },
            { id: 'streak_10', name: 'Unstoppable!', icon: '💪', description: 'Get 10 correct in a row', unlocked: false },
            { id: 'speed_demon', name: 'Speed Demon', icon: '⚡', description: 'Answer correctly in under 5 seconds', unlocked: false },
            { id: 'master', name: 'Memory Master', icon: '🏆', description: 'Score 100 points', unlocked: false },
            { id: 'dedicated', name: 'Dedicated Learner', icon: '📚', description: 'Play 20 games', unlocked: false }
        ];

        this.currentGame = null;
        this.loadData();
        this.init();
    }

    init() {
        this.updateStats();
        this.setupEventListeners();
        this.renderContacts();
        this.renderAchievements();
    }

    setupEventListeners() {
        document.getElementById('addContactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addContact();
        });
    }

    // Local Storage Management
    loadData() {
        const savedContacts = localStorage.getItem('phoneTrainer_contacts');
        const savedStats = localStorage.getItem('phoneTrainer_stats');
        const savedAchievements = localStorage.getItem('phoneTrainer_achievements');

        if (savedContacts) {
            this.contacts = JSON.parse(savedContacts);
        }
        if (savedStats) {
            this.stats = JSON.parse(savedStats);
        }
        if (savedAchievements) {
            const saved = JSON.parse(savedAchievements);
            this.achievements.forEach(achievement => {
                const savedAch = saved.find(a => a.id === achievement.id);
                if (savedAch) {
                    achievement.unlocked = savedAch.unlocked;
                }
            });
        }
    }

    saveData() {
        localStorage.setItem('phoneTrainer_contacts', JSON.stringify(this.contacts));
        localStorage.setItem('phoneTrainer_stats', JSON.stringify(this.stats));
        localStorage.setItem('phoneTrainer_achievements', JSON.stringify(this.achievements));
    }

    // Contact Management
    addContact() {
        const name = document.getElementById('contactName').value.trim();
        const number = document.getElementById('contactNumber').value.trim();
        const type = document.getElementById('contactType').value;

        if (!name || !number) {
            alert('Please fill in all fields');
            return;
        }

        const contact = {
            id: Date.now(),
            name,
            number: this.formatPhoneNumber(number),
            type,
            addedAt: new Date().toISOString()
        };

        this.contacts.push(contact);
        this.saveData();
        this.checkAchievements();
        this.updateStats();
        this.renderContacts();

        document.getElementById('addContactForm').reset();
        this.showScreen('contactsScreen');
    }

    deleteContact(id) {
        if (confirm('Are you sure you want to delete this contact?')) {
            this.contacts = this.contacts.filter(c => c.id !== id);
            this.saveData();
            this.updateStats();
            this.renderContacts();
        }
    }

    formatPhoneNumber(number) {
        // Remove all non-numeric characters
        const cleaned = number.replace(/\D/g, '');
        return cleaned;
    }

    displayPhoneNumber(number) {
        // Format for display: (555) 123-4567
        if (number.length === 10) {
            return `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`;
        } else if (number.length === 11) {
            return `+${number.slice(0, 1)} (${number.slice(1, 4)}) ${number.slice(4, 7)}-${number.slice(7)}`;
        }
        return number;
    }

    renderContacts() {
        const list = document.getElementById('contactsList');

        if (this.contacts.length === 0) {
            list.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📱</div>
                    <p>No contacts yet! Add your important numbers to get started.</p>
                </div>
            `;
            return;
        }

        list.innerHTML = `
            <ul class="contact-list">
                ${this.contacts.map(contact => `
                    <li class="contact-item">
                        <div>
                            <div class="contact-name">${contact.name}</div>
                            <div class="contact-number">${this.displayPhoneNumber(contact.number)}</div>
                        </div>
                        <button class="btn btn-danger btn-small" onclick="app.deleteContact(${contact.id})">
                            Delete
                        </button>
                    </li>
                `).join('')}
            </ul>
        `;
    }

    // Screen Navigation
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');

        // Initialize screen content
        if (screenId === 'practiceModeScreen') {
            this.startPracticeMode();
        } else if (screenId === 'speedChallengeScreen') {
            this.startSpeedChallenge();
        } else if (screenId === 'quizScreen') {
            this.startQuizMode();
        } else if (screenId === 'achievementsScreen') {
            this.renderAchievements();
        }
    }

    // Practice Mode - Flashcard style
    startPracticeMode() {
        const content = document.getElementById('practiceContent');

        if (this.contacts.length === 0) {
            content.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <p>Add some contacts first to start practicing!</p>
                    <button class="btn btn-primary" onclick="app.showScreen('addContactScreen')">
                        Add Contacts
                    </button>
                </div>
            `;
            return;
        }

        this.currentGame = {
            mode: 'practice',
            currentContact: this.getRandomContact(),
            startTime: Date.now()
        };

        this.renderPracticeQuestion();
    }

    renderPracticeQuestion() {
        const content = document.getElementById('practiceContent');
        const contact = this.currentGame.currentContact;

        content.innerHTML = `
            <div class="game-card">
                <div class="game-question">What is the phone number for:</div>
                <div class="number-display">${contact.name}</div>
                <div class="form-group">
                    <input type="tel" id="practiceAnswer" placeholder="Enter phone number"
                           style="text-align: center; font-size: 1.2rem;">
                </div>
                <button class="btn btn-primary" onclick="app.checkPracticeAnswer()">
                    Check Answer
                </button>
                <div id="practiceFeedback"></div>
            </div>
            <button class="btn btn-outline" onclick="app.showScreen('homeScreen')">
                Back to Home
            </button>
        `;

        // Focus on input
        setTimeout(() => {
            document.getElementById('practiceAnswer').focus();
            document.getElementById('practiceAnswer').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkPracticeAnswer();
                }
            });
        }, 100);
    }

    checkPracticeAnswer() {
        const answer = document.getElementById('practiceAnswer').value.trim();
        const cleaned = this.formatPhoneNumber(answer);
        const correct = cleaned === this.currentGame.currentContact.number;
        const timeTaken = (Date.now() - this.currentGame.startTime) / 1000;

        const feedback = document.getElementById('practiceFeedback');

        if (correct) {
            this.stats.correctAnswers++;
            this.stats.streak++;
            this.stats.score += 10;

            if (this.stats.streak > this.stats.bestStreak) {
                this.stats.bestStreak = this.stats.streak;
            }

            if (timeTaken < 5) {
                this.unlockAchievement('speed_demon');
            }

            feedback.innerHTML = `
                <div class="feedback success">
                    🎉 Correct! The number is ${this.displayPhoneNumber(this.currentGame.currentContact.number)}
                    <br><small>Time: ${timeTaken.toFixed(1)}s</small>
                </div>
            `;

            this.unlockAchievement('first_perfect');
            this.checkAchievements();
        } else {
            this.stats.streak = 0;
            feedback.innerHTML = `
                <div class="feedback error">
                    ❌ Not quite! The correct number is:<br>
                    <strong>${this.displayPhoneNumber(this.currentGame.currentContact.number)}</strong>
                </div>
            `;
        }

        this.stats.totalAnswers++;
        this.stats.gamesPlayed++;
        this.saveData();
        this.updateStats();

        // Add next question button
        setTimeout(() => {
            feedback.innerHTML += `
                <button class="btn btn-primary" onclick="app.nextPracticeQuestion()">
                    Next Question
                </button>
            `;
        }, 1000);
    }

    nextPracticeQuestion() {
        this.currentGame.currentContact = this.getRandomContact();
        this.currentGame.startTime = Date.now();
        this.renderPracticeQuestion();
    }

    // Speed Challenge Mode
    startSpeedChallenge() {
        const content = document.getElementById('speedContent');

        if (this.contacts.length === 0) {
            content.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">⚡</div>
                    <p>Add some contacts first to start the speed challenge!</p>
                    <button class="btn btn-primary" onclick="app.showScreen('addContactScreen')">
                        Add Contacts
                    </button>
                </div>
            `;
            return;
        }

        content.innerHTML = `
            <div class="game-card">
                <p>You have 30 seconds to answer as many as you can!</p>
                <button class="btn btn-primary" onclick="app.startSpeedGame()">
                    Start Challenge
                </button>
            </div>
            <button class="btn btn-outline" onclick="app.showScreen('homeScreen')">
                Back to Home
            </button>
        `;
    }

    startSpeedGame() {
        this.currentGame = {
            mode: 'speed',
            timeLeft: 30,
            score: 0,
            currentContact: this.getRandomContact()
        };

        this.renderSpeedQuestion();
        this.speedTimer = setInterval(() => {
            this.currentGame.timeLeft--;
            if (this.currentGame.timeLeft <= 0) {
                this.endSpeedGame();
            } else {
                this.updateSpeedTimer();
            }
        }, 1000);
    }

    renderSpeedQuestion() {
        const content = document.getElementById('speedContent');
        const contact = this.currentGame.currentContact;

        content.innerHTML = `
            <div class="game-card">
                <div class="timer">⏱️ ${this.currentGame.timeLeft}s</div>
                <div class="game-question">Quick! What's the number for:</div>
                <div class="number-display">${contact.name}</div>
                <div class="form-group">
                    <input type="tel" id="speedAnswer" placeholder="Enter phone number"
                           style="text-align: center; font-size: 1.2rem;">
                </div>
                <button class="btn btn-primary" onclick="app.checkSpeedAnswer()">
                    Submit
                </button>
                <div style="margin-top: 1rem; font-size: 1.2rem;">
                    Speed Score: <strong>${this.currentGame.score}</strong>
                </div>
            </div>
        `;

        setTimeout(() => {
            document.getElementById('speedAnswer').focus();
            document.getElementById('speedAnswer').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkSpeedAnswer();
                }
            });
        }, 100);
    }

    updateSpeedTimer() {
        const timerElement = document.querySelector('.timer');
        if (timerElement) {
            timerElement.textContent = `⏱️ ${this.currentGame.timeLeft}s`;
        }
    }

    checkSpeedAnswer() {
        const answer = document.getElementById('speedAnswer').value.trim();
        const cleaned = this.formatPhoneNumber(answer);
        const correct = cleaned === this.currentGame.currentContact.number;

        if (correct) {
            this.currentGame.score += 10;
            this.stats.score += 10;
            this.stats.correctAnswers++;
        }

        this.stats.totalAnswers++;

        // Next question immediately
        this.currentGame.currentContact = this.getRandomContact();
        this.renderSpeedQuestion();
    }

    endSpeedGame() {
        clearInterval(this.speedTimer);
        const content = document.getElementById('speedContent');

        this.stats.gamesPlayed++;
        this.saveData();
        this.updateStats();
        this.checkAchievements();

        content.innerHTML = `
            <div class="game-card">
                <h3>Time's Up! 🎉</h3>
                <div class="number-display">${this.currentGame.score}</div>
                <p>Final Score</p>
                <button class="btn btn-primary" onclick="app.startSpeedChallenge()">
                    Play Again
                </button>
                <button class="btn btn-outline" onclick="app.showScreen('homeScreen')">
                    Back to Home
                </button>
            </div>
        `;
    }

    // Quiz Mode - Multiple Choice
    startQuizMode() {
        const content = document.getElementById('quizContent');

        if (this.contacts.length < 2) {
            content.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🎯</div>
                    <p>Add at least 2 contacts to play quiz mode!</p>
                    <button class="btn btn-primary" onclick="app.showScreen('addContactScreen')">
                        Add Contacts
                    </button>
                </div>
            `;
            return;
        }

        this.currentGame = {
            mode: 'quiz',
            currentContact: this.getRandomContact(),
            options: this.generateQuizOptions()
        };

        this.renderQuizQuestion();
    }

    generateQuizOptions() {
        const correct = this.currentGame.currentContact.number;
        const options = [correct];

        // Generate 3 fake options
        while (options.length < 4) {
            const fakeNumber = this.generateFakeNumber();
            if (!options.includes(fakeNumber)) {
                options.push(fakeNumber);
            }
        }

        // Shuffle options
        return options.sort(() => Math.random() - 0.5);
    }

    generateFakeNumber() {
        let number = '';
        for (let i = 0; i < 10; i++) {
            number += Math.floor(Math.random() * 10);
        }
        return number;
    }

    renderQuizQuestion() {
        const content = document.getElementById('quizContent');
        const contact = this.currentGame.currentContact;

        content.innerHTML = `
            <div class="game-card">
                <div class="game-question">Which is the phone number for:</div>
                <div class="number-display">${contact.name}</div>
                <div style="margin: 1.5rem 0;">
                    ${this.currentGame.options.map(option => `
                        <button class="btn btn-outline" onclick="app.checkQuizAnswer('${option}')"
                                style="margin: 0.5rem 0; font-family: 'Courier New', monospace;">
                            ${this.displayPhoneNumber(option)}
                        </button>
                    `).join('')}
                </div>
                <div id="quizFeedback"></div>
            </div>
            <button class="btn btn-outline" onclick="app.showScreen('homeScreen')">
                Back to Home
            </button>
        `;
    }

    checkQuizAnswer(answer) {
        const correct = answer === this.currentGame.currentContact.number;
        const feedback = document.getElementById('quizFeedback');

        if (correct) {
            this.stats.correctAnswers++;
            this.stats.streak++;
            this.stats.score += 10;

            if (this.stats.streak > this.stats.bestStreak) {
                this.stats.bestStreak = this.stats.streak;
            }

            feedback.innerHTML = `
                <div class="feedback success">
                    🎉 Correct!
                </div>
            `;
        } else {
            this.stats.streak = 0;
            feedback.innerHTML = `
                <div class="feedback error">
                    ❌ Wrong! The correct number is:<br>
                    <strong>${this.displayPhoneNumber(this.currentGame.currentContact.number)}</strong>
                </div>
            `;
        }

        this.stats.totalAnswers++;
        this.stats.gamesPlayed++;
        this.saveData();
        this.updateStats();
        this.checkAchievements();

        setTimeout(() => {
            feedback.innerHTML += `
                <button class="btn btn-primary" onclick="app.startQuizMode()">
                    Next Question
                </button>
            `;
        }, 1000);
    }

    // Achievements System
    checkAchievements() {
        if (this.contacts.length >= 1) {
            this.unlockAchievement('first_contact');
        }
        if (this.contacts.length >= 5) {
            this.unlockAchievement('five_contacts');
        }
        if (this.stats.streak >= 5) {
            this.unlockAchievement('streak_5');
        }
        if (this.stats.streak >= 10) {
            this.unlockAchievement('streak_10');
        }
        if (this.stats.score >= 100) {
            this.unlockAchievement('master');
        }
        if (this.stats.gamesPlayed >= 20) {
            this.unlockAchievement('dedicated');
        }
    }

    unlockAchievement(id) {
        const achievement = this.achievements.find(a => a.id === id);
        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            this.saveData();
            this.showAchievementNotification(achievement);
        }
    }

    showAchievementNotification(achievement) {
        // Simple notification (could be enhanced with a modal)
        console.log(`Achievement Unlocked: ${achievement.name}`);
    }

    renderAchievements() {
        const list = document.getElementById('achievementsList');

        list.innerHTML = `
            <div class="achievements">
                ${this.achievements.map(achievement => `
                    <div class="achievement ${achievement.unlocked ? 'unlocked' : ''}">
                        <div class="achievement-icon">${achievement.icon}</div>
                        <div class="achievement-name">${achievement.name}</div>
                        <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">
                            ${achievement.description}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="margin-top: 2rem; padding: 1rem; background: var(--light); border-radius: 10px;">
                <strong>Your Stats:</strong>
                <div style="margin-top: 0.5rem;">
                    <div>Accuracy: ${this.calculateAccuracy()}%</div>
                    <div>Best Streak: ${this.stats.bestStreak}</div>
                    <div>Games Played: ${this.stats.gamesPlayed}</div>
                </div>
            </div>
        `;
    }

    // Helper Functions
    getRandomContact() {
        return this.contacts[Math.floor(Math.random() * this.contacts.length)];
    }

    calculateAccuracy() {
        if (this.stats.totalAnswers === 0) return 0;
        return Math.round((this.stats.correctAnswers / this.stats.totalAnswers) * 100);
    }

    updateStats() {
        document.getElementById('totalContacts').textContent = this.contacts.length;
        document.getElementById('streak').textContent = this.stats.streak;
        document.getElementById('score').textContent = this.stats.score;
    }
}

// Initialize the app
const app = new PhoneTrainerApp();
