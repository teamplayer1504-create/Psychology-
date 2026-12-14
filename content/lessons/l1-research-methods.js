/* Level 1, Lesson 2: Research Methods. (See l1-what-is-psychology.js for the file format.) */
PSY.addLesson({
  id: "l1-research-methods",
  level: 1,
  title: "How Psychologists Know Things: Research Methods",
  intro: "How do we know anything about the mind? This lesson covers the toolkit: describing, finding relationships, running experiments, and the honest story of the replication crisis.",
  objectives: [
    "Go from a theory to a testable hypothesis",
    "Compare case studies, observation and surveys",
    "Explain why correlation doesn't prove causation",
    "Name the parts of an experiment",
    "Explain the replication crisis and how psychology is fixing it",
    "Know the basic ethics rules for research",
  ],
  sections: [
    {
      h: "From theory to hypothesis",
      html: `
<p>A [[theory]] is an explanation that ties many observations together, for example "lack of sleep harms memory". A good theory makes a [[hypothesis]], a specific prediction you can test: "students who sleep 4 hours will remember fewer words than students who sleep 8 hours."</p>
<p>To test it you need an [[operational definition]], meaning a precise description of how you'll measure each thing. "Memory" might become "number of words recalled from a list of 30, after 10 minutes". Clear definitions let other scientists repeat your study. Repeating a study to see if the result holds is called [[replication]], and it's the backbone of science.</p>
<p>A good theory must be <strong>falsifiable</strong>: it must be possible to show it's wrong. "Everything happens for a reason" can't be tested, so it isn't a scientific theory.</p>`,
    },
    {
      h: "Describing behavior",
      html: `
<ul>
<li>A [[case study]] examines one person or group in depth. Famous example: <strong>Phineas Gage</strong>, a railway worker who survived an iron rod through his frontal lobe in 1848 and was reported to have changed personality. Case studies can be eye-opening, but one person may be unusual. Gage's story was also exaggerated in later retellings, and later records suggest he adapted quite well.</li>
<li>[[Naturalistic observation]] means watching behavior in its natural setting without interfering, like watching how children play in a schoolyard. It describes but doesn't explain.</li>
<li>A [[survey]] asks many people about their attitudes or behavior. Two big pitfalls: <strong>wording effects</strong> (asking about "aid to the needy" vs. "welfare" changes answers), and the sample. A large sample isn't enough. It needs to be a [[random sample]], where everyone in the group you care about (the population) has an equal chance of being picked.</li>
</ul>`,
    },
    {
      h: "Correlation: things that go together",
      html: `
<p>A [[correlation]] means two things vary together. The [[correlation coefficient]] (r) runs from −1 to +1:</p>
<ul>
<li><strong>Positive</strong> (r > 0): both go up together, e.g. height and shoe size.</li>
<li><strong>Negative</strong> (r < 0): one goes up as the other goes down, e.g. hours of TV and exam grades.</li>
<li>Close to 0: no linear relationship.</li>
</ul>
<p><strong>The most important rule: correlation does not prove causation.</strong> Ice cream sales and drownings rise together, but ice cream doesn't cause drowning. Hot weather (a <strong>third variable</strong>) drives both. And even if A and B are linked, B might cause A instead of the other way around.</p>
<p>We also see patterns that aren't there, called [[illusory correlation]]. Many people believe more babies are born during a full moon. Large studies of birth records find no such effect.</p>`,
    },
    {
      h: "Experiments: finding causes",
      html: `
<p>Only an [[experiment]] can show cause and effect. The researcher changes one thing and measures what happens:</p>
<ul>
<li>The [[independent variable]] (IV) is what you change, e.g. amount of caffeine.</li>
<li>The [[dependent variable]] (DV) is what you measure, e.g. memory score.</li>
<li>The [[experimental group]] gets the treatment and the [[control group]] doesn't. That gives you a comparison.</li>
<li>[[Random assignment]] (e.g. a coin flip) decides who goes in each group. This evens out other differences (age, sleep, mood) so they can't explain the result. These other factors are called [[confounding variables|confounding variable]].</li>
</ul>
<p>Expectations alone can change results. In the [[placebo effect]], people improve because they <em>believe</em> they got a treatment (a sugar pill, decaf coffee). To rule this out, researchers use a [[double-blind procedure]]: neither participants nor the researchers testing them know who got the real treatment.</p>
<div class="callout tip"><strong>Don't mix these up:</strong> random <em>sampling</em> (who is in your study) helps you generalize to the population. Random <em>assignment</em> (which group they're in) lets you conclude cause and effect.</div>`,
    },
    {
      h: "Making sense of the numbers",
      html: `
<p>The <strong>mean</strong> is the average and the <strong>median</strong> is the middle score. When a few extreme scores exist (like billionaires in income data), the median gives a fairer picture. The <strong>standard deviation</strong> shows how spread out the scores are.</p>
<p>A result is called [[statistically significant|statistical significance]] when it would be unlikely if there were truly no effect. Often the cut-off is p < .05. Be careful with what that means:</p>
<ul>
<li>It does <em>not</em> mean "95% sure the finding is true".</li>
<li>It does <em>not</em> mean the effect is big or important. For that, look at the [[effect size]].</li>
</ul>`,
    },
    {
      h: "The replication crisis",
      html: `
<p>In 2015, the <strong>Open Science Collaboration</strong> (270 researchers) tried to repeat 100 published psychology studies. Almost all the originals had reported significant results, but only about <strong>36%</strong> of the repeats did, and the effects were on average about half as large. Similar problems turned up in medicine, economics and other fields. This became known as the [[replication crisis]].</p>
<p>Famous findings that didn't hold up well:</p>
<div class="callout failed"><strong>Didn't replicate:</strong> In Bargh, Chen & Burrows (1996), students who unscrambled words linked to old age ("wrinkle", "Florida") supposedly walked more slowly afterwards. Doyen et al. (2012) used infrared timers instead of stopwatches and found no effect, except when the experimenters expected one. Many similar "behavioral priming" studies have failed to replicate. Daniel Kahneman, who featured them in <em>Thinking, Fast and Slow</em>, later said he had placed too much faith in small studies.</div>
<div class="callout failed"><strong>Didn't replicate:</strong> "Power posing" (Carney, Cuddy & Yap, 2010), where standing in a confident pose supposedly changed hormones and risk-taking. A larger study (Ranehill et al., 2015) found no hormone or behavior changes. One of the original authors, Dana Carney, publicly said she no longer believes the effect is real. Whether people <em>feel</em> a bit more powerful is still debated.</div>
<div class="callout failed"><strong>Didn't replicate:</strong> "Ego depletion", the idea that willpower is a resource that runs out like fuel (Baumeister et al., 1998). A 23-lab replication (Hagger et al., 2016) found an effect close to zero. Some researchers still defend a weaker version.</div>
<p>Why did this happen? Small samples, [[p-hacking]] (trying many analyses until something is significant), and [[publication bias]] (journals mostly publish exciting positive results). The field's response is a real success story: [[preregistration]] (publicly stating your plan before collecting data), larger samples, multi-lab studies and sharing data. Not everything failed, either. Many findings are rock-solid, including the memory effects you'll use in this app.</p>`,
    },
    {
      h: "Whose minds? WEIRD samples",
      html: `
<p>Most psychology studies have used university students from Western, Educated, Industrialized, Rich and Democratic societies, called [[WEIRD samples]] (Henrich, Heine & Norenzayan, 2010). These groups are a small slice of humanity and sometimes unusual. For example, the famous Müller-Lyer line illusion is much weaker in some non-Western groups. So always ask: who was studied?</p>`,
    },
    {
      h: "Ethics: protecting participants",
      html: `
<p>Two famous studies shaped research ethics:</p>
<ul>
<li><strong>Milgram (1963):</strong> participants were told to give electric shocks to a "learner" (an actor; no real shocks). 65% went all the way to the maximum 450 volts when ordered to. Many were very distressed.
<div class="callout debate"><strong>Debated:</strong> Gina Perry's study of Milgram's archives (2012) suggests some participants doubted the shocks were real, and the experimenter sometimes went off-script. Obedience varied a lot across Milgram's own variations. A careful partial replication (Burger, 2009, stopping at 150 V for safety) still found high obedience.</div></li>
<li><strong>Stanford Prison Experiment (Zimbardo, 1971):</strong> students playing "guards" supposedly became cruel on their own, so the study was stopped after 6 days.
<div class="callout debate"><strong>Heavily criticized:</strong> Recordings and archives show the guards were encouraged to be tough (Le Texier, 2019). It was never a controlled experiment and can't show that situations alone turn people cruel. A later study (the BBC Prison Study, Reicher & Haslam, 2006) did not see guards spontaneously turn cruel.</div></li>
</ul>
<p>Today, research is reviewed in advance by an ethics committee (an <strong>IRB</strong> in the US) and must follow rules such as: [[informed consent]] (people know what they're agreeing to and can quit any time), protection from harm, confidentiality, and [[debriefing]] (explaining the study afterwards, including any deception). Animal research has its own rules to minimize suffering.</p>`,
    },
  ],
  researchers: [
    { name: "Brian Nosek", years: "b. 1972", note: "Co-founded the Center for Open Science; led the 2015 replication project." },
    { name: "Joseph Henrich, Steven Heine & Ara Norenzayan", years: "2010", note: "Coined \"WEIRD\" samples." },
    { name: "Stanley Milgram", years: "1933–1984", note: "Obedience to authority experiments." },
    { name: "Philip Zimbardo", years: "1933–2024", note: "Stanford Prison Experiment (1971)." },
    { name: "Gina Perry & Thibault Le Texier", years: "2012 / 2019", note: "Archival critiques of Milgram and the Stanford Prison Experiment." },
  ],
  studies: [
    { cite: "Open Science Collaboration (2015)", finding: "Only ~36% of 100 psychology studies replicated with a significant result.", status: "solid" },
    { cite: "Bargh, Chen & Burrows (1996)", finding: "Old-age words made people walk more slowly.", status: "failed", note: "Doyen et al. (2012) failed to replicate; behavioral priming broadly doubted." },
    { cite: "Carney, Cuddy & Yap (2010)", finding: "Power poses change hormones and risk-taking.", status: "failed", note: "Ranehill et al. (2015) found no hormone or behavior effect; first author disavowed it." },
    { cite: "Baumeister et al. (1998)", finding: "Self-control draws on a limited resource (ego depletion).", status: "failed", note: "23-lab replication (Hagger et al., 2016) found a near-zero effect." },
    { cite: "Henrich, Heine & Norenzayan (2010)", finding: "Psychology relies on WEIRD samples that may not represent humanity.", status: "solid" },
    { cite: "Milgram (1963)", finding: "65% obeyed orders to the maximum 'shock'.", status: "debated", note: "Obedience effect partly replicated (Burger, 2009); procedures and interpretation criticized." },
    { cite: "Zimbardo (1971), Stanford Prison Experiment", finding: "Guards spontaneously became abusive.", status: "debated", note: "Guards were coached; not a controlled experiment (Le Texier, 2019)." },
  ],
  terms: [
    { term: "Theory", def: "An explanation that organizes observations and predicts behavior or events." },
    { term: "Hypothesis", def: "A specific, testable prediction, usually derived from a theory." },
    { term: "Operational definition", def: "A precise statement of how a variable will be measured, e.g. 'memory = words recalled out of 30'." },
    { term: "Replication", def: "Repeating a study (often with new participants) to see if the result holds." },
    { term: "Case study", def: "An in-depth study of one person or group. Rich detail, but may not generalize." },
    { term: "Naturalistic observation", def: "Watching and recording behavior in its natural setting without interfering." },
    { term: "Survey", def: "Asking many people about their attitudes or behavior, through questionnaires or interviews." },
    { term: "Random sample", def: "A sample in which every member of the population has an equal chance of being included." },
    { term: "Correlation", def: "A measure of how strongly two factors vary together. Does not prove cause and effect." },
    { term: "Correlation coefficient", def: "A number (r) from −1 to +1 that shows the direction and strength of a correlation." },
    { term: "Illusory correlation", def: "Seeing a relationship between things where none exists (e.g. full moon and births)." },
    { term: "Experiment", def: "A study where the researcher changes one or more factors (IVs) to see their effect on behavior (DV), while controlling other factors." },
    { term: "Independent variable", def: "The factor the experimenter changes, whose effect is being studied." },
    { term: "Dependent variable", def: "The outcome that is measured. It may change when the independent variable is changed." },
    { term: "Experimental group", def: "The group in an experiment that receives the treatment." },
    { term: "Control group", def: "The group that does not receive the treatment; used for comparison." },
    { term: "Random assignment", def: "Assigning participants to groups by chance, so groups start out similar." },
    { term: "Confounding variable", def: "A factor other than the independent variable that could explain the results." },
    { term: "Placebo effect", def: "Improvement caused by expectations alone, not by the treatment itself." },
    { term: "Double-blind procedure", def: "Neither participants nor the researchers collecting data know who got the treatment or the placebo." },
    { term: "Statistical significance", def: "A result unlikely to occur if there were no real effect (often p < .05). Says nothing about how big or important the effect is." },
    { term: "Effect size", def: "How large an effect is, as opposed to whether it's statistically significant." },
    { term: "Replication crisis", def: "The discovery (2010s) that many published findings in psychology and other sciences don't hold up when repeated." },
    { term: "P-hacking", def: "Trying many analyses or data choices until a result becomes 'significant'. Inflates false positives." },
    { term: "Publication bias", def: "Journals publishing positive, exciting results more than null results, which distorts the literature." },
    { term: "Preregistration", def: "Publicly recording hypotheses and analysis plans before collecting data, to prevent p-hacking." },
    { term: "WEIRD samples", def: "Participants from Western, Educated, Industrialized, Rich, Democratic societies, overrepresented in research." },
    { term: "Informed consent", def: "Telling potential participants enough about a study that they can choose freely whether to take part." },
    { term: "Debriefing", def: "Explaining a study to participants after it ends, including its purpose and any deception." },
  ],
  quiz: [
    {
      q: "A researcher finds that people who drink more coffee have higher grades. What can she conclude?",
      options: ["Coffee causes better grades", "Better grades cause coffee drinking", "The two are related, but we don't know what causes what", "Nothing, because correlations are meaningless"],
      answer: 2,
      explain: "Correlation shows a relationship, not its cause. A third variable (e.g. motivation or studying late) might drive both.",
    },
    {
      q: "In an experiment on whether music improves running speed, running speed is the…",
      options: ["Independent variable", "Dependent variable", "Confounding variable", "Control group"],
      answer: 1,
      explain: "The DV is what's measured. The music condition is the independent variable.",
    },
    {
      q: "What is the main purpose of random assignment?",
      options: ["To make the sample represent the whole population", "To make groups similar at the start, so differences come from the IV", "To hide the hypothesis from participants", "To get a larger sample"],
      answer: 1,
      explain: "Random assignment balances out other factors between groups, allowing cause-and-effect conclusions. Representing a population is random SAMPLING.",
    },
    {
      q: "Which correlation shows the STRONGEST relationship?",
      options: ["r = +0.30", "r = −0.85", "r = +0.60", "r = 0.00"],
      answer: 1,
      explain: "Strength is the distance from 0, so −0.85 is strongest. The sign only shows the direction.",
    },
    {
      q: "Neither the patients nor the nurses know who received the real drug. This is a…",
      options: ["Double-blind procedure", "Case study", "Random sample", "Debriefing"],
      answer: 0,
      explain: "Double-blind controls for both placebo effects and researcher expectations.",
    },
    {
      q: "What did the Open Science Collaboration (2015) find?",
      options: ["Nearly all psychology findings replicate", "About a third of 100 studies replicated with significant results", "Psychology is the only science with replication problems", "Replication is impossible in psychology"],
      answer: 1,
      explain: "About 36% replicated significantly, with smaller effects. Other fields have similar problems, and psychology has led many of the reforms.",
    },
    {
      q: "What is the current status of the 'elderly priming makes people walk slower' study (Bargh et al., 1996)?",
      options: ["Confirmed many times", "Failed to replicate in careful attempts", "Never tested again", "Proven by brain scans"],
      answer: 1,
      explain: "Doyen et al. (2012) found no effect with automated timing, except when experimenters expected one.",
    },
    {
      q: "Which practice helps prevent p-hacking?",
      options: ["Publishing only significant results", "Using smaller samples", "Preregistering hypotheses and analyses", "Skipping replication"],
      answer: 2,
      explain: "Preregistration locks in the plan before seeing data, so analyses can't be tweaked until something 'works'.",
    },
    {
      q: "What does 'statistically significant (p < .05)' tell you?",
      options: ["The effect is large and important", "There is a 95% chance the hypothesis is true", "The result would be unlikely if there were no real effect", "The study has been replicated"],
      answer: 2,
      explain: "Significance is about how surprising the data would be with no effect. For size, look at the effect size.",
    },
  ],
  cards: [
    { id: "rm-01", front: "Theory vs. hypothesis?", back: "A theory is a broad explanation. A hypothesis is a specific, testable prediction derived from it." },
    { id: "rm-02", front: "What is an operational definition?", back: "A precise description of how a variable is measured, e.g. memory = words recalled out of 30." },
    { id: "rm-03", front: "Main strength and weakness of a case study?", back: "Strength: rich detail, can reveal new possibilities. Weakness: one person may be unusual, so results may not generalize." },
    { id: "rm-04", front: "What makes a sample random?", back: "Every member of the population has an equal chance of being chosen." },
    { id: "rm-05", front: "Why doesn't correlation prove causation? (2 reasons)", back: "1) A third variable may cause both. 2) The direction may be reversed (B causes A)." },
    { id: "rm-06", front: "What does the correlation coefficient r tell you?", back: "Direction (+/−) and strength (distance from 0) of a relationship, from −1 to +1." },
    { id: "rm-07", front: "Independent vs. dependent variable?", back: "IV: what the experimenter changes. DV: what is measured." },
    { id: "rm-08", front: "Random sampling vs. random assignment?", back: "Sampling: who's in the study (lets you generalize). Assignment: which group they go in (lets you conclude cause and effect)." },
    { id: "rm-09", front: "What is a double-blind procedure, and why use it?", back: "Neither participants nor the researchers testing them know who got the treatment. It controls for placebo effects and expectations." },
    { id: "rm-10", front: "What does p < .05 mean, and not mean?", back: "The result would be unlikely if there were no real effect. It does NOT mean the effect is large, or that there's a 95% chance it's true." },
    { id: "rm-11", front: "What did the Open Science Collaboration (2015) find?", back: "Only ~36% of 100 psychology studies replicated with significant results; effects were about half as big." },
    { id: "rm-12", front: "Three causes of the replication crisis?", back: "Small samples, p-hacking, publication bias." },
    { id: "rm-13", front: "Name three famous findings that failed to replicate.", back: "Elderly-word priming (Bargh, 1996), power posing hormone effects (Carney et al., 2010), ego depletion (Baumeister et al., 1998)." },
    { id: "rm-14", front: "What does WEIRD stand for?", back: "Western, Educated, Industrialized, Rich, Democratic (Henrich, Heine & Norenzayan, 2010)." },
    { id: "rm-15", front: "Milgram (1963): main result and main criticisms?", back: "65% obeyed to 450 V. Criticisms: some doubted it was real, the experimenter went off-script, distress. Partly replicated by Burger (2009)." },
    { id: "rm-16", front: "Why is the Stanford Prison Experiment criticized?", back: "Guards were coached to be tough, and it wasn't a controlled experiment (Le Texier, 2019). The BBC Prison Study didn't reproduce it." },
    { id: "rm-17", front: "Four basic ethics rules for human research?", back: "Informed consent (and freedom to quit), protection from harm, confidentiality, debriefing." },
  ],
});
