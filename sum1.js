/* Easy bilingual term summaries — weeks 1–4. Format: [term, simple English, simple Vietnamese, example] */
window.SUM = window.SUM || {};
SUM[1] = [
 ["Big picture", [
  ["Semantics", "The study of what words and sentences literally mean.", "Ngữ nghĩa học: môn học về nghĩa đen của từ và câu.", "\"Dog\" means a four-legged animal that barks."],
  ["Pragmatics", "The study of what a speaker really wants to say in a situation.", "Ngữ dụng học: môn học về ý thật sự mà người nói muốn truyền đạt trong một tình huống.", "\"Can you pass the salt?\" is really a request, not a question about ability."],
  ["Literal meaning vs speaker's meaning", "Literal meaning = what the words say. Speaker's meaning = what the person means by them.", "Nghĩa đen = nghĩa của câu chữ. Nghĩa người nói = điều người nói muốn ám chỉ.", "\"It's late\" (literal: the time is late; speaker's meaning: let's go home)."],
  ["Meaning → sense → inference → reference", "To understand meaning we use the definition (sense), guess the speaker's intention (inference) and find what is talked about (reference).", "Để hiểu nghĩa: dựa vào định nghĩa (nghĩa), suy ra ý người nói (suy luận), và xác định vật được nói tới (sở chỉ).", "\"My bag is heavy\": know what bag means, guess the speaker wants help, find which bag."],
  ["Alice (semantics view)", "Words have fixed meanings no matter who uses them.", "Alice: từ có nghĩa cố định, ai dùng cũng vậy.", "\"Birthday present\" means a gift on your birthday for everyone."],
  ["Humpty Dumpty (pragmatics view)", "A speaker can make words mean what they want.", "Humpty Dumpty: người nói có thể khiến từ mang nghĩa mình muốn.", "He says \"glory\" means \"a nice knock-down argument\"."],
  ["\"Semantics is the study of meaning\"", "A correct but too broad definition, because many fields study meaning.", "Định nghĩa đúng nhưng quá rộng, vì nhiều ngành khác cũng nghiên cứu nghĩa.", "Philosophy and psychology also study meaning."],
  ["Semantics and other fields", "Meaning is also studied by philosophy and psychology, so semantics overlaps with them.", "Nghĩa cũng được triết học và tâm lý học nghiên cứu, nên ngữ nghĩa học giao thoa với các ngành này.", "Psychology asks how the mind stores word meanings."]]],
 ["Signs and language", [
  ["Semiotics", "The study of all kinds of signs and symbols. Semantics is one part of it.", "Ký hiệu học: nghiên cứu mọi loại ký hiệu. Ngữ nghĩa học là một phần của nó.", "Traffic lights, emojis and words are all signs."],
  ["Words = verbal symbols", "Words are signs made of sounds or letters; language is our most advanced sign system.", "Từ là ký hiệu bằng lời; ngôn ngữ là hệ thống ký hiệu tinh vi nhất của con người.", "The sounds /kæt/ stand for the animal cat."],
  ["Syntactically correct but meaningless", "Grammar can be perfect while the meaning makes no sense.", "Câu có thể đúng ngữ pháp nhưng vô nghĩa.", "Colorless green ideas sleep furiously."],
  ["Language is not neatly divided", "You can't fully separate syntax, word forms and vocabulary, or language knowledge from world knowledge (Rudzka-Ostyn).", "Không thể tách rời hoàn toàn cú pháp, hình thái và từ vựng; cũng không tách được kiến thức ngôn ngữ khỏi kiến thức thế giới.", "To understand \"open the window\" you need grammar and real-world knowledge."]]],
 ["Words and sentences", [
  ["Lexicon", "All the words a person knows; it is large but limited.", "Vốn từ vựng: tất cả các từ một người biết; nhiều nhưng có giới hạn.", "An adult may know about 20,000–30,000 words."],
  ["Lexicon is not static", "Our word stock keeps changing: we learn new words and forget old ones.", "Vốn từ luôn thay đổi: ta học từ mới, quên từ cũ.", "You learned \"selfie\" recently; you may forget a rare word."],
  ["Productivity", "We rarely invent new words, but we make new sentences all the time.", "Tính sản sinh: hiếm khi tạo từ mới, nhưng tạo câu mới liên tục.", "You've never said this exact sentence before, but you understand it."],
  ["Compositionality", "The meaning of a sentence comes from its words plus the way they are put together.", "Tính hợp thành: nghĩa câu đến từ nghĩa các từ cộng với cách ghép chúng.", "\"Dog bites man\" vs \"Man bites dog\"."],
  ["Finite words → infinite sentences", "A limited number of words and rules can make an unlimited number of sentences.", "Số từ và quy tắc có hạn tạo ra vô hạn câu.", "I think that you think that she thinks that…"]]]
];

