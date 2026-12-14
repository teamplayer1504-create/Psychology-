/*
 * curriculum.js: the map of the whole course.
 *
 * Lessons listed here only become clickable once a matching file exists in
 * content/lessons/ (same id). Everything else shows as "coming soon", so you can
 * see the full path from the start.
 *
 * Unlocking:
 *   Level 2 opens when every Level 1 lesson is completed.
 *   Level 3 opens when every Level 2 lesson is completed. Then you pick which
 *   specializations to follow.
 */
PSY.curriculum = {
  levels: [
    {
      n: 1,
      title: "Foundations",
      blurb: "The big picture of psychology, written for beginners. Each lesson is short, with key terms, a quiz and flashcards.",
      lessons: [
        { id: "l1-what-is-psychology", title: "What Is Psychology?" },
        { id: "l1-research-methods", title: "How Psychologists Know Things: Research Methods" },
        { id: "l1-brain", title: "The Brain and Nervous System" },
        { id: "l1-sensation-perception", title: "Sensation and Perception" },
        { id: "l1-learning", title: "Learning" },
        { id: "l1-memory", title: "Memory" },
        { id: "l1-motivation-emotion", title: "Motivation and Emotion" },
        { id: "l1-development", title: "Development Across the Lifespan" },
        { id: "l1-personality", title: "Personality" },
        { id: "l1-social", title: "Social Psychology" },
        { id: "l1-mental-health", title: "Mental Health Basics" },
      ],
    },
    {
      n: 2,
      title: "Core Areas",
      blurb: "Deeper, more technical modules on the main branches of psychology.",
      modules: [
        { title: "Cognitive Psychology", about: "Attention, memory systems, language, reasoning and decision-making." },
        { title: "Social Psychology", about: "Attitudes, persuasion, group processes, prejudice and helping." },
        { title: "Developmental Psychology", about: "Infancy to old age: cognitive, social and moral development." },
        { title: "Clinical & Abnormal Psychology", about: "How mental disorders are defined, diagnosed, explained and treated." },
        { title: "Biological Psychology", about: "Neurons, neurotransmitters, hormones, genes and behavior." },
        { title: "Relationship Psychology", about: "Attraction, love, attachment, conflict and how relationships last or end." },
      ],
      lessons: [],
    },
    {
      n: 3,
      title: "Specializations",
      blurb: "Choose the areas you want to go deep in. Each becomes its own track.",
      tracks: [
        { id: "clinical", title: "Clinical Psychology", about: "Assessment, evidence-based therapies (CBT and others), and what the research says works." },
        { id: "forensic", title: "Forensic Psychology", about: "Psychology and the law: eyewitness memory, false confessions, risk assessment." },
        { id: "neuroscience", title: "Cognitive Neuroscience", about: "How brain activity gives rise to thinking, and what brain scans can and can't tell us." },
        { id: "attachment", title: "Relationships & Attachment", about: "Attachment theory from Bowlby and Ainsworth to adult relationships." },
        { id: "health", title: "Health Psychology", about: "Stress, habits, illness and behavior change." },
        { id: "io", title: "Work (Industrial-Organizational) Psychology", about: "Motivation at work, teams, leadership and hiring." },
      ],
      lessons: [],
    },
  ],
};
