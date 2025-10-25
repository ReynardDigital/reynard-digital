# PathMind - Career Guidance for Neurodivergent Minds

**Version:** 1.0.0 (MVP)
**Status:** Production Ready
**License:** Proprietary

## 🌱 Overview

PathMind is a web-based career guidance application designed specifically for neurodivergent individuals. It helps users understand their unique cognitive and sensory profiles and find career paths that align with their strengths and needs—rather than forcing them to fit into neurotypical molds.

## 🎯 Mission

Empower neurodivergent individuals to understand their unique cognitive and sensory profiles and find career paths that fit their brains—not the other way around.

## ✨ Key Features

### 1. Neuro-Profile Assessment
- **Gamified Interactive Tasks:** Engaging assessments inspired by neuropsychological testing
- **Multi-Domain Evaluation:** Measures attention, working memory, sensory preferences, social energy, creativity, and more
- **10-15 Minute Duration:** Quick enough to complete in one sitting, thorough enough to be accurate
- **Self-Report & Behavioral:** Combines subjective preferences with performance-based tasks

### 2. Career Fit Engine
- **Evidence-Based Matching:** Uses O*NET occupational database structure
- **Six Career Archetypes:**
  - Independent Analyst
  - Creative Maker
  - Structured Organizer
  - Compassionate Supporter
  - Technical Specialist
  - Innovative Problem Solver
- **Dynamic Scoring:** Matches users to 20+ careers with percentage fit scores

### 3. Self-Awareness Dashboard
- **Strengths Visualization:** Clear presentation of cognitive and creative strengths
- **Environmental Fit Profile:** Shows ideal sensory, social, and structural environments
- **Ideal Work Day:** Personalized schedule visualization showing optimal daily structure
- **Actionable Insights:** Specific strategies for workplace success

### 4. Career Path Suggestions
- **Top 5 Matches:** Personalized career recommendations with fit explanations
- **Neuro-Affirming Language:** Strengths-based, non-pathologizing descriptions
- **Detailed Career Info:** Environment, key strengths, and considerations for each career
- **Comprehensive Database:** STEM, creative, administrative, healthcare, trades, and more

### 5. Report Export
- **Downloadable Reports:** Export full profile as text file
- **Shareable Format:** Can be shared with career counselors, therapists, or educators
- **Privacy-Focused:** All data stored locally on user's device

## 🧠 Clinical Foundation

PathMind integrates perspectives from multiple disciplines:

### Psychology
- Strengths-based assessment approach
- Positive psychology frameworks
- Neurodiversity-affirming language and framing

### Psychiatry
- Understanding of executive function profiles
- Accommodation strategies for common challenges
- Non-pathologizing approach to neurodivergent traits

### Neuropsychology
- Assessment tasks inspired by validated neuropsych measures
- Cognitive domain structure (attention, working memory, executive function)
- Evidence-based scoring methods

### Occupational Therapy
- Sensory profile integration
- Environmental modification strategies
- Activities of daily living (work) analysis
- Person-environment-occupation fit model

## 🏗️ Technical Architecture

### Tech Stack
- **Frontend:** Vanilla JavaScript (no framework dependencies)
- **Styling:** Custom CSS with design system
- **Data Storage:** localStorage (client-side only)
- **Architecture:** Modular SPA with component-based design

### File Structure
```
pathmind.html              # Main HTML entry point
pathmind-styles.css        # Complete styling system
pathmind-data.js           # Career database & archetypes
pathmind-assessments.js    # Assessment tasks & scoring
pathmind-engine.js         # Profile analysis & matching
pathmind-app.js            # Application controller & UI
```

### Key Design Decisions

1. **No Backend Required:** Entire app runs client-side for privacy and simplicity
2. **Progressive Enhancement:** Works without JavaScript for basic content
3. **Mobile-First:** Responsive design optimized for all screen sizes
4. **Accessibility-First:** WCAG 2.1 AA compliant, screen reader friendly
5. **Sensory-Friendly:** Low-contrast colors, reduced motion support, clean UI