SUM[2] = [
 ["Reference", [
  ["Reference", "The link between a word and the real thing it points to.", "Sở chỉ (quy chiếu): mối liên hệ giữa từ ngữ và sự vật thật mà nó chỉ đến.", "\"Paris\" points to the real city."],
  ["Referent", "The actual thing a word points to in a situation.", "Vật sở chỉ: sự vật thật mà từ chỉ đến trong một tình huống.", "\"That dog\" → the real dog in front of you."],
  ["Context decides the referent", "We need the situation to know which thing is meant.", "Cần ngữ cảnh để biết đang nói đến vật nào.", "\"Your left ear\" said to you vs to your mom = two different ears."],
  ["Variable reference", "One expression can point to different things in different situations.", "Sở chỉ biến đổi: một biểu thức chỉ những vật khác nhau tùy tình huống.", "\"my friend\", \"the teacher\", \"the president of the US\"."],
  ["Constant reference", "One expression always points to the same thing.", "Sở chỉ cố định: biểu thức luôn chỉ cùng một vật.", "the Sun, the Moon, Vietnam, UNESCO."],
  ["Co-reference", "Two different expressions point to the same thing.", "Đồng sở chỉ: hai biểu thức khác nhau cùng chỉ một vật.", "\"the morning star\" and \"the evening star\" = Venus."],
  ["Extension", "All the things a word could possibly point to.", "Ngoại diên: tất cả những vật mà từ có thể chỉ đến.", "Extension of \"house\" = every house in the world."],
  ["Denotation", "The relationship between a word and its extension.", "Biểu vật: quan hệ giữa từ và ngoại diên của nó.", "\"red\" denotes the set of all red things."]]],
 ["Sense", [
  ["Sense", "A word's meaning inside the language, shown by how it relates to other words.", "Nghĩa (sense): nghĩa của từ trong hệ thống ngôn ngữ, thể hiện qua quan hệ với từ khác.", "\"graduation\" = finishing a degree, or the ceremony for it."],
  ["Sense is described with words", "We explain a sense by using other words, like a dictionary does.", "Ta giải thích nghĩa bằng các từ khác, như từ điển.", "\"unique\" = the only one of its kind."],
  ["All words have sense; not all have referents", "Every word has some meaning, but abstract words like \"so\" or \"justice\" point to nothing physical.", "Mọi từ đều có nghĩa, nhưng từ trừu tượng không chỉ vật thể nào.", "\"unicorn\" has sense but no real referent."],
  ["\"mean\" for sense or reference", "In daily talk, \"mean\" can ask about a definition (sense) or about which thing (reference).", "Trong đời thường, \"mean\" có thể hỏi về định nghĩa (nghĩa) hoặc vật nào (sở chỉ).", "\"What does unique mean?\" (sense) / \"You'll see who I mean\" (reference)."],
  ["Same form, different sense", "One word form can have different senses in different sentences.", "Một hình thức từ có thể có nghĩa khác nhau trong các câu khác nhau.", "bank (money) vs bank (river); the plane banked sharply."]]],
 ["Referring expressions (must know)", [
  ["Referring expression", "Words used to point to one particular thing the speaker has in mind.", "Biểu thức quy chiếu: từ ngữ dùng để chỉ một vật cụ thể mà người nói đang nghĩ đến.", "\"Fred hit me\" → Fred is a specific person."],
  ["Non-referring expression", "Words that don't point to any particular thing.", "Biểu thức không quy chiếu: không chỉ vật cụ thể nào.", "\"There's no Fred at this address\" → no particular Fred."],
  ["Words that never refer", "Small function words can never point to things.", "Các hư từ không bao giờ quy chiếu.", "so, maybe, or, and, if."],
  ["Nouns can refer", "Nouns are possible referring expressions, depending on how they're used.", "Danh từ có khả năng quy chiếu, tùy cách dùng.", "\"Mary\", \"my table\", \"a book\" can all refer."],
  ["Definite noun phrase", "Names, pronouns, or the/this/that + noun; the speaker thinks the listener knows which one.", "Cụm danh từ xác định: tên riêng, đại từ, the/this/that + danh từ; người nói nghĩ người nghe biết là cái nào.", "John, he, the captain of the team."],
  ["Definite description", "A 'the' phrase that refers to whoever fits the description.", "Mô tả xác định: cụm 'the' chỉ người/vật phù hợp với mô tả.", "She likes the captain of the hockey team."],
  ["Distributive vs collective", "A group seen as separate members vs as one whole.", "Nhóm được nhìn như từng thành viên riêng lẻ vs như một khối.", "The people in the lift avoided each other's eyes (each) / were too heavy (together)."],
  ["No referent cases", "Some definite phrases point to nothing real.", "Một số cụm xác định không chỉ vật có thật.", "The King of France is bald (France has no king)."],
  ["Indefinite noun phrase", "a/an/some phrases; they may or may not refer, depending on context.", "Cụm danh từ không xác định: có thể quy chiếu hoặc không, tùy ngữ cảnh.", "\"A man was here\" (the speaker knows him → refers)."],
  ["\"Both\" cases", "Some sentences allow a specific reading (refers) and a non-specific one (doesn't).", "Có câu hiểu theo hai cách: chỉ vật cụ thể (quy chiếu) hoặc bất kỳ (không quy chiếu).", "Nancy wants to marry a Norwegian (a certain man, or any Norwegian)."],
  ["Generic phrase", "Talks about a whole kind, not one individual, so it doesn't refer.", "Cụm chỉ loại: nói về cả loài, không phải cá thể, nên không quy chiếu.", "The whale is the largest mammal."]]],
 ["Utterance, sentence, proposition", [
  ["Utterance", "Something actually said by one person, with a pause before and after.", "Phát ngôn: lời thực sự được một người nói ra, có khoảng lặng trước và sau.", "'Hello!' said by Lan this morning."],
  ["Features of utterances", "Can be a word, a phrase, a sentence, several sentences, or a broken fragment. Has a time, place, speed, loudness and accent.", "Có thể là một từ, cụm từ, câu, nhiều câu hoặc mảnh câu. Có thời gian, nơi chốn, tốc độ, âm lượng, giọng.", "'Not much.' is an utterance."],
  ["Nonsense is not an utterance", "Sounds that belong to no language don't count.", "Chuỗi âm không thuộc ngôn ngữ nào thì không phải phát ngôn.", "'Pxgotmgt'."],
  ["Sentence", "An abstract, grammatically complete string of words expressing a complete thought.", "Câu: chuỗi từ trừu tượng, đúng và đủ ngữ pháp, diễn đạt một ý trọn vẹn.", "I would like a cup of coffee."],
  ["Non-sentences", "Fragments are not sentences; we understand them as short forms of full sentences.", "Mảnh câu không phải câu; ta hiểu chúng như dạng rút gọn của câu đầy đủ.", "\"Coffee, please\" = \"I would like coffee, please.\""],
  ["Sentence has no time or loudness", "A sentence belongs to a language but is never loud, slow, or said at a place.", "Câu thuộc về một ngôn ngữ nhưng không có âm lượng, tốc độ hay địa điểm.", "You can't talk about a 'loud sentence', only a loud utterance."],
  ["Notation: 'quotes' vs italics", "Single quotes = utterance. Italics = sentence or word.", "Dấu nháy đơn = phát ngôn. Chữ nghiêng = câu hoặc từ.", "'Help!' (utterance) vs <i>Help</i> (sentence)."],
  ["Proposition", "The basic idea that a statement describes; it can be true or false.", "Mệnh đề: ý cơ bản mà một câu trần thuật mô tả; có thể đúng hoặc sai.", "\"Harry took out the garbage\" describes Harry + garbage + taking out."],
  ["State of affairs", "The situation described: who or what is involved and what happens.", "Sự tình: tình huống được mô tả: ai/cái gì tham gia và việc gì xảy ra.", "Mary loving Tom is one state of affairs."],
  ["Assert", "When you say a statement, you claim its proposition is true.", "Khẳng định: khi nói câu trần thuật, ta cho rằng mệnh đề đó đúng.", "'I'm afraid you've missed the bus' asserts that you missed it."],
  ["Same or different proposition?", "If one sentence can be true while the other is false, they are different propositions.", "Nếu có lúc câu này đúng mà câu kia sai thì chúng là hai mệnh đề khác nhau.", "\"John gave Mary a book\" = \"Mary was given a book by John\" (same)."],
  ["Questions and commands", "They contain a proposition but don't claim it is true.", "Câu hỏi và câu mệnh lệnh chứa mệnh đề nhưng không khẳng định nó đúng.", "'Can John go?' asks about \"John can go\"."],
  ["Propositions belong to no language", "Perfect translations share one proposition.", "Mệnh đề không thuộc ngôn ngữ nào; bản dịch chính xác có cùng mệnh đề.", "I'm cold = Tôi lạnh = Mir ist kalt."],
  ["Facts", "True propositions match facts; false ones don't.", "Mệnh đề đúng tương ứng với sự thật; mệnh đề sai thì không.", "\"Hanoi is the capital of Vietnam\" matches a fact."]]],
 ["Concepts and thinking", [
  ["Concept", "The idea of a word stored in the mind; not always a picture.", "Khái niệm: ý niệm về từ được lưu trong đầu; không phải lúc nào cũng là hình ảnh.", "We have a concept of \"justice\" without a picture of it."],
  ["Necessary and sufficient conditions", "Defining a word with a checklist; anything that ticks every box belongs.", "Điều kiện cần và đủ: định nghĩa bằng danh sách đặc điểm.", "zebra = animal + 4 legs + striped + eats plants."],
  ["Problem with checklists", "Other things may tick the same boxes.", "Vấn đề: vật khác cũng có thể có đủ các đặc điểm đó.", "Some other animals are also striped, four-legged plant-eaters."],
  ["Prototype", "The most typical example of a group; depends on culture and experience.", "Nguyên mẫu: ví dụ tiêu biểu nhất của một nhóm; phụ thuộc văn hóa và trải nghiệm.", "A sparrow is a more typical bird than a penguin."],
  ["Linguistic relativity", "The idea that your language shapes how you think.", "Thuyết tương đối ngôn ngữ: ngôn ngữ quyết định cách ta tư duy.", "Languages divide colours differently."],
  ["Language of thought hypothesis", "The idea that we can think without language, and words don't express everything we mean.", "Giả thuyết ngôn ngữ tư duy: ta có thể suy nghĩ mà không cần ngôn ngữ; lời nói không diễn tả hết ý.", "Babies and apes can think without words."]]]
];

