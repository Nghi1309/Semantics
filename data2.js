/* content */
(function(){
var W=window.W,tb=window.tb,ex=window.ex,P=window.P,Q=window.Q,TF=window.TF;
var tt=function(rows){return tb(['p','','q'],rows,'plain');};

/* ---------------- WEEK 4 ---------------- */
W.push({id:4,short:"Sentence relations",title:"Sentence Relations and Truth",date:"30/09/2026",status:"Done",
ta:"Learn <b>entailment</b>, <b>presupposition</b> and the <b>4 rules of inference</b>. Mid-term practice is this week.",
notes:
'<h3>What a semantic theory must explain</h3><p>A native speaker knows that:</p>' +
tb(['Relation','Example','Meaning'],[
 ['Synonymy','My brother is a bachelor / My brother has never married','A has the same meaning as B'],
 ['Entailment','The anarchist assassinated the emperor / The emperor is dead','If A then automatically B'],
 ['Contradiction','My brother Sebastian has just come from Rome / …has never been to Rome','A is inconsistent with B'],
 ['Presupposition','The Mayor of Manchester is a woman / There is a Mayor of Manchester; I regret eating your sandwich / I ate your sandwich','B is part of the assumed background against which A is said'],
 ['Tautology','Ireland is Ireland; Rich people are rich','Automatically true by its own meaning, but informationally empty'],
 ['Contradiction (self)','He\'s a murderer but he\'s never killed anyone; Now is not now','Inconsistent with itself: asserts and denies the same thing']]) +
'<h3>Logic and truth</h3>' +
tb(['Necessary / a priori / ANALYTIC truth','Empirical / a posteriori / SYNTHETIC truth'],[
 ['Depends on <b>linguistic structure</b>','Depends on a correlation to <b>states of affairs in reality</b>'],
 ['My father is my father ⇒ analytic. Either he\'s still alive or he\'s dead ⇒ analytic. She was assassinated last week but fortunately she\'s still alive ⇒ contradiction.','My father is a sailor ⇒ check reality ⇒ synthetic. Ms. Nga is beautiful ⇒ synthetic.']]) +
'<h3>Logic and meaning: connectives</h3><p>Logic deals with <b>meanings in a language system</b>, most centrally with <b>propositions</b>; "logic/logical" do <b>not</b> apply directly to <b>utterances</b>. Connectives join simple propositions into complex ones.</p>' +
tb(['Connective','English','Example','True when…'],[
 ['Negation ¬p','not','Your car has not been stolen','p is false'],
 ['Conjunction p ∧ q','and','The house is on fire and the fire brigade are on the way','both true'],
 ['Inclusive disjunction p ∨ q','or','I\'ll see you today or tomorrow','at least one true'],
 ['Exclusive disjunction p ∨e q (xOR)','or (only one)','You will pay the fine or you will go to jail','exactly one true'],
 ['Material implication p → q','if… then…','If it rains, then I\'ll go to the movies','false only when p true and q false'],
 ['Biconditional p ≡ q','if and only if','We\'ll leave if and only if we\'re forced to','p and q have the same value']]) +
tb(['p','q','¬p','p∧q','p∨q','p∨e q','p→q','p≡q'],[['T','T','F','T','T','F','T','T'],['T','F','F','F','T','T','F','F'],['F','T','T','F','T','T','T','F'],['F','F','T','F','F','F','T','T']],'plain tt') +
'<h3>Rules of inference <span class="must">Must know</span></h3><p>A rule of inference says that a situation where the premise(s) are true is also a situation where the conclusion is true.</p>' +
tb(['Rule','Form','Example'],[
 ['Modus ponens (if…then)','p → q; p; ∴ q','If Arnd left work early, then he was in the pub. Arnd left work early. ∴ Arnd is in the pub.'],
 ['Modus tollens (if…then)','p → q; ¬q; ∴ ¬p','If Arnd has arrived, he is in the pub. Arnd is not in the pub. ∴ Arnd has not arrived.'],
 ['Hypothetical syllogism (chain argument, transitivity of implication)','p → q; q → r; ∴ p → r','If Arnd is in the pub, he is drinking beer. If he is drinking beer, he is drinking Guinness. ∴ If Arnd is in the pub, he is drinking Guinness.'],
 ['Disjunctive syllogism (or-elimination)','p ∨ q; ¬p; ∴ q','Arnd is in the public bar or the lounge. He isn\'t in the public bar. ∴ He is in the lounge.']]) +
ex('<i>Invalid:</i> "If Tipper bought the record, she wanted to hear it. She wanted to hear it, so she bought it." = <b>affirming the consequent</b>. Same for "David plays an instrument, so he is a musician".') +
'<h3>Sense relations between sentences</h3><p>Although we talk about sentences, we are really talking about <b>propositions</b>.</p>' +
'<p><b>ENTAILMENT</b>: p entails q when the <b>truth of p guarantees the truth of q</b>, and the <b>falsity of q guarantees the falsity of p</b>. If p is false, q can be either.</p>' +
ex('<b>Step 1</b>: if p (The anarchist assassinated the emperor) is true, is q (The emperor died) automatically true? Yes. <b>Step 2</b>: if q is false, is p false? Yes. <b>Step 3</b>: so p entails q.') +
tt([['T','→','T'],['F','→','T or F'],['F','←','F'],['T or F','←','T']]) +
'<p>Sources: <b>lexical</b> (assassinate → die: one-way entailment; dog → animal: hyponymy) or <b>syntactic</b> (The Etruscans built this tomb / This tomb was built by Etruscans: two-way entailment).</p>' +
'<p><b>PARAPHRASE / SYNONYMY</b>: sentences with the same set of entailments; they mutually entail each other. Syntactic source (active/passive) or lexical source (Alice owns this book / This book belongs to Alice).</p>' + tt([['T','→','T'],['F','→','F'],['T','←','T'],['F','←','F']]) +
'<p><b>CONTRADICTION</b>: impossible for both propositions to be true at the same time in the same circumstances. Created by adding negative words or antonyms (binary, converses, taxonomic sisters). Mr Jones stole my car / did not steal my car (syntactic); The beetle is alive / dead (lexical).</p>' + tt([['T','→','F'],['F','→','T'],['T','←','F'],['F','←','T']]) +
'<p><b>PRESUPPOSITION</b>: assuming something beforehand. "Her husband is a fool" presupposes "She has a husband"; "I don\'t regret leaving London" presupposes "I left London".</p>' +
tb(['Semantic approach','Pragmatic approach'],[['Sentences = external objects','Sentences = utterances of individuals in a communication act'],['From the speaker\'s viewpoint','From the listener\'s viewpoint']]) +
'<p>Truth behaviour: p = John\'s brother has just got back from Texas; q = John has a brother. Negating p doesn\'t affect q.</p>' + tt([['T','→','T'],['F','→','T'],['T or F','←','T']]) +
tb(['Presupposition','Entailment'],[['The mayor of Liverpool is in town (p) → There is a mayor of Liverpool (q).<br>Negate: The mayor of Liverpool isn\'t in town → <b>q still true</b>.','I saw my father today (p) → I saw someone today (q).<br>Negate: I didn\'t see my father today → <b>q may be true or false</b>.']]) +
'<p><b>Presupposition failure</b>: "The king of France is bald" presupposes France has a king. If it doesn\'t, a hearer replies "what king?"</p>' +
'<p><b>Presupposition triggers</b> (test: what stays true under negation?)</p>' +
tb(['Trigger','Example → presupposition'],[
 ['Names','Ronald is (not) rich → Ronald exists'],
 ['Cleft','It was (not) his behavior with frogs that disgusted me → he has some behavior with frogs'],
 ['Pseudo-cleft','What disgusted me was (not) his behavior with frogs → same'],
 ['Time adverbial clauses & comparative clauses','I was (not) riding a motorbike before you walked → you (learned to) walk'],
 ['Lexical triggers: regret, realize, blame, start, begin, stop','Sean (didn\'t) realize that Miranda was rich → Miranda was rich']]),
practice:[
 P('Analytic (A), synthetic (S) or contradiction (C)? (1) That girl is her own mother\'s mother (2) The boy is his own father\'s son (3) Alice is Ken\'s sister (4) Some typewriters are dusty (5) If it breaks, it breaks (6) John killed Bill who remained alive for many years after','(1) C (2) A (3) S (4) S (5) A (6) C'),
 P('Valid by a rule of inference? 1. If Tipper bought the record, she wanted to hear it. She wanted to hear it, so she bought it. 2. Either Bill signed the bill or Hillary wrote the law. Hillary didn\'t write the law, so Bill signed the bill. 3. If I went to Hanoi, I went to Vietnam. I didn\'t go to Vietnam, so I didn\'t go to Hanoi. 4. If it rains, we won\'t go camping. If we don\'t go camping, we don\'t need the tent. So if it rains, we don\'t need the tent.','1. INVALID: affirming the consequent. 2. VALID: disjunctive syllogism. 3. VALID: modus tollens. 4. VALID: hypothetical syllogism.'),
 P('Paraphrases (same set of entailments)? (1) No one has led a perfect life / Someone has led a perfect life (2) We\'ve just bought a dog / We\'ve just bought something (3) The house was concealed by the trees / The house was hidden by the trees (4) I ran to the house / I went to the house (5) It is hard to lasso elephants / Elephants are hard to lasso','(1) No: contradiction (2) No: one-way entailment only (3) Yes: conceal = hide (4) No: ran entails went, not vice versa (5) Yes: syntactic paraphrase.'),
 P('Give one obvious presupposition: (a) Your clock isn\'t working. (b) Where did he find the money? (c) We regret buying that car. (d) The king of France is bald.','(a) You have a clock. (b) He found the money. (c) We bought that car. (d) France has a king.'),
 P('Relation? (1) Sarah is a spinster / Sarah has never been married (2) The glass fell off the table / The glass broke (3) Tom owns a car / Tom owns a vehicle (4) Emily passed the exam / Emily failed the exam (5) Peter\'s brother is tall / Peter has a brother','(1) synonymy (2) entailment (3) entailment (hyponymy) (4) contradiction (5) presupposition. Note on (2): strictly, a glass can fall without breaking, so many teachers would say no entailment here; follow the reasoning the test expects.'),
 P('Entail or presuppose? (Quiz 1) 1. A car is parked in front of my house / I have a house. 2. I didn\'t know that she was telling lies / She was not telling the truth. 3. A car is parked in front of my house / A vehicle is parked in front of my house. 4. The mayor is not in town today / The mayor is out of town today. 5. She is staring at me / She is looking at me.','Use the negation test. 1. Presupposition ("my house" survives negation). 2. Presupposition (factive "know"; survives negation; here (a) is already negated). 3. Entailment (car → vehicle; doesn\'t survive negation). 4. Entailment (in fact paraphrase/mutual entailment). 5. Entailment (staring is a kind of looking). [Suggested answers]'),
 P('Analytic, synthetic or contradiction? a. A square has four sides. b. The train will arrive at 10 p.m. c. John is taller than himself. d. All bachelors are unmarried men. e. The sun rises in the west.','A, S, C, A, and e = C. Note: "The sun rises in the west" is false as a matter of fact, so by the textbook definition it is a false synthetic sentence, not a contradiction. Be ready to explain either way.')],
cards:[["Synonymy (sentences)","Same meaning; mutual entailment; same set of entailments."],["Entailment","p true → q true; q false → p false; p false → q unknown."],["Contradiction","Both can't be true at the same time: p T → q F, p F → q T."],["Presupposition","Background assumption; survives negation: p T or F → q T."],["Tautology","Necessarily true by its own meaning but uninformative: Rich people are rich."],["Analytic truth","Necessary / a priori: depends on linguistic structure."],["Synthetic truth","Empirical / a posteriori: depends on states of affairs in reality."],["Modus ponens","p→q, p ∴ q"],["Modus tollens","p→q, ¬q ∴ ¬p"],["Hypothetical syllogism","p→q, q→r ∴ p→r (chain argument)"],["Disjunctive syllogism","p∨q, ¬p ∴ q (or-elimination)"],["Affirming the consequent","p→q, q ∴ p — INVALID"],["Exclusive or","p ∨e q: exactly one true (pay the fine or go to jail)."],["Presupposition triggers","Names, cleft, pseudo-cleft, time/comparative clauses, regret/realize/blame/start/begin/stop."]],
quiz:[
 TF('Synonymous sentences always mutually entail each other.',true,'They share the same meaning.'),
 TF('If one sentence entails another, both must be true or false at the same time.',false,'If p is false, q may still be true.'),
 TF('Contradictory sentences cannot both be true in the same circumstances.',true,'Definition of contradiction.'),
 TF('Presuppositions remain constant under the negation of a sentence.',true,'That is the key test.'),
 TF('Analytic truths are determined by checking the world outside of language.',false,'That describes synthetic truth.'),
 TF('Modus ponens states: p entails q; if p is false, then q is false.',false,'Modus ponens: p → q, p ∴ q. Inferring ¬q from ¬p is invalid (Quiz 1).'),
 Q('Match: "Background assumption taken for granted"',['Entailment','Presupposition','Tautology','Synonymy'],1,'Presupposition.'),
 Q('Match: "A sentence that is necessarily true but uninformative"',['Analytic truth','Tautology','Synthetic truth','Entailment'],1,'Tautology (e.g. Ireland is Ireland).'),
 Q('Match: "Logical connective that reverses truth value"',['Conjunction','Disjunction','Negation','Implication'],2,'Negation.'),
 Q('"Sarah is a spinster" / "Sarah has never been married":',['Synonymy','Contradiction','Presupposition','Entailment only'],0,'synonymy.'),
 Q('"Tom owns a car" / "Tom owns a vehicle":',['Synonymy','Entailment','Presupposition','Contradiction'],1,'Hyponymy gives one-way entailment.'),
 Q('"Emily passed the exam" / "Emily failed the exam":',['Entailment','Contradiction','Presupposition','Synonymy'],1,'Complementary antonyms.'),
 Q('"Peter\'s brother is tall" / "Peter has a brother":',['Entailment','Presupposition','Contradiction','Synonymy'],1,'Survives negation.'),
 Q('"John stopped smoking" / "John used to smoke":',['Entailment','Presupposition','Synonymy','Contradiction'],1,'Change-of-state trigger (Quiz 1).'),
 Q('"Mary is an only child" / "Mary has no siblings":',['Synonymy','Presupposition','Contradiction','Entailment only'],0,'Mutual entailment (Quiz 1).'),
 Q('"A square has four sides" is:',['Synthetic','Analytic','Contradiction','Presupposition'],1,'True by definition.'),
 Q('"John is taller than himself" is:',['Analytic','Synthetic','Contradiction','Tautology'],2,'Impossible by meaning.'),
 Q('"The train will arrive at 10 p.m." is:',['Analytic','Synthetic','Contradiction','Tautology'],1,'Check reality.'),
 Q('If Anna studies, she will pass. Anna studies. So she will pass.',['Modus ponens','Modus tollens','Hypothetical syllogism','Invalid'],0,'p→q, p ∴ q.'),
 Q('If Mark is a teacher, he works at a school. He doesn\'t work at a school. So he is not a teacher.',['Modus ponens','Modus tollens','Disjunctive syllogism','Invalid'],1,'p→q, ¬q ∴ ¬p.'),
 Q('Either the book is on the desk or on the shelf. It\'s not on the desk. So it\'s on the shelf.',['Modus tollens','Disjunctive syllogism','Hypothetical syllogism','Invalid'],1,'p∨q, ¬p ∴ q.'),
 Q('If Lisa goes to Paris, she visits the Louvre. If she visits the Louvre, she sees the Mona Lisa. So if she goes to Paris, she sees the Mona Lisa.',['Hypothetical syllogism','Modus ponens','Disjunctive syllogism','Invalid'],0,'Chain argument.'),
 Q('If David is a musician, he plays an instrument. David plays an instrument. So he is a musician.',['Modus ponens','Modus tollens','Valid','Invalid: affirming the consequent'],3,'He could be a hobbyist.'),
 Q('"The Etruscans built this tomb" / "This tomb was built by Etruscans": the source of the relation is:',['Lexical','Syntactic','Pragmatic','Presupposition'],1,'Active/passive paraphrase.'),
 Q('"I bought a dog" / "I bought an animal": the source is:',['Syntactic','Lexical (hyponymy)','Presupposition','Contradiction'],1,'See the notes.'),
 Q('"You will pay the fine or you will go to jail" uses:',['Inclusive or','Exclusive or','Conjunction','Biconditional'],1,'Only one possibility.'),
 Q('"It was his behavior with frogs that disgusted me" triggers presupposition by:',['A name','A cleft structure','A factive verb','A comparative'],1,'Cleft.'),
 Q('"Sean realized that Miranda was rich" presupposes:',['Sean is rich','Miranda was rich','Sean knew Miranda','Nothing'],1,'Lexical trigger "realize".'),
 Q('In the presupposition truth table, if p is FALSE then q is:',['False','True','Unknown','Neither'],1,'p F → q T.')]});

/* ---------------- WEEK 5 ---------------- */
W.push({id:5,short:"Situations",title:"Sentence Semantics 1: Situations",date:"07/10/2026",status:"Done",
ta:"Learn all <b>situation types</b> and <b>modality</b>.",
notes:
'<p>Words → situation types (stative and dynamic); tense → situation.</p>' +
'<h3>States <span class="must">Must know</span></h3>' +
'<p><i>Robert <b>loves</b> pizza. Mary <b>knows</b> the way to San José.</i> ⇒ <b>static</b> (trạng thái tĩnh): never goes with the progressive, usually simple tense. <i>Robert <b>grew</b> very quickly. Mary <b>is driving</b> to San José.</i> ⇒ <b>dynamic</b>.</p>' +
'<p>Adjectives and stative verbs are inherently static: <i>The pears are ripe; The theater is full; The file is on the computer; Ann has red hair; You know the answer; The amendment remains in force.</i> No internal phases or changes, even in the past.</p>' +
tb(['Stage-level state','Individual-level state'],[['Temporal stages of an individual, tied to specific intervals: <i>Mary is tired</i> (now, not always)','Properties that simply hold of individuals: <i>Mary is intelligent</i>']]) +
ex('Only dynamic verbs work in the progressive (<i>I am learning Swahili</i> / *<i>I am knowing Swahili</i>) and in imperatives (<i>Learn Swahili!</i> / *<i>Know Swahili!</i>).') +
'<h3>Dynamic situations</h3>' +
tb(['Durative','Punctual'],[['Lasts for a period of time: <i>John slept.</i>','Instantaneous: <i>John coughed.</i>']]) +
tb(['Telic (BOUNDED)','Atelic (UNBOUNDED)'],[['Process with a natural completion. <i>Harry was building a raft</i>: if interrupted, it is not yet "built a raft"; it only ends when the raft is built.','Process that can continue indefinitely. <i>Harry was gazing at the sea</i>: interrupted → he still "gazed at the sea".']]) +
'<p>Some verbs are telic or atelic depending on what goes with them: <i>He\'s running</i> (atelic) vs <i>He\'s running in the competition / running a mile</i> (telic). Also <i>eat, swim</i>.</p>' +
'<p><b>Complicated cases</b>: some verbs are more strongly stative (<i>The answer remains the same</i> / *<i>is remaining</i>, but <i>Remain at your post!</i>). Some verbs have stative and dynamic senses: <i>I have a car</i> / *<i>I am having a car</i> / <i>I am having second thoughts</i>; <i>She has a sister</i> / <i>She is having a baby</i>.</p>' +
'<h3>Vendler (1967) + Smith (1991) system</h3>' +
tb(['Situation','Static','Durative','Telic','Examples'],[
 ['States','+','+','(n/a)','desire, want, love, hate, know, believe — <i>She hated ice cream.</i>'],
 ['Activities (unbounded processes)','−','+','−','run, walk, swim, push a cart, drive a car — <i>She watched the birds.</i>'],
 ['Accomplishments (bounded processes)','−','+','+','run a mile, draw a circle, walk to school, paint a picture, grow up, recover from illness — <i>She learned Japanese.</i>'],
 ['Semelfactives','−','−','−','knock, cough, flash — <i>The gate banged.</i> (instantaneous, atelic)'],
 ['Achievements (point events)','−','−','+','recognize, find, stop, start, reach the top, win the race, spot someone — <i>The ceasefire began at noon.</i> (instantaneous change of state with a new outcome state)']]) +
'<h3>Tests for situation types</h3>' +
tb(['Test','Works for','Example'],[
 ['Progressive (negative test)','rules out statives','*I am knowing Swahili'],
 ['Imperative (negative test)','rules out statives','*Know Swahili!'],
 ['Simple present','statives = current time; dynamic = habitual','Isabel knows Cannes (now) / Isabel visits Cannes (habitual)'],
 ['"What happened was…"','dynamic only','What happened was that Alice left / *…was intelligent'],
 ['in + period','telic (accomplishment/achievement)','They reached the school in half an hour / *played cards in half an hour'],
 ['for + period','atelic (activity)','They played cards for half an hour / *reached the school for half an hour'],
 ['finish + -ing','accomplishments only','Joan finished fixing the car / *finished fixing cars / *finished recognizing her boss'],
 ['almost','activity: didn\'t start; achievement: didn\'t happen','John almost played / John almost noticed the mistake']]) +
'<h3>Tense</h3><p>Marked by temporal adverbs (<i>Yesterday/Tomorrow they cut the grass</i>) or on the verb by endings and auxiliaries (<i>spoke, will speak, is speaking</i>). <b>Complex tenses</b>: the speaker locates an event in the past/future and uses it as the reference point (<i>By 1939 my father had seen several arrests</i>).</p>' +
'<p><b>Reichenbach (1947)</b>: <b>S</b> = speech point (time of utterance), <b>R</b> = reference point (speaker\'s vantage point), <b>E</b> = event point.</p>' +
tb(['Tense','Formula','Example'],[['Simple past','R = E < S','I saw Helen.'],['Present perfect','E < S = R','I have seen Helen.'],['Past perfect','E < R < S','I had seen Helen.'],['Simple present','S = R = E','I see Helen.'],['Simple future','S < R = E','I will see Helen.'],['Proximate future','S = R < E','I\'m going to see Helen.'],['Future perfect','S < E < R','I will have seen Helen.']]) +
'<h3>Aspect</h3><p>Aspect concerns not the location of an event in time but its <b>temporal distribution or contour</b> (Hockett 1958). <i>Ralph was building a fire escape</i> (no info on completion) vs <i>Ralph built a fire escape</i> (completed).</p><ul>' +
'<li><b>Progressive</b>: dynamic situations with no implication of completion (I am/was/will be listening); background for another event (<i>She was hiding the money when the doorbell rang</i>); plans in the near future (<i>I\'m catching the midnight train</i>).</li>' +
'<li><b>Simple</b>: neutral with respect to aspect; ordinary present with statives (<i>He knows the answer</i>).</li>' +
'<li><b>Perfect</b>: relevance of past events to the "present"; a "just now/just then" sense (<i>Don\'t run. The train has left.</i>).</li>' +
'<li>Narratives may use unusual tenses/aspects to add freshness (le Carré, <i>The Night Manager</i>). Aspect and situation type interact.</li></ul>' +
'<h3>Modality <span class="must">Must know</span></h3><p>Modality lets us <b>compare the real world with hypothetical versions of it</b>; that\'s why modals appear in conditionals (possibility, necessity, hypothetical situations).</p>' +
tb(['Type','What it does','Examples'],[
 ['<b>Epistemic</b>','Signals the <b>degree</b> of the speaker\'s knowledge and commitment to the <b>truth</b> of a proposition; sets up a hypothetical and matches a <b>prediction</b> with the real world','It might/must be raining in Belfast. This could be our bus (possibility). They would be happy to meet you (probability). You must be the bride\'s father (certainty). The bus should be here soon (expectation). It might freeze (possibility). He will be home by now (confidence).'],
 ['<b>Deontic</b>','The speaker\'s attitude to <b>social factors</b> of <b>obligation, responsibility and permission</b> (law, morality, power, authority); matches an ideal moral/legal situation with behaviour','Obligation: You must / should / need to / ought to take these books back. Permission: You can / could / might leave them there.'],
 ['<b>Abilitive</b>','Possibility based on the subject\'s <b>abilities</b>','Alexander can play cricket. This bridge can be built.'],
 ['<b>Teleological</b>','Possibility/necessity relative to the subject\'s <b>goal</b>','In order to get the job, he has to improve his Irish. (Forced by rules → deontic; for your own purpose → teleological.)']]) +
ex('<i>Complicated case:</i> "You could have told me you were coming": possibility of telling (epistemic) used to imply a missed obligation (deontic): "you SHOULD have told me".') +
'<p><b>Mood</b>: modality marked by verb endings. Modality can be expressed by separate words (modal verbs, adjectives/adverbs like sure, probably) or by mood.</p>' +
tb(['Mood','Use','Example'],[['Indicative','states a fact or asks a question','The sky is blue. Why is the sky blue?'],['Imperative','expresses an order','Make your bed!'],['Subjunctive','wish, suggestion, demand, condition contrary to fact','I wish it were true. I demand he be released.']]) +
'<h3>Evidentiality</h3><p>Lets a speaker communicate her attitude to the <b>source of her information</b>: <i>I saw that she was rich; I read that…; She was rich, so they say; I\'m told…; Apparently/Allegedly she was rich; She was rich, it seems.</i> English uses a separate clause or parenthetic adverbials; some languages mark it grammatically with particles or verb forms.</p>' +
'<h3>Negation</h3><p>Related to modality (it communicates a stance toward a proposition) and interacts with morphology, syntax and lexical categories.</p>' +
tb(['Type','How','Example'],[
 ['Clausal negation','negative words (no, nobody, nothing, never, rarely; Vietnamese không) or a negative morpheme (French ne…pas)','Nobody answered the phone.'],
 ['Constituent negation','a negative affix or word on part of the clause','John is <b>un</b>well. Mary bought a house <b>not far from the center</b>.'],
 ['Metalinguistic negation','objecting to/correcting a previous utterance (form, pronunciation, grammar, style, implications)','They don\'t have kids, they have children. I don\'t like green tea, I love it.'],
 ['Polarity','Negative polarity items occur only in negative contexts','any, ever, yet']]),
practice:[
 P('Bounded or unbounded? Change it by altering the complement: ate oranges, ripen, swim, direct movies, rig an election, walk to the station, put out fires','ate oranges — bounded (alt: was eating oranges); ripen — unbounded (alt: ripen the apples); swim — unbounded (alt: swim across the lake); direct movies — bounded (alt: direct movies for a living); rig an election — bounded (alt: rig elections); walk to the station — bounded (alt: walk around the park); put out fires — bounded (alt: put out fires for a living).'),
 P('Write sentences for S=R=E, S<R=E, R<E<S (sic), S<E<R.','S=R=E: I am eating breakfast right now. S<R=E: I will finish the report tomorrow. Past perfect E<R<S: I had already left when you called. S<E<R: I will have graduated by next year.'),
 P('Tense/aspect: a. They founded a school of medicine. b. A guy was telling them a joke. c. Who decides? d. They have eaten a lot of peanuts. e. She will bring the money. f. You\'re treating me like a child. g. They will have reached the warehouse by now. h. I\'m sitting here.','a. simple past b. past progressive c. simple present d. present perfect e. simple future f. present progressive g. future perfect h. present progressive.'),
 P('Situation type: Maria knows French; John ran a mile; The baby coughed; They painted the house; Lisa recognized her old friend','State; accomplishment; semelfactive; accomplishment; achievement.'),
 P('Tense/aspect + modality: 1. She is reading a novel right now. 2. They will have finished the project by Friday. 3. You must wear a helmet while riding. 4. He might be waiting at the station. 5. Sarah can solve complex math problems.','1. present progressive; none. 2. future perfect; epistemic. 3. present simple; deontic (obligation). 4. progressive; epistemic (possibility). 5. present simple; abilitive.'),
 P('Type of negation: 1. Nobody answered the phone. 2. Mary bought a house not far from the city center. 3. They don\'t have kids, they have children. 4. I don\'t like green tea, I love it. 5. Jane didn\'t read the book carefully, she skimmed it.','1. clausal 2. constituent 3. metalinguistic 4. metalinguistic 5. metalinguistic.')],
cards:[["Static vs dynamic","No change/phases (know) vs happening/changing (run)."],["Stage-level state","Tied to an interval: Mary is tired."],["Individual-level state","Property of the individual: Mary is intelligent."],["Durative vs punctual","Lasts (slept) vs instantaneous (coughed)."],["Telic (bounded)","Has a natural completion: build a raft."],["Atelic (unbounded)","Can go on indefinitely: gaze at the sea."],["State","+static +durative: know, love."],["Activity","−static +durative −telic: run, swim."],["Accomplishment","−static +durative +telic: run a mile, paint a picture."],["Achievement","−static −durative +telic: recognize, reach the top."],["Semelfactive","−static −durative −telic: knock, cough."],["in vs for","in an hour → telic; for an hour → atelic."],["Reichenbach S, R, E","Speech point, reference point, event point."],["Past perfect","E < R < S"],["Present perfect","E < S = R"],["Future perfect","S < E < R"],["Aspect","Temporal distribution/contour of an event (Hockett)."],["Epistemic modality","Degree of speaker's commitment to the truth of p."],["Deontic modality","Obligation, responsibility, permission (social factors)."],["Abilitive modality","Possibility based on the subject's abilities."],["Teleological modality","Possibility/necessity relative to the subject's goal."],["Mood","Modality marked by verb endings: indicative, imperative, subjunctive."],["Evidentiality","Speaker's attitude to the source of information."],["Metalinguistic negation","Objecting to/correcting a previous utterance."],["NPIs","any, ever, yet — only in negative contexts."]],
quiz:[
 TF('Stative verbs can normally appear in the progressive aspect.',false,'*I am knowing French.'),
 TF('An accomplishment is both durative and telic.',true,'build a house.'),
 TF('Epistemic modality refers to obligation and permission.',false,'That is deontic.'),
 TF('In English, evidentiality is often expressed through adverbs like apparently or allegedly.',true,'English marks it indirectly.'),
 TF('Thematic roles describe participant functions such as Agent, Theme and Experiencer.',true,'Yes (W5 quiz).'),
 Q('Match: "Instantaneous change of state leading to a new situation"',['Semelfactive','Achievement','Activity','State'],1,'Achievement.'),
 Q('Match: "Instantaneous but atelic event (cough, knock)"',['Achievement','Semelfactive','Accomplishment','Activity'],1,'Semelfactive.'),
 Q('Match: "Durative but atelic"',['Activity','Accomplishment','State','Achievement'],0,'Activity.'),
 Q('Match: "Bounded durative process with a natural completion point"',['Achievement','Accomplishment','Activity','Semelfactive'],1,'Accomplishment.'),
 Q('Match: "Negates the truth of an entire clause"',['Constituent negation','Clausal negation','Metalinguistic negation','Polarity'],1,'Clausal.'),
 Q('"Maria knows French."',['State','Activity','Achievement','Semelfactive'],0,'Static.'),
 Q('"John ran a mile."',['Activity','Accomplishment','Achievement','State'],1,'Durative + endpoint.'),
 Q('"The baby coughed." (once)',['Achievement','Semelfactive','Activity','State'],1,'Single instantaneous event.'),
 Q('"Lisa recognized her old friend."',['Accomplishment','Achievement','Activity','Semelfactive'],1,'Instantaneous change of state.'),
 Q('"She watched the birds."',['State','Activity','Accomplishment','Achievement'],1,'Durative, atelic.'),
 Q('"The ceasefire began at noon yesterday."',['Achievement','Semelfactive','Accomplishment','State'],0,'Point event, telic.'),
 Q('Which goes with an activity?',['in half an hour','for half an hour','finish + -ing','What happened was… is impossible'],1,'They played cards for half an hour.'),
 Q('"Joan finished fixing the car" works because "fix the car" is a(n):',['Activity','Achievement','Accomplishment','State'],2,'finish + -ing only works with accomplishments.'),
 Q('Mary is tired (today) is a ___ state.',['Individual-level','Stage-level','Dynamic','Telic'],1,'Tied to a specific interval.'),
 Q('"I had seen Helen" in Reichenbach\'s system:',['R = E < S','E < R < S','E < S = R','S < E < R'],1,'Past perfect.'),
 Q('"I have seen Helen":',['E < S = R','R = E < S','S = R = E','S < R = E'],0,'Present perfect.'),
 Q('"I\'m going to see Helen":',['S < R = E','S = R < E','S < E < R','E < R < S'],1,'Proximate future.'),
 Q('"You must pay for that doughnut."',['Epistemic','Deontic','Abilitive','Teleological'],1,'Obligation.'),
 Q('"You must be the bride\'s father."',['Epistemic (certainty)','Deontic','Abilitive','Evidential'],0,'Inference about truth.'),
 Q('"Alexander can play cricket."',['Deontic','Epistemic','Abilitive','Teleological'],2,'Ability.'),
 Q('"In order to get the job, he has to improve his Irish."',['Deontic','Teleological','Epistemic','Abilitive'],1,'Relative to the subject\'s goal.'),
 Q('"I demand he be released" is in the ___ mood.',['Indicative','Imperative','Subjunctive','Evidential'],2,'Demand → subjunctive.'),
 Q('"Mary bought a house not far from the city center."',['Clausal','Constituent','Metalinguistic','NPI'],1,'Negation on one constituent.'),
 Q('"They don\'t have kids, they have children."',['Clausal','Constituent','Metalinguistic','Evidential'],2,'Correcting word choice.'),
 Q('Which is a negative polarity item?',['some','already','yet','too'],2,'any, ever, yet.'),
 Q('"Ralph was building a fire escape" tells us:',['It was completed','Nothing about completion','It never started','It is habitual'],1,'Progressive: no implication of completion.')]});

/* ---------------- WEEK 6 ---------------- */
W.push({id:6,short:"Participants",title:"Sentence Semantics 2: Participants",date:"14/10 & 28/10/2026",status:"Done",
ta:"Learn all <b>thematic roles</b>.",
notes:
'<h3>Thematic roles <span class="must">Must know</span></h3><p>The speaker chooses among verbs and grammatical relations (<i>The teacher gives/lends the student a marker; The student was given / gets / receives the marker…</i>). How the speaker perceives an entity affects these choices. Participants are involved in the action or <b>state of affairs</b>.</p>' +
tb(['Role','Definition','Examples'],[
 ['AGENT','The initiator of some action, capable of acting with <b>volition</b> (tự nguyện làm)','<b>David</b> cooked the rashers. <b>I</b> kick the ball.'],
 ['PATIENT','The entity undergoing the effect of some action, often a <b>change in state</b>','Enda cut <b>the bushes</b>. The sun melted <b>the ice</b>.'],
 ['THEME','The entity <b>moved</b> by an action, or whose <b>location is described</b> (change of location, not state)','The teacher gives the student <b>the marker</b>. Roberto passed <b>the ball</b> wide. <b>The book</b> is in the library.'],
 ['EXPERIENCER','Aware of the action or state but <b>not in control</b> of it (not on purpose)','<b>Kevin</b> felt ill. <b>Mary</b> saw the smoke. <b>Lorcan</b> heard the door shut.'],
 ['BENEFICIARY','The entity for whose benefit the action was performed','Robert filled in the form for <b>his grandmother</b>. They baked <b>me</b> a cake. Dad bought the ball for <b>me</b>.'],
 ['GOAL','The entity towards which something moves (literally or metaphorically)','My teammate passed the ball to <b>me</b>. Sheila handed her license to <b>the policeman</b>. Pat told the jokes to <b>his friends</b>.'],
 ['SOURCE','The entity from which something moves (literally or metaphorically)','The plane came back from <b>Kinshasa</b>. We got the idea from <b>a French magazine</b>.'],
 ['INSTRUMENT','The means by which an action is performed','She cleaned the wound with <b>an antiseptic wipe</b>. They signed with <b>the same pen</b>.'],
 ['LOCATION','The place in which something is situated or takes place','The monster was hiding <b>under the bed</b>. The band played <b>in a marquee</b>.'],
 ['STIMULUS','The entity causing an effect (usually psychological) in the experiencer','John didn\'t like <b>the cool breeze</b>. <b>The noise</b> frightened the passengers.'],
 ['FORCE','An inanimate entity that causes something (no volition)','<b>The wind</b> flattened the crops. The sea wall was weakened by <b>the waves</b>.']]) +
ex('<b>Orlaith</b> (AGENT) raised <b>the car</b> (THEME) with <b>a jack</b> (INSTRUMENT).') +
'<h3>Tricky points</h3><ul>' +
'<li><b>One-way inclusion</b>: an agent is an actor, but an actor is not always an agent. <i>The car ran over the hedgehog</i>: the car is an actor but not an agent (instrument).</li>' +
'<li><b>Patient vs theme</b>: Radford (1988) treats them as the same. Saeed: PATIENT = acted upon and <b>changed</b> (<i>Fred shattered the rock</i>); THEME = <b>moved</b> in literal or figurative space (<i>Fred threw the rock</i>).</li>' +
'<li><b>One entity, two roles</b>: <i>Mr. Wheeler jumped off the cliff</i> → AGENT and THEME. Hence the theory of <b>tiers</b>: a <b>thematic tier</b> (spatial relations) and an <b>action tier</b> (ACTOR–PATIENT relations).</li></ul>' +
tb(['Sentence','Thematic tier','Action tier'],[['<b>Sue</b> hit <b>Fred</b>','Theme – Goal','Actor – Patient'],['<b>Pete</b> threw <b>the ball</b>','Source – Theme','Actor – Patient'],['<b>Bill</b> entered <b>the room</b>','Theme – Goal','Actor – (none)'],['<b>Bill</b> received <b>a letter</b>','Goal – Theme','(none)']]) +
'<p><b>Action tier roles</b>: actor, agent, experiencer, patient, beneficiary, instrument. <b>Thematic tier roles</b>: theme, goal, source, location.</p>' +
'<h3>Grammatical relations and thematic roles</h3>' +
'<p><i>The jack raised the car</i> (raise needs an actor) vs *<i>The car raised</i>; <i>The car rose</i> (a change of state with no slot for an actor) vs *<i>Orlaith rose the car</i>. The choice of verb matters.</p>' +
'<p>English tendency: <b>S = AGENT, O = PATIENT/THEME, PP = INSTRUMENT</b>. Exceptions: <b>omitted roles</b> (<i>Ursula broke the ice with a pickaxe → The pickaxe broke the ice → The ice broke</i>) and change of voice.</p>' +
ex('<b>Implicational hierarchy</b> for subject: AGENT > RECIPIENT/BENEFICIARY > THEME/PATIENT > INSTRUMENT > LOCATION') +
'<h3>Thematic role grids</h3><ul><li><i>put</i>: &lt;AGENT, THEME, LOCATION&gt; — John put the book on the shelf.</li>' +
'<li>Verbs form classes sharing grids. <b>Transfer</b> (ditransitive) &lt;AGENT, THEME, RECIPIENT&gt;: give, lend, supply, pay, donate, contribute, loan.</li>' +
'<li><b>Receive</b> &lt;RECIPIENT, THEME, SOURCE&gt; (recipient is subject): receive, accept, borrow, buy, purchase, rent, hire.</li>' +
'<li>Exercise grids: reported &lt;AGENT, THEME, BENEFICIARY&gt;; fell &lt;THEME, SOURCE&gt;; received &lt;RECIPIENT, THEME, SOURCE&gt;; noticed &lt;EXPERIENCER, STIMULUS&gt;.</li></ul>' +
'<p><b>Problems</b>: lists of roles vary from author to author; individual roles per verb → theta-roles are difficult to define.</p>' +
'<h3>Causation</h3><p>The <b>causal chain</b>: events analysed as segments of a causal network where individuals act on other individuals <b>asymmetrically</b>. Causation is a selective merging of sub-events: <i>Joan broke the photocopier</i> → the AGENT\'s responsibility.</p>',
practice:[
 P('Identify roles: 1. The climber finally reached the summit of the mountain. 2. He poached catfish, stunning them with a shocking device. 3. It was Bill who smelled the bacon first. 4. The scalpel cut through the muscle.','1. the climber: agent/theme; the summit: goal; the mountain: location. 2. he: agent; catfish: patient; a shocking device: instrument. 3. Bill: experiencer; the bacon: stimulus. 4. the scalpel: instrument (hidden agent); the muscle: patient.'),
 P('Identify roles: 1. John opened the door with a key. 2. The wind knocked over the fence. 3. The student gave the teacher a gift. 4. The dog chased the ball into the yard. 5. Lisa saw a bright light in the distance.','1. agent / patient / instrument. 2. force / patient. 3. agent / beneficiary-goal / theme. 4. agent / theme / goal-location. 5. experiencer / stimulus / location.'),
 P('Make a sentence with each role as SUBJECT: agent, patient, experiencer, instrument, source, goal, theme, beneficiary, stimulus, force.','Tom repaired the computer. The vase broke during the storm. Mia heard the thunder. The hammer broke the glass. The package came from Japan. The ball rolled to the corner (note: "the ball" is really the theme here; the goal is "the corner"). The book lay on the table. They baked a cake for their mother (again, the subject here is really the agent). The scary movie frightened the children. The earthquake destroyed the bridge.'),
 P('All roles + causation type: 1. The gardener cut the hedge with scissors. 2. The sun melted the snow. 3. The wind opened the window. 4. Mary sent a letter to her friend. 5. The teacher made the students clean the room.','1. agent/patient/instrument; direct. 2. force/patient; indirect (natural cause). 3. force/patient; indirect. 4. agent/theme/goal-recipient; direct. 5. causer-agent/causee/theme; direct (agent causes another agent\'s action).'),
 P('Give the thematic tier and action tier for "Sue hit Fred" and "Pete threw the ball".','Sue hit Fred: Theme–Goal / Actor–Patient. Pete threw the ball: Source–Theme / Actor–Patient.')],
cards:[["AGENT","Initiator of an action, with volition."],["PATIENT","Undergoes an effect; change of state."],["THEME","Moved, or location described; no change of state."],["EXPERIENCER","Aware of an action/state, not in control."],["BENEFICIARY","For whose benefit the action is done."],["GOAL","Towards which something moves."],["SOURCE","From which something moves."],["INSTRUMENT","Means by which an action is performed."],["LOCATION","Place where something is or happens."],["STIMULUS","Causes a (psychological) effect in the experiencer."],["FORCE","Inanimate, non-volitional cause: the wind."],["Action tier","actor, agent, experiencer, patient, beneficiary, instrument"],["Thematic tier","theme, goal, source, location"],["Implicational hierarchy","AGENT > RECIPIENT/BENEFICIARY > THEME/PATIENT > INSTRUMENT > LOCATION"],["put grid","<AGENT, THEME, LOCATION>"],["Transfer verbs","<AGENT, THEME, RECIPIENT>: give, lend, pay, donate…"],["Receive verbs","<RECIPIENT, THEME, SOURCE>: receive, borrow, buy, rent…"],["Causal chain","Events as segments of a causal network; individuals act on others asymmetrically."]],
quiz:[
 TF('The Agent role is always human and acts intentionally.',false,'Volitional but not always human (the robot opened the door).'),
 TF('The Theme describes an entity that changes its location or position.',true,'The ball rolled into the room.'),
 TF('An entity can only perform one thematic role in a clause.',false,'Mr. Wheeler jumped off the cliff: agent + theme.'),
 TF('The Source is the entity toward which something moves.',false,'That is the goal.'),
 TF('Force and Instrument are the same because both are non-human causes.',false,'Force acts without volition; an instrument is used by an agent.'),
 TF('An NP that causes a psychological effect in the experiencer fills the agent role.',false,'That is the STIMULUS (Quiz 1).'),
 Q('"John opened the door with a key." — a key',['Agent','Instrument','Theme','Force'],1,'Means.'),
 Q('"The wind knocked over the fence." — the wind',['Agent','Instrument','Force','Stimulus'],2,'Inanimate cause.'),
 Q('"The student gave the teacher a gift." — a gift',['Patient','Theme','Goal','Beneficiary'],1,'Moved.'),
 Q('"Lisa saw a bright light in the distance." — a bright light',['Theme','Stimulus','Patient','Goal'],1,'Causes the perception.'),
 Q('"Lisa saw a bright light." — Lisa',['Agent','Experiencer','Beneficiary','Source'],1,'Aware, not in control.'),
 Q('"It was Bill who smelled the bacon first." — the bacon',['Theme','Stimulus','Patient','Location'],1,'See the notes.'),
 Q('"The sun melted the ice." — the ice',['Theme','Patient','Goal','Experiencer'],1,'Change of state.'),
 Q('"Fred threw the rock." — the rock (Saeed)',['Patient','Theme','Instrument','Goal'],1,'Moved, not changed.'),
 Q('"Fred shattered the rock." — the rock (Saeed)',['Patient','Theme','Source','Force'],0,'Changed.'),
 Q('"We got the idea from a French magazine." — a French magazine',['Goal','Source','Location','Instrument'],1,'Metaphorical source.'),
 Q('"Dad bought the ball for me." — me',['Goal','Beneficiary','Theme','Experiencer'],1,'beneficiary.'),
 Q('"My teammate passed the ball to me." — me',['Beneficiary','Goal','Source','Patient'],1,'goal.'),
 Q('"The noise frightened the passengers." — the noise',['Agent','Force','Stimulus','Instrument'],2,'Psychological effect.'),
 Q('"The scalpel cut through the muscle." — the scalpel',['Agent','Instrument','Force','Theme'],1,'Hidden agent.'),
 Q('"The car ran over the hedgehog." — the car is:',['An agent','An actor but not an agent','A patient','A goal'],1,'One-way inclusion.'),
 Q('Which roles belong to the thematic tier?',['Agent, patient','Theme, goal, source, location','Experiencer, beneficiary','Actor, instrument'],1,'Spatial relations.'),
 Q('Thematic grid of "put":',['<AGENT, THEME, LOCATION>','<AGENT, PATIENT>','<RECIPIENT, THEME, SOURCE>','<EXPERIENCER, STIMULUS>'],0,'John put the book on the shelf.'),
 Q('"receive, borrow, buy, rent" share the grid:',['<AGENT, THEME, RECIPIENT>','<RECIPIENT, THEME, SOURCE>','<THEME, SOURCE>','<AGENT, THEME, LOCATION>'],1,'Recipient is the subject.'),
 Q('Thematic grid of "noticed":',['<AGENT, THEME>','<EXPERIENCER, STIMULUS>','<THEME, LOCATION>','<AGENT, BENEFICIARY>'],1,'See the notes.'),
 Q('Which is highest on the implicational hierarchy for subject?',['Theme','Instrument','Agent','Location'],2,'AGENT > RECIPIENT/BENEFICIARY > THEME/PATIENT > INSTRUMENT > LOCATION.'),
 Q('"The ice broke." The subject is:',['Agent','Instrument','Patient','Force'],2,'Omitted roles: only the patient remains.')]});
})();
