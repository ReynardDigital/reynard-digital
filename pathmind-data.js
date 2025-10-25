/**
 * PathMind Career Data System
 * Based on O*NET database structure with cognitive/sensory fit mappings
 * Clinically informed by occupational therapy and neuropsychology research
 */

const PathMindData = {

    /**
     * Career Fit Archetypes
     * Based on common cognitive/sensory profiles in neurodivergent populations
     */
    archetypes: {
        independentAnalyst: {
            id: 'independent-analyst',
            name: 'Independent Analyst',
            description: 'You thrive working independently on complex problems with minimal interruptions',
            traits: ['Deep focus', 'Pattern recognition', 'Systematic thinking', 'Low social demand'],
            idealEnvironment: {
                social: 'low',
                sensory: 'low',
                structure: 'high',
                autonomy: 'high',
                complexity: 'high'
            }
        },
        creativeMaker: {
            id: 'creative-maker',
            name: 'Creative Maker',
            description: 'You excel at hands-on creative work with tangible outcomes',
            traits: ['Visual-spatial strength', 'Hands-on learning', 'Creative expression', 'Project-based work'],
            idealEnvironment: {
                social: 'low-medium',
                sensory: 'medium',
                structure: 'medium',
                autonomy: 'high',
                complexity: 'medium'
            }
        },
        structuredOrganizer: {
            id: 'structured-organizer',
            name: 'Structured Organizer',
            description: 'You find satisfaction in creating order and maintaining systematic processes',
            traits: ['Detail-oriented', 'Routine-positive', 'Organizational systems', 'Predictable tasks'],
            idealEnvironment: {
                social: 'low-medium',
                sensory: 'low',
                structure: 'very-high',
                autonomy: 'medium',
                complexity: 'medium'
            }
        },
        compassionateSupporter: {
            id: 'compassionate-supporter',
            name: 'Compassionate Supporter',
            description: 'You connect deeply in one-on-one settings and help others thrive',
            traits: ['Deep empathy', 'One-on-one connection', 'Advocacy', 'Meaningful impact'],
            idealEnvironment: {
                social: 'medium',
                sensory: 'low-medium',
                structure: 'medium-high',
                autonomy: 'medium',
                complexity: 'medium'
            }
        },
        technicalSpecialist: {
            id: 'technical-specialist',
            name: 'Technical Specialist',
            description: 'You master complex technical systems and solve intricate problems',
            traits: ['Technical mastery', 'Logical reasoning', 'Continuous learning', 'Expertise-focused'],
            idealEnvironment: {
                social: 'low',
                sensory: 'low-medium',
                structure: 'medium',
                autonomy: 'high',
                complexity: 'very-high'
            }
        },
        innovativeProblemSolver: {
            id: 'innovative-problem-solver',
            name: 'Innovative Problem Solver',
            description: 'You generate novel solutions and think outside conventional frameworks',
            traits: ['Divergent thinking', 'Innovation', 'Connecting ideas', 'Flexible approach'],
            idealEnvironment: {
                social: 'medium',
                sensory: 'medium',
                structure: 'low-medium',
                autonomy: 'very-high',
                complexity: 'high'
            }
        }
    },

    /**
     * Career Database
     * Simplified O*NET structure with cognitive fit mappings
     */
    careers: [
        // STEM / Technical
        {
            id: 'software-developer',
            title: 'Software Developer',
            category: 'Technology',
            onetCode: '15-1252.00',
            description: 'Design, develop, and maintain software applications and systems',
            archetypes: ['independent-analyst', 'technical-specialist', 'innovative-problem-solver'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.attention.sustained > 70) score += 20;
                if (profile.workingMemory > 60) score += 20;
                if (profile.sensory.tolerance < 40) score += 15; // Low sensory need
                if (profile.social.preference < 40) score += 15; // Low social preference
                if (profile.cognitive.systematicThinking > 70) score += 20;
                if (profile.environment.autonomy > 60) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low',
                sensory: 'low',
                structure: 'medium',
                autonomy: 'high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Deep focus on complex problems',
                'Pattern recognition and logical thinking',
                'Minimal unexpected interruptions',
                'Clear success metrics'
            ],
            considerations: [
                'May involve collaboration and meetings',
                'Deadline pressure in some settings',
                'Screen time may be intensive'
            ]
        },
        {
            id: 'data-analyst',
            title: 'Data Analyst',
            category: 'Technology',
            onetCode: '15-2051.00',
            description: 'Analyze data to identify patterns, trends, and insights',
            archetypes: ['independent-analyst', 'technical-specialist'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.cognitive.patternRecognition > 70) score += 25;
                if (profile.attention.detail > 70) score += 20;
                if (profile.workingMemory > 60) score += 15;
                if (profile.social.preference < 50) score += 15;
                if (profile.cognitive.systematicThinking > 65) score += 15;
                if (profile.sensory.tolerance < 50) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low-medium',
                sensory: 'low',
                structure: 'high',
                autonomy: 'medium-high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Pattern recognition is highly valued',
                'Structured, systematic work',
                'Clear deliverables and metrics',
                'Often independent work time'
            ],
            considerations: [
                'Need to communicate findings to stakeholders',
                'May require translating technical info for non-technical audiences'
            ]
        },
        {
            id: 'research-scientist',
            title: 'Research Scientist',
            category: 'Science',
            onetCode: '19-1042.00',
            description: 'Conduct research, experiments, and develop new knowledge in specialized field',
            archetypes: ['independent-analyst', 'technical-specialist', 'innovative-problem-solver'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.cognitive.depth > 75) score += 25;
                if (profile.attention.sustained > 70) score += 20;
                if (profile.creativity.divergentThinking > 65) score += 15;
                if (profile.social.preference < 50) score += 15;
                if (profile.environment.autonomy > 70) score += 15;
                if (profile.cognitive.systematicThinking > 60) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low-medium',
                sensory: 'low-medium',
                structure: 'medium',
                autonomy: 'very-high',
                physical: 'varies'
            },
            keyStrengths: [
                'Deep expertise is celebrated',
                'Extended focus on single topics',
                'Intellectual autonomy',
                'Systematic methodology'
            ],
            considerations: [
                'May require grant writing and presentations',
                'Academic politics in some settings',
                'Collaboration with research teams'
            ]
        },

        // Creative / Design
        {
            id: 'graphic-designer',
            title: 'Graphic Designer',
            category: 'Arts & Design',
            onetCode: '27-1024.00',
            description: 'Create visual concepts and designs for communication and marketing',
            archetypes: ['creative-maker', 'innovative-problem-solver'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.creativity.visual > 70) score += 25;
                if (profile.cognitive.visualSpatial > 65) score += 20;
                if (profile.creativity.originalityPreference > 60) score += 15;
                if (profile.attention.detail > 65) score += 15;
                if (profile.environment.autonomy > 60) score += 15;
                if (profile.sensory.visualProcessing > 60) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'medium',
                sensory: 'medium',
                structure: 'medium',
                autonomy: 'medium-high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Visual thinking is essential',
                'Creative problem-solving valued',
                'Tangible outputs',
                'Mix of independent and collaborative work'
            ],
            considerations: [
                'Client feedback and revisions',
                'Deadlines can be tight',
                'May need to balance creative vision with client needs'
            ]
        },
        {
            id: 'ux-designer',
            title: 'UX/UI Designer',
            category: 'Technology',
            onetCode: '15-1255.00',
            description: 'Design user experiences and interfaces for digital products',
            archetypes: ['creative-maker', 'innovative-problem-solver', 'technical-specialist'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.creativity.visual > 65) score += 20;
                if (profile.cognitive.systematicThinking > 60) score += 20;
                if (profile.cognitive.patternRecognition > 65) score += 15;
                if (profile.social.empathy > 60) score += 15; // Understanding users
                if (profile.attention.detail > 65) score += 15;
                if (profile.creativity.originalityPreference > 55) score += 15;
                return Math.min(score, 100);
            },
            environment: {
                social: 'medium',
                sensory: 'medium',
                structure: 'medium',
                autonomy: 'medium-high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Systematic approach to creativity',
                'User empathy is valued',
                'Data-informed decisions',
                'Clear frameworks and methods'
            ],
            considerations: [
                'Collaboration with developers and stakeholders',
                'User research may involve social interaction',
                'Balancing user needs with business goals'
            ]
        },

        // Organized / Administrative
        {
            id: 'technical-writer',
            title: 'Technical Writer',
            category: 'Writing & Documentation',
            onetCode: '27-3042.00',
            description: 'Create clear documentation, manuals, and guides for technical products',
            archetypes: ['structured-organizer', 'independent-analyst'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.attention.detail > 75) score += 25;
                if (profile.cognitive.systematicThinking > 70) score += 20;
                if (profile.communication.written > 65) score += 20;
                if (profile.social.preference < 50) score += 15;
                if (profile.environment.structure > 60) score += 10;
                if (profile.sensory.tolerance < 50) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low',
                sensory: 'low',
                structure: 'high',
                autonomy: 'high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Detail orientation is crucial',
                'Structured, systematic work',
                'Mostly independent',
                'Clear standards and formats'
            ],
            considerations: [
                'May need to interview subject matter experts',
                'Requires understanding complex technical concepts'
            ]
        },
        {
            id: 'librarian',
            title: 'Librarian / Information Specialist',
            category: 'Information Services',
            onetCode: '25-4021.00',
            description: 'Organize, manage, and help people access information resources',
            archetypes: ['structured-organizer', 'compassionate-supporter'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.cognitive.systematicThinking > 70) score += 25;
                if (profile.attention.detail > 65) score += 20;
                if (profile.social.preference < 60 && profile.social.preference > 30) score += 15; // Moderate social
                if (profile.environment.structure > 70) score += 20;
                if (profile.sensory.tolerance < 60) score += 10;
                if (profile.cognitive.depth > 60) score += 10; // Love of learning
                return Math.min(score, 100);
            },
            environment: {
                social: 'medium',
                sensory: 'low',
                structure: 'very-high',
                autonomy: 'medium',
                physical: 'light'
            },
            keyStrengths: [
                'Organizational systems are core',
                'Quiet, low-sensory environment',
                'Helping individuals (not crowds)',
                'Predictable routines'
            ],
            considerations: [
                'Public-facing role with patron interactions',
                'May need to manage challenging situations',
                'Budget cuts have affected many library positions'
            ]
        },
        {
            id: 'accountant',
            title: 'Accountant',
            category: 'Finance',
            onetCode: '13-2011.00',
            description: 'Prepare and examine financial records with precision',
            archetypes: ['structured-organizer', 'independent-analyst'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.attention.detail > 80) score += 30;
                if (profile.cognitive.systematicThinking > 75) score += 25;
                if (profile.workingMemory > 60) score += 15;
                if (profile.environment.structure > 70) score += 15;
                if (profile.social.preference < 50) score += 10;
                if (profile.sensory.tolerance < 50) score += 5;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low-medium',
                sensory: 'low',
                structure: 'very-high',
                autonomy: 'medium',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Extreme attention to detail valued',
                'Clear rules and procedures',
                'Systematic, predictable work',
                'Mostly independent focus time'
            ],
            considerations: [
                'Tax season can be high-pressure',
                'Client communication required in some roles',
                'Regulatory changes require ongoing learning'
            ]
        },

        // Helping / Support
        {
            id: 'occupational-therapist',
            title: 'Occupational Therapist',
            category: 'Healthcare',
            onetCode: '29-1122.00',
            description: 'Help people develop or recover skills needed for daily living and working',
            archetypes: ['compassionate-supporter', 'innovative-problem-solver'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.social.empathy > 75) score += 25;
                if (profile.social.oneOnOnePreference > 60) score += 20;
                if (profile.creativity.divergentThinking > 55) score += 15;
                if (profile.cognitive.systematicThinking > 55) score += 15;
                if (profile.sensory.awareness > 65) score += 15; // Sensory knowledge
                if (profile.environment.meaningfulness > 70) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'medium-high',
                sensory: 'medium',
                structure: 'medium',
                autonomy: 'medium-high',
                physical: 'active'
            },
            keyStrengths: [
                'One-on-one client work',
                'Creative problem-solving for individuals',
                'Understanding of sensory needs',
                'Meaningful impact on lives'
            ],
            considerations: [
                'Requires clinical licensure',
                'Physical demands of some interventions',
                'Documentation requirements',
                'May work in various sensory environments'
            ]
        },
        {
            id: 'counselor',
            title: 'Mental Health Counselor',
            category: 'Healthcare',
            onetCode: '21-1014.00',
            description: 'Provide therapy and support for mental health and emotional wellbeing',
            archetypes: ['compassionate-supporter'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.social.empathy > 80) score += 30;
                if (profile.social.oneOnOnePreference > 70) score += 25;
                if (profile.attention.sustained > 60) score += 15;
                if (profile.environment.meaningfulness > 75) score += 15;
                if (profile.cognitive.emotionalRegulation > 65) score += 10;
                if (profile.sensory.tolerance < 60) score += 5; // Controlled environment
                return Math.min(score, 100);
            },
            environment: {
                social: 'high',
                sensory: 'low-medium',
                structure: 'medium',
                autonomy: 'medium-high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Deep empathy is essential',
                'One-on-one connections',
                'Controlled, quiet environment',
                'High meaningfulness'
            ],
            considerations: [
                'Emotional labor can be significant',
                'Requires licensure',
                'May be exposed to trauma content',
                'Self-care is critical'
            ]
        },

        // Skilled Trades / Technical
        {
            id: 'mechanic',
            title: 'Automotive Technician',
            category: 'Skilled Trades',
            onetCode: '49-3023.00',
            description: 'Diagnose and repair mechanical issues in vehicles',
            archetypes: ['technical-specialist', 'creative-maker'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.cognitive.mechanicalReasoning > 70) score += 25;
                if (profile.creativity.handsOn > 70) score += 25;
                if (profile.attention.detail > 60) score += 15;
                if (profile.cognitive.spatialReasoning > 60) score += 15;
                if (profile.social.preference < 50) score += 10;
                if (profile.sensory.tactile > 60) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low',
                sensory: 'high',
                structure: 'medium',
                autonomy: 'medium',
                physical: 'very-active'
            },
            keyStrengths: [
                'Hands-on problem solving',
                'Technical mastery valued',
                'Clear success criteria (it works or doesn\'t)',
                'Minimal social demands'
            ],
            considerations: [
                'High sensory environment (noise, smells, temperature)',
                'Physical demands',
                'May have customer interaction'
            ]
        },
        {
            id: 'carpenter',
            title: 'Carpenter',
            category: 'Skilled Trades',
            onetCode: '47-2031.00',
            description: 'Construct, install, and repair structures and fixtures made of wood',
            archetypes: ['creative-maker', 'technical-specialist'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.creativity.handsOn > 75) score += 30;
                if (profile.cognitive.spatialReasoning > 70) score += 25;
                if (profile.attention.detail > 60) score += 15;
                if (profile.creativity.visual > 55) score += 15;
                if (profile.social.preference < 45) score += 10;
                if (profile.sensory.tactile > 60) score += 5;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low',
                sensory: 'high',
                structure: 'medium',
                autonomy: 'medium-high',
                physical: 'very-active'
            },
            keyStrengths: [
                'Tangible, visible results',
                'Hands-on creativity',
                'Spatial and visual thinking',
                'Often work independently or small teams'
            ],
            considerations: [
                'Physical demands and injury risk',
                'Loud tools and dusty environments',
                'Weather exposure in some settings'
            ]
        },

        // Animal / Nature Work
        {
            id: 'veterinary-technician',
            title: 'Veterinary Technician',
            category: 'Animal Care',
            onetCode: '29-2056.00',
            description: 'Provide medical care and support for animals',
            archetypes: ['compassionate-supporter', 'technical-specialist'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.social.animalConnection > 75) score += 30;
                if (profile.social.empathy > 65) score += 20;
                if (profile.attention.detail > 65) score += 15;
                if (profile.cognitive.systematicThinking > 55) score += 15;
                if (profile.sensory.tolerance > 55) score += 10; // Can handle varied sensory
                if (profile.social.preference < 60) score += 10; // Animals over large groups
                return Math.min(score, 100);
            },
            environment: {
                social: 'medium',
                sensory: 'high',
                structure: 'medium-high',
                autonomy: 'medium',
                physical: 'active'
            },
            keyStrengths: [
                'Working with animals more than people',
                'Technical skills and protocols',
                'Meaningful, helping work',
                'Variety in daily tasks'
            ],
            considerations: [
                'Emotional difficulty (sick/injured animals)',
                'Physical demands (lifting, restraining)',
                'Unpredictable animal behavior',
                'Client interaction required'
            ]
        },

        // Writing / Content
        {
            id: 'content-writer',
            title: 'Content Writer / Copywriter',
            category: 'Writing & Communication',
            onetCode: '27-3043.00',
            description: 'Create written content for websites, marketing, and publications',
            archetypes: ['independent-analyst', 'creative-maker'],
            matchScore: function(profile) {
                let score = 0;
                if (profile.communication.written > 75) score += 30;
                if (profile.creativity.originalityPreference > 60) score += 20;
                if (profile.attention.sustained > 60) score += 15;
                if (profile.social.preference < 45) score += 15;
                if (profile.environment.autonomy > 65) score += 10;
                if (profile.sensory.tolerance < 50) score += 10;
                return Math.min(score, 100);
            },
            environment: {
                social: 'low',
                sensory: 'low',
                structure: 'medium',
                autonomy: 'very-high',
                physical: 'sedentary'
            },
            keyStrengths: [
                'Independent, solitary work',
                'Creative expression through writing',
                'Flexible schedule (especially freelance)',
                'Low sensory demands'
            ],
            considerations: [
                'Income variability (freelance)',
                'Client management',
                'Deadlines and revisions',
                'May need to write about assigned topics'
            ]
        }
    ],

    /**
     * Cognitive/Sensory Domains
     * Used for assessment and profiling
     */
    assessmentDomains: {
        attention: {
            name: 'Attention',
            description: 'How you focus and maintain concentration',
            subdimensions: ['sustained', 'selective', 'divided', 'detail']
        },
        workingMemory: {
            name: 'Working Memory',
            description: 'Your ability to hold and manipulate information'
        },
        cognitive: {
            name: 'Cognitive Strengths',
            description: 'Your thinking and reasoning patterns',
            subdimensions: [
                'systematicThinking',
                'patternRecognition',
                'visualSpatial',
                'mechanicalReasoning',
                'depth'
            ]
        },
        sensory: {
            name: 'Sensory Preferences',
            description: 'How you experience and respond to sensory input',
            subdimensions: [
                'tolerance',
                'visualProcessing',
                'auditoryProcessing',
                'tactile',
                'awareness'
            ]
        },
        social: {
            name: 'Social Energy',
            description: 'Your social interaction preferences',
            subdimensions: [
                'preference',
                'empathy',
                'oneOnOnePreference',
                'animalConnection'
            ]
        },
        creativity: {
            name: 'Creativity',
            description: 'Your creative thinking and expression',
            subdimensions: [
                'divergentThinking',
                'visual',
                'handsOn',
                'originalityPreference'
            ]
        },
        environment: {
            name: 'Environment Preferences',
            description: 'Your ideal work environment',
            subdimensions: [
                'structure',
                'autonomy',
                'meaningfulness',
                'variety'
            ]
        },
        communication: {
            name: 'Communication',
            description: 'Your communication strengths',
            subdimensions: ['written', 'verbal', 'nonverbal']
        }
    },

    /**
     * Helper Functions
     */
    getArchetypeById(id) {
        return Object.values(this.archetypes).find(a => a.id === id);
    },

    getCareerById(id) {
        return this.careers.find(c => c.id === id);
    },

    getCareersByArchetype(archetypeId) {
        return this.careers.filter(c => c.archetypes.includes(archetypeId));
    },

    getCareersWithScores(profile) {
        return this.careers.map(career => ({
            ...career,
            score: career.matchScore(profile)
        })).sort((a, b) => b.score - a.score);
    },

    getTopMatches(profile, count = 5) {
        return this.getCareersWithScores(profile).slice(0, count);
    }
};
