// src/config/directory.js
// Team directory data: crews (Enterprise, Scaleups, Startups) and practice heads.
// Update this file to add/remove contacts — no component changes needed.

export const crews = [
    {
        name: 'Enterprise',
        description: 'Focused on large enterprise accounts and portfolios.',
        leads: [
            {
                name: 'TBD',
                region: 'India',
                role: 'Enterprise Crew Lead (India)',
                email: '',
                slackUsername: '',
                bio: 'India-based Enterprise Crew Lead.',
                avatar: 'EnterpriseIN',
                gender: 'male',
            },
            {
                name: 'TBD',
                region: 'Australia',
                role: 'Enterprise Crew Lead (Australia)',
                email: '',
                slackUsername: '',
                bio: 'Australia-based Enterprise Crew Lead.',
                avatar: 'EnterpriseAU',
                gender: 'male',
            },
        ],
    },
    {
        name: 'Scaleups',
        description: 'Focused on high-growth scaleup accounts.',
        leads: [
            {
                name: 'TBD',
                region: 'India',
                role: 'Scale Up Crew Lead (India)',
                email: '',
                slackUsername: '',
                bio: 'India-based Scale Up Crew Lead.',
                avatar: 'ScaleupIN',
                gender: 'male',
            },
            {
                name: 'TBD',
                region: 'Australia',
                role: 'Scale Up Crew Lead (Australia)',
                email: '',
                slackUsername: '',
                bio: 'Australia-based Scaleup Crew Lead.',
                avatar: 'ScaleupAU',
                gender: 'male',
            },
        ],
    },
    {
        name: 'Startups',
        description: 'Focused on early-stage startup accounts.',
        leads: [
            {
                name: 'TBD',
                region: 'India',
                role: 'Startup Crew Lead (India)',
                email: '',
                slackUsername: '',
                bio: 'India-based Startup Crew Lead.',
                avatar: 'StartupIN',
                gender: 'male',
            },
            {
                name: 'TBD',
                region: 'Australia',
                role: 'Startup Crew Lead (Australia)',
                email: '',
                slackUsername: '',
                bio: 'Australia-based Startup Crew Lead.',
                avatar: 'StartupAU',
                gender: 'male',
            },
        ],
    },
];

export const practiceHeads = {
    engineering: {
        name: 'TBD',
        role: 'Head of Engineering',
        email: '',
        slackUsername: '',
        bio: 'Head of Engineering Practice.',
        avatar: 'HeadEng',
        gender: 'male',
    },
    product: {
        name: 'TBD',
        role: 'Head of Product Practice',
        email: '',
        slackUsername: '',
        bio: 'Head of Product Practice.',
        avatar: 'HeadProduct',
        gender: 'male',
    },
    design: {
        name: 'TBD',
        role: 'Head of Design Practice',
        email: '',
        slackUsername: '',
        bio: 'Head of Design Practice.',
        avatar: 'HeadDesign',
        gender: 'male',
    },
};

export const mentors = {
    product: [], // add Fabric mentors: { name, region, role, email, slackUsername, bio, avatar, gender }
    design: [],
    engineering: [],
};
