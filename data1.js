/* content */
var W = window.W = [];
function tb(h, rows, cls) {
  return '<div class="scroll"><table class="' + (cls || 'stack') + '"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') +
    '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
function ex(s) { return '<div class="ex">' + s + '</div>'; }
function P(q, a) { return { q: q, a: a }; }
function Q(q, o, a, x) { return { q: q, o: o, a: a, x: x }; }
function TF(s, t, x) { return { q: 'True or false: ' + s, o: ['True', 'False'], a: t ? 0 : 1, x: x, tf: 1 }; }
window.tb = tb; window.ex = ex; window.P = P; window.Q = Q; window.TF = TF;

/* ---------------- WEEK 1 ---------------- */
W.push({id:1,short:"Preliminaries",title:"Semantics: Preliminaries",date:"16/09/2026",status:"Done",
ta:"No quiz this week.",
notes:
'<h3>Why study semantics?</h3>' +
'<p><i>Colorless green ideas sleep furiously.</i> Ideas can\'t sleep, "colorless" can\'t go with "green", "furiously" can\'t go with "sleep", and ideas don\'t have colors.</p>' +
ex('<i>Key point:</i> the sentence is <b>syntactically correct but semantically wrong</b>: it is meaningless.') +
'<h3>Semantics vs pragmatics</h3>' +
tb(['Semantics','Pragmatics'],[
 ['Literal meaning','Speaker\'s meaning'],
 ['The relation of signs to the <b>objects</b> to which the signs are applicable','The relation of signs to <b>interpreters</b>'],
 ['<b>Sentence</b> meaning','Meaning described in relation to <b>speakers and hearers</b>']]) +
'<p>MEANING → definition (<b>sense</b>) → speaker\'s intention (<b>inference</b>) → <b>reference</b>.</p>' +
ex('<i>Alice meets Humpty Dumpty</i> (un-birthday present, belt, cravat, glory, impenetrability):<br>• Alice: words mean what they mean independently of the will of their users → <b>semantics</b>.<br>• Humpty Dumpty: the meanings carried by words may be affected by a speaker\'s will → <b>pragmatics</b>.') +
'<h3>What we study in this course</h3><ul><li>Meaning, sense, reference, inference</li><li>Sense relations and truth</li><li>Sentence semantics</li><li>Meaning components</li><li>Formal semantics</li><li>Cognitive semantics</li></ul>' +
'<h3>What is semantics?</h3><p>Semantics is the study of meaning communicated through language. This definition is <b>too broad</b>.</p>' +
'<h3>Semantics and other fields</h3><p>Semantics deals with the creation and transmission of <b>meaning</b>, so it overlaps with <b>psychology</b> and <b>philosophy</b>.</p>' +
'<h3>Semantics and semiotics</h3><ul><li><b>Semiotics</b>: the study of symbols (biểu tượng học). Semantics is a part of semiotics.</li><li>WORDS = VERBAL SYMBOLS.</li><li>Language represents man\'s most sophisticated use of signs.</li></ul>' +
'<h3>Semantics in a model of language</h3><p>Is linguistic knowledge modular? "A <b>strict separation</b> of syntax, morphology and lexicon is <b>untenable</b>; furthermore it is impossible to separate linguistic knowledge from extra-linguistic knowledge" (Rudzka-Ostyn 1993: 2).</p>' +
'<h3>Word meaning and sentence meaning</h3>' +
'<p><b>Lexicon</b>: the resource of words (lexical items) we have to use in a language. Two adjectives describe someone\'s lexicon:</p><ul><li><b>Large but finite</b></li><li><b>Not static</b>: it changes (you learn new words, you may forget old ones)</li></ul>' +
'<p><b>Productivity</b>:</p>' + tb(['Creating new words','Creating new sentences'],[['Possible but <b>infrequent</b>','Possible and done <b>regularly</b>']]) +
ex('A <b>finite set of words</b> + a <b>small number of combinatory rules</b> ⇒ a <b>large, perhaps infinite, number of sentences</b>. Sentences can\'t be listed, so we need rules of combination. Therefore sentence meaning is <b>compositional</b>.'),
practice:[
 P('Why is "Colorless green ideas sleep furiously" a problem for semantics but not for syntax?','It follows English grammar (Adj Adj N V Adv), so it is syntactically correct. But its word meanings clash (ideas can\'t sleep or have colors; colorless ≠ green; "furiously" doesn\'t suit "sleep"), so it is semantically anomalous / meaningless.'),
 P('In Alice\'s meeting with Humpty Dumpty, whose view is semantics and whose is pragmatics?','Alice: words mean what they mean regardless of the user → semantics. Humpty Dumpty: a speaker\'s will can affect what words mean → pragmatics.'),
 P('Give the two adjectives used to describe a speaker\'s lexicon.','Large but finite; and not static (it changes over time).'),
 P('Why must sentence meaning be compositional?','Speakers use a finite set of words and a small set of combinatory rules to make a very large / infinite number of sentences. Those sentences can\'t be listed one by one, so their meanings must be built from word meanings by rules.')],
cards:[["Semantics","Literal meaning; relation of signs to objects; sentence meaning."],["Pragmatics","Speaker's meaning; relation of signs to interpreters (speakers and hearers)."],["Semiotics","The study of symbols/signs; semantics is a part of it."],["Lexicon","Our resource of words: large but finite, and not static."],["Productivity","New words: possible but infrequent. New sentences: possible and regular."],["Compositionality","Sentence meaning is built from word meanings + combinatory rules."]],
quiz:[
 Q('"Colorless green ideas sleep furiously" is:',['Syntactically wrong but semantically fine','Syntactically correct but semantically anomalous','Both correct','Both wrong'],1,'Grammatical structure, impossible meaning.'),
 Q('According to the notes, semantics deals with ___, pragmatics with ___.',['speaker\'s meaning / literal meaning','literal meaning / speaker\'s meaning','sound / structure','words / sounds'],1,'Semantics = literal meaning; pragmatics = speaker\'s meaning.'),
 Q('Humpty Dumpty\'s view that a speaker\'s will can change word meaning illustrates:',['Semantics','Pragmatics','Syntax','Phonology'],1,'Meaning tied to the user/interpreter is pragmatics.'),
 Q('Which pair best describes someone\'s lexicon?',['Infinite and static','Large but finite, and not static','Small and fixed','Infinite and changing'],1,'From the notes.'),
 Q('Creating new sentences, compared with creating new words, is:',['Impossible','Infrequent','Done regularly','Only possible in writing'],2,'New words: infrequent. New sentences: regular.'),
 Q('Finite words + a small number of combinatory rules → infinite sentences. This shows meaning is:',['Arbitrary','Compositional','Pragmatic','Modular'],1,'Sentence meaning is compositional.'),
 Q('Semiotics is:',['A branch of semantics','The study of symbols; semantics is part of it','The study of sounds','The same as pragmatics'],1,'Semantics is a part of semiotics.'),
 TF('A strict separation of syntax, morphology and lexicon is untenable (Rudzka-Ostyn).',true,'Linguistic knowledge is not neatly modular.')]});

