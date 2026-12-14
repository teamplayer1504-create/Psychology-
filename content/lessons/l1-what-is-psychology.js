/*
 * Level 1, Lesson 1: What Is Psychology?
 *
 * How lesson files work:
 *   sections[].html  the lesson text. [[term]] or [[shown text|term]] marks a key
 *                    term; it must match a term in `terms` (of any lesson).
 *   studies[].status "solid" | "debated" | "failed" | "historic"
 *   quiz[].answer    index of the right option (0 = first)
 *   cards[].id       must never change once used, because your review history is stored under it
 */
PSY.addLesson({
  id: "l1-what-is-psychology",
  level: 1,
  title: "What Is Psychology?",
  intro: "Psychology is not mind-reading or just common sense. It's a science. This lesson covers what psychologists study, where the field came from, and how it thinks about people today.",
  objectives: [
    "Define psychology and explain why it counts as a science",
    "Name the early schools of thought and the people behind them",
    "Describe the biopsychosocial approach (levels of analysis)",
    "Tell apart the main kinds of psychologists",
    "Spot a few popular myths about the mind",
  ],
  sections: [
    {
      h: "A science of behavior and mental processes",
      html: `
<p>[[Psychology]] is the scientific study of <strong>behavior</strong> (what people and animals do, which we can observe) and <strong>mental processes</strong> (thoughts, feelings, memories and perceptions, which we can't see directly and must infer).</p>
<p>The key word is <em>scientific</em>. Lots of "psychology" in magazines is common sense. The trouble is that common sense often contradicts itself: "birds of a feather flock together", but also "opposites attract". Research mostly backs the first: people tend to like others who are <em>similar</em> to them.</p>
<p>Our intuition is also fooled by [[hindsight bias]], the "I knew it all along" feeling. In a classic study, Baruch Fischhoff (1975) told people how a historical event turned out. They then rated that outcome as much more predictable than people who weren't told. Once you know an answer, it feels obvious, so even <em>false</em> findings can feel like common sense. Careful testing protects us from this.</p>`,
    },
    {
      h: "Where psychology came from",
      html: `
<p>People have asked psychological questions for thousands of years. Greek philosophers debated whether knowledge is inborn (Plato) or comes from experience (Aristotle). Later, John Locke described the mind at birth as a "blank slate". This is the start of the [[nature–nurture debate|nature–nurture issue]].</p>
<p>Psychology became its own science in <strong>1879</strong>, when <strong>Wilhelm Wundt</strong> opened the first psychology laboratory in Leipzig, Germany. He measured things like how fast people react to a sound, the first attempts to measure the mind.</p>
<p>Two early "schools" followed:</p>
<ul>
<li>[[Structuralism]] (Edward Titchener): break experience into basic elements using [[introspection]], trained self-observation. It faded because introspection proved unreliable: different people reported different things, and there was no way to check who was right.</li>
<li>[[Functionalism]] (William James): ask what the mind is <em>for</em>, meaning how thoughts and habits help us adapt, inspired by Darwin. James's book <em>The Principles of Psychology</em> (1890) is still quoted today.</li>
</ul>
<p>Women were part of the field early on, despite barriers. <strong>Mary Whiton Calkins</strong> completed all the requirements for a Harvard PhD, which Harvard refused to grant because she was a woman. She became the first female president of the American Psychological Association (1905). <strong>Margaret Floy Washburn</strong> became the first woman officially awarded a psychology PhD (1894).</p>`,
    },
    {
      h: "The big schools of thought",
      html: `
<p><strong>Psychodynamic:</strong> <strong>Sigmund Freud</strong> argued that much of our behavior comes from unconscious wishes and childhood conflicts. His ideas changed culture and gave us "talk therapy".</p>
<div class="callout debate"><strong>Debated:</strong> Most of Freud's specific claims (the Oedipus complex, the meaning of dreams, repression of memories) are hard to test or weren't supported when tested. Modern research does show that a lot of mental processing happens outside awareness, but in a different sense than Freud meant. Modern psychodynamic therapies have some research support and are separate from Freud's original theory.</div>
<p>[[Behaviorism]]: <strong>John B. Watson</strong> (1913) and later <strong>B. F. Skinner</strong> said psychology should study only <em>observable</em> behavior and how it's shaped by rewards, punishments and associations. Behaviorism dominated American psychology for about 50 years. You'll meet it in the lesson on Learning.</p>
<p>[[Humanistic psychology]]: <strong>Abraham Maslow</strong> and <strong>Carl Rogers</strong> reacted against both Freud and behaviorism. They focused on personal growth, free will and the need to be accepted. Rogers's warm, non-judgmental style still shapes how therapists talk to clients.</p>
<div class="callout debate"><strong>Debated:</strong> Maslow's "hierarchy of needs" is usually drawn as a pyramid, but Maslow didn't draw it, and research doesn't support a strict order where lower needs must be met first. A large world-wide study (Tay & Diener, 2011) found the needs matter across cultures, yet people can feel fulfilled by social and growth needs even when basic needs aren't fully met.</div>
<p><strong>The cognitive revolution:</strong> in the 1950s–60s researchers returned to studying the mind itself: memory, attention, language, problem-solving. They often compared it to how a computer processes information. Ulric Neisser's book <em>Cognitive Psychology</em> (1967) named the new field. [[Cognitive psychology]] is still one of the main approaches.</p>`,
    },
    {
      h: "Psychology today: levels of analysis",
      html: `
<p>Modern psychology doesn't pick one school. Instead, it looks at behavior from several [[levels of analysis]] at once. This is called the [[biopsychosocial approach]] (named by the psychiatrist George Engel in 1977):</p>
<ul>
<li><strong>Biological:</strong> genes, brain, hormones, evolution</li>
<li><strong>Psychological:</strong> thoughts, emotions, learned habits, how we interpret events</li>
<li><strong>Social-cultural:</strong> family, friends, culture, money, the situation you're in</li>
</ul>
<p>Take depression. Genes can raise the risk (biological), a habit of blaming yourself can keep it going (psychological), and losing a job or being isolated can trigger it (social). None of these alone tells the whole story. Likewise, "nature vs. nurture" is now understood as <em>nature <strong>and</strong> nurture</em>: genes and environment constantly interact.</p>`,
    },
    {
      h: "What psychologists do",
      html: `
<p>Some psychologists mainly do research, building knowledge: [[basic research]]. Others apply it to real problems: [[applied research]]. Some of the main areas:</p>
<ul>
<li><strong>Clinical and counseling:</strong> assess and treat mental health problems</li>
<li><strong>Developmental:</strong> how we change from birth to old age</li>
<li><strong>Social:</strong> how people think about, influence and relate to each other</li>
<li><strong>Cognitive:</strong> memory, attention, thinking, language</li>
<li><strong>Biological / neuroscience:</strong> links between body, brain and mind</li>
<li><strong>Industrial-organizational:</strong> people at work</li>
<li><strong>Forensic, educational, health</strong> and many more</li>
</ul>
<p>A common mix-up: a <strong>psychologist</strong> usually has a doctorate in psychology and treats people with therapy and testing. A [[psychiatrist]] is a medical doctor who specializes in mental health and can prescribe medication (in most countries psychologists can't).</p>`,
    },
    {
      h: "Myths to unlearn",
      html: `
<ul>
<li><strong>"We only use 10% of our brain."</strong> False. Brain scans show activity throughout the brain, and damage to almost any area has effects.</li>
<li><strong>"People are left-brained (logical) or right-brained (creative)."</strong> The two halves do specialize a bit. Language, for example, is usually mostly on the left. But a study of over 1,000 brain scans (Nielsen et al., 2013) found no evidence that individuals are overall "left-brained" or "right-brained".</li>
<li><strong>"Venting your anger gets it out of your system."</strong> In an experiment by Brad Bushman (2002), people who hit a punching bag while thinking about someone who had annoyed them became <em>more</em> aggressive afterwards, not less.</li>
</ul>
<p>The lesson: psychology often confirms common sense, but not always. That's why it uses methods instead of hunches. Research methods are the next lesson.</p>`,
    },
  ],
  researchers: [
    { name: "Wilhelm Wundt", years: "1832–1920", note: "Opened the first psychology lab (Leipzig, 1879)." },
    { name: "William James", years: "1842–1910", note: "Functionalism; wrote The Principles of Psychology (1890)." },
    { name: "Edward Titchener", years: "1867–1927", note: "Structuralism; trained introspection." },
    { name: "Mary Whiton Calkins", years: "1863–1930", note: "Memory researcher; first female APA president (1905)." },
    { name: "Margaret Floy Washburn", years: "1871–1939", note: "First woman awarded a psychology PhD (1894); studied animal minds." },
    { name: "Sigmund Freud", years: "1856–1939", note: "Psychoanalysis; the unconscious and childhood experiences." },
    { name: "John B. Watson & B. F. Skinner", years: "20th c.", note: "Behaviorism: study observable behavior." },
    { name: "Abraham Maslow & Carl Rogers", years: "20th c.", note: "Humanistic psychology: growth and acceptance." },
    { name: "Ulric Neisser", years: "1928–2012", note: "Named and shaped cognitive psychology (1967)." },
    { name: "George Engel", years: "1913–1999", note: "Proposed the biopsychosocial model (1977)." },
  ],
  studies: [
    { cite: "Fischhoff (1975)", finding: "Knowing an outcome makes people believe they would have predicted it (hindsight bias).", status: "solid" },
    { cite: "Wundt's laboratory (1879)", finding: "First lab devoted to psychology; measured reaction times and sensations.", status: "historic" },
    { cite: "Freud's psychoanalytic theory (c. 1900–1939)", finding: "Behavior is driven by unconscious conflicts from childhood.", status: "debated", note: "Most specific claims are untestable or unsupported; the broad idea of non-conscious processing survives in a different form." },
    { cite: "Tay & Diener (2011)", finding: "Maslow's needs are found across 123 countries, but not in a strict pyramid order.", status: "solid" },
    { cite: "Nielsen et al. (2013)", finding: "No evidence for overall 'left-brained' or 'right-brained' people in ~1,000 brain scans.", status: "solid" },
    { cite: "Bushman (2002)", finding: "Venting anger on a punching bag increased later aggression rather than reducing it.", status: "solid" },
  ],
  terms: [
    { term: "Psychology", def: "The scientific study of behavior and mental processes." },
    { term: "Hindsight bias", def: "The tendency to believe, after learning an outcome, that you would have predicted it (\"I knew it all along\")." },
    { term: "Nature–nurture issue", def: "The long-running question of how much genes (nature) and experience (nurture) shape us. Today: they interact." },
    { term: "Structuralism", def: "Early school (Titchener) that tried to break conscious experience into basic elements using introspection." },
    { term: "Introspection", def: "Looking inward and reporting your own conscious experience. Unreliable as a scientific method on its own." },
    { term: "Functionalism", def: "Early school (William James) that asked what mental processes are for, meaning how they help us adapt." },
    { term: "Behaviorism", def: "The view (Watson, Skinner) that psychology should study only observable behavior and how it is learned." },
    { term: "Humanistic psychology", def: "Approach (Maslow, Rogers) focusing on personal growth, free will and the need for acceptance." },
    { term: "Cognitive psychology", def: "The study of mental processes such as memory, attention, language, thinking and problem-solving." },
    { term: "Levels of analysis", def: "Complementary views of the same behavior: biological, psychological and social-cultural." },
    { term: "Biopsychosocial approach", def: "Explaining behavior by combining biological, psychological and social-cultural factors (Engel, 1977)." },
    { term: "Basic research", def: "Research that aims to increase scientific knowledge, without a direct practical goal." },
    { term: "Applied research", def: "Research that aims to solve practical problems." },
    { term: "Psychiatrist", def: "A medical doctor specializing in mental health who can prescribe medication." },
  ],
  quiz: [
    {
      q: "Which is the best definition of psychology?",
      options: ["The study of mental illness", "The scientific study of behavior and mental processes", "The study of the unconscious mind", "Common sense about people, written down"],
      answer: 1,
      explain: "Psychology covers all behavior and mental processes, not just illness or the unconscious, and its defining feature is the scientific method.",
    },
    {
      q: "After a football match, Sam says \"I knew they'd lose!\" although before the match he expected a win. This is an example of…",
      options: ["Introspection", "Hindsight bias", "Functionalism", "The placebo effect"],
      answer: 1,
      explain: "Hindsight bias: once we know an outcome, it feels as if we predicted it all along (Fischhoff, 1975).",
    },
    {
      q: "What happened in Leipzig in 1879 that is often called the birth of scientific psychology?",
      options: ["Freud published his first book", "William James founded functionalism", "Wilhelm Wundt opened the first psychology laboratory", "Pavlov discovered classical conditioning"],
      answer: 2,
      explain: "Wundt's lab was the first devoted to psychology. He measured things such as reaction times.",
    },
    {
      q: "Why did structuralism fade away?",
      options: ["Freud proved it wrong", "Its main method, introspection, was unreliable", "It was banned by universities", "It only studied animals"],
      answer: 1,
      explain: "Trained observers often disagreed about their own experiences, and there was no way to check who was right.",
    },
    {
      q: "Which school said psychology should study only observable behavior?",
      options: ["Humanistic psychology", "Psychoanalysis", "Behaviorism", "Cognitive psychology"],
      answer: 2,
      explain: "Behaviorists such as Watson and Skinner focused on behavior that can be observed and measured.",
    },
    {
      q: "Explaining depression through genes, thinking habits AND life events is an example of…",
      options: ["The biopsychosocial approach", "Structuralism", "Hindsight bias", "Introspection"],
      answer: 0,
      explain: "The biopsychosocial approach combines biological, psychological and social-cultural levels of analysis.",
    },
    {
      q: "What is the current scientific view of Freud's specific theories (e.g. the Oedipus complex)?",
      options: ["They are confirmed by brain scans", "Most are hard to test or weren't supported when tested", "They were never tested", "They are the basis of all modern therapy"],
      answer: 1,
      explain: "Freud was hugely influential, but most of his specific claims are untestable or lack support. Non-conscious processing itself is real, but studied differently today.",
    },
    {
      q: "Which statement is TRUE?",
      options: ["We use only about 10% of our brain", "Some people are left-brained, others right-brained", "Venting anger on a punching bag tends to increase aggression", "Maslow's pyramid has been confirmed in strict order"],
      answer: 2,
      explain: "Bushman (2002) found venting increased aggression. The other three are popular myths or overstatements.",
    },
  ],
  cards: [
    { id: "wip-01", front: "Define psychology.", back: "The scientific study of behavior and mental processes." },
    { id: "wip-02", front: "What is hindsight bias? Who showed it?", back: "The \"I knew it all along\" feeling after learning an outcome. Baruch Fischhoff (1975)." },
    { id: "wip-03", front: "Who opened the first psychology lab, where, and when?", back: "Wilhelm Wundt, Leipzig (Germany), 1879." },
    { id: "wip-04", front: "Structuralism vs. functionalism?", back: "Structuralism (Titchener): what are the elements of experience? Functionalism (James): what is the mind for, and how does it help us adapt?" },
    { id: "wip-05", front: "Why did introspection fail as a scientific method?", back: "Reports differed between people and couldn't be checked objectively." },
    { id: "wip-06", front: "Who was the first female president of the APA?", back: "Mary Whiton Calkins (1905). Harvard refused to grant her the PhD she had earned." },
    { id: "wip-07", front: "What did behaviorists (Watson, Skinner) want psychology to study?", back: "Only observable behavior, and how it is learned through associations, rewards and punishments." },
    { id: "wip-08", front: "Name the two key humanistic psychologists and their focus.", back: "Abraham Maslow and Carl Rogers: personal growth, free will, acceptance." },
    { id: "wip-09", front: "What are the three levels of the biopsychosocial approach?", back: "Biological, psychological, social-cultural (George Engel, 1977)." },
    { id: "wip-10", front: "Psychologist vs. psychiatrist?", back: "A psychiatrist is a medical doctor and can prescribe medication. A psychologist usually has a psychology doctorate and uses therapy and testing." },
    { id: "wip-11", front: "Is the strict order of Maslow's pyramid supported by research?", back: "No. Needs matter across cultures, but not in a strict order (Tay & Diener, 2011). Maslow didn't draw the pyramid himself." },
    { id: "wip-12", front: "Does venting anger reduce it?", back: "No. Bushman (2002): hitting a punching bag while thinking of the provoker increased aggression." },
  ],
});