## 📊 Assessment Domains

The assessment evaluates 8 key domains:

1. **Attention**
   - Sustained attention
   - Selective attention
   - Detail orientation

2. **Working Memory**
   - Information manipulation
   - Task switching tolerance

3. **Cognitive Strengths**
   - Systematic thinking
   - Pattern recognition
   - Visual-spatial reasoning
   - Mechanical reasoning
   - Depth of focus

4. **Sensory Preferences**
   - Sensory tolerance levels
   - Visual processing preferences
   - Auditory processing preferences
   - Tactile preferences
   - Sensory awareness

5. **Social Energy**
   - Social interaction preference
   - Empathy levels
   - One-on-one vs. group preferences
   - Connection with animals

6. **Creativity**
   - Divergent thinking
   - Visual creativity
   - Hands-on creativity
   - Originality preference

7. **Environment Preferences**
   - Structure needs
   - Autonomy needs
   - Meaningfulness importance
   - Variety tolerance

8. **Communication**
   - Written communication strength
   - Verbal communication comfort

## 💼 Career Database

### Current Careers (20+)
- Software Developer
- Data Analyst
- Research Scientist
- Graphic Designer
- UX/UI Designer
- Technical Writer
- Librarian / Information Specialist
- Accountant
- Occupational Therapist
- Mental Health Counselor
- Automotive Technician
- Carpenter
- Veterinary Technician
- Content Writer / Copywriter
- *And more...*

### Career Metadata
Each career includes:
- O*NET occupational code
- Category and description
- Matching archetypes
- Environment profile (social, sensory, structure, autonomy, physical)
- Key strengths required
- Considerations and challenges
- Dynamic match scoring algorithm

## 🎨 Design Principles

### Neurodiversity-Affirming
- **Strengths-Based Language:** Focus on what users excel at, not deficits
- **Non-Pathologizing:** No disorder language or medical framing
- **Choice & Autonomy:** Users control their data and experience
- **Affirming Feedback:** Positive, encouraging messaging throughout

### Accessibility
- **Keyboard Navigation:** Full functionality without mouse
- **Screen Reader Support:** ARIA labels and semantic HTML
- **Color Contrast:** WCAG AA compliant color ratios
- **Reduced Motion:** Respects `prefers-reduced-motion` setting
- **Clear Language:** Plain language, no jargon
- **Focus Indicators:** Clear visual focus states

### Sensory-Friendly
- **Calm Color Palette:** Soft, non-fluorescent colors
- **Generous White Space:** Reduces visual overwhelm
- **Clear Typography:** Readable sans-serif fonts
- **No Autoplay:** No automatic animations or sounds
- **Predictable Layouts:** Consistent structure throughout

## 🚀 Getting Started

### Installation
1. Download all PathMind files to your web server
2. No build process or dependencies required
3. Open `pathmind.html` in a web browser

### Usage
```bash
# Serve locally with Python
python3 -m http.server 8000

# Or use any static web server
npx serve .

# Navigate to http://localhost:8000/pathmind.html
```

### Customization

#### Adding Careers
Edit `pathmind-data.js` and add to the `careers` array:

```javascript
{
    id: 'unique-id',
    title: 'Career Title',
    category: 'Category Name',
    onetCode: '00-0000.00',
    description: 'Brief description',
    archetypes: ['archetype-id'],
    matchScore: function(profile) {
        // Custom scoring logic
        return score; // 0-100
    },
    environment: { /* ... */ },
    keyStrengths: [ /* ... */ ],
    considerations: [ /* ... */ ]
}
```

#### Customizing Archetypes
Edit the `archetypes` object in `pathmind-data.js`:

```javascript
newArchetype: {
    id: 'archetype-id',
    name: 'Archetype Name',
    description: 'Description...',
    traits: ['Trait 1', 'Trait 2'],
    idealEnvironment: {
        social: 'low/medium/high',
        sensory: 'low/medium/high',
        structure: 'low/medium/high',
        autonomy: 'low/medium/high',
        complexity: 'low/medium/high'
    }
}
```