/* ---------------- WEEK 2 ---------------- */
W.push({id:2,short:"Meaning & Reality",title:"Meaning, Thought, and Reality",date:"16/09/2026",status:"Done",
ta:"Only need to tell <b>referring expressions</b> from <b>non-referring expressions</b>.",
notes:
'<h3>Reference</h3>' +
'<p>The relation by which language <b>hooks onto the world</b> is called <b>REFERENCE</b>. The <b>referent</b> (vật sở chỉ) is the thing in the world an expression picks out, and it is identified based on <b>context</b>.</p>' +
ex('<i>That dog</i> looks vicious → a real dog is the referent. He visited <i>Paris</i> → "Paris" is a referring expression; the real city is its referent.<br>"Your left ear" said to you vs said to your mother picks out two different ears → many potential referents → <b>variable reference</b>.') +
'<h3>Types of reference</h3>' +
tb(['Type','Definition','Examples'],[
 ['Variable reference','<b>One expression</b> can refer to <b>multiple different entities</b>; context decides','the pen, your pen, university, my friend, the temperature, they, "the present President of the US" (Biden in 2023, Trump in 2020)'],
 ['Constant reference (sở chỉ cố định)','<b>One expression</b> refers to <b>one and the same referent</b>','the Sun, the Moon, China, UNESCO, FIFA, the Statue of Liberty, the American Civil War'],
 ['Co-reference (đồng sở chỉ)','<b>Two or more expressions</b> share the <b>same referent</b>','the morning star / the evening star (Venus); the City of Light / Paris; the 1921 Nobel Prize winner in Physics / Albert Einstein; the Big Apple / New York City']]) +
'<p><b>Extension</b>: the <b>set of things</b> which could possibly be the referent of an expression (e.g. the extension of RED is the set of all red things; of HOUSE, all houses). The relationship between an expression and its extension is called <b>denotation</b>.</p>' +
'<h3>Sense</h3>' +
'<p>The <b>sense</b> of an expression is its place in a <b>system of semantic relationships</b> with <b>other expressions</b> in the language. The sense of a word can be described using other words (e.g. GRADUATION: "the fact of finishing a degree or course… or the ceremony at which you are officially said to have finished").</p>' +
tb(['Reference','Sense'],[['The referent is often a thing or a person in the world','The sense is not a thing at all'],['<b>Not all</b> words have a referent','<b>All</b> words have <b>some</b> sense']]) +
'<p>Abstract words have sense but no referent. In everyday talk, "mean/meaning" is sometimes used for reference and sometimes for sense.</p>' +
'<h3>Referring and non-referring expressions <span class="must">Must know</span></h3>' +
'<p>A <b>referring expression</b> is any expression used to refer to something or someone, i.e. used <b>with a particular referent in mind</b> (in the <b>speaker\'s</b> mind), spoken or written in a <b>particular context</b>. Nouns are potentially referring expressions.</p>' +
ex('\'<b>Fred</b> hit me.\' → referring. \'There\'s no <b>Fred</b> at this address.\' → not referring (no particular Fred is picked out).') +
'<p><b>Definite NPs</b> (proper names like <i>John</i>, pronouns like <i>he, it</i>, longer descriptions) can all be referring expressions; they <b>assume the hearer can identify</b> the referent.</p><ul>' +
'<li>Definite descriptions: the referent is whoever fits the description ("She has a crush on <i>the captain of the hockey team</i>").</li>' +
'<li>Groups: <b>distributively</b> ("The people in the lift avoided each other\'s eyes") or <b>collectively</b> ("The people in the lift proved too heavy for the motor").</li>' +
'<li>Special cases with <b>no referent</b>: <i>The King of France</i> is bald; the Wizard of Oz; Father Christmas.</li>' +
'<li>Even definite NPs are sometimes not (clearly) referring.</li></ul>' +
'<p><b>Indefinite NPs</b>: the same expression can be referring or not, <b>depending on context</b>. "<i>A man</i> was here looking for you last night": the speaker knows who → referring.</p>' +
tb(['Expression (in context)','Referring?','Why'],[
 ['a Norwegian — "Nancy married a Norwegian"','YES','a particular man exists'],
 ['a Norwegian — "Nancy wants to marry a Norwegian"','BOTH','yes if a particular man is meant; no if any Norwegian will do'],
 ['a car — "John is looking for a car"','BOTH','his car (yes) vs any car (no)'],
 ['a man with a limp — "Dick believes that a man with a limp killed Bo Peep"','BOTH','a specific suspect vs a general belief'],
 ['a man with a limp — "A man with a limp killed Bo Peep"','YES','asserted as a fact about a particular man'],
 ['a swan — "Every evening at sunset a swan flew over the house"','BOTH','the same swan (yes) vs a different one each time (no)'],
 ['a dancer — "His father married a dancer"','YES','a particular woman'],
 ['The whale — "The whale is the largest mammal"','NO','generic: the species as a whole'],
 ['The man who shot Kennedy — "…was Lee Harvey Oswald"','YES','a specific known person'],
 ['a pencil — "I am looking for a pencil"','NO','any pencil will do']]) +
'<p>Words that can <b>never</b> be referring expressions: <i>so, maybe, or</i> (and other function words). <i>my table, a unicorn, Mary, a book, Abraham Lincoln</i> could be.</p>' +
'<h3>Utterances, sentences and propositions</h3>' +
'<p>An <b>UTTERANCE</b> (phát ngôn) is any stretch of talk, by one person, <b>before and after which there is silence</b> on the part of that person: the <b>use</b> by a particular speaker, on a particular occasion, of a piece of language (a sentence sequence, a phrase, or a single word). Utterances may be a word, a phrase, a sentence, a sequence of sentences, or incomplete sentence fragments. Strings not in any language (\'Pxgotmgt\') are not utterances.</p>' +
'<p>A <b>SENTENCE</b> is, conceived abstractly, a <b>string of words put together by the grammatical rules</b> of a language, a grammatically complete string expressing a <b>complete thought</b>. "Coffee, please" and "In the kitchen" are not sentences; their meanings are analysed as abbreviations of whole sentences. Each sentence can be uttered an infinite number of times.</p>' +
ex('<i>Notation:</i> single quotes = utterance (\'Help\'); italics = sentence or part of a sentence (<i>The pelican ignores the linguist</i>).<br>A sentence belongs to a language, but has no time, place or loudness. An utterance has a time and place and can be slow or loud.') +
'<p>A <b>PROPOSITION</b> (mệnh đề) is that part of the meaning of the utterance of a <b>declarative</b> sentence which describes some <b>state of affairs</b> (the persons/things referred to and the situation or action they are involved in). In uttering a declarative, a speaker typically <b>asserts</b> a proposition.</p>' +
tb(['Pair','Same proposition?'],[
 ['Harry took out the garbage / Harry took the garbage out','Same'],['Mary loves Tom / Tom loves Mary','Different'],['John gave Mary a book / Mary was given a book by John','Same'],
 ['George danced with Daisy / George didn\'t dance with Daisy','Different'],['Mr Findlay killed Janet / Mr Findlay caused Janet to die','Different'],
 ['The fly was on the wall / The wall was under the fly','Different (possible to be true in one case, false in the other)'],['Jack was injured by a stone / Jack was injured with a stone','Different (by = cause without agent; with = instrument used by someone)']]) +
ex('<i>RULE (notion of truth):</i> if there is <b>any</b> set of circumstances in which one sentence is true while the other is false, they express <b>different</b> propositions.') +
'<ul><li>We can entertain propositions without knowing whether they\'re true (wondering, believing, asking). True propositions correspond to <b>facts</b>; false ones don\'t. ("the <i>fact</i> that her mother was alive… could not possibly be true" is odd; "the <i>proposition</i> that…" is fine.)</li>' +
'<li>Interrogatives and imperatives <b>involve</b> propositions but don\'t <b>assert</b> them: \'Can John go?\' mentions the proposition "John can go" and questions its truth. \'Have you seen my toothbrush?\' and \'Get out of here!\' assert nothing; \'I\'m afraid you\'ve missed the bus\' does.</li>' +
'<li>Same proposition: \'Go away, will you?\' / \'You will go away\'; \'I am an idiot\' / \'Am I an idiot?\'. Different: \'Pigs might fly\' / \'I\'m a Dutchman\'.</li>' +
'<li>Propositions don\'t belong to any language: perfect translations (<i>I\'m cold / Tôi lạnh / Mir ist kalt</i>) express the same proposition; one proposition can be expressed by different sentences.</li></ul>' +
'<p><b>Summary</b></p>' + tb(['','Utterances','Sentences','Propositions'],[
 ['Can be loud or quiet','+','−','−'],['Can be grammatical or not','+','+','−'],['Can be true or false','+','+','+'],['In a particular regional accent','+','−','−'],['In a particular language','+','+','−']],'plain') +
'<h3>Mental representations</h3>' +
'<ul><li><b>Concepts</b>: the sense of many words is a mental but abstract element, not an image.</li>' +
'<li>Concepts defined by <b>necessary and sufficient conditions</b>: X is a zebra iff X is an animal, has 4 legs, is striped, is a herbivore… <b>Problem</b>: other animals share those attributes.</li>' +
'<li><b>Prototypes</b>: central or typical members of a category; they <b>depend on culture and experience</b>. A sparrow is a more typical BIRD than a penguin. (Practice: FRUIT → apple, banana; MAMMAL → dog, cow; FOOD → rice; TOY → teddy bear, yoyo; SPORT → soccer.)</li></ul>' +
'<h3>Words, concepts and thinking</h3>' +
'<ul><li><b>Linguistic relativity</b>: the language we speak <b>determines</b> the way we think about the world (e.g. colour vocabulary differs across languages and between men and women).</li>' +
'<li><b>The language of thought hypothesis</b>: rejects linguistic relativity. There is <b>evidence of thinking without language</b> (babies, primates), and language <b>underspecifies</b> meaning.</li></ul>',
practice:[
 P('Variable or constant reference? the Eiffel Tower / your favorite singer / the Pacific Ocean / a teacher in this university / the United Nations','Constant (one tower) / Variable (depends on who "you" are) / Constant / Variable (many possible teachers) / Constant (one organization).'),
 P('Reference (R) or sense (S)? (1) When Helen mentioned \'the fruit cake\', she meant that rock-hard object on the table. (2) When Albert talks about \'his former friend\' he means me. (3) Daddy, what does \'unique\' mean? (4) Purchase has the same meaning as buy. (5) Look up the meaning of apoplexy. (6) Look out of the window, you\'ll see who I mean.','(1) R (2) R (3) S (4) S (5) S (6) R'),
 P('Does "bank" mean the same in: (1) an account at the Bank of Scotland / the other bank of the river; (2) The DC-10 banked sharply / I banked the furnace up with coke?','No in both pairs: different senses.'),
 P('Referring or not? LISA wants to adopt A DOG. / A STUDENT knocked on my door yesterday. / THE PRESIDENT OF FRANCE gave a speech. / SOMEONE told me a secret. / BLUE is my favorite color.','LISA: referring (proper name). A DOG: non-referring if a general wish, referring if a specific dog (context-dependent). A STUDENT: referring (speaker has someone in mind). THE PRESIDENT OF FRANCE: referring (definite NP, a specific person). SOMEONE: non-referring. BLUE: non-referring (abstract category).'),
 P('Is the speaker using the bold nominal to refer? a. We waited for <b>twelve hours</b> at <b>Nairobi airport</b>. b. They had no <b>food</b>. c. Edward opened <b>the cupboard</b> and <b>a pair of shoes</b> fell out. d. Henry is going to make <b>a cake</b>. e. Doris passed through <b>the office</b> like <b>a whirlwind</b>. f. He was run over by <b>a bus</b> in <b>Donnybrook</b>. g. What we need is <b>an army of volunteers</b>.','a. no / yes  b. no (too general)  c. yes / yes (the speaker knows which shoes)  d. no  e. yes / no  f. depends on context / yes  g. no'),
 P('Same proposition? Sarah lent Peter a pen / Peter was lent a pen by Sarah; The cat chased the dog / The dog chased the cat; Maria baked a cake / A cake was baked by Maria.','Same (active/passive) / Different (roles reversed) / Same.'),
 P('Utterance (U) or sentence (S)? (a) \'The train now arriving at platform one is the 11.15 from King\'s Cross.\' (b) <i>The pelican ignores the linguist.</i>','(a) U (single quotes) (b) S (italics).'),
 P('Which are sentences? I would like a cup of coffee / Coffee, please / In the kitchen / Please put it in the kitchen','Yes / No / No / Yes.'),
 P('Is a proposition asserted? (a) \'Have you seen my toothbrush?\' (b) \'Get out of here this minute!\' (c) \'I\'m afraid that you\'ve missed the bus\'','(a) No (b) No (c) Yes.')],
cards:[["Reference","The relation by which language hooks onto the world."],["Referent","The thing in the world picked out; identified by context."],["Variable reference","One expression → many possible referents (the pen, the president)."],["Constant reference","One expression → always the same referent (the Sun, UNESCO)."],["Co-reference","Two+ expressions share the same referent (morning star / evening star)."],["Extension","The set of all things an expression could refer to."],["Denotation","The relationship between an expression and its extension."],["Sense","An expression's place in a system of semantic relations with other expressions."],["Referring expression","An expression used with a particular referent in the speaker's mind, in a particular context."],["Definite NP","Proper names, pronouns, 'the' phrases; assume the hearer can identify the referent."],["Indefinite NP","May or may not refer, depending on context ('a man')."],["Utterance","Stretch of talk by one person with silence before and after; specific speaker, occasion."],["Sentence","Abstract string of words put together by grammatical rules; a complete thought."],["Proposition","Part of the meaning of a declarative utterance that describes a state of affairs."],["Prototype","Central/typical category member; depends on culture and experience."],["Linguistic relativity","The language we speak determines how we think."],["Language of thought hypothesis","Rejects relativity: thinking without language exists; language underspecifies meaning."]],
quiz:[
 TF('The phrase "Mount Everest" has constant reference.',true,'It always refers to the same mountain.'),
 TF('The sense of an expression can always be identified without considering other words in the language.',false,'Sense is defined by relations with other words.'),
 TF('Utterances can be loud or quiet, but sentences cannot.',true,'Utterances are physical events; sentences are abstract.'),
 TF('"The current Prime Minister of the UK" has variable reference.',true,'Its referent changes over time.'),
 TF('A proposition is tied to a specific language.',false,'Propositions are language-independent: I\'m cold / Tôi lạnh express the same one.'),
 TF('An utterance is not bound by time and place.',false,'Utterances happen at a particular time and place (Quiz 1).'),
 TF('One expression that can refer to multiple different entities has constant reference.',false,'That is variable reference (Quiz 1).'),
 Q('Match: "Two or more expressions pointing to the same referent"',['Extension','Co-reference','Sense','Denotation'],1,'Co-reference.'),
 Q('Match: "The set of all possible items an expression could denote"',['Referent','Extension','Proposition','Sense'],1,'Extension.'),
 Q('Match: "Phrases like \'the Sun\' or \'this book\', assumed identifiable by the hearer"',['Indefinite NP','Definite NP','Referring expression','Proposition'],1,'Definite noun phrase.'),
 Q('Match: "Describes a state of affairs asserted by a declarative"',['Sentence','Utterance','Proposition','Sense'],2,'Proposition.'),
 Q('Match: "A single use of language in a specific context by a specific speaker"',['Utterance','Sentence','Proposition','Extension'],0,'Utterance.'),
 Q('The relationship between an expression and its extension is called:',['Reference','Denotation','Co-reference','Sense'],1,'Denotation.'),
 Q('"The morning star" and "the evening star" show:',['Variable reference','Co-reference','Non-reference','Polysemy'],1,'Both refer to Venus.'),
 Q('"I am looking for a pencil" (any pencil). "a pencil" is:',['Referring','Non-referring','Constant reference','A proposition'],1,'No particular pencil in mind.'),
 Q('"The whale is the largest mammal." "The whale" is:',['Referring to one whale','Non-referring (generic, the species)','Variable reference','Co-referential'],1,'generic, non-referring.'),
 Q('"Nancy wants to marry a Norwegian." "a Norwegian" is:',['Always referring','Never referring','Both: depends on whether a particular man is meant','A proposition'],2,'Opaque context: answer BOTH.'),
 Q('Which can never be a referring expression?',['my table','a unicorn','maybe','Mary'],2,'Maybe/so/or: never refer.'),
 Q('Which statement is correct?',['All words have a referent','All words have some sense; not all have a referent','No abstract word has sense','Sense is a thing in the world'],1,'Reference vs sense table.'),
 Q('"Mr. Findlay killed Janet" / "Mr. Findlay caused Janet to die":',['Same proposition','Different propositions','Same sentence','Same utterance'],1,'NO (different). There are circumstances where one is true and the other false.'),
 Q('Which property belongs to propositions?',['Can be loud','Has a regional accent','Belongs to a particular language','Can be true or false'],3,'Summary table: propositions are only + for true/false.'),
 Q('The main problem with defining concepts by necessary and sufficient conditions (zebra example) is:',['Zebras have no stripes','Other animals share those attributes','Concepts are images','It depends on culture'],1,'See the notes.'),
 Q('Prototypes, according to the notes, depend on:',['Grammar','Culture and experience','Spelling','Syntax'],1,'Central members depend on culture and experience.'),
 Q('The view that there is thinking without language and that language underspecifies meaning is:',['Linguistic relativity','The language of thought hypothesis','Prototype theory','Referential theory'],1,'It rejects linguistic relativity.')]});

