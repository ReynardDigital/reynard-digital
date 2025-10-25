/**
 * PathMind Assessment System
 * Gamified neuropsychological assessment tasks
 * Designed to be engaging, accessible, and clinically valid
 */

const PathMindAssessments = {

    /**
     * Assessment Tasks
     * Each task measures specific cognitive/sensory/social dimensions
     */
    tasks: [
        // Welcome & Consent
        {
            id: 'welcome',
            type: 'intro',
            title: 'Welcome to PathMind',
            content: `
                <h2>Discover Your Perfect Career Fit</h2>
                <p>This assessment will help you understand your unique cognitive and sensory profile — and find careers where you can thrive.</p>

                <div class="info-box">
                    <h3>What to Expect:</h3>
                    <ul>
                        <li>⏱️ Takes about 10-15 minutes</li>
                        <li>🎮 Interactive and engaging tasks</li>
                        <li>🧠 Based on neuroscience and occupational research</li>
                        <li>✨ Strengths-based, neurodiversity-affirming</li>
                    </ul>
                </div>

                <div class="info-box success">
                    <strong>There are no right or wrong answers.</strong> This is about understanding what helps <em>you</em> thrive.
                </div>

                <p class="text-muted mt-lg">Your responses are stored only on your device and never shared.</p>
            `,
            nextButton: 'Begin Assessment'
        },

        // Attention - Pattern Detection Task
        {
            id: 'attention-pattern',
            type: 'interactive',
            domain: 'attention',
            subdimensions: ['sustained', 'detail', 'selective'],
            title: 'Pattern Detection',
            instruction: 'Look at the grid below. Find and click all the shapes that match the target.',
            render: function(container) {
                const targetShapes = ['●', '■', '▲'];
                const target = targetShapes[Math.floor(Math.random() * targetShapes.length)];
                const allShapes = ['●', '■', '▲', '★', '◆', '▼'];

                let grid = [];
                const gridSize = 24; // 6x4 grid
                const targetCount = 8;

                // Place targets
                for (let i = 0; i < targetCount; i++) {
                    grid.push(target);
                }

                // Fill with distractors
                while (grid.length < gridSize) {
                    const distractor = allShapes.filter(s => s !== target)[Math.floor(Math.random() * (allShapes.length - 1))];
                    grid.push(distractor);
                }

                // Shuffle
                grid = grid.sort(() => Math.random() - 0.5);

                const html = `
                    <div class="task-instruction">
                        <strong>Target shape:</strong> <span style="font-size: 2rem; color: var(--primary);">${target}</span>
                    </div>
                    <div class="interactive-task">
                        <div class="stimulus-grid" id="pattern-grid" style="grid-template-columns: repeat(6, 1fr);">
                            ${grid.map((shape, i) => `
                                <div class="stimulus-item" data-shape="${shape}" data-index="${i}">
                                    ${shape}
                                </div>
                            `).join('')}
                        </div>
                        <div class="mt-lg text-center">
                            <p id="pattern-feedback">Selected: <strong>0</strong> / ${targetCount}</p>
                        </div>
                    </div>
                `;

                container.innerHTML = html;

                // Store for scoring
                this.metadata = { target, targetCount, found: 0, errors: 0, startTime: Date.now() };

                // Event listeners
                const items = container.querySelectorAll('.stimulus-item');
                items.forEach(item => {
                    item.addEventListener('click', () => {
                        const shape = item.dataset.shape;
                        if (item.classList.contains('selected')) {
                            item.classList.remove('selected');
                            if (shape === target) this.metadata.found--;
                            else this.metadata.errors--;
                        } else {
                            item.classList.add('selected');
                            if (shape === target) this.metadata.found++;
                            else this.metadata.errors++;
                        }

                        document.getElementById('pattern-feedback').innerHTML =
                            `Selected: <strong>${this.metadata.found}</strong> / ${targetCount}`;
                    });
                });
            },
            score: function() {
                const accuracy = (this.metadata.found / this.metadata.targetCount) * 100;
                const errorRate = this.metadata.errors;
                const timeSeconds = (Date.now() - this.metadata.startTime) / 1000;

                return {
                    attention: {
                        sustained: Math.max(0, 100 - (timeSeconds * 2)), // Faster = better sustained attention
                        detail: accuracy,
                        selective: Math.max(0, 100 - (errorRate * 10)) // Fewer false positives = better
                    }
                };
            }
        },

        // Working Memory - Sequence Recall
        {
            id: 'working-memory-sequence',
            type: 'self-report',
            domain: 'workingMemory',
            title: 'Information Juggling',
            questions: [
                {
                    id: 'wm-mental-math',
                    text: 'When doing tasks that require holding multiple pieces of information in mind (like mental math, following multi-step instructions, or keeping track of several things at once), how do you typically feel?',
                    type: 'scale',
                    options: [
                        { value: 10, label: 'Very comfortable - I can easily juggle multiple pieces of information' },
                        { value: 30, label: 'Comfortable - I can manage several things with some effort' },
                        { value: 50, label: 'Moderate - It depends on the complexity' },
                        { value: 70, label: 'Challenging - I prefer to focus on one thing at a time' },
                        { value: 90, label: 'Very challenging - I need to write things down or use external aids' }
                    ]
                },
                {
                    id: 'wm-task-switching',
                    text: 'How do you feel about rapidly switching between different tasks or mental activities?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I thrive on it - the variety energizes me' },
                        { value: 70, label: 'I can do it when needed' },
                        { value: 50, label: 'Neutral - depends on the tasks' },
                        { value: 30, label: 'I find it draining - I prefer longer focus periods' },
                        { value: 10, label: 'Very difficult - I need extended time on single tasks' }
                    ]
                }
            ]
        },

        // Sensory Preferences
        {
            id: 'sensory-preferences',
            type: 'self-report',
            domain: 'sensory',
            title: 'Your Sensory World',
            instruction: 'Everyone experiences sensory input differently. Help us understand what works best for you.',
            questions: [
                {
                    id: 'sensory-environment',
                    text: 'In what kind of sensory environment do you work best?',
                    type: 'multiple-choice',
                    options: [
                        { value: { tolerance: 10, awareness: 80 }, label: 'Quiet, low-stimulation spaces (minimal noise, soft lighting, few distractions)' },
                        { value: { tolerance: 40, awareness: 60 }, label: 'Controlled environments with predictable sensory input' },
                        { value: { tolerance: 70, awareness: 50 }, label: 'Moderate activity - some background noise and movement is fine' },
                        { value: { tolerance: 90, awareness: 40 }, label: 'High-energy environments with lots going on' }
                    ]
                },
                {
                    id: 'sensory-lights',
                    text: 'How do you feel about fluorescent lights, bright screens, or visually busy environments?',
                    type: 'scale',
                    options: [
                        { value: 10, label: 'Very uncomfortable - they cause headaches, fatigue, or overwhelm' },
                        { value: 30, label: 'Somewhat uncomfortable - I notice and prefer to avoid them' },
                        { value: 50, label: 'Neutral - I can adapt' },
                        { value: 70, label: 'Fine with them - rarely bothered' },
                        { value: 90, label: 'No issue at all - I don\'t really notice' }
                    ]
                },
                {
                    id: 'sensory-sounds',
                    text: 'How do you experience unexpected or background sounds (conversations, phones, traffic, music)?',
                    type: 'scale',
                    options: [
                        { value: 10, label: 'Highly distracting - they make it hard for me to think or work' },
                        { value: 30, label: 'Distracting - I need noise-canceling headphones or quiet spaces' },
                        { value: 50, label: 'Somewhat distracting - depends on the sound and my task' },
                        { value: 70, label: 'Minimal distraction - I can usually tune them out' },
                        { value: 90, label: 'Not distracting - I barely notice background noise' }
                    ]
                },
                {
                    id: 'sensory-tactile',
                    text: 'How comfortable are you with hands-on, tactile work (building, crafting, physical manipulation)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I love it - working with my hands is deeply satisfying' },
                        { value: 70, label: 'I enjoy it - it\'s a good fit for me' },
                        { value: 50, label: 'Neutral - I can do it but don\'t seek it out' },
                        { value: 30, label: 'I prefer other types of work' },
                        { value: 10, label: 'I actively avoid hands-on work - it\'s not comfortable for me' }
                    ]
                }
            ]
        },

        // Social Preferences
        {
            id: 'social-energy',
            type: 'self-report',
            domain: 'social',
            title: 'Social Energy & Connection',
            instruction: 'There\'s no "right" amount of social interaction. Let\'s find what energizes you.',
            questions: [
                {
                    id: 'social-ideal-day',
                    text: 'In your ideal work day, how much time would you spend interacting with other people?',
                    type: 'scale',
                    options: [
                        { value: 10, label: 'Minimal - I thrive working independently with little to no social interaction' },
                        { value: 30, label: 'Light - Brief check-ins or emails, but mostly independent work' },
                        { value: 50, label: 'Moderate - A mix of independent work and collaboration' },
                        { value: 70, label: 'Significant - Regular collaboration and teamwork' },
                        { value: 90, label: 'Extensive - Constant interaction and people-focused work' }
                    ]
                },
                {
                    id: 'social-group-size',
                    text: 'Which social setting feels most comfortable to you?',
                    type: 'multiple-choice',
                    options: [
                        { value: { preference: 10, oneOnOnePreference: 90 }, label: 'One-on-one conversations - deep individual connections' },
                        { value: { preference: 30, oneOnOnePreference: 70 }, label: 'Small groups (2-4 people) - intimate and manageable' },
                        { value: { preference: 60, oneOnOnePreference: 40 }, label: 'Medium groups (5-10 people) - balanced energy' },
                        { value: { preference: 90, oneOnOnePreference: 20 }, label: 'Large groups - I enjoy the buzz of many people' }
                    ]
                },
                {
                    id: 'social-empathy',
                    text: 'How would you describe your empathy and emotional connection with others?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very high - I deeply feel others\' emotions and am drawn to helping' },
                        { value: 70, label: 'High - I\'m empathetic and care about others\' wellbeing' },
                        { value: 50, label: 'Moderate - I can connect when needed' },
                        { value: 30, label: 'Lower - I care about people but don\'t naturally pick up on emotions' },
                        { value: 10, label: 'Task-focused - I connect better with ideas or systems than emotions' }
                    ]
                },
                {
                    id: 'social-animals',
                    text: 'How do you feel about working with or around animals?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I deeply connect with animals - they\'re often easier than people' },
                        { value: 70, label: 'I enjoy animals and find them calming' },
                        { value: 50, label: 'Neutral - I don\'t have strong feelings either way' },
                        { value: 30, label: 'I prefer not to work with animals' },
                        { value: 10, label: 'Not comfortable with animals' }
                    ]
                }
            ]
        },

        // Cognitive Strengths
        {
            id: 'cognitive-strengths',
            type: 'self-report',
            domain: 'cognitive',
            title: 'How You Think',
            instruction: 'Everyone\'s brain works differently. Let\'s identify your cognitive strengths.',
            questions: [
                {
                    id: 'cognitive-systematic',
                    text: 'How do you feel about systematic, rule-based thinking (following procedures, logical steps, organized methods)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I excel at it - systems and structures help me thrive' },
                        { value: 70, label: 'I\'m good at it - I appreciate clear frameworks' },
                        { value: 50, label: 'Moderate - I can do it but don\'t love it' },
                        { value: 30, label: 'I prefer more flexible, intuitive approaches' },
                        { value: 10, label: 'Very challenging - rigid systems feel restrictive to me' }
                    ]
                },
                {
                    id: 'cognitive-patterns',
                    text: 'How easily do you spot patterns, connections, or anomalies in information?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very easily - I see patterns others miss' },
                        { value: 70, label: 'Easily - pattern recognition is a strength' },
                        { value: 50, label: 'Average - with effort, I can identify patterns' },
                        { value: 30, label: 'Challenging - I need help seeing the big picture' },
                        { value: 10, label: 'Very challenging - I focus more on individual details' }
                    ]
                },
                {
                    id: 'cognitive-visual-spatial',
                    text: 'How strong are your visual-spatial skills (mental rotation, visualizing objects, spatial reasoning)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very strong - I think in pictures and spatial relationships' },
                        { value: 70, label: 'Strong - I\'m comfortable with visual-spatial tasks' },
                        { value: 50, label: 'Average - I can do them with effort' },
                        { value: 30, label: 'Weaker - I prefer verbal/logical thinking' },
                        { value: 10, label: 'Very challenging - I avoid spatial tasks when possible' }
                    ]
                },
                {
                    id: 'cognitive-depth',
                    text: 'When you\'re interested in a topic, how do you approach learning about it?',
                    type: 'multiple-choice',
                    options: [
                        { value: 90, label: 'Deep dive - I want to know everything and become an expert' },
                        { value: 70, label: 'Thorough - I like to understand it well' },
                        { value: 50, label: 'Balanced - enough to use it effectively' },
                        { value: 30, label: 'Surface level - just what I need to know' }
                    ]
                },
                {
                    id: 'cognitive-mechanical',
                    text: 'How comfortable are you understanding how mechanical or technical systems work?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very comfortable - I love figuring out how things work' },
                        { value: 70, label: 'Comfortable - mechanical reasoning comes naturally' },
                        { value: 50, label: 'Moderate - I can learn technical systems with effort' },
                        { value: 30, label: 'Challenging - I prefer non-technical work' },
                        { value: 10, label: 'Very challenging - technical systems confuse me' }
                    ]
                }
            ]
        },

        // Creativity & Expression
        {
            id: 'creativity',
            type: 'self-report',
            domain: 'creativity',
            title: 'Creative Expression',
            questions: [
                {
                    id: 'creativity-divergent',
                    text: 'How do you approach problem-solving?',
                    type: 'multiple-choice',
                    options: [
                        { value: 90, label: 'I generate many creative, unconventional solutions' },
                        { value: 70, label: 'I combine creativity with practical thinking' },
                        { value: 50, label: 'I use a mix of established and novel approaches' },
                        { value: 30, label: 'I prefer proven methods and best practices' },
                        { value: 10, label: 'I stick to systematic, conventional approaches' }
                    ]
                },
                {
                    id: 'creativity-visual',
                    text: 'How strong is your visual/artistic creativity (design, aesthetics, visual communication)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very strong - visual creativity is a core strength' },
                        { value: 70, label: 'Strong - I enjoy visual/aesthetic work' },
                        { value: 50, label: 'Moderate - I can be creative visually with effort' },
                        { value: 30, label: 'Weaker - not my primary strength' },
                        { value: 10, label: 'Very weak - I prefer non-visual work' }
                    ]
                },
                {
                    id: 'creativity-hands-on',
                    text: 'How much do you enjoy hands-on creative work (building, making, crafting)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I love it - making tangible things is deeply satisfying' },
                        { value: 70, label: 'I enjoy it - hands-on creativity appeals to me' },
                        { value: 50, label: 'Neutral - I can take it or leave it' },
                        { value: 30, label: 'I prefer mental/conceptual creativity' },
                        { value: 10, label: 'Not my preference - I avoid hands-on work' }
                    ]
                },
                {
                    id: 'creativity-originality',
                    text: 'How important is it for you to do original, novel work versus following established methods?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very important - I need creative freedom and originality' },
                        { value: 70, label: 'Important - I like to add my own twist' },
                        { value: 50, label: 'Balanced - some of both' },
                        { value: 30, label: 'I prefer proven methods' },
                        { value: 10, label: 'I strongly prefer established, systematic approaches' }
                    ]
                }
            ]
        },

        // Work Environment Preferences
        {
            id: 'environment',
            type: 'self-report',
            domain: 'environment',
            title: 'Your Ideal Work Environment',
            questions: [
                {
                    id: 'env-structure',
                    text: 'How much structure and predictability do you need in your work?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'High - I thrive with clear routines, procedures, and expectations' },
                        { value: 70, label: 'Moderate-high - I like structure but can handle some flexibility' },
                        { value: 50, label: 'Balanced - some structure, some flexibility' },
                        { value: 30, label: 'Moderate-low - I prefer flexibility over rigid structure' },
                        { value: 10, label: 'Low - I need freedom and variety, structure feels constraining' }
                    ]
                },
                {
                    id: 'env-autonomy',
                    text: 'How important is autonomy and independence in your work?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Critical - I need to work independently and make my own decisions' },
                        { value: 70, label: 'Very important - I value independence' },
                        { value: 50, label: 'Moderately important - some independence is good' },
                        { value: 30, label: 'Less important - I\'m fine with guidance and collaboration' },
                        { value: 10, label: 'Not important - I prefer clear direction and oversight' }
                    ]
                },
                {
                    id: 'env-meaning',
                    text: 'How important is it that your work feels meaningful or makes a positive impact?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Essential - I need my work to have clear purpose and impact' },
                        { value: 70, label: 'Very important - meaning motivates me' },
                        { value: 50, label: 'Moderately important - nice but not essential' },
                        { value: 30, label: 'Less important - I focus more on the work itself' },
                        { value: 10, label: 'Not important - I care about other aspects of work' }
                    ]
                },
                {
                    id: 'env-variety',
                    text: 'How do you feel about variety and novelty in your daily work?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'I love it - I need variety and new challenges' },
                        { value: 70, label: 'I enjoy it - some variety is energizing' },
                        { value: 50, label: 'Balanced - some routine, some variety' },
                        { value: 30, label: 'I prefer routine - some variety is ok' },
                        { value: 10, label: 'I strongly prefer routine and consistency' }
                    ]
                }
            ]
        },

        // Communication Preferences
        {
            id: 'communication',
            type: 'self-report',
            domain: 'communication',
            title: 'Communication Style',
            questions: [
                {
                    id: 'comm-written',
                    text: 'How strong is your written communication (emails, reports, documentation)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very strong - I excel at written communication' },
                        { value: 70, label: 'Strong - I communicate well in writing' },
                        { value: 50, label: 'Average - adequate for most needs' },
                        { value: 30, label: 'Weaker - I prefer other forms of communication' },
                        { value: 10, label: 'Challenging - I avoid written communication when possible' }
                    ]
                },
                {
                    id: 'comm-verbal',
                    text: 'How comfortable are you with verbal communication (presentations, phone calls, meetings)?',
                    type: 'scale',
                    options: [
                        { value: 90, label: 'Very comfortable - I excel at verbal communication' },
                        { value: 70, label: 'Comfortable - I communicate well verbally' },
                        { value: 50, label: 'Moderate - I can do it but prefer other methods' },
                        { value: 30, label: 'Uncomfortable - I find verbal communication draining' },
                        { value: 10, label: 'Very challenging - I strongly prefer written or non-verbal communication' }
                    ]
                }
            ]
        },

        // Completion
        {
            id: 'completion',
            type: 'completion',
            title: 'Assessment Complete!',
            content: `
                <div class="text-center">
                    <div class="feature-icon">✨</div>
                    <h2>Great Work!</h2>
                    <p class="mb-lg">We're analyzing your responses to create your personalized career profile.</p>
                    <div class="loading">
                        <div class="spinner"></div>
                        <p class="text-muted">Building your profile...</p>
                    </div>
                </div>
            `
        }
    ],

    /**
     * Scoring Methods
     */
    calculateProfile(responses) {
        const profile = {
            attention: {
                sustained: 50,
                selective: 50,
                divided: 50,
                detail: 50
            },
            workingMemory: 50,
            cognitive: {
                systematicThinking: 50,
                patternRecognition: 50,
                visualSpatial: 50,
                mechanicalReasoning: 50,
                spatialReasoning: 50,
                depth: 50,
                emotionalRegulation: 50
            },
            sensory: {
                tolerance: 50,
                visualProcessing: 50,
                auditoryProcessing: 50,
                tactile: 50,
                awareness: 50
            },
            social: {
                preference: 50,
                empathy: 50,
                oneOnOnePreference: 50,
                animalConnection: 50
            },
            creativity: {
                divergentThinking: 50,
                visual: 50,
                handsOn: 50,
                originalityPreference: 50
            },
            environment: {
                structure: 50,
                autonomy: 50,
                meaningfulness: 50,
                variety: 50
            },
            communication: {
                written: 50,
                verbal: 50,
                nonverbal: 50
            }
        };

        // Process interactive task scores
        Object.keys(responses).forEach(taskId => {
            const response = responses[taskId];
            if (response.scores) {
                // Merge interactive task scores
                Object.keys(response.scores).forEach(domain => {
                    if (typeof response.scores[domain] === 'object') {
                        Object.assign(profile[domain], response.scores[domain]);
                    } else {
                        profile[domain] = response.scores[domain];
                    }
                });
            }
        });

        // Process self-report responses
        Object.keys(responses).forEach(taskId => {
            const response = responses[taskId];
            if (response.answers) {
                Object.keys(response.answers).forEach(questionId => {
                    const answer = response.answers[questionId];

                    // Map answers to profile
                    this.mapAnswerToProfile(questionId, answer, profile);
                });
            }
        });

        return profile;
    },

    mapAnswerToProfile(questionId, value, profile) {
        // Map each question to the appropriate profile dimension
        const mappings = {
            // Working Memory
            'wm-mental-math': { domain: 'workingMemory', invert: true },
            'wm-task-switching': { domain: 'workingMemory', invert: false },

            // Sensory
            'sensory-environment': { domain: 'sensory', subdomain: 'tolerance', isObject: true },
            'sensory-lights': { domain: 'sensory', subdomain: 'visualProcessing' },
            'sensory-sounds': { domain: 'sensory', subdomain: 'auditoryProcessing' },
            'sensory-tactile': { domain: 'sensory', subdomain: 'tactile' },

            // Social
            'social-ideal-day': { domain: 'social', subdomain: 'preference' },
            'social-group-size': { domain: 'social', isObject: true },
            'social-empathy': { domain: 'social', subdomain: 'empathy' },
            'social-animals': { domain: 'social', subdomain: 'animalConnection' },

            // Cognitive
            'cognitive-systematic': { domain: 'cognitive', subdomain: 'systematicThinking' },
            'cognitive-patterns': { domain: 'cognitive', subdomain: 'patternRecognition' },
            'cognitive-visual-spatial': { domain: 'cognitive', subdomain: 'visualSpatial' },
            'cognitive-depth': { domain: 'cognitive', subdomain: 'depth' },
            'cognitive-mechanical': { domain: 'cognitive', subdomain: 'mechanicalReasoning' },

            // Creativity
            'creativity-divergent': { domain: 'creativity', subdomain: 'divergentThinking' },
            'creativity-visual': { domain: 'creativity', subdomain: 'visual' },
            'creativity-hands-on': { domain: 'creativity', subdomain: 'handsOn' },
            'creativity-originality': { domain: 'creativity', subdomain: 'originalityPreference' },

            // Environment
            'env-structure': { domain: 'environment', subdomain: 'structure' },
            'env-autonomy': { domain: 'environment', subdomain: 'autonomy' },
            'env-meaning': { domain: 'environment', subdomain: 'meaningfulness' },
            'env-variety': { domain: 'environment', subdomain: 'variety' },

            // Communication
            'comm-written': { domain: 'communication', subdomain: 'written' },
            'comm-verbal': { domain: 'communication', subdomain: 'verbal' }
        };

        const mapping = mappings[questionId];
        if (!mapping) return;

        if (mapping.isObject && typeof value === 'object') {
            // Handle complex object values
            Object.keys(value).forEach(key => {
                if (profile[mapping.domain] && profile[mapping.domain].hasOwnProperty(key)) {
                    profile[mapping.domain][key] = value[key];
                }
            });
        } else if (mapping.subdomain) {
            // Handle subdomain mapping
            let score = mapping.invert ? 100 - value : value;
            profile[mapping.domain][mapping.subdomain] = score;
        } else {
            // Handle direct domain mapping
            let score = mapping.invert ? 100 - value : value;
            profile[mapping.domain] = score;
        }
    },

    determineArchetype(profile) {
        const scores = {};

        // Score each archetype
        Object.values(PathMindData.archetypes).forEach(archetype => {
            let score = 0;
            const env = archetype.idealEnvironment;

            // Match environment preferences
            if (env.social === 'low' && profile.social.preference < 40) score += 20;
            if (env.social === 'low-medium' && profile.social.preference >= 30 && profile.social.preference < 60) score += 20;
            if (env.social === 'medium' && profile.social.preference >= 40 && profile.social.preference < 70) score += 20;
            if (env.social === 'medium-high' && profile.social.preference >= 60) score += 20;
            if (env.social === 'high' && profile.social.preference >= 70) score += 20;

            if (env.structure === 'very-high' && profile.environment.structure > 75) score += 20;
            if (env.structure === 'high' && profile.environment.structure > 65) score += 15;
            if (env.structure === 'medium-high' && profile.environment.structure >= 55) score += 15;
            if (env.structure === 'medium' && profile.environment.structure >= 40 && profile.environment.structure <= 70) score += 15;
            if (env.structure === 'low-medium' && profile.environment.structure < 60) score += 15;

            if (env.autonomy === 'very-high' && profile.environment.autonomy > 75) score += 20;
            if (env.autonomy === 'high' && profile.environment.autonomy > 65) score += 15;
            if (env.autonomy === 'medium-high' && profile.environment.autonomy >= 55) score += 15;
            if (env.autonomy === 'medium' && profile.environment.autonomy >= 40 && profile.environment.autonomy <= 70) score += 15;

            if (env.sensory === 'low' && profile.sensory.tolerance < 40) score += 15;
            if (env.sensory === 'low-medium' && profile.sensory.tolerance < 60) score += 10;
            if (env.sensory === 'medium' && profile.sensory.tolerance >= 40 && profile.sensory.tolerance <= 70) score += 10;

            // Add archetype-specific bonuses
            if (archetype.id === 'independent-analyst') {
                if (profile.cognitive.systematicThinking > 65) score += 15;
                if (profile.attention.sustained > 65) score += 10;
            }
            if (archetype.id === 'creative-maker') {
                if (profile.creativity.handsOn > 65) score += 15;
                if (profile.creativity.visual > 60) score += 10;
            }
            if (archetype.id === 'structured-organizer') {
                if (profile.attention.detail > 70) score += 15;
                if (profile.cognitive.systematicThinking > 70) score += 15;
            }
            if (archetype.id === 'compassionate-supporter') {
                if (profile.social.empathy > 70) score += 20;
                if (profile.social.oneOnOnePreference > 65) score += 15;
            }
            if (archetype.id === 'technical-specialist') {
                if (profile.cognitive.depth > 70) score += 15;
                if (profile.cognitive.mechanicalReasoning > 65) score += 10;
            }
            if (archetype.id === 'innovative-problem-solver') {
                if (profile.creativity.divergentThinking > 70) score += 20;
                if (profile.creativity.originalityPreference > 65) score += 10;
            }

            scores[archetype.id] = score;
        });

        // Return archetype with highest score
        const topArchetype = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
        return PathMindData.getArchetypeById(topArchetype);
    }
};
