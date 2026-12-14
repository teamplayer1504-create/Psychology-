/* Level 1, Lesson 5: Learning. (See l1-what-is-psychology.js for the file format.) */
PSY.addLesson({
  id: "l1-learning",
  level: 1,
  title: "Learning",
  intro: "How do experiences change what we do? This lesson covers Pavlov's dogs, Skinner's boxes and Bandura's Bobo doll, plus what learning research says about how YOU should study.",
  objectives: [
    "Explain classical conditioning with its five key parts",
    "Explain operant conditioning: reinforcement vs. punishment",
    "Describe the four reinforcement schedules",
    "Explain observational learning and latent learning",
    "Know why 'learning styles' is a myth, and which study methods work",
  ],
  sections: [
    {
      h: "What is learning?",
      html: `
<p>In psychology, [[learning]] means a relatively lasting change in behavior or knowledge that comes from experience. The simplest kind is [[habituation]]: you stop noticing a ticking clock because it keeps happening and nothing follows.</p>
<p>Much learning is [[associative learning]], meaning learning that things go together. Either two events (lightning → thunder), or an action and its result (pressing a button → the lift comes). These two types are classical and operant conditioning.</p>`,
    },
    {
      h: "Classical conditioning: Pavlov's dogs",
      html: `
<p>The Russian physiologist <strong>Ivan Pavlov</strong> was studying digestion (he won a Nobel Prize for it in 1904) when he noticed that his dogs started drooling <em>before</em> food arrived, at the sight of the assistant who fed them. He then studied this systematically. In [[classical conditioning]], we learn to link two stimuli, so one starts to trigger a response that used to need the other:</p>
<ol>
<li>The [[unconditioned stimulus]] (US) is food. It naturally causes the [[unconditioned response]] (UR), drooling. No learning needed.</li>
<li>A [[neutral stimulus]] (a tone; Pavlov used several sounds, not mainly a bell) at first causes nothing in particular.</li>
<li>Tone and food are paired again and again.</li>
<li>Now the tone alone causes drooling. The tone has become a [[conditioned stimulus]] (CS), and the drooling to it is a [[conditioned response]] (CR).</li>
</ol>
<p>Further processes:</p>
<ul>
<li>[[Acquisition]]: the learning phase. It works best when the CS comes just before the US.</li>
<li>[[Extinction]]: play the tone without food often enough and the drooling fades.</li>
<li>[[Spontaneous recovery]]: after a pause, the extinguished response briefly returns. So extinction is new learning on top, not erasing.</li>
<li>[[Generalization]]: similar tones also trigger drooling. [[Discrimination]]: learning to respond only to the exact tone that predicts food.</li>
</ul>
<p>Everyday example: your heart jumps at your phone's notification sound, because that sound has been paired with exciting (or stressful) messages.</p>`,
    },
    {
      h: "Fear, taste and the limits of conditioning",
      html: `
<p><strong>John Watson and Rosalie Rayner (1920)</strong> conditioned fear in an 11-month-old baby, "Little Albert". They made a loud noise whenever he touched a white rat, and he came to fear the rat. He also seemed to generalize to other furry things.</p>
<div class="callout debate"><strong>Debated:</strong> This study would be unethical today: Albert's fear was never removed. It was also weak science, with one child, subjective ratings and inconsistent results. Even Albert's real identity is still argued over. It's best seen as a historical demonstration, not solid evidence. The broader idea that fears can be learned this way does have good support from later research, and it led to treatments like <strong>exposure therapy</strong>, which uses extinction to reduce phobias.</div>
<p><strong>John Garcia and Robert Koelling (1966)</strong> showed that biology limits what we learn. Rats easily learned to avoid a taste linked to nausea, even hours later and after just one experience. But they could not learn to link that taste to an electric shock. We're biologically prepared to link food with sickness, which is why one bad night after a certain dish can put you off it for years. This is called [[taste aversion]].</p>`,
    },
    {
      h: "Operant conditioning: consequences shape behavior",
      html: `
<p><strong>Edward Thorndike</strong> (1898) put cats in "puzzle boxes" and found they escaped faster and faster. His [[law of effect]]: behaviors followed by good outcomes become more likely, and behaviors followed by bad outcomes become less likely.</p>
<p><strong>B. F. Skinner</strong> built on this with the operant chamber ("Skinner box"), where a rat presses a lever to get food. In [[operant conditioning]], behavior is shaped by its consequences:</p>
<table class="mini">
<tr><th></th><th>Add something</th><th>Remove something</th></tr>
<tr><th>Behavior increases</th><td>[[Positive reinforcement]]<br><small>praise, money, food</small></td><td>[[Negative reinforcement]]<br><small>the seatbelt alarm stops when you buckle up</small></td></tr>
<tr><th>Behavior decreases</th><td>[[Positive punishment]]<br><small>a speeding ticket, a scolding</small></td><td>[[Negative punishment]]<br><small>losing phone time, a fine</small></td></tr>
</table>
<div class="callout tip"><strong>Most common mistake:</strong> negative reinforcement is <em>not</em> punishment. "Negative" just means something is <em>taken away</em>. Reinforcement always <em>increases</em> behavior. Taking a painkiller to remove a headache is negatively reinforced, so you're more likely to do it again.</div>
<p>Skinner taught complex behaviors by [[shaping]]: rewarding closer and closer steps toward the goal (that's how animals learn tricks). Research also finds punishment has drawbacks. It shows what <em>not</em> to do but not what to do instead, can create fear, and physical punishment of children is linked with more aggression. Reinforcing the wanted behavior usually works better.</p>`,
    },
    {
      h: "Schedules of reinforcement",
      html: `
<p>Reinforcing every single response ([[continuous reinforcement]]) gives fast learning, but the behavior also stops quickly once rewards stop. [[Partial reinforcement]] (only some of the time) is learned more slowly but lasts longer. Skinner described four schedules:</p>
<ul>
<li>[[Fixed-ratio|Fixed-ratio schedule]]: reward after a set number of responses (a free coffee after 10 stamps).</li>
<li>[[Variable-ratio|Variable-ratio schedule]]: reward after an unpredictable number of responses (slot machines, checking social media for likes). It gives high, steady responding and is the hardest to extinguish.</li>
<li>[[Fixed-interval|Fixed-interval schedule]]: reward for the first response after a set time. Responding speeds up near the deadline (checking the oven more as the timer runs down).</li>
<li>[[Variable-interval|Variable-interval schedule]]: reward after unpredictable time periods (checking for an email reply). It gives slow, steady responding.</li>
</ul>`,
    },
    {
      h: "Learning with your mind: cognition and observation",
      html: `
<p>Strict behaviorists ignored thinking, but <strong>Edward Tolman</strong> showed it matters. Rats that wandered a maze without any reward seemed to learn nothing. But when food was later put at the end, they suddenly ran it as well as rats that had been rewarded all along. They had built a mental [[cognitive map]] without showing it. This is [[latent learning]] (Tolman & Honzik, 1930).</p>
<p><strong>Albert Bandura</strong> showed we also learn by watching others: [[observational learning]]. In his <strong>Bobo doll</strong> study (Bandura, Ross & Ross, 1961), children who had watched an adult hit and kick an inflatable doll copied those exact actions much more than children who hadn't. Whether a model is rewarded or punished affects whether we copy them.</p>
<div class="callout debate"><strong>Debated:</strong> The Bobo doll is a toy <em>designed</em> to be hit, so critics say it measured imitation in play, not real aggression toward people. The imitation finding itself is solid. How much it tells us about, say, violent media is still argued over.</div>
<div class="callout debate"><strong>Debated:</strong> [[Mirror neurons]] fire both when a monkey acts and when it watches the same act (Rizzolatti and colleagues, 1990s). Popular accounts claimed they explain empathy, imitation and autism. Many researchers think those claims went far beyond the evidence (see Gregory Hickok's <em>The Myth of Mirror Neurons</em>, 2014). Their exact role in humans is still unclear.</div>`,
    },
    {
      h: "The 'learning styles' myth, and what actually works",
      html: `
<p>Many people believe they are a "visual", "auditory" or "kinesthetic" learner and learn best when teaching matches their style. Surveys find most teachers believe this too. But when <strong>Pashler, McDaniel, Rohrer and Bjork (2008)</strong> reviewed the research, they found almost no well-designed studies that supported this matching idea, and several that contradicted it. People do have preferences, but matching lessons to them doesn't improve learning. Better: match the method to the <em>material</em> (use a map for geography, whoever you are).</p>
<div class="callout failed"><strong>Not supported:</strong> the [[learning styles myth]], which says matching teaching to a person's preferred style improves learning.</div>
<p>What <em>does</em> work? Dunlosky and colleagues (2013) rated ten common study methods. Two came out on top:</p>
<ul>
<li>The [[testing effect]] (retrieval practice): trying to recall information beats rereading it. Roediger and Karpicke (2006) found that students who practiced recalling a text remembered more a week later than students who reread it, even though the rereaders <em>felt</em> more confident.</li>
<li>The [[spacing effect]]: spreading study over time beats cramming. Hermann Ebbinghaus first showed this in the 1880s on himself, along with his famous forgetting curve, and it has been replicated hundreds of times since.</li>
</ul>
<p>Rereading and highlighting were rated low. That's why this app makes you take quizzes and spaces your flashcards: you're using two of the best-supported findings in psychology.</p>`,
    },
  ],
  researchers: [
    { name: "Ivan Pavlov", years: "1849–1936", note: "Discovered classical conditioning; Nobel Prize (1904) for digestion research." },
    { name: "John B. Watson & Rosalie Rayner", years: "1920", note: "\"Little Albert\" fear conditioning." },
    { name: "John Garcia", years: "1917–2012", note: "Taste aversion: biological limits on conditioning." },
    { name: "Edward Thorndike", years: "1874–1949", note: "Puzzle boxes; law of effect." },
    { name: "B. F. Skinner", years: "1904–1990", note: "Operant conditioning, shaping, schedules of reinforcement." },
    { name: "Edward Tolman", years: "1886–1959", note: "Latent learning and cognitive maps." },
    { name: "Albert Bandura", years: "1925–2021", note: "Observational learning; Bobo doll studies." },
    { name: "Hermann Ebbinghaus", years: "1850–1909", note: "Forgetting curve and the spacing effect." },
    { name: "Henry Roediger & Jeffrey Karpicke", years: "2006", note: "Testing effect (retrieval practice)." },
    { name: "Harold Pashler and colleagues", years: "2008", note: "Review debunking the learning-styles matching idea." },
  ],
  studies: [
    { cite: "Pavlov (1890s–1900s)", finding: "Dogs learn to salivate to a stimulus paired with food.", status: "solid" },
    { cite: "Watson & Rayner (1920)", finding: "A baby (\"Little Albert\") was conditioned to fear a white rat.", status: "debated", note: "Unethical, single child, weak methods. A historical demo; later fear-learning research is stronger." },
    { cite: "Garcia & Koelling (1966)", finding: "Rats link taste with nausea but not with shock: biological preparedness.", status: "solid" },
    { cite: "Thorndike (1898)", finding: "Cats escape puzzle boxes faster with practice: the law of effect.", status: "solid" },
    { cite: "Tolman & Honzik (1930)", finding: "Unrewarded rats learn a maze's layout (latent learning).", status: "solid" },
    { cite: "Bandura, Ross & Ross (1961)", finding: "Children imitate an aggressive adult model with a Bobo doll.", status: "debated", note: "Imitation is robust; whether it shows real-world aggression is debated." },
    { cite: "Mirror neuron theories (1990s–)", finding: "Mirror neurons explain empathy, imitation, autism.", status: "debated", note: "Found in monkeys; big claims about humans are seen as overstated." },
    { cite: "Pashler et al. (2008)", finding: "No good evidence that matching teaching to 'learning styles' helps.", status: "solid" },
    { cite: "Roediger & Karpicke (2006)", finding: "Practicing retrieval beats rereading for long-term memory.", status: "solid" },
    { cite: "Ebbinghaus (1885); Cepeda et al. (2006)", finding: "Spaced practice beats massed practice (cramming).", status: "solid" },
  ],
  terms: [
    { term: "Learning", def: "A relatively lasting change in behavior or knowledge due to experience." },
    { term: "Habituation", def: "A decreasing response to a stimulus that is repeated with no consequence." },
    { term: "Associative learning", def: "Learning that certain events occur together: two stimuli (classical) or a behavior and its consequence (operant)." },
    { term: "Classical conditioning", def: "Learning to link two stimuli, so a neutral stimulus comes to trigger a response (Pavlov)." },
    { term: "Unconditioned stimulus", def: "(US) Something that naturally triggers a response without learning, e.g. food." },
    { term: "Unconditioned response", def: "(UR) The natural, unlearned response to the US, e.g. salivating to food." },
    { term: "Neutral stimulus", def: "(NS) A stimulus that causes no particular response before conditioning." },
    { term: "Conditioned stimulus", def: "(CS) A formerly neutral stimulus that, after pairing with a US, triggers a response." },
    { term: "Conditioned response", def: "(CR) The learned response to the conditioned stimulus." },
    { term: "Acquisition", def: "The initial stage of learning, when a response is established." },
    { term: "Extinction", def: "The fading of a learned response when the CS is no longer followed by the US (or behavior no longer reinforced)." },
    { term: "Spontaneous recovery", def: "The reappearance, after a pause, of an extinguished conditioned response." },
    { term: "Generalization", def: "Responding to stimuli that are similar to the conditioned stimulus." },
    { term: "Discrimination", def: "In conditioning: learning to tell apart the CS from similar stimuli that don't predict the US." },
    { term: "Taste aversion", def: "Avoiding a food after it was followed by sickness. Learned fast, often after one experience (Garcia)." },
    { term: "Law of effect", def: "Thorndike's principle: behaviors followed by favorable consequences become more likely." },
    { term: "Operant conditioning", def: "Learning in which behavior becomes more or less likely depending on its consequences (Skinner)." },
    { term: "Positive reinforcement", def: "Adding something pleasant after a behavior, which increases the behavior." },
    { term: "Negative reinforcement", def: "Removing something unpleasant after a behavior, which increases the behavior. Not punishment!" },
    { term: "Positive punishment", def: "Adding something unpleasant after a behavior, which decreases the behavior." },
    { term: "Negative punishment", def: "Removing something pleasant after a behavior, which decreases the behavior." },
    { term: "Shaping", def: "Reinforcing closer and closer approximations of a desired behavior." },
    { term: "Continuous reinforcement", def: "Reinforcing every response. Fast learning, fast extinction." },
    { term: "Partial reinforcement", def: "Reinforcing only some responses. Slower learning, but more resistant to extinction." },
    { term: "Fixed-ratio schedule", def: "Reinforcement after a set number of responses." },
    { term: "Variable-ratio schedule", def: "Reinforcement after an unpredictable number of responses. Most resistant to extinction (gambling)." },
    { term: "Fixed-interval schedule", def: "Reinforcement for the first response after a set time has passed." },
    { term: "Variable-interval schedule", def: "Reinforcement for the first response after unpredictable time periods." },
    { term: "Cognitive map", def: "A mental representation of the layout of an environment (Tolman)." },
    { term: "Latent learning", def: "Learning that happens but isn't shown until there is a reason (incentive) to show it." },
    { term: "Observational learning", def: "Learning by watching others (Bandura)." },
    { term: "Mirror neurons", def: "Neurons that fire both when doing and when watching an action. Their role in human empathy is debated." },
    { term: "Learning styles myth", def: "The unsupported belief that teaching matched to a person's preferred style (visual, auditory...) improves learning." },
    { term: "Testing effect", def: "Better long-term memory after practicing retrieval (self-testing) than after rereading." },
    { term: "Spacing effect", def: "Better long-term memory when study is spread out over time rather than crammed." },
  ],
  quiz: [
    {
      q: "In Pavlov's experiments, after conditioning, the tone is the…",
      options: ["Unconditioned stimulus", "Conditioned stimulus", "Unconditioned response", "Conditioned response"],
      answer: 1,
      explain: "The tone started out neutral and became a conditioned stimulus through pairing with food (the US).",
    },
    {
      q: "A dog stops drooling at a tone that is no longer followed by food. The next day the drooling briefly returns. This is…",
      options: ["Generalization", "Acquisition", "Spontaneous recovery", "Shaping"],
      answer: 2,
      explain: "Spontaneous recovery shows extinction suppresses the response rather than erasing it.",
    },
    {
      q: "Your car beeps until you fasten your seatbelt, so you start buckling up right away. This is…",
      options: ["Positive reinforcement", "Negative reinforcement", "Positive punishment", "Negative punishment"],
      answer: 1,
      explain: "The annoying beep is REMOVED (negative), and buckling up INCREASES (reinforcement).",
    },
    {
      q: "A teenager loses phone privileges for coming home late. This is…",
      options: ["Negative reinforcement", "Positive punishment", "Negative punishment", "Extinction"],
      answer: 2,
      explain: "Something pleasant is removed (negative) to reduce a behavior (punishment).",
    },
    {
      q: "Slot machines pay out after an unpredictable number of plays. Which schedule is this?",
      options: ["Fixed-ratio", "Variable-ratio", "Fixed-interval", "Variable-interval"],
      answer: 1,
      explain: "Variable-ratio: unpredictable number of responses. It produces high, persistent responding that is hard to extinguish.",
    },
    {
      q: "What did Garcia and Koelling (1966) show?",
      options: ["Any two stimuli can be linked equally easily", "Animals are biologically prepared to learn some links (taste → nausea) more easily than others", "Punishment never works", "Rats can learn by watching other rats"],
      answer: 1,
      explain: "Rats linked taste with sickness, even after delays, but not taste with shock. Biology limits conditioning.",
    },
    {
      q: "Rats explore a maze without reward, then run it quickly once food is added. This shows…",
      options: ["Latent learning", "Habituation", "Negative reinforcement", "Classical conditioning"],
      answer: 0,
      explain: "Tolman: the rats formed a cognitive map that only showed when there was an incentive.",
    },
    {
      q: "What does research say about matching teaching to 'learning styles' (visual, auditory, etc.)?",
      options: ["It strongly improves learning", "It helps only visual learners", "There's no good evidence it improves learning", "It was never studied"],
      answer: 2,
      explain: "Pashler et al. (2008) found no well-designed studies supporting it. It's one of education's most popular myths.",
    },
    {
      q: "Which study strategy has the strongest evidence?",
      options: ["Rereading your notes several times", "Highlighting key passages", "Testing yourself and spacing your study over time", "Studying in your learning style"],
      answer: 2,
      explain: "Retrieval practice and spacing were rated 'high utility' by Dunlosky et al. (2013). Rereading and highlighting were rated low.",
    },
  ],
  cards: [
    { id: "learn-01", front: "Define learning (in psychology).", back: "A relatively lasting change in behavior or knowledge due to experience." },
    { id: "learn-02", front: "Pavlov's dogs: name the US, UR, CS and CR.", back: "US = food, UR = drooling to food, CS = tone (after pairing), CR = drooling to the tone." },
    { id: "learn-03", front: "Extinction vs. spontaneous recovery?", back: "Extinction: the CR fades when the CS keeps appearing without the US. Spontaneous recovery: after a pause, the CR briefly returns." },
    { id: "learn-04", front: "Generalization vs. discrimination?", back: "Generalization: responding to similar stimuli. Discrimination: responding only to the specific CS." },
    { id: "learn-05", front: "Little Albert: what happened and what's the problem?", back: "Watson & Rayner (1920) conditioned a baby to fear a rat. Unethical (fear never removed), one child, weak methods." },
    { id: "learn-06", front: "What did Garcia & Koelling show?", back: "Biological preparedness: rats link taste with nausea (even after hours, one trial) but not taste with shock." },
    { id: "learn-07", front: "Thorndike's law of effect?", back: "Behaviors followed by favorable consequences become more likely; unfavorable, less likely." },
    { id: "learn-08", front: "Negative reinforcement: definition + example.", back: "Removing something unpleasant, which increases behavior. E.g. buckling up stops the seatbelt beep." },
    { id: "learn-09", front: "Positive vs. negative punishment?", back: "Positive: add something unpleasant (ticket). Negative: remove something pleasant (no phone). Both decrease behavior." },
    { id: "learn-10", front: "What is shaping?", back: "Reinforcing successive approximations: closer and closer steps toward a target behavior." },
    { id: "learn-11", front: "Which reinforcement schedule is most resistant to extinction? Example?", back: "Variable-ratio, e.g. slot machines." },
    { id: "learn-12", front: "Continuous vs. partial reinforcement?", back: "Continuous: fast learning, fast extinction. Partial: slower learning, more lasting." },
    { id: "learn-13", front: "What is latent learning? Who showed it?", back: "Learning that only shows when there's an incentive. Tolman & Honzik (1930), rats in mazes; a cognitive map." },
    { id: "learn-14", front: "Bandura's Bobo doll study: finding and criticism?", back: "Children imitated an adult's aggression toward the doll. Critics: a doll made for hitting shows play, not real aggression." },
    { id: "learn-15", front: "Is the learning-styles idea supported?", back: "No. Pashler et al. (2008) found no good evidence that matching teaching to a style improves learning." },
    { id: "learn-16", front: "Testing effect: who and what?", back: "Roediger & Karpicke (2006): practicing recall beats rereading for long-term retention." },
    { id: "learn-17", front: "What is the spacing effect? Who first showed it?", back: "Spread-out study beats cramming. Hermann Ebbinghaus (1880s)." },
  ],
});
