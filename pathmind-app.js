/**
 * PathMind Application Controller
 * Main UI logic and application flow
 */

const PathMindApp = {
    // State
    currentTaskIndex: 0,
    responses: {},
    report: null,

    // Initialize
    init() {
        console.log('PathMind initializing...');
        this.loadState();
        this.render();
    },

    // Load saved state from localStorage
    loadState() {
        try {
            const saved = localStorage.getItem('pathmind-state');
            if (saved) {
                const state = JSON.parse(saved);
                this.currentTaskIndex = state.currentTaskIndex || 0;
                this.responses = state.responses || {};
                this.report = state.report || null;

                // If assessment complete, show results
                if (this.report) {
                    this.showResults();
                    return;
                }
            }
        } catch (e) {
            console.error('Error loading state:', e);
        }
    },

    // Save state to localStorage
    saveState() {
        try {
            const state = {
                currentTaskIndex: this.currentTaskIndex,
                responses: this.responses,
                report: this.report
            };
            localStorage.setItem('pathmind-state', JSON.stringify(state));
        } catch (e) {
            console.error('Error saving state:', e);
        }
    },

    // Reset assessment
    reset() {
        if (confirm('Are you sure you want to restart the assessment? This will clear all your responses.')) {
            localStorage.removeItem('pathmind-state');
            this.currentTaskIndex = 0;
            this.responses = {};
            this.report = null;
            this.render();
        }
    },

    // Render current state
    render() {
        const app = document.getElementById('app');

        if (this.currentTaskIndex === 0) {
            this.renderWelcome();
        } else if (this.currentTaskIndex < PathMindAssessments.tasks.length) {
            this.renderTask(PathMindAssessments.tasks[this.currentTaskIndex]);
        }
    },

    // Render welcome screen
    renderWelcome() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <header class="header">
                <div class="container">
                    <h1>🌱 PathMind</h1>
                    <p>Career Guidance for Neurodivergent Minds</p>
                </div>
            </header>

            <main class="welcome">
                <div class="container-narrow">
                    <div class="welcome-hero">
                        <h1>Discover Your Perfect Career Fit</h1>
                        <p class="subtitle">
                            Find careers that match your unique cognitive and sensory profile
                        </p>
                    </div>

                    <div class="feature-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🧠</div>
                            <h3>Understand Yourself</h3>
                            <p>Discover your cognitive strengths, sensory preferences, and ideal work environment</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">💼</div>
                            <h3>Find Your Fit</h3>
                            <p>Get personalized career matches based on neuroscience and occupational research</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">✨</div>
                            <h3>Thrive at Work</h3>
                            <p>See your ideal work day and environment visualized clearly</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h2>What to Expect</h2>
                        </div>
                        <ul style="line-height: 2;">
                            <li>⏱️ <strong>10-15 minutes</strong> - Quick but thorough</li>
                            <li>🎮 <strong>Interactive tasks</strong> - Engaging, not boring</li>
                            <li>🧪 <strong>Science-based</strong> - Grounded in neuropsychology and occupational therapy</li>
                            <li>💪 <strong>Strengths-focused</strong> - Neurodiversity-affirming approach</li>
                            <li>🔒 <strong>Private</strong> - All data stays on your device</li>
                        </ul>
                    </div>

                    <div class="info-box success">
                        <strong>Remember:</strong> There are no right or wrong answers. This is about understanding what helps <em>you</em> thrive.
                    </div>

                    <button class="btn btn-primary btn-large btn-block mt-xl" onclick="PathMindApp.startAssessment()">
                        Begin Assessment
                    </button>

                    ${this.report ? `
                        <button class="btn btn-secondary btn-large btn-block mt-md" onclick="PathMindApp.showResults()">
                            View Previous Results
                        </button>
                    ` : ''}
                </div>
            </main>
        `;
    },

    // Start assessment
    startAssessment() {
        this.currentTaskIndex = 1; // Skip welcome task
        this.saveState();
        this.render();
    },

    // Render assessment task
    renderTask(task) {
        const app = document.getElementById('app');
        const progress = ((this.currentTaskIndex - 1) / (PathMindAssessments.tasks.length - 2)) * 100;

        app.innerHTML = `
            <header class="header">
                <div class="container">
                    <h1>🌱 PathMind Assessment</h1>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <p class="progress-text">Step ${this.currentTaskIndex} of ${PathMindAssessments.tasks.length - 1}</p>
                </div>
            </header>

            <main>
                <div class="container-narrow">
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">${task.title}</h2>
                            ${task.instruction ? `<p class="card-subtitle">${task.instruction}</p>` : ''}
                        </div>
                        <div id="task-content">
                            <!-- Task content rendered here -->
                        </div>
                        <div class="flex justify-between align-center mt-xl">
                            ${this.currentTaskIndex > 1 ? `
                                <button class="btn btn-secondary" onclick="PathMindApp.previousTask()">
                                    ← Previous
                                </button>
                            ` : '<div></div>'}
                            <button class="btn btn-primary" id="next-btn" onclick="PathMindApp.nextTask()">
                                ${task.nextButton || 'Next →'}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        `;

        const taskContent = document.getElementById('task-content');
        this.renderTaskContent(task, taskContent);
    },

    // Render task content based on type
    renderTaskContent(task, container) {
        if (task.type === 'intro' || task.type === 'completion') {
            container.innerHTML = task.content;
            if (task.type === 'completion') {
                // Complete assessment after short delay
                setTimeout(() => {
                    this.completeAssessment();
                }, 2000);
            }
        } else if (task.type === 'interactive') {
            task.render.call(task, container);
        } else if (task.type === 'self-report') {
            this.renderSelfReport(task, container);
        }

        // Load previous responses if any
        if (this.responses[task.id]) {
            this.loadTaskResponse(task, this.responses[task.id]);
        }
    },

    // Render self-report questions
    renderSelfReport(task, container) {
        let html = '';

        task.questions.forEach((question, qIndex) => {
            html += `
                <div class="assessment-task">
                    <p class="task-question">${qIndex + 1}. ${question.text}</p>
            `;

            if (question.type === 'scale' || question.type === 'multiple-choice') {
                html += '<div class="option-group">';
                question.options.forEach((option, oIndex) => {
                    const optionId = `${task.id}-${question.id}-${oIndex}`;
                    html += `
                        <button class="option-btn" data-question="${question.id}" data-value='${JSON.stringify(option.value)}' onclick="PathMindApp.selectOption(this)">
                            ${option.label}
                        </button>
                    `;
                });
                html += '</div>';
            } else if (question.type === 'slider') {
                html += `
                    <div class="slider-container">
                        <input type="range" min="0" max="100" value="50" class="slider"
                               data-question="${question.id}"
                               oninput="PathMindApp.updateSlider(this)">
                        <div class="slider-labels">
                            <span>${question.minLabel}</span>
                            <span>${question.maxLabel}</span>
                        </div>
                    </div>
                `;
            }

            html += '</div>';
        });

        container.innerHTML = html;

        // Store task reference for responses
        this.currentTask = task;
    },

    // Select option
    selectOption(button) {
        // Deselect other options in group
        const questionId = button.dataset.question;
        const group = button.parentElement;
        group.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.dataset.question === questionId) {
                btn.classList.remove('selected');
            }
        });

        // Select this option
        button.classList.add('selected');

        // Store response
        const task = PathMindAssessments.tasks[this.currentTaskIndex];
        if (!this.responses[task.id]) {
            this.responses[task.id] = { answers: {} };
        }

        try {
            this.responses[task.id].answers[questionId] = JSON.parse(button.dataset.value);
        } catch (e) {
            this.responses[task.id].answers[questionId] = button.dataset.value;
        }

        this.saveState();
        this.checkTaskCompletion();
    },

    // Update slider
    updateSlider(slider) {
        const questionId = slider.dataset.question;
        const value = parseInt(slider.value);

        const task = PathMindAssessments.tasks[this.currentTaskIndex];
        if (!this.responses[task.id]) {
            this.responses[task.id] = { answers: {} };
        }

        this.responses[task.id].answers[questionId] = value;
        this.saveState();
    },

    // Load previous task response
    loadTaskResponse(task, response) {
        if (!response.answers) return;

        // Re-select options
        Object.keys(response.answers).forEach(questionId => {
            const buttons = document.querySelectorAll(`[data-question="${questionId}"]`);
            buttons.forEach(button => {
                if (button.classList.contains('option-btn')) {
                    try {
                        const btnValue = JSON.parse(button.dataset.value);
                        const savedValue = response.answers[questionId];

                        if (JSON.stringify(btnValue) === JSON.stringify(savedValue)) {
                            button.classList.add('selected');
                        }
                    } catch (e) {
                        if (button.dataset.value == response.answers[questionId]) {
                            button.classList.add('selected');
                        }
                    }
                } else if (button.type === 'range') {
                    button.value = response.answers[questionId];
                }
            });
        });
    },

    // Check if task is complete
    checkTaskCompletion() {
        const task = PathMindAssessments.tasks[this.currentTaskIndex];

        if (task.type === 'self-report') {
            const response = this.responses[task.id];
            if (!response || !response.answers) return false;

            // Check all questions answered
            const allAnswered = task.questions.every(q => {
                return response.answers.hasOwnProperty(q.id);
            });

            const nextBtn = document.getElementById('next-btn');
            if (nextBtn) {
                nextBtn.disabled = !allAnswered;
            }

            return allAnswered;
        }

        return true; // Other task types are always complete
    },

    // Next task
    nextTask() {
        const task = PathMindAssessments.tasks[this.currentTaskIndex];

        // Save interactive task scores if applicable
        if (task.type === 'interactive' && task.score) {
            if (!this.responses[task.id]) {
                this.responses[task.id] = {};
            }
            this.responses[task.id].scores = task.score.call(task);
        }

        // Check completion
        if (task.type === 'self-report' && !this.checkTaskCompletion()) {
            alert('Please answer all questions before continuing.');
            return;
        }

        this.currentTaskIndex++;
        this.saveState();

        if (this.currentTaskIndex < PathMindAssessments.tasks.length) {
            this.render();
        }
    },

    // Previous task
    previousTask() {
        if (this.currentTaskIndex > 1) {
            this.currentTaskIndex--;
            this.saveState();
            this.render();
        }
    },

    // Complete assessment
    completeAssessment() {
        console.log('Assessment complete, generating report...');

        // Generate report
        this.report = PathMindEngine.generateReport(this.responses);
        this.saveState();

        // Show results
        this.showResults();
    },

    // Show results
    showResults() {
        if (!this.report) {
            this.render();
            return;
        }

        const { profile, archetype, careerMatches, insights, idealWorkDay } = this.report;

        const app = document.getElementById('app');
        app.innerHTML = `
            <header class="header">
                <div class="container">
                    <h1>🌱 PathMind</h1>
                    <p>Your Personalized Career Profile</p>
                </div>
            </header>

            <main class="dashboard">
                <div class="container">
                    <!-- Profile Summary -->
                    <div class="profile-summary">
                        <h2>Your Career Archetype</h2>
                        <div class="profile-archetype">${archetype.name}</div>
                        <p class="mt-md">${archetype.description}</p>
                        <div class="trait-list mt-lg">
                            ${archetype.traits.map(trait => `<span class="trait-badge">${trait}</span>`).join('')}
                        </div>
                    </div>

                    <!-- Strengths -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">Your Strengths</h2>
                            <p class="card-subtitle">${PathMindEngine.generateStrengthSummary(profile)}</p>
                        </div>
                        <div class="trait-list">
                            ${insights.strengths.map(s => `
                                <div class="mb-md">
                                    <strong>${s.title}</strong>
                                    <p class="text-muted">${s.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Environmental Fits -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">Your Ideal Work Environment</h2>
                        </div>
                        ${insights.environmentalFits.map(fit => `
                            <div class="mb-lg">
                                <h3 style="font-size: var(--font-size-lg);">
                                    ${fit.icon} ${fit.title}
                                </h3>
                                <p class="text-secondary">${fit.description}</p>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Ideal Work Day -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">Your Ideal Work Day</h2>
                        </div>
                        <div class="work-day-viz">
                            <div class="work-day-timeline">
                                ${idealWorkDay.schedule.map(block => `
                                    <div class="timeline-block">
                                        <div class="timeline-time">${block.time}</div>
                                        <div class="timeline-activity">
                                            <strong>${block.activity}</strong>
                                            <p class="text-muted mt-xs">${block.description}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="mt-lg">
                            <h3>Key Features:</h3>
                            <ul>
                                ${idealWorkDay.keyFeatures.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <!-- Career Matches -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">Your Top Career Matches</h2>
                            <p class="card-subtitle">Based on your unique profile, these careers are strong fits</p>
                        </div>
                        <div class="career-grid">
                            ${careerMatches.map(career => `
                                <div class="career-card" onclick="PathMindApp.showCareerDetails('${career.id}')">
                                    <span class="career-match">${career.score}% Match</span>
                                    <h3>${career.title}</h3>
                                    <p class="career-description">${career.description}</p>
                                    <ul class="fit-reasons">
                                        ${PathMindEngine.getCareerFitExplanation(career, profile).slice(0, 3).map(reason => `
                                            <li>${reason}</li>
                                        `).join('')}
                                    </ul>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Considerations -->
                    ${insights.considerations.length > 0 ? `
                        <div class="card">
                            <div class="card-header">
                                <h2 class="card-title">Considerations & Strategies</h2>
                                <p class="card-subtitle">Ways to support your success at work</p>
                            </div>
                            ${insights.considerations.map(c => `
                                <div class="info-box mb-lg">
                                    <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-sm);">
                                        ${c.title}
                                    </h3>
                                    <p class="mb-sm">${c.description}</p>
                                    <p class="text-muted"><strong>Strategy:</strong> ${c.strategy}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    <!-- Actions -->
                    <div class="card">
                        <h3 class="mb-md">Next Steps</h3>
                        <div class="flex flex-column gap-md">
                            <button class="btn btn-primary btn-large" onclick="PathMindApp.exportReport()">
                                📄 Export Report (PDF)
                            </button>
                            <button class="btn btn-secondary btn-large" onclick="PathMindApp.reset()">
                                🔄 Retake Assessment
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        `;

        // Scroll to top
        window.scrollTo(0, 0);
    },

    // Show career details (modal)
    showCareerDetails(careerId) {
        const career = PathMindData.getCareerById(careerId);
        if (!career) return;

        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${career.title}</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <p class="mb-lg"><strong>Category:</strong> ${career.category}</p>
                <p class="mb-lg">${career.description}</p>

                <h3 class="mb-md">Why This Fits You:</h3>
                <ul class="mb-lg">
                    ${career.keyStrengths.map(s => `<li>${s}</li>`).join('')}
                </ul>

                <h3 class="mb-md">Work Environment:</h3>
                <ul class="mb-lg">
                    <li><strong>Social Interaction:</strong> ${career.environment.social}</li>
                    <li><strong>Sensory Demands:</strong> ${career.environment.sensory}</li>
                    <li><strong>Structure:</strong> ${career.environment.structure}</li>
                    <li><strong>Autonomy:</strong> ${career.environment.autonomy}</li>
                    <li><strong>Physical Activity:</strong> ${career.environment.physical}</li>
                </ul>

                ${career.considerations.length > 0 ? `
                    <h3 class="mb-md">Considerations:</h3>
                    <ul class="mb-lg">
                        ${career.considerations.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                ` : ''}

                <button class="btn btn-primary btn-block" onclick="this.closest('.modal').remove()">
                    Close
                </button>
            </div>
        `;

        document.body.appendChild(modal);
    },

    // Export report
    exportReport() {
        if (!this.report) {
            alert('No report available to export');
            return;
        }

        // Generate text version
        const { profile, archetype, careerMatches, insights, idealWorkDay } = this.report;

        let reportText = `
PathMind Career Profile Report
Generated: ${new Date(this.report.generatedAt).toLocaleDateString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR CAREER ARCHETYPE
${archetype.name}

${archetype.description}

Key Traits:
${archetype.traits.map(t => `• ${t}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR STRENGTHS

${insights.strengths.map(s => `
${s.title}
${s.description}
`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR IDEAL WORK ENVIRONMENT

${insights.environmentalFits.map(f => `
${f.title}
${f.description}
`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR IDEAL WORK DAY

${idealWorkDay.schedule.map(b => `${b.time} - ${b.activity}\n   ${b.description}`).join('\n\n')}

Key Features:
${idealWorkDay.keyFeatures.map(f => `• ${f}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOP CAREER MATCHES

${careerMatches.map(c => `
${c.title} (${c.score}% match)
${c.description}

Why this fits you:
${PathMindEngine.getCareerFitExplanation(c, profile).map(r => `• ${r}`).join('\n')}
`).join('\n' + '─'.repeat(50) + '\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generated with PathMind - Career Guidance for Neurodivergent Minds
        `.trim();

        // Create downloadable file
        const blob = new Blob([reportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `PathMind-Report-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert('Report downloaded! You can share this with career counselors, therapists, or educators.');
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => PathMindApp.init());
} else {
    PathMindApp.init();
}
