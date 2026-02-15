export interface RateData {
    slug: string;
    title: string;
    metaDescription: string;
    profession: string;
    hourly_low: number;
    hourly_mid: number;
    hourly_high: number;
    description: string;
    skills: string[];
    tools: string[];
    faqs: { question: string; answer: string }[];
    relatedSlugs: string[];
}

export const rates: RateData[] = [
    // TIER 1: CREATIVES & MARKETING
    {
        slug: 'video-editor',
        title: 'Freelance Video Editor Rates (2026): Hourly & Day Rate Guide',
        metaDescription: 'See current freelance video editor rates for 2026. Calculate your rate based on experience, software costs (Premiere/After Effects), and project type.',
        profession: 'Video Editor',
        hourly_low: 35,
        hourly_mid: 75,
        hourly_high: 150,
        description: 'Video editors are in high demand for YouTube, social media, and corporate content. Rates vary heavily by niche (e.g., wedding vs. commercial) and software mastery.',
        skills: ['Color Grading', 'Motion Graphics', 'Sound Design', 'Storytelling'],
        tools: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut Pro'],
        faqs: [
            {
                question: 'How much should I charge for a 1-minute video?',
                answer: 'For a high-quality 1-minute video, freelance editors typically charge between $300 and $1,500 depending on complexity (animation, raw footage breadth, revision rounds).'
            },
            {
                question: 'Should I charge hourly or per project?',
                answer: 'Project-based pricing is safer for defined scopes to avoid "punishing" your speed. Hourly is better for vague scopes or endless revision cycles.'
            }
        ],
        relatedSlugs: ['animator', 'sound-engineer', 'graphic-designer', 'social-media-manager']
    },
    {
        slug: 'graphic-designer',
        title: 'Freelance Graphic Designer Rates (2026): Global Averages',
        metaDescription: 'Updated graphic design rates for 2026. Find out what to charge for logos, branding, and social media design based on your experience level.',
        profession: 'Graphic Designer',
        hourly_low: 30,
        hourly_mid: 65,
        hourly_high: 125,
        description: 'Graphic design rates depend on the value of the asset. A logo for a startup might be $500, while a rebrand for a corporation can be $50,000.',
        skills: ['Branding', 'Typography', 'Layout Design', 'Print Design'],
        tools: ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Figma'],
        faqs: [
            {
                question: 'What is the standard hourly rate for a graphic designer?',
                answer: 'Junior designers often start at $30-$45/hr, while seniors and art directors command $75-$150+/hr.'
            },
            {
                question: 'Do freelance designers charge for source files?',
                answer: 'Many designers charge an extra fee (release fee) for source files, often 50-100% of the project cost, as it transfers full control to the client.'
            }
        ],
        relatedSlugs: ['illustrator', 'web-designer', 'ux-designer', 'video-editor']
    },
    {
        slug: 'social-media-manager',
        title: 'Social Media Manager Rates 2026: Retainers & Hourly',
        metaDescription: 'Guide to freelance social media management pricing. Learn standard monthly retainers and hourly rates for Instagram, LinkedIn, and TikTok management.',
        profession: 'Social Media Manager',
        hourly_low: 25,
        hourly_mid: 55,
        hourly_high: 110,
        description: 'Social media management is often priced on retainer. Specialists in growth (paid ads) or viral content (TikTok) charge significant premiums.',
        skills: ['Copywriting', 'Analytics', 'Community Management', 'Strategy'],
        tools: ['Buffer', 'Hootsuite', 'Canva', 'Sprout Social'],
        faqs: [
            {
                question: 'What is a typical monthly retainer for social media?',
                answer: 'Small business packages often range from $1,000 to $2,500/month. Enterprise management can exceed $5,000-$10,000/month.'
            },
            {
                question: 'Should I charge extra for content creation?',
                answer: 'Yes. Strategy and posting are one service; filming and editing original content (Reels/TikToks) is usually a separate line item or higher tier.'
            }
        ],
        relatedSlugs: ['copywriter', 'graphic-designer', 'video-editor', 'marketing-consultant']
    },
    {
        slug: 'copywriter',
        title: 'Freelance Copywriter Rates (2026): Per Word vs Project',
        metaDescription: 'Complete guide to freelance copywriting rates. Compare per-word, per-project, and hourly pricing for blogs, landing pages, and email sequences.',
        profession: 'Copywriter',
        hourly_low: 40,
        hourly_mid: 90,
        hourly_high: 200,
        description: 'Direct response copywriters (sales focus) earn the most, often with royalties. Content writers (blogs/SEO) typically charge per word or per article.',
        skills: ['SEO', 'Sales Psychology', 'Research', 'Editing'],
        tools: ['Google Docs', 'SurferSEO', 'Hemingway', 'Grammarly'],
        faqs: [
            {
                question: 'What is a good per-word rate?',
                answer: 'Beginners accept $0.05-$0.10/word. Pros charge $0.25-$1.00/word. Top sales copywriters don\'t charge per word; they charge per project value.'
            },
            {
                question: 'How much for a landing page?',
                answer: 'A short landing page ranges from $300 to $1,500. A long-form sales letter can cost $2,000 to $10,000+.'
            }
        ],
        relatedSlugs: ['social-media-manager', 'seo-specialist', 'content-writer', 'marketing-consultant']
    },
    {
        slug: 'virtual-assistant',
        title: 'Virtual Assistant Rates (2026): Services & Pricing',
        metaDescription: 'How much do freelance Virtual Assistants earn? Breakdown of general admin vs. specialized VA rates for 2026.',
        profession: 'Virtual Assistant',
        hourly_low: 20,
        hourly_mid: 40,
        hourly_high: 75,
        description: 'General VAs handle email and scheduling. Specialized VAs (Tech VAs, Pinterest VAs) charge double or triple the general rate.',
        skills: ['Organization', 'Communication', 'Data Entry', 'Scheduling'],
        tools: ['Notion', 'Slack', 'Zoom', 'Google Workspace'],
        faqs: [
            {
                question: 'How do I raise my VA rate?',
                answer: 'Specialize. A "Pinterest VA" or "Honeybook Specialist" charges $50+/hr, whereas a "General Admin" is capped around $30/hr.'
            },
            {
                question: 'What is a typical VA retainer?',
                answer: 'Retainers usually sell blocks of hours: 10 hours for $300, 20 hours for $550, etc.'
            }
        ],
        relatedSlugs: ['social-media-manager', 'project-manager', 'data-analyst', 'bookkeeper']
    },

    // TIER 2: TECH & DEV
    {
        slug: 'web-developer',
        title: 'Freelance Web Developer Rates 2026 (Frontend/Backend)',
        metaDescription: 'Current hourly rates for freelance web developers. Compare React, WordPress, and Full Stack pricing for 2026.',
        profession: 'Web Developer',
        hourly_low: 50,
        hourly_mid: 100,
        hourly_high: 200,
        description: 'Rates vary wildly by stack. WordPress devs charge less than React/Node.js experts. Full-stack developers command the highest flexibility.',
        skills: ['JavaScript', 'React', 'Node.js', 'CSS'],
        tools: ['VS Code', 'GitHub', 'Vercel', 'Figma'],
        faqs: [
            {
                question: 'How much for a standard business website?',
                answer: 'A custom business site (5 pages) typically ranges from $2,500 to $8,000 depending on design and functionality.'
            },
            {
                question: 'Should I charge for maintenance?',
                answer: 'Absolutely. Offer a monthly maintenance package ($100-$500/mo) for updates, backups, and security.'
            }
        ],
        relatedSlugs: ['ux-designer', 'mobile-app-developer', 'seo-specialist', 'software-engineer']
    },
    {
        slug: 'ux-designer',
        title: 'Freelance UX/UI Designer Rates (2026)',
        metaDescription: 'Benchmark your UX design rates. See what client research, wireframing, and prototyping command in the 2026 freelance market.',
        profession: 'UX Designer',
        hourly_low: 60,
        hourly_mid: 110,
        hourly_high: 180,
        description: 'UX designers solve user problems. The more you can prove your design increases conversion or retention, the higher your rate.',
        skills: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
        tools: ['Figma', 'Sketch', 'Adobe Xd', 'Hotjar'],
        faqs: [
            {
                question: 'What is the difference between UI and UX rates?',
                answer: 'They are often similar, but deep UX research (interviews, data analysis) can sometimes command higher consulting fees than pure visual UI work.'
            },
            {
                question: 'How do I price a mobile app design?',
                answer: 'App design is usually project-based, ranging from $3,000 for an MVP to $20,000+ for a complex interface.'
            }
        ],
        relatedSlugs: ['web-developer', 'graphic-designer', 'mobile-app-developer', 'product-manager']
    },
    {
        slug: 'mobile-app-developer',
        title: 'Freelance Mobile App Developer Rates (iOS/Android)',
        metaDescription: 'Freelance rates for iOS, Android, and React Native developers. Updated for 2026 market standards.',
        profession: 'Mobile App Developer',
        hourly_low: 60,
        hourly_mid: 120,
        hourly_high: 250,
        description: 'Native (Swift/Kotlin) devs are rare and expensive. Cross-platform (Flutter/React Native) is popular for MVP builds.',
        skills: ['Swift', 'Kotlin', 'React Native', 'Flutter'],
        tools: ['Xcode', 'Android Studio', 'Firebase', 'TestFlight'],
        faqs: [
            {
                question: 'How much does it cost to build an Uber clone?',
                answer: 'Complex apps like Uber require backend, potential admin panels, and two user apps. Freelance costs often start at $15,000-$30,000+.'
            },
            {
                question: 'Should I charge hourly for bugs?',
                answer: 'If the bug is your fault, fix it free. If it\'s due to OS updates or 3rd party API changes, charge hourly.'
            }
        ],
        relatedSlugs: ['web-developer', 'ux-designer', 'software-engineer', 'project-manager']
    },
    {
        slug: 'seo-specialist',
        title: 'Freelance SEO Specialist Rates (2026): Audits & Retainers',
        metaDescription: 'Pricing guide for freelance SEOs. What to charge for technical audits, link building, and monthly SEO management.',
        profession: 'SEO Specialist',
        hourly_low: 50,
        hourly_mid: 100,
        hourly_high: 200,
        description: 'SEO is an ROI service. If you can prove you bring organic leads, retainers of $2,000+/mo are standard.',
        skills: ['Keyword Research', 'Technical SEO', 'Link Building', 'Content Strategy'],
        tools: ['Ahrefs', 'Semrush', 'Google Search Console', 'Screaming Frog'],
        faqs: [
            {
                question: 'How much is an SEO audit?',
                answer: 'A comprehensive technical audit typically costs between $1,000 and $5,000 depending on site size.'
            },
            {
                question: 'What is a typical SEO retainer?',
                answer: 'Monthly retainers range from $1,500 to $5,000+ for content optimization, reporting, and link acquisition.'
            }
        ],
        relatedSlugs: ['writer', 'web-developer', 'marketing-consultant', 'copywriter']
    },

    // TIER 3: MEDIA & AUDIO
    {
        slug: 'photographer',
        title: 'Freelance Photographer Rates (2026): Event & Commercial',
        metaDescription: 'Photography pricing guide for 2026. Rates for events, portraits, product photography, and commercial usage rights.',
        profession: 'Photographer',
        hourly_low: 75,
        hourly_mid: 150,
        hourly_high: 300,
        description: 'Commercial photography (licensing) pays far more than events. Day rates are common ($800-$2,500/day).',
        skills: ['Lighting', 'Composition', 'Retouching', 'Direction'],
        tools: ['Lightroom', 'Photoshop', 'Capture One', 'Camera Gear'],
        faqs: [
            {
                question: 'Should I include editing in my hourly rate?',
                answer: 'Usually, yes. Or charge a "creative fee" for the shoot and a separate licensing fee for the images.'
            },
            {
                question: 'What are usage rights?',
                answer: 'Ideally, you retain copyright. Clients pay to *use* the images for a specific time and region. Buyouts (giving up rights) cost much more.'
            }
        ],
        relatedSlugs: ['video-editor', 'graphic-designer', 'illustrator', 'social-media-manager']
    },
    {
        slug: 'music-producer',
        title: 'Freelance Music Producer Rates & Studio Fees (2026)',
        metaDescription: 'How much do music producers charge? Freelance rates for mixing, mastering, and full production in 2026.',
        profession: 'Music Producer',
        hourly_low: 40,
        hourly_mid: 80,
        hourly_high: 200,
        description: 'Producers often charge per song ($500-$2,000) rather than hourly to allow for creativity without clock-watching.',
        skills: ['Mixing', 'Mastering', 'Arrangement', 'Sound Design'],
        tools: ['Pro Tools', 'Logic Pro', 'Ableton Live', 'FL Studio'],
        faqs: [
            {
                question: 'How much for mixing and mastering?',
                answer: 'Mixing alone can be $200-$600/track. Mastering is often $50-$150/track.'
            },
            {
                question: 'Do producers get royalties?',
                answer: 'Often yes. A producer might take an upfront fee plus 20-50% of the master recording royalties.'
            }
        ],
        relatedSlugs: ['sound-engineer', 'video-editor', 'voice-over-artist', 'musician']
    },
    {
        slug: 'sound-engineer',
        title: 'Freelance Sound Engineer Rates (Live & Post-Production)',
        metaDescription: 'Sound engineering rates for 2026. Pricing for podcast editing, live sound mixing, and audio post-production.',
        profession: 'Sound Engineer',
        hourly_low: 35,
        hourly_mid: 70,
        hourly_high: 120,
        description: 'Corporate A/V pays well ($500+/day). Podcast editing is a growing volume volume niche.',
        skills: ['Mixing', 'Noise Reduction', 'Signal Flow', 'Live Sound'],
        tools: ['Pro Tools', 'Audition', 'iZotope RX', 'FOH Consoles'],
        faqs: [
            {
                question: 'How much to edit a podcast episode?',
                answer: 'Basic editing ranges from $50 to $150 per episode. Complex narrative editing goes much higher.'
            },
            {
                question: 'What is a typical day rate for live sound?',
                answer: 'A1 (lead audio) day rates are typically $500-$800. A2 (assistants) are $300-$500.'
            }
        ],
        relatedSlugs: ['music-producer', 'video-editor', 'voice-over-artist', 'podcast-producer']
    },
    {
        slug: 'voice-over-artist',
        title: 'Freelance Voice Over Rates (2026): Commercial & Narration',
        metaDescription: 'Standard rates for voice actors. See GVAA rate guide benchmarks for commercials, audiobooks, and e-learning.',
        profession: 'Voice Over Artist',
        hourly_low: 100,
        hourly_mid: 250,
        hourly_high: 500,
        description: 'Voice over is rarely hourly. It is usually per finished hour (PFH) for audiobooks or per spot for commercials.',
        skills: ['Acting', 'Editing', 'Breath Control', 'Character Voices'],
        tools: ['Microphone', 'Preamp', 'Source-Connect', 'Adobe Audition'],
        faqs: [
            {
                question: 'What is the rate for a 30-second commercial?',
                answer: 'Local radio might be $150-$300. National TV spots can range from $2,000 to $20,000+ depending on usage.'
            },
            {
                question: 'What is PFH?',
                answer: 'Per Finished Hour. Standard audiobook rates are $200-$400 PFH (meaning you get paid for the final length, not how long it took you).'
            }
        ],
        relatedSlugs: ['sound-engineer', 'video-editor', 'animator', 'translator']
    },
    {
        slug: 'illustrator',
        title: 'Freelance Illustrator Rates (2026): Editorial & Commercial',
        metaDescription: 'Pricing guide for freelance illustrators. Book covers, editorial spots, and commercial illustration rates.',
        profession: 'Illustrator',
        hourly_low: 40,
        hourly_mid: 80,
        hourly_high: 150,
        description: 'Like photography, illustration is valued by usage. A small spot in a magazine pays less than a global ad campaign.',
        skills: ['Drawing', 'Digital Painting', 'Concept Art', 'Color Theory'],
        tools: ['Procreate', 'Adobe Illustrator', 'Photoshop', 'Wacom'],
        faqs: [
            {
                question: 'How much for a book cover?',
                answer: 'Indie book covers range $300-$1,000. Major publisher covers range $1,500-$3,500+.'
            },
            {
                question: 'Do I sell the copyright?',
                answer: 'Avoid it if possible. License rights for specific use (e.g., "North American Book Rights for 5 years").'
            }
        ],
        relatedSlugs: ['graphic-designer', 'animator', 'video-editor', 'ux-designer']
    },
    {
        slug: 'animator',
        title: 'Freelance Animator Rates (2D/3D Motion Graphics)',
        metaDescription: 'Freelance animation rates for 2026. 2D vs 3D pricing, motion graphics hourly rates, and per-minute project fees.',
        profession: 'Animator',
        hourly_low: 45,
        hourly_mid: 90,
        hourly_high: 180,
        description: '3D animation commands higher rates due to technical complexity. Motion graphics for tech explainers is a lucrative niche.',
        skills: ['Keyframing', 'Rigging', 'Modeling', 'Timing'],
        tools: ['After Effects', 'Cinema 4D', 'Blender', 'Maya'],
        faqs: [
            {
                question: 'How much for a 60-second animated explainer?',
                answer: 'Professional freelance rates start at $2,000-$5,000 for a quality minute of 2D animation.'
            },
            {
                question: 'Is 3D more expensive?',
                answer: 'Yes. 3D requires modeling, texturing, rigging, lighting, and rendering time, often doubling the cost.'
            }
        ],
        relatedSlugs: ['video-editor', 'illustrator', 'graphic-designer', 'sound-engineer']
    },

    // TIER 4: BUSINESS & OPS
    {
        slug: 'project-manager',
        title: 'Freelance Project Manager Rates (2026)',
        metaDescription: 'Hourly rates for freelance project managers/producers. Scrum masters, agile coaches, and digital producer pricing.',
        profession: 'Project Manager',
        hourly_low: 50,
        hourly_mid: 95,
        hourly_high: 160,
        description: 'Digital producers and Technical PMs earn the most. Certification (PMP, Scrum) helps justify higher tiers.',
        skills: ['Agile', 'Scrum', 'Stakeholder Management', 'Risk Assessment'],
        tools: ['Jira', 'Asana', 'Monday.com', 'Trello'],
        faqs: [
            {
                question: 'Can I freelance as a PM?',
                answer: 'Yes, especially for agencies needing "traffic managers" or digital producers for specific product launches.'
            },
            {
                question: 'What is a day rate for a Producer?',
                answer: 'Senior Digital Producers often charge $600-$1,000/day.'
            }
        ],
        relatedSlugs: ['product-manager', 'virtual-assistant', 'web-developer', 'marketing-consultant']
    },
    {
        slug: 'data-analyst',
        title: 'Freelance Data Analyst Rates (2026): SQL, Python, Tableau',
        metaDescription: 'Freelance data analysis and visualization rates. Pricing for SQL querying, Tableau dashboards, and Python scripts.',
        profession: 'Data Analyst',
        hourly_low: 50,
        hourly_mid: 100,
        hourly_high: 200,
        description: 'Data consultants who can visualize insights for executives (Tableau/PowerBI) are highly valued.',
        skills: ['SQL', 'Python', 'Tableau', 'Excel'],
        tools: ['PowerBI', 'Tableau', 'Looker', 'Pandas'],
        faqs: [
            {
                question: 'How much for a dashboard setup?',
                answer: 'Setting up a complex automated dashboard in Tableau/PowerBI can range from $1,000 to $5,000 as a project.'
            },
            {
                question: 'Is data engineering different?',
                answer: 'Yes. Engineers build the pipelines; analysts interpret the data. Engineers often charge 20-30% more.'
            }
        ],
        relatedSlugs: ['web-developer', 'software-engineer', 'seo-specialist', 'virtual-assistant']
    },
    {
        slug: 'translator',
        title: 'Freelance Translator Rates (2026): Per Word & Hourly',
        metaDescription: 'Translation industry rates for 2026. Per-word pricing for common language pairs like Spanish, French, and Japanese.',
        profession: 'Translator',
        hourly_low: 30,
        hourly_mid: 60,
        hourly_high: 100,
        description: 'Certified legal or medical translation pays the highest. General translation is often commoditized.',
        skills: ['Localization', 'Proofreading', 'Cultural Context', 'Writing'],
        tools: ['CAT Tools', 'Trados', 'MemoQ', 'Word'],
        faqs: [
            {
                question: 'What is the standard per-word rate?',
                answer: 'Generic content is $0.08-$0.12/word. Technical/Medical is $0.15-$0.25+/word.'
            },
            {
                question: 'Is machine translation editing cheaper?',
                answer: 'Yes, MTPE (Machine Translation Post-Editing) usually pays about 60-70% of the full translation rate.'
            }
        ],
        relatedSlugs: ['copywriter', 'content-writer', 'voice-over-artist', 'virtual-assistant']
    },
    {
        slug: 'marketing-consultant',
        title: 'Freelance Marketing Consultant Rates (2026)',
        metaDescription: 'Consulting fees for freelance marketers. Strategy sessions, fractional CMO rates, and hourly consulting fees.',
        profession: 'Marketing Consultant',
        hourly_low: 100,
        hourly_mid: 200,
        hourly_high: 500,
        description: 'Consultants sell strategy, not execution. Fractional CMOs can charge $3,000-$8,000/month for a few hours of guidance.',
        skills: ['Strategy', 'Branding', 'Growth Hacking', 'Leadership'],
        tools: ['Google Analytics', 'CRM', 'Pitch Decks', 'Networks'],
        faqs: [
            {
                question: 'What is a Fractional CMO?',
                answer: 'An executive who works part-time for a company to lead marketing strategy, usually on a high-value retainer.'
            },
            {
                question: 'Do consultants execute the work?',
                answer: 'Usually no. They diagnose the problem and write the plan; the team or freelancers execute it.'
            }
        ],
        relatedSlugs: ['social-media-manager', 'seo-specialist', 'copywriter', 'project-manager']
    },
    {
        slug: 'software-engineer',
        title: 'Freelance Software Engineer Rates (2026): Backend & Systems',
        metaDescription: 'Freelance rates for backend engineers, systems architects, and DevOps. Go, Rust, and Python pricing.',
        profession: 'Software Engineer',
        hourly_low: 70,
        hourly_mid: 130,
        hourly_high: 250,
        description: 'High-leverage code (scalability, security) commands high rates. DevOps and Cloud Architects are in top demand.',
        skills: ['System Design', 'API Development', 'Database Design', 'Security'],
        tools: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
        faqs: [
            {
                question: 'What is the highest paying freelance tech role?',
                answer: 'AI/ML Engineers and Cloud Architects (AWS Certified) currently see the highest hourly ceilings.'
            },
            {
                question: 'Should I incorporate?',
                answer: 'At higher income levels ($100k+), forming an LLC or S-Corp often provides liability protection and tax benefits.'
            }
        ],
        relatedSlugs: ['web-developer', 'mobile-app-developer', 'data-analyst', 'project-manager']
    }
];