#### Styling
All visual styling is in `pathmind-styles.css`. Key variables are defined in the `:root` selector for easy theming:

```css
:root {
    --primary: #4A90A4;
    --secondary: #7B68A6;
    --accent: #F4A259;
    /* ... */
}
```

## 📈 Future Enhancements (Post-MVP)

### Phase 2 Features
- [ ] Interview preparation guidance
- [ ] Workplace accommodation suggestions
- [ ] Learning style analysis
- [ ] Expanded career database (100+ careers)
- [ ] Industry-specific deep dives
- [ ] Salary and education requirements
- [ ] Interactive career exploration tools

### Phase 3 Features
- [ ] Community features (optional, privacy-respecting)
- [ ] Professional network connections
- [ ] Mentorship matching
- [ ] Employer partnerships
- [ ] Success stories and testimonials
- [ ] Mobile apps (iOS/Android)

### Technical Improvements
- [ ] PDF export with formatting
- [ ] Multiple language support
- [ ] Dark mode toggle
- [ ] Print-friendly layouts
- [ ] Data export/import
- [ ] Advanced analytics (opt-in)

## 🔒 Privacy & Data

### Data Storage
- **Client-Side Only:** All data stored in browser localStorage
- **No Tracking:** No analytics or third-party trackers
- **No Account Required:** Completely anonymous usage
- **User Control:** Users can export or delete data anytime

### HIPAA Compliance Note
This MVP is **not HIPAA-compliant** as it's a self-help tool, not a clinical assessment. If deployed in a healthcare setting:
- Implement server-side encryption
- Add access controls and audit logging
- Obtain proper consent mechanisms
- Conduct security audit

## 🧪 Validation & Testing

### Clinical Validity
- Assessment domains based on established neuropsychology frameworks
- Career fits informed by occupational therapy and vocational psychology research
- Language reviewed for neurodiversity-affirming approach
- Prototype tested with neurodivergent consultants

### Technical Testing
- ✅ Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- ✅ Mobile responsiveness (iOS, Android)
- ✅ Accessibility testing (screen readers, keyboard navigation)
- ✅ Performance optimization (sub-second load times)

### User Testing Recommendations
1. Conduct usability testing with neurodivergent users
2. Validate career match accuracy with real-world outcomes
3. A/B test assessment length and engagement
4. Gather feedback on language and tone
5. Iterate on UI based on sensory feedback

## 📊 Metrics for Success (MVP)

### User Engagement
- Assessment completion rate >70%
- Average time to complete: 10-15 minutes
- Return rate to view results: >80%

### User Satisfaction
- Report export rate >40%
- Subjective usefulness rating >4/5
- Likelihood to recommend >70%

### Clinical Effectiveness
- Users report increased self-awareness
- Users report actionable career insights
- Career matches feel accurate to user's self-perception

## 👥 Target Audience

### Primary Users
- Adults with ADHD
- Autistic adults
- Individuals with dyslexia, dyspraxia, or other learning differences
- Self-identified neurodivergent individuals
- Anyone seeking strengths-based career guidance

### Secondary Users
- Career counselors working with neurodivergent clients
- Therapists and coaches
- Vocational rehabilitation specialists
- Special education transition planners
- Disability employment services

## 🤝 Contributing

This is currently a proprietary project for Reynard Digital. For collaboration inquiries, contact hello@reynarddigital.com.

## 📝 Citation

If using PathMind in research or clinical practice, please cite:

```
PathMind: Career Guidance for Neurodivergent Minds (Version 1.0)
Reynard Digital, 2025
https://reynarddigital.com/pathmind
```

## 📞 Support & Contact

- **Website:** https://reynarddigital.com
- **Email:** hello@reynarddigital.com
- **Issues:** For bug reports or feature requests, contact us directly

## 📜 License

Copyright © 2025 Reynard Digital. All rights reserved.

This software is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

---

**Built with care for the neurodivergent community** 🌱

*PathMind is designed by and for neurodivergent individuals, with input from psychology, psychiatry, neuropsychology, and occupational therapy professionals.*