SUM[3] = [
 ["Studying word meaning", [
  ["Lexical semantics", "The study of word meanings and how they connect to each other.", "Ngữ nghĩa từ vựng: nghiên cứu nghĩa của từ và mối liên hệ giữa chúng.", "How \"hot\", \"warm\" and \"cold\" relate."],
  ["Word categories", "Different kinds of words need different kinds of meaning description.", "Các loại từ khác nhau cần cách mô tả nghĩa khác nhau.", "Names (Mandela), nouns (dog), pronouns (we), logic words (not, all)."],
  ["Lexical entry", "A dictionary record of a word: pronunciation, grammar, meaning, and links to other words.", "Mục từ: bản ghi của từ gồm phát âm, ngữ pháp, nghĩa và quan hệ với từ khác.", "walk /wɔːk/, verb, 'move on foot', related to run, stroll."],
  ["Lexeme", "The basic dictionary word behind all its forms.", "Từ vị: từ gốc trong từ điển đứng sau mọi dạng của nó.", "walks, walking, walked = one lexeme: walk."],
  ["Collocation", "Words that naturally go together; this limits meaning.", "Kết hợp từ: các từ thường đi chung với nhau, làm giới hạn nghĩa.", "strong tea (not powerful tea)."],
  ["Semantic shift", "Words stretch to new meanings in new contexts.", "Chuyển nghĩa: từ mở rộng sang nghĩa mới trong ngữ cảnh mới.", "a morning run vs a run on the dollar."]]],
 ["Same form, different meanings", [
  ["Homonymy", "Two words that look or sound the same but have unrelated meanings.", "Đồng âm: hai từ giống nhau về hình thức nhưng nghĩa không liên quan.", "bat (animal) / bat (for baseball)."],
  ["Homograph", "Same spelling, different word.", "Đồng tự: viết giống nhau, là hai từ khác nhau.", "lap (body) / lap (a circuit); bear (verb) / bear (animal)."],
  ["Homophone", "Same sound, different word (often different spelling).", "Đồng âm (phát âm giống): phát âm giống nhau, là hai từ khác nhau.", "ring / wring; not / knot; flour / flower."],
  ["Polysemy", "One word with several related meanings.", "Đa nghĩa: một từ có nhiều nghĩa liên quan với nhau.", "foot of a person / of a bed / of a mountain."],
  ["How to tell them apart", "Related meanings = polysemy (one dictionary entry). Unrelated = homonymy (two entries). Etymology (word history) helps too.", "Nghĩa liên quan = đa nghĩa (một mục từ). Không liên quan = đồng âm (hai mục từ). Có thể xem nguồn gốc từ.", "bank (money) from Italian, bank (river) from Scandinavian → homonyms."],
  ["Vague cases", "Sometimes the link between meanings is hard to see.", "Đôi khi khó nhận ra mối liên hệ giữa các nghĩa.", "gay: 'cheerful' → 'homosexual' (the second came from the first)."]]],
 ["Same or similar meaning", [
  ["Synonymy", "Different words with the same or very similar meaning.", "Đồng nghĩa: các từ khác nhau có nghĩa giống hoặc gần giống.", "couch / sofa; big / large."],
  ["Synonyms differ in style", "One may be formal and the other casual.", "Từ đồng nghĩa có thể khác về phong cách trang trọng.", "purchase (formal) / buy (everyday)."],
  ["Synonyms differ in attitude", "One may sound positive and the other negative.", "Có thể khác về sắc thái tích cực/tiêu cực.", "slim (positive) / skinny (negative)."],
  ["Synonyms differ in collocation", "They don't always fit the same partner words.", "Không phải lúc nào cũng kết hợp được với cùng từ.", "deep sympathy = profound sympathy, but a deep river (not profound)."],
  ["Euphemism", "A softer, more polite word for something unpleasant.", "Uyển ngữ: từ nhẹ nhàng, lịch sự hơn để nói về điều khó nghe.", "passed away (died); let go (fired); restroom (toilet)."]]],
 ["Opposites (antonymy)", [
  ["Antonymy", "Words with opposite meanings.", "Trái nghĩa: các từ có nghĩa đối lập.", "hot / cold; buy / sell."],
  ["Complementary antonyms", "Either-or opposites: if it's not one, it must be the other.", "Trái nghĩa bổ sung: không cái này thì chắc chắn là cái kia.", "dead / alive; pass / fail; win / lose."],
  ["Gradable antonyms", "Opposites on a scale with steps in between; 'very' works.", "Trái nghĩa thang độ: hai đầu một thang, có mức ở giữa; dùng được 'rất'.", "hot – warm – cool – cold; tall / short."],
  ["Reverses", "Opposite directions of movement or action.", "Trái nghĩa đảo chiều: hành động/chuyển động theo hướng ngược nhau.", "come / go; up / down; fill / empty."],
  ["Converses", "One relationship seen from each side; each needs the other.", "Trái nghĩa tương hỗ: một quan hệ nhìn từ hai phía; cái này cần cái kia.", "buy / sell; teacher / student; above / below."],
  ["Taxonomic sisters", "Words at the same level in a group.", "Các từ ngang hàng trong cùng một nhóm phân loại.", "red / blue / green; cat / dog; Monday / Tuesday."]]],
 ["Inclusion and parts", [
  ["Hyponymy", "\"A kind of\" relation: the specific word is included in the general word.", "Quan hệ bao hàm: \"là một loại\"; từ cụ thể nằm trong từ chung.", "A tulip is a kind of flower."],
  ["Hyponym", "The more specific word.", "Từ hạ danh: từ cụ thể hơn.", "tulip, rose, daisy."],
  ["Superordinate (hypernym)", "The more general word.", "Từ thượng danh: từ khái quát hơn.", "flower."],
  ["Meronymy", "\"A part of\" relation.", "Quan hệ bộ phận – tổng thể: \"là một phần của\".", "A petal is part of a flower; a wheel is part of a car."],
  ["Hyponymy vs meronymy test", "Say \"X is a kind of Y\" (hyponymy) or \"X is a part of Y\" (meronymy).", "Thử nói \"X là một loại Y\" (bao hàm) hay \"X là một phần của Y\" (bộ phận).", "An eagle is a kind of bird; a wing is a part of a bird."],
  ["Member–collection", "One member and the group it belongs to.", "Thành viên – tập hợp.", "ship – fleet; tree – forest; sheep – flock."],
  ["Portion–mass", "A unit or piece of something uncountable.", "Phần – khối: một đơn vị của vật không đếm được.", "grain – sand; drop – water; sheet – paper."]]],
 ["Word families (derivation)", [
  ["State", "An adjective describing a condition.", "Trạng thái: tính từ mô tả một tình trạng.", "The road is wide."],
  ["Inchoative", "A verb for becoming that state.", "Động từ khởi phát: trở nên có trạng thái đó.", "The road widened."],
  ["Causative", "A verb for making something become that state.", "Động từ gây khiến: làm cho cái gì trở nên như vậy.", "The council widened the road."],
  ["Resultative adjective", "An adjective describing the state after an action.", "Tính từ kết quả: mô tả trạng thái sau hành động.", "opened, broken, tired."],
  ["Agentive noun", "A noun for the person who does the action, made with -er/-or.", "Danh từ chỉ người làm, tạo bằng -er/-or.", "teach → teacher; act → actor."]]]
];