/* ---------------- WEEK 3 ---------------- */
W.push({id:3,short:"Word meaning",title:"Word Meaning",date:"23/09/2026",status:"Done",
ta:"Learn all the <b>lexical relations</b>.",
notes:
'<h3>Lexical semantics</h3><p><b>Aims</b>: to represent the meaning of each word in the language, and to show how the meanings of words are interrelated.</p>' +
'<p>Different <b>grammatical categories</b> need different descriptions: names (Nelson, Mandela), common nouns (dog, banana), pronouns (I, you, we), logical words (not, and, or, all, any).</p>' +
'<p>The lexicon is a <b>listing of lexemes</b>; each lexical entry gives the lexeme\'s (1) pronunciation, (2) grammatical status, (3) meaning, (4) meaning relations with other lexemes. <i>walks, walking, walked</i> = 3 words but <b>ONE LEXEME</b> (walk).</p>' +
'<h3>Problems with pinning down word meaning</h3><p>Context pulls word meaning in two opposite directions:</p><ul><li><b>Restricting</b> influence → <b>collocation</b>: <i>strong tea</i>, not <i>powerful tea</i>.</li><li><b>Creativity and semantic shift</b> → <b>polysemy</b>: <i>I go for a run</i> vs <i>a run on the dollar</i>.</li></ul>' +
'<h3>Lexical relations <span class="must">Must know</span></h3><p>Six types: homonymy, polysemy, synonymy, antonymy, hyponymy, meronymy (plus member–collection and portion–mass).</p>' +
'<p><b>HOMONYMY</b>: <b>unrelated</b> senses of the same phonological word. Four types:</p>' +
tb(['Type','Example','Name'],[['Same category, same spelling','lap (circuit) / lap (body part when sitting)','Homograph'],['Same category, different spelling','ring / wring (verbs)','Homophone'],['Different category, same spelling','bear (v) / bear (n)','Homograph'],['Different category, different spelling','not / knot','Homophone']]) +
'<p><b>POLYSEMY</b>: multiple but <b>related</b> senses of the same word: <i>foot</i> (bàn chân, chân cầu thang, chân giường, chân trang giấy, chân núi).</p>' +
'<p><b>Telling them apart</b>: related vs unrelated (sometimes vague: <i>gay</i> "carefree" → "homosexual" was derived from the first). Check the <b>dictionary</b>: polysemy = ONE entry with numbered meanings; homonymy = TWO separate entries. Check <b>etymology</b>: bank (money) from French/Italian; bank (river) from Scandinavian.</p>' +
'<p><b>SYNONYMY</b>: different phonological words with the same or very similar meanings (<i>couch/sofa</i>). Synonyms may differ in <b>register/style</b>, may show <b>positive or negative attitudes</b>, and may be <b>collocationally restricted</b>. <b>Euphemism</b> is a special kind: a disagreeable word replaced by a more agreeable one (toilet → restroom; fired → let go; poor → underprivileged).</p>' +
'<p><b>ANTONYMY</b>: words opposite in meaning.</p>' +
tb(['Type','Definition','Examples'],[
 ['Complementary (binary, contradictory, simple)','The negative of one implies the positive of the other','dead/alive, pass/fail, hit/miss, win/lose'],
 ['Gradable','The positive of one does NOT necessarily imply the negative of the other; intermediate terms exist','hot (warm–tepid–cool) cold; easy/difficult; good/bad; tall/short'],
 ['Reverses','Movement or possession in opposite directions (2 actions/processes in opposite directions)','come/go, up/down, fill/empty, inflate/deflate, arrive/leave, inhale/exhale'],
 ['Converses','A relationship between two things/people in the opposite order (they need each other but stand at opposite ends)','above/below, parent/child, employer/employee, better than/worse than, teacher/student'],
 ['Taxonomic sisters','Words at the SAME LEVEL in a taxonomy','red/blue/green; cat/dog; deciduous/evergreen; urban/rural; doctor/nurse']]) +
'<p><b>HYPONYMY</b>: a relation of <b>inclusion</b>. The hyponym includes the meaning of a more general word, the <b>superordinate</b> (hypernym/hyperonym).</p>' +
'<p><b>MERONYMY</b>: a <b>part–whole</b> relationship.</p>' +
ex('<i>Hyponymy vs meronymy test:</i> hyponymy = "a kind of / a type of / a sort of" (tulip, rose → flower). Meronymy = "a part of" (petal, bud → flower).') +
'<p><b>MEMBER–COLLECTION</b>: the word for a unit and the usual word for a collection of units (ship–fleet, tree–forest). <b>PORTION–MASS</b>: a mass noun and its usual unit of measurement or division (grain–sand, drop–water).</p>' +
'<h3>Derivational relations</h3><ul><li><b>Causative verbs</b>: the chain <b>state (adj) – inchoative (V) – causative (V)</b>: <i>The road is wide → The road widened → The City Council widened the road.</i> An adjective can also describe the resulting state: <i>opened, broken, tired</i>.</li><li><b>Agentive nouns</b>: derived from verbs, ending in <b>-er/-or</b> (teacher, actor).</li></ul>',
practice:[
 P('Classify: cat–dog / easy–difficult / good–bad / better than–worse than / arrive–leave / deciduous–evergreen / pass–fail / urban–rural','taxonomic sisters / gradable / gradable / converses / reverses / taxonomic sisters / complementary / taxonomic sisters'),
 P('Lexical relation? doctor/nurse; chair/furniture; page/book; bat (animal)/bat (baseball); bright (intelligent)/bright (full of light)','Taxonomic sisters; hyponymy; meronymy; homonymy; polysemy (metaphorical extension).'),
 P('Antonym type? win/lose; tall/short; teacher/student; inhale/exhale; cat/dog','Complementary; gradable; converses; reverses; taxonomic sisters.'),
 P('Hyponymy or meronymy? tulip/flower; wheel/car; violin/instrument; petal/rose; eagle/bird','Hyponymy; meronymy; hyponymy; meronymy; hyponymy.'),
 P('For each pair, give a sentence where they are interchangeable and one where they aren\'t: deep/profound; ripe/mature; broad/wide; earth/soil; side/edge','deep/profound: "my deep/profound sympathy" vs "This river is very deep" (*profound). ripe/mature: "The fruit is ripe/mature" vs "a mature woman". broad/wide: "The road is broad/wide" vs "a broad range of interests". earth/soil: "The earth/soil is wet" vs "down to earth". side/edge: "the side/edge of the cliff" vs "on the side of the government".'),
 P('Give euphemisms for: toilet, war, crazy, fired from a job, blind, poor, stupid','e.g. restroom/bathroom; conflict/military operation; mentally unwell; let go/laid off; visually impaired; underprivileged/low-income; slow/not the sharpest.'),
 P('Give the state–inchoative–causative chain for "wide".','The road is wide (state) → The road widened (inchoative) → The City Council widened the road (causative).')],
cards:[["Lexeme","The abstract word: walks/walking/walked = one lexeme WALK."],["Collocation","Restricting effect of context: strong tea, not powerful tea."],["Homonymy","Unrelated senses of the same phonological word (two dictionary entries)."],["Homograph","Same spelling: lap/lap, bear (v)/bear (n)."],["Homophone","Same sound, different spelling or category: ring/wring, not/knot."],["Polysemy","Multiple related senses of one word (one dictionary entry): foot."],["Synonymy","Different words, same/similar meaning; may differ in register, attitude, collocation."],["Euphemism","Agreeable word replacing a disagreeable one."],["Complementary antonyms","Negative of one implies positive of the other: dead/alive."],["Gradable antonyms","Intermediate terms; positive of one doesn't imply negative of the other: hot/cold."],["Reverses","Movement/process in opposite directions: come/go, fill/empty."],["Converses","Same relationship in opposite order: above/below, parent/child."],["Taxonomic sisters","Same level in a taxonomy: red/blue, cat/dog."],["Hyponymy","Inclusion: 'a kind of' (tulip → flower)."],["Meronymy","Part–whole: 'a part of' (petal → flower)."],["Member–collection","Unit–group: ship–fleet."],["Portion–mass","Unit–mass noun: grain–sand."],["Causative chain","state (adj) → inchoative (V) → causative (V): wide → widened → widened the road."],["Agentive nouns","Derived from verbs with -er/-or."]],
quiz:[
 TF('Homonymy refers to multiple but related senses of the same word.',false,'Related senses = polysemy; homonymy = unrelated.'),
 TF('"Teacher" is a hyponym of "person".',true,'A teacher is a kind of person.'),
 TF('Euphemisms are a special type of synonymy.',true,'A harsh word replaced by a milder one.'),
 TF('Gradable antonyms allow intermediate terms.',true,'hot – warm – cool – cold.'),
 TF('Causative verbs express an action that causes a change of state.',true,'The council widened the road.'),
 TF('A gradable antonym is a relation where the negative of one implies the positive of the other.',false,'That defines complementary antonyms (Quiz 1).'),
 Q('win / lose',['Gradable','Complementary','Converses','Reverses'],1,'If you don\'t win, you lose.'),
 Q('tall / short',['Gradable','Complementary','Converses','Taxonomic sisters'],0,'Middle points exist.'),
 Q('teacher / student',['Reverses','Converses','Complementary','Hyponymy'],1,'Opposite roles in one relationship.'),
 Q('inhale / exhale',['Reverses','Converses','Gradable','Meronymy'],0,'Opposite directions of the same process.'),
 Q('cat / dog',['Converses','Taxonomic sisters','Hyponymy','Synonymy'],1,'Same level in a taxonomy.'),
 Q('better than / worse than',['Gradable','Converses','Reverses','Complementary'],1,'converses.'),
 Q('arrive / leave',['Converses','Reverses','Gradable','Complementary'],1,'reverses.'),
 Q('urban / rural',['Taxonomic sisters','Complementary','Converses','Reverses'],0,'taxonomic sisters.'),
 Q('doctor / nurse',['Synonymy','Taxonomic sisters','Converses','Hyponymy'],1,'professions at the same level.'),
 Q('chair / furniture',['Meronymy','Hyponymy','Member–collection','Polysemy'],1,'A chair is a kind of furniture.'),
 Q('page / book',['Hyponymy','Meronymy','Portion–mass','Taxonomic sisters'],1,'A page is part of a book.'),
 Q('bat (animal) / bat (baseball)',['Polysemy','Homonymy','Synonymy','Meronymy'],1,'Unrelated meanings, same form.'),
 Q('bright (intelligent) / bright (full of light)',['Homonymy','Polysemy','Antonymy','Hyponymy'],1,'Related senses by metaphorical extension.'),
 Q('petal / rose',['Hyponymy','Meronymy','Member–collection','Converses'],1,'Part of.'),
 Q('violin / instrument',['Meronymy','Hyponymy','Taxonomic sisters','Synonymy'],1,'A kind of.'),
 Q('ring / wring is an example of:',['Homograph','Homophone','Polysemy','Synonymy'],1,'Same category, different spelling → homophone.'),
 Q('bear (verb) / bear (noun) is a:',['Homograph','Homophone','Polyseme','Converse'],0,'Different categories, same spelling → homograph.'),
 Q('How does a dictionary show homonymy?',['One entry with numbered senses','Two separate entries','No entry','A cross-reference'],1,'Polysemy = one entry; homonymy = two entries.'),
 Q('"strong tea" but not "powerful tea" illustrates:',['Polysemy','Collocation (restricting influence)','Homonymy','Hyponymy'],1,'Context restricting word meaning.'),
 Q('walks, walking, walked are:',['Three lexemes','One lexeme','Three homonyms','Synonyms'],1,'One lexeme WALK.'),
 Q('The road is wide → The road widened → The council widened the road: the middle sentence is:',['State','Inchoative','Causative','Agentive'],1,'State – inchoative – causative.'),
 Q('Match: "Softer word replacing a harsh one"',['Synonymy','Euphemism','Polysemy','Converse'],1,'Euphemism.')]});
