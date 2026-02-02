/* ============================================
   CLAUDE GAME - DASHBOARD DATA
   Sample Data for Demo (Freelance Videographer)

   This file can be auto-updated by Claude Code
   to reflect real-time progress on goals.
   ============================================ */

const DASHBOARD_DATA = {
    // Start date for day/week calculations
    startDate: '2025-01-20',
    currentWeek: 2,

    // Character Profile
    character: {
        name: 'PAUL',
        portrait: null, // Set to image URL for custom portrait
        abilities: [
            { name: 'Visual Storytelling', level: 85 },
            { name: 'Motion Design', level: 75 },
            { name: 'Color Grading', level: 70 },
            { name: 'Client Communication', level: 55 },
            { name: 'Sound Design', level: 45 }
        ],
        weaknesses: [
            { name: 'Undercharger', severity: 75 },
            { name: 'Perfectionist Loop', severity: 65 },
            { name: 'Proposal Procrastinator', severity: 60 },
            { name: 'Burnout Blind Spot', severity: 50 }
        ]
    },

    // Treasury / Revenue Tracking
    treasury: {
        type: 'RECURRING FLOOR',
        current: 6500,
        goal: 15000,
        pipeline: 8500 // Potential revenue in pipeline
    },

    // Guild Contracts (Clients/Projects)
    contracts: [
        {
            name: 'Vantage Creative Agency',
            value: 3500,
            recurring: true,
            status: 'active',
            description: 'Ongoing motion graphics retainer. 8-10 social videos/month for their clients. Steady but demanding.'
        },
        {
            name: 'FitLife App',
            value: 3000,
            recurring: true,
            status: 'active',
            description: 'Workout tutorial videos + app promo content. Monthly retainer started Nov 2025.'
        },
        {
            name: 'Meridian Hotels',
            value: 4000,
            recurring: true,
            status: 'progress',
            description: 'Brand video package for boutique hotel chain. Proposal sent, awaiting response.'
        },
        {
            name: 'TechCrunch Event',
            value: 5000,
            recurring: false,
            status: 'pending',
            description: 'Event recap video for March conference. Need to follow up with production manager.'
        },
        {
            name: 'Derek Wedding',
            value: 2500,
            recurring: false,
            status: 'pending',
            description: 'Friend\'s wedding video. Deposit received. Event in April.'
        }
    ],

    // Quest System
    quests: {
        hint: 'Ship from inventory',
        main: {
            id: 'main',
            title: 'The Meridian Hotels Pitch',
            description: 'Boutique hotel chain needs brand videos. Win this and it\'s $4k/month recurring - the single biggest income jump available.',
            steps: [
                { text: 'Research competitor hotel brand videos', completed: true },
                { text: 'Create mood board with style references', completed: true },
                { text: 'Build sample 30-sec concept video', completed: false },
                { text: 'Refine proposal with pricing tiers', completed: false },
                { text: 'Schedule pitch call with marketing director', completed: false }
            ]
        },
        side: [
            {
                id: 'nomad-roasters',
                title: 'The Nomad Roasters Send',
                status: 'READY TO SEND (14 DAYS)',
                description: 'Proposal is written. Just needs to be sent. Classic last-mile resistance.',
                steps: [
                    { text: 'Final review of proposal document', completed: true },
                    { text: 'Send email to Sarah', completed: false }
                ]
            },
            {
                id: 'portfolio-refresh',
                title: 'The Portfolio Refresh',
                status: 'PENDING',
                description: 'Website portfolio needs 3 new case studies from recent work.',
                steps: [
                    { text: 'Select best 3 projects from 2025', completed: false },
                    { text: 'Write case study for Vantage project', completed: false },
                    { text: 'Create thumbnail images', completed: false }
                ]
            }
        ]
    },

    // Campaign Progress (Long-term phases)
    campaign: {
        currentPhase: 1,
        phases: [
            { name: 'Stabilize', progress: 60 },
            { name: 'Close Pipeline', progress: 35 },
            { name: 'Template Library', progress: 20 },
            { name: 'Premium Positioning', progress: 0, locked: true },
            { name: 'Sustainable Rhythm', progress: 0, locked: true },
            { name: 'Build Audience', progress: 0, locked: true }
        ]
    },

    // Omens & Warnings (Alerts)
    omens: [
        { type: 'warning', text: 'Nomad Roasters proposal sitting for 14 days. Lead cooling.' },
        { type: 'success', text: 'Vantage rate increase negotiated for February: +$500/mo.' },
        { type: 'success', text: 'Derek wedding deposit received. Project confirmed.' },
        { type: 'info', text: 'Meridian pitch call possible next week if sample video ready.' }
    ],

    // Journal Entries
    journal: [
        {
            date: '2025-01-31',
            title: 'Vantage Rate Negotiation Success',
            content: 'Finally had the conversation about rates. They agreed to $500 more per month starting February. Key insight: they value the consistency more than I realized. Should apply this learning to Meridian pitch - emphasize reliability and turnaround speed.'
        },
        {
            date: '2025-01-28',
            title: 'Meridian Research Complete',
            content: 'Spent 3 hours studying competitor hotel brand videos. The Four Seasons series is the gold standard - cinematic but warm. Marriott\'s content feels corporate and cold. Our angle: intimate, story-driven content that makes boutique feel premium but approachable.'
        },
        {
            date: '2025-01-25',
            title: 'The Proposal Procrastination Pattern',
            content: 'Noticed I\'ve been "perfecting" the Nomad Roasters proposal for 2 weeks now. This is the pattern again. The work is done. The resistance is purely emotional - fear of rejection disguised as perfectionism. Need to just send it tomorrow.'
        },
        {
            date: '2025-01-22',
            title: 'Week 1 Reflection',
            content: 'First week using the dashboard system. Main observation: I actually have more recurring revenue than I thought ($6.5k). The problem isn\'t income - it\'s that I\'m not closing the pipeline that would push me to $15k. Focus needs to shift from doing more work to closing more deals.'
        }
    ],

    // Codex (High-level reference)
    codex: [
        {
            title: 'CORE BUSINESS MODEL',
            items: [
                'Monthly video retainers are the foundation (80% of target revenue)',
                'One-time projects are bonus income, not the goal',
                'Target: 4-5 retainer clients at $3-4k each = $15k/month floor',
                'Current gap: Need 2 more retainer clients'
            ]
        },
        {
            title: 'WHAT I ACTUALLY GET PAID FOR',
            items: [
                'Brand video packages (highest value)',
                'Social media content series',
                'Product/service explainers',
                'Event documentation',
                'NOT: Spec work, "exposure" projects, heavy revision cycles'
            ]
        },
        {
            title: 'KNOWN TRAPS TO AVOID',
            items: [
                'Perfectionist Loop: Stop refining, start shipping',
                'Scope Creep: Document scope clearly, charge for additions',
                'Undercharging: Always quote 20% higher than comfortable',
                'Burnout Pattern: No more than 3 active projects at once',
                'Shiny Object: New tools/techniques can wait - ship first'
            ]
        },
        {
            title: 'DECISION FILTERS',
            items: [
                'Does this move me toward $15k recurring? If not, why do it?',
                'Is this client retainer potential or one-time?',
                'What\'s my hourly rate on this project? (Target: $150+)',
                'Will I want this in my portfolio?'
            ]
        }
    ],

    // Activity Log
    activity: [
        { time: '2025-01-31T14:30:00', text: 'Vantage rate increase confirmed for February' },
        { time: '2025-01-31T11:15:00', text: 'Completed Meridian mood board' },
        { time: '2025-01-30T16:45:00', text: 'Derek wedding deposit received' },
        { time: '2025-01-30T10:00:00', text: 'Started Meridian sample video edit' },
        { time: '2025-01-29T15:30:00', text: 'FitLife January deliverables sent' },
        { time: '2025-01-29T09:00:00', text: 'Weekly planning session completed' },
        { time: '2025-01-28T14:00:00', text: 'Meridian competitor research finished' },
        { time: '2025-01-27T11:30:00', text: 'Vantage social batch 3 delivered' },
        { time: '2025-01-25T16:00:00', text: 'Journal entry: Procrastination pattern identified' },
        { time: '2025-01-24T10:15:00', text: 'Nomad Roasters proposal draft completed' }
    ]
};

/* ============================================
   INSTRUCTIONS FOR CLAUDE CODE INTEGRATION
   ============================================

   This file serves as the data source for the dashboard.
   Claude Code can update this file to reflect changes in:
   - Quest progress
   - New journal entries
   - Activity logs
   - Treasury updates
   - New omens/warnings

   To integrate with Claude Code hooks:

   1. Create a hook that runs after Claude Code sessions
   2. Parse conversation for completed tasks, insights, goals
   3. Update this file accordingly
   4. Dashboard will reflect changes on next load

   Example Claude Code workflow:
   - User completes a task → Claude logs it
   - Claude updates DASHBOARD_DATA.activity
   - Claude updates relevant quest step completion
   - Dashboard shows live progress

   The window.ClaudeGame API can also be used for real-time
   updates without file modification:

   ClaudeGame.updateQuestStep('main', 2, true);
   ClaudeGame.addJournalEntry('Title', 'Content');
   ClaudeGame.addOmen('warning', 'Alert text');

   ============================================ */