SUM[4] = [
 ["What speakers know about sentences", [
  ["Synonymy (sentences)", "Two sentences with the same meaning.", "Câu đồng nghĩa: hai câu có cùng nghĩa.", "My brother is a bachelor = My brother has never married."],
  ["Entailment", "If sentence A is true, sentence B must be true too.", "Kéo theo: nếu câu A đúng thì câu B chắc chắn đúng.", "The emperor was assassinated → The emperor is dead."],
  ["Contradiction (two sentences)", "Two sentences that can't both be true.", "Mâu thuẫn: hai câu không thể cùng đúng.", "Sebastian just came from Rome / Sebastian has never been to Rome."],
  ["Presupposition", "Something taken for granted before the sentence is said.", "Tiền giả định: điều được mặc nhiên coi là đúng trước khi nói câu.", "I regret eating your sandwich → I ate your sandwich."],
  ["Tautology", "Always true but says nothing new.", "Câu hằng đúng (lặp thừa): luôn đúng nhưng không cho thông tin mới.", "Rich people are rich. Ireland is Ireland."],
  ["Self-contradiction", "A sentence that says something and its opposite at once.", "Câu tự mâu thuẫn: vừa nói điều gì vừa phủ nhận nó.", "He's a murderer but he's never killed anyone."]]],
 ["Two kinds of truth", [
  ["Analytic sentence", "True just because of what the words mean; no need to check the world.", "Câu phân tích: đúng chỉ nhờ nghĩa của từ; không cần kiểm tra thực tế.", "My father is a man. A square has four sides."],
  ["Necessary / a priori truth", "Other names for analytic truth: true before any experience.", "Tên khác của chân lý phân tích: đúng mà không cần kinh nghiệm.", "Either he's alive or he's dead."],
  ["Synthetic sentence", "You must check the real world to know if it's true.", "Câu tổng hợp: phải kiểm tra thực tế mới biết đúng hay sai.", "My father is a sailor. Ms. Nga is beautiful."],
  ["Empirical / a posteriori truth", "Other names for synthetic truth: known from experience.", "Tên khác của chân lý tổng hợp: biết nhờ kinh nghiệm.", "The train arrives at 10 p.m."],
  ["Contradiction (one sentence)", "False just because of what the words mean.", "Câu mâu thuẫn: sai chỉ vì nghĩa của từ.", "John is taller than himself."]]],
 ["Logic words (connectives)", [
  ["Logic works on propositions", "Logic studies the meanings of statements, not real speech events.", "Logic xét nghĩa của mệnh đề, không xét phát ngôn thực tế.", "\"Logical\" describes propositions, not utterances."],
  ["Connective", "A word that joins simple statements into a bigger one.", "Liên từ logic: từ nối các mệnh đề đơn thành mệnh đề phức.", "and, or, if…then."],
  ["Negation (not, ¬)", "Flips true to false and false to true.", "Phủ định: đổi đúng thành sai và ngược lại.", "Your car has not been stolen."],
  ["Conjunction (and, ∧)", "True only when both parts are true.", "Hội (và): chỉ đúng khi cả hai vế đều đúng.", "The house is on fire and the firemen are coming."],
  ["Inclusive or (∨)", "True if at least one part is true (maybe both).", "Tuyển (hoặc, bao hàm): đúng khi ít nhất một vế đúng.", "I'll see you today or tomorrow."],
  ["Exclusive or (∨e)", "True if exactly one part is true, not both.", "Tuyển loại trừ: đúng khi chỉ một vế đúng.", "Pay the fine or go to jail."],
  ["Material implication (→)", "\"If…then\": only false when the first part is true and the second is false.", "Kéo theo (nếu… thì): chỉ sai khi vế đầu đúng mà vế sau sai.", "If it rains, I'll go to the movies."],
  ["Biconditional (≡)", "\"If and only if\": true when both parts match (both true or both false).", "Tương đương (khi và chỉ khi): đúng khi hai vế cùng đúng hoặc cùng sai.", "We'll leave if and only if we're forced to."]]],
 ["Rules of inference (must know)", [
  ["Rule of inference", "A pattern where true premises always give a true conclusion.", "Quy tắc suy luận: mẫu lập luận mà tiền đề đúng thì kết luận chắc chắn đúng.", "Premises → conclusion."],
  ["Modus ponens", "If P then Q. P is true. So Q.", "Nếu P thì Q. P đúng. Vậy Q đúng.", "If Arnd left early, he's in the pub. He left early. → He's in the pub."],
  ["Modus tollens", "If P then Q. Q is false. So P is false.", "Nếu P thì Q. Q sai. Vậy P sai.", "If I went to Hanoi, I went to Vietnam. I didn't go to Vietnam. → I didn't go to Hanoi."],
  ["Hypothetical syllogism (chain)", "If P then Q; if Q then R. So if P then R.", "Nếu P thì Q; nếu Q thì R. Vậy nếu P thì R.", "If it rains we won't camp; no camping → no tent. So if it rains, no tent."],
  ["Disjunctive syllogism", "P or Q. Not P. So Q.", "P hoặc Q. Không phải P. Vậy là Q.", "The book is on the desk or the shelf. Not the desk. → The shelf."],
  ["Affirming the consequent (mistake)", "If P then Q. Q is true. So P. This is NOT valid.", "Lỗi khẳng định hậu quả: nếu P thì Q; Q đúng; suy ra P là SAI.", "If David is a musician he plays an instrument. He plays one ⇏ musician."]]],
 ["Entailment in detail", [
  ["Entailment truth table", "A true → B true. B false → A false. A false → B could be anything.", "A đúng → B đúng. B sai → A sai. A sai → B đúng hay sai đều được.", "I saw my father (A) → I saw someone (B)."],
  ["3 steps to check entailment", "1) If A is true, is B automatically true? 2) If B is false, is A false? If both yes → A entails B.", "1) A đúng thì B có chắc đúng không? 2) B sai thì A có sai không? Cả hai đều có → A kéo theo B.", "assassinated the emperor → the emperor died."],
  ["One-way entailment", "A gives B, but B doesn't give A.", "Kéo theo một chiều: A suy ra B nhưng B không suy ra A.", "I bought a dog → I bought an animal (not the reverse)."],
  ["Two-way entailment", "A and B give each other = paraphrase.", "Kéo theo hai chiều = câu đồng nghĩa.", "The Etruscans built this tomb ⇔ This tomb was built by the Etruscans."],
  ["Lexical source", "The relation comes from word meanings.", "Nguồn từ vựng: quan hệ đến từ nghĩa của từ.", "dog → animal; assassinate → die."],
  ["Syntactic source", "The relation comes from sentence structure.", "Nguồn cú pháp: quan hệ đến từ cấu trúc câu.", "active ⇔ passive."],
  ["Paraphrase", "Sentences that entail each other: same meaning, different words or structure.", "Câu diễn đạt lại: kéo theo lẫn nhau, cùng nghĩa khác cách nói.", "Alice owns this book ⇔ This book belongs to Alice."],
  ["Making contradictions", "Add a negative word or use an opposite word.", "Tạo mâu thuẫn bằng cách thêm từ phủ định hoặc dùng từ trái nghĩa.", "Mr Jones stole my car / did not steal it; alive / dead."]]],
 ["Presupposition in detail", [
  ["Negation test", "Make A negative. If B still holds → presupposition. If B is no longer sure → entailment.", "Phủ định câu A. Nếu B vẫn đúng → tiền giả định. Nếu B không còn chắc → kéo theo.", "The mayor isn't in town → there is still a mayor (presupposition)."],
  ["Presupposition truth table", "A true or false → B is still true.", "A đúng hay sai thì B vẫn đúng.", "John's brother (has not) got back from Texas → John has a brother."],
  ["Semantic vs pragmatic view", "Semantic view: a property of sentences (speaker's side). Pragmatic view: part of communication between people (listener's side).", "Quan điểm ngữ nghĩa: thuộc tính của câu. Quan điểm ngữ dụng: thuộc về giao tiếp giữa người với người.", "Same presupposition, studied from two angles."],
  ["Presupposition failure", "When the assumed thing doesn't exist, the sentence sounds odd.", "Tiền giả định thất bại: khi điều được giả định không tồn tại, câu nghe kỳ lạ.", "The King of France is bald. → \"What king?\""],
  ["Trigger: names", "Using a name assumes the person exists.", "Tên riêng: giả định người đó tồn tại.", "Ronald is (not) rich → Ronald exists."],
  ["Trigger: cleft sentence", "\"It was X that…\" assumes the rest is true.", "Câu chẻ \"It was X that…\" giả định phần còn lại là đúng.", "It was his behaviour with frogs that disgusted me → he behaved somehow with frogs."],
  ["Trigger: pseudo-cleft", "\"What … was X\" works the same way.", "Câu chẻ giả \"What … was X\" cũng vậy.", "What disgusted me was his behaviour with frogs."],
  ["Trigger: time and comparison clauses", "before/after/since clauses and comparisons assume their content.", "Mệnh đề thời gian và so sánh giả định nội dung của chúng.", "I rode a motorbike before you could walk → you can walk."],
  ["Trigger: special verbs", "regret, realize, blame, start, begin, stop assume something.", "Các động từ regret, realize, blame, start, begin, stop.", "Sean realized Miranda was rich → Miranda was rich."]]]
];
