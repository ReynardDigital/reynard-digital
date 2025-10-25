/**
 * PathMind Engine
 * Core logic for profile analysis, career matching, and recommendations
 */

const PathMindEngine = {

    /**
     * Generate complete profile report from assessment responses
     */
    generateReport(responses) {
        // Calculate profile scores
        const profile = PathMindAssessments.calculateProfile(responses);

        // Determine primary archetype
        const archetype = PathMindAssessments.determineArchetype(profile);

        // Get career matches
        const careerMatches = PathMindData.getTopMatches(profile, 5);

        // Generate insights
        const insights = this.generateInsights(profile, archetype);

        // Create ideal work day
        const idealWorkDay = this.generateIdealWorkDay(profile, archetype);

        return {
            profile,
            archetype,
            careerMatches,
            insights,
            idealWorkDay,
            generatedAt: new Date().toISOString()
        };
    },

    /**
     * Generate personalized insights
     */
    generateInsights(profile, archetype) {
        const insights = {
            strengths: [],
            environmentalFits: [],
            considerations: []
        };

        // Identify top strengths
        if (profile.attention.detail > 70) {
            insights.strengths.push({
                title: 'Exceptional Attention to Detail',
                description: 'You notice subtleties others miss, which is invaluable in precision work.'
            });
        }

        if (profile.cognitive.patternRecognition > 70) {
            insights.strengths.push({
                title: 'Strong Pattern Recognition',
                description: 'You excel at identifying patterns and connections in complex information.'
            });
        }

        if (profile.social.empathy > 75) {
            insights.strengths.push({
                title: 'Deep Empathy',
                description: 'You connect with others\' emotions and needs in meaningful ways.'
            });
        }

        if (profile.creativity.divergentThinking > 70) {
            insights.strengths.push({
                title: 'Creative Problem Solver',
                description: 'You generate innovative solutions and think outside conventional frameworks.'
            });
        }

        if (profile.cognitive.systematicThinking > 75) {
            insights.strengths.push({
                title: 'Systematic Thinking',
                description: 'You excel at creating and following logical, organized systems.'
            });
        }

        if (profile.creativity.handsOn > 70) {
            insights.strengths.push({
                title: 'Hands-On Mastery',
                description: 'You thrive when creating tangible outcomes with your hands.'
            });
        }

        if (profile.communication.written > 70) {
            insights.strengths.push({
                title: 'Strong Written Communication',
                description: 'You express ideas clearly and effectively in writing.'
            });
        }

        // Environmental fits
        if (profile.sensory.tolerance < 40) {
            insights.environmentalFits.push({
                title: 'Low-Sensory Environments',
                description: 'You work best in quiet, calm spaces with minimal sensory distractions.',
                icon: '🔇'
            });
        }

        if (profile.social.preference < 40) {
            insights.environmentalFits.push({
                title: 'Independent Work',
                description: 'You thrive with minimal social interaction and extended focus time.',
                icon: '🎯'
            });
        } else if (profile.social.oneOnOnePreference > 65) {
            insights.environmentalFits.push({
                title: 'One-on-One Interaction',
                description: 'You connect deeply in individual conversations rather than groups.',
                icon: '👥'
            });
        }

        if (profile.environment.structure > 70) {
            insights.environmentalFits.push({
                title: 'Structured Routines',
                description: 'You perform best with clear procedures and predictable patterns.',
                icon: '📋'
            });
        }

        if (profile.environment.autonomy > 70) {
            insights.environmentalFits.push({
                title: 'High Autonomy',
                description: 'You need freedom to make decisions and work independently.',
                icon: '🗝️'
            });
        }

        if (profile.environment.meaningfulness > 75) {
            insights.environmentalFits.push({
                title: 'Meaningful Impact',
                description: 'You\'re motivated by work that makes a clear positive difference.',
                icon: '💫'
            });
        }

        // Considerations
        if (profile.workingMemory < 40) {
            insights.considerations.push({
                title: 'Working Memory Support',
                description: 'Consider roles with clear documentation, checklists, and external memory aids.',
                strategy: 'Use tools like task managers, written procedures, and organized systems to support your work.'
            });
        }

        if (profile.sensory.tolerance < 35) {
            insights.considerations.push({
                title: 'Sensory Environment',
                description: 'Prioritize workplaces that offer quiet spaces or remote work options.',
                strategy: 'Noise-canceling headphones, adjustable lighting, and private workspace can be essential accommodations.'
            });
        }

        if (profile.social.preference < 30 && profile.communication.verbal < 40) {
            insights.considerations.push({
                title: 'Communication Preferences',
                description: 'Look for roles with primarily written communication and minimal meetings.',
                strategy: 'Remote work, asynchronous communication, and clearly defined interaction times can help.'
            });
        }

        if (profile.environment.variety < 30) {
            insights.considerations.push({
                title: 'Routine & Predictability',
                description: 'Seek roles with consistent, predictable daily structures.',
                strategy: 'Avoid positions advertised as "fast-paced" or "constantly changing." Value stability.'
            });
        }

        return insights;
    },

    /**
     * Generate ideal work day visualization
     */
    generateIdealWorkDay(profile, archetype) {
        const schedule = [];

        // Morning
        if (profile.social.preference < 40) {
            schedule.push({
                time: '9:00 AM',
                activity: 'Deep Work Session',
                description: 'Uninterrupted focus time on your primary project',
                type: 'focus'
            });
        } else {
            schedule.push({
                time: '9:00 AM',
                activity: 'Team Check-In',
                description: 'Brief sync with colleagues to align on priorities',
                type: 'social'
            });
        }

        // Mid-morning
        if (profile.creativity.handsOn > 65) {
            schedule.push({
                time: '10:30 AM',
                activity: 'Hands-On Work',
                description: 'Building, creating, or physically manipulating materials',
                type: 'creative'
            });
        } else if (profile.cognitive.systematicThinking > 70) {
            schedule.push({
                time: '10:30 AM',
                activity: 'Systematic Task Completion',
                description: 'Following procedures and completing structured work',
                type: 'focus'
            });
        } else {
            schedule.push({
                time: '10:30 AM',
                activity: 'Problem-Solving',
                description: 'Tackling complex challenges with creative approaches',
                type: 'creative'
            });
        }

        // Lunch
        if (profile.social.preference > 60) {
            schedule.push({
                time: '12:30 PM',
                activity: 'Lunch with Colleagues',
                description: 'Social connection and relationship building',
                type: 'social'
            });
        } else {
            schedule.push({
                time: '12:30 PM',
                activity: 'Quiet Lunch Break',
                description: 'Time to recharge alone or in a calm environment',
                type: 'break'
            });
        }

        // Afternoon
        if (profile.social.empathy > 70 && profile.social.oneOnOnePreference > 60) {
            schedule.push({
                time: '1:30 PM',
                activity: 'One-on-One Sessions',
                description: 'Deep, meaningful individual connections',
                type: 'social'
            });
        } else if (profile.communication.written > 65) {
            schedule.push({
                time: '1:30 PM',
                activity: 'Documentation & Writing',
                description: 'Clear, thorough written communication',
                type: 'focus'
            });
        } else {
            schedule.push({
                time: '1:30 PM',
                activity: 'Focused Work',
                description: 'Continued progress on key projects',
                type: 'focus'
            });
        }

        // Late afternoon
        if (profile.environment.variety > 70) {
            schedule.push({
                time: '3:30 PM',
                activity: 'Variety Task',
                description: 'Switch to something different for fresh energy',
                type: 'varied'
            });
        } else {
            schedule.push({
                time: '3:30 PM',
                activity: 'Routine Wrap-Up',
                description: 'Complete daily procedures and organize for tomorrow',
                type: 'routine'
            });
        }

        // End of day
        schedule.push({
            time: '5:00 PM',
            activity: 'Finish & Recharge',
            description: 'Clear end point with time to decompress',
            type: 'break'
        });

        return {
            schedule,
            keyFeatures: this.getWorkDayFeatures(profile)
        };
    },

    /**
     * Get key features of ideal work day
     */
    getWorkDayFeatures(profile) {
        const features = [];

        if (profile.environment.structure > 70) {
            features.push('Predictable daily routine');
        }

        if (profile.environment.autonomy > 70) {
            features.push('Control over your schedule');
        }

        if (profile.sensory.tolerance < 40) {
            features.push('Quiet, low-stimulation workspace');
        }

        if (profile.social.preference < 40) {
            features.push('Minimal interruptions and meetings');
        } else if (profile.social.oneOnOnePreference > 65) {
            features.push('One-on-one interactions, not large groups');
        }

        if (profile.attention.sustained > 70) {
            features.push('Extended focus periods (90+ minutes)');
        }

        if (profile.environment.meaningfulness > 75) {
            features.push('Clear connection to meaningful impact');
        }

        if (profile.creativity.divergentThinking > 70) {
            features.push('Freedom to solve problems creatively');
        }

        return features;
    },

    /**
     * Generate strength summary text
     */
    generateStrengthSummary(profile) {
        const summaries = [];

        if (profile.cognitive.systematicThinking > 70) {
            summaries.push('systematic and organized thinking');
        }

        if (profile.attention.detail > 70) {
            summaries.push('exceptional attention to detail');
        }

        if (profile.creativity.divergentThinking > 70) {
            summaries.push('creative problem-solving');
        }

        if (profile.social.empathy > 75) {
            summaries.push('deep empathy and connection');
        }

        if (profile.cognitive.patternRecognition > 70) {
            summaries.push('strong pattern recognition');
        }

        if (summaries.length === 0) {
            return 'You bring a unique set of strengths to your work.';
        }

        if (summaries.length === 1) {
            return `You excel at ${summaries[0]}.`;
        }

        if (summaries.length === 2) {
            return `You excel at ${summaries[0]} and ${summaries[1]}.`;
        }

        const last = summaries.pop();
        return `You excel at ${summaries.join(', ')}, and ${last}.`;
    },

    /**
     * Get fit explanation for a career
     */
    getCareerFitExplanation(career, profile) {
        const reasons = [];

        // Check cognitive matches
        if (career.id === 'software-developer' || career.id === 'data-analyst') {
            if (profile.cognitive.systematicThinking > 65) {
                reasons.push('Your systematic thinking aligns with structured problem-solving');
            }
            if (profile.attention.sustained > 65) {
                reasons.push('You can sustain deep focus on complex problems');
            }
            if (profile.social.preference < 40) {
                reasons.push('The independent nature of the work matches your preference');
            }
        }

        if (career.category === 'Arts & Design') {
            if (profile.creativity.visual > 65) {
                reasons.push('Your visual creativity is a perfect match');
            }
            if (profile.cognitive.visualSpatial > 60) {
                reasons.push('Strong visual-spatial skills support this work');
            }
        }

        if (career.archetypes.includes('structured-organizer')) {
            if (profile.attention.detail > 70) {
                reasons.push('Your exceptional attention to detail is crucial here');
            }
            if (profile.environment.structure > 70) {
                reasons.push('The structured environment will help you thrive');
            }
        }

        if (career.archetypes.includes('compassionate-supporter')) {
            if (profile.social.empathy > 70) {
                reasons.push('Your empathy is essential for this meaningful work');
            }
            if (profile.social.oneOnOnePreference > 60) {
                reasons.push('One-on-one interactions are central to this role');
            }
        }

        if (career.environment.sensory === 'low' && profile.sensory.tolerance < 40) {
            reasons.push('The low-sensory environment matches your needs');
        }

        if (career.environment.autonomy === 'high' && profile.environment.autonomy > 65) {
            reasons.push('High autonomy aligns with your need for independence');
        }

        // Ensure at least 3 reasons
        if (reasons.length < 3) {
            reasons.push('This role leverages your unique cognitive profile');
            if (reasons.length < 3) {
                reasons.push('The work environment supports your strengths');
            }
        }

        return reasons.slice(0, 5); // Max 5 reasons
    }
};
