/* Outils de contenu + oral (sons, missions, sujets de parole, écoute) */
ME.merge = function(base, extra){
  const out = {};
  Object.keys(base || {}).forEach(k => { if (k !== "blocks" && k !== "mission") out[k] = Array.isArray(base[k]) ? base[k].slice() : base[k]; });
  Object.keys(extra).forEach(k => {
    if (Array.isArray(extra[k]) && Array.isArray(out[k])) out[k] = out[k].concat(extra[k]);
    else out[k] = extra[k];
  });
  if (!out.mission && base && base.mission) out.mission = base.mission;
  return out;
};

/* ---------------- Prononciation ---------------- */
ME.sounds = [
  {id:"th", ipa:"θ ð", title:"Le son th", sub:"think, this, three, the",
    blocks:[
      {t:"p", x:"Le **th** n'existe pas en français. Les Français le remplacent par « s », « z » ou « f » : *I sink* au lieu de *I think*. Ça change le sens !"},
      {t:"tip", label:"Comment faire", x:"Pose le **bout de la langue entre les dents**, et souffle. Exagère au début : ça doit te sembler ridicule, c'est normal."},
      {t:"sound", ipa:"/θ/", label:"th dur (on souffle, sans voix)", when:"think, three, thanks, month, both", words:["think","three","thanks","month"]},
      {t:"sound", ipa:"/ð/", label:"th doux (avec la voix, ça vibre)", when:"the, this, that, mother, together", words:["the","this","mother","together"]}
    ],
    pairs:[["think","sink"],["three","free"],["thank","sank"],["thin","fin"],["they","day"],["though","dough"],["mouth","mouse"],["path","pass"]],
    sents:["I think three things are wrong.","Thanks for this, mate.","My brother and my mother are together.","The weather is better this month."]},
  {id:"h", ipa:"h", title:"Le h qu'on entend", sub:"hello, house, happy, have",
    blocks:[
      {t:"p", x:"En anglais, le **h se prononce** : c'est un petit souffle, comme quand tu embues une vitre. Sans lui, *I'm hungry* devient *I'm angry* !"},
      {t:"tip", label:"Astuce", x:"Mets ta main devant la bouche : tu dois sentir l'air sur *hat*, pas sur *at*. Et attention à l'inverse : ne rajoute pas de h devant *I*, *apple* ou *Australia*."}
    ],
    pairs:[["hungry","angry"],["heat","eat"],["hair","air"],["hill","ill"],["hold","old"],["heart","art"],["hear","ear"],["hand","and"]],
    sents:["I'm hungry, not angry.","How's your house in Hungary?","He had a horrible headache.","Have a happy holiday!"]},
  {id:"ii", ipa:"ɪ iː", title:"Ship ou sheep ?", sub:"le i court et le i long",
    blocks:[
      {t:"p", x:"L'anglais a **deux i**. Le court /ɪ/ (*ship, live, it*) est relâché, presque entre « i » et « é ». Le long /iː/ (*sheep, leave, eat*) est un « i » bien tiré, plus long."},
      {t:"tip", label:"Pourquoi c'est important", x:"*I want to leave* (partir) ≠ *I want to live* (vivre). *Sheet* (une feuille) et *beach* (la plage) ont des cousins très gênants si tu fais le i court…"}
    ],
    pairs:[["ship","sheep"],["live","leave"],["fill","feel"],["sit","seat"],["bit","beat"],["chip","cheap"],["still","steal"],["it","eat"]],
    sents:["I live here but I leave tomorrow.","Sit in this seat, please.","These chips are cheap.","Feel free to fill it in."]},
  {id:"ed", ipa:"t d ɪd", title:"Le -ed du passé", sub:"worked, played, wanted",
    blocks:[
      {t:"p", x:"Le **-ed** ne se prononce presque jamais « èd ». Il y a 3 sons, et la règle est simple :"},
      {t:"sound", ipa:"/t/", label:"après p, k, f, s, sh, ch", when:"worked « workt », stopped, watched, missed", words:["worked","stopped","watched","missed"]},
      {t:"sound", ipa:"/d/", label:"après les autres sons", when:"played « pléid », lived, called, tried", words:["played","lived","called","tried"]},
      {t:"sound", ipa:"/ɪd/", label:"après t ou d : une syllabe en plus", when:"wanted « wan-tid », needed, decided", words:["wanted","needed","decided","visited"]}
    ],
    pairs:[["walk","walked"],["play","played"],["want","wanted"],["need","needed"],["stop","stopped"],["live","lived"],["start","started"],["call","called"]],
    sents:["I worked all day and watched a film.","We played cards and laughed a lot.","She wanted to visit Sydney.","They needed help, so I helped them."]},
  {id:"vw", ipa:"v w", title:"V ou W ?", sub:"very, west, wine, vine",
    blocks:[
      {t:"p", x:"Le **w** anglais se fait avec les lèvres arrondies, comme pour dire « ou » : *we* = « oui ». Le **v** se fait avec les dents sur la lèvre du bas."},
      {t:"tip", label:"Les mots pièges", x:"*one* (« ouane »), *once* (« ouanse »), *what* (« ouate »), *work* (« weurk »)."}
    ],
    pairs:[["west","vest"],["wine","vine"],["wet","vet"],["while","vile"],["worse","verse"],["wail","veil"]],
    sents:["We went west on Wednesday.","What a very wet weekend!","I want one glass of wine.","Will you work over the weekend?"]},
  {id:"stress", ipa:"ˈ", title:"L'accent des mots", sub:"PHO-to-graph, pho-TO-gra-pher",
    blocks:[
      {t:"p", x:"En français, toutes les syllabes ont la même force. En anglais, **une syllabe est plus forte** que les autres, et les autres sont écrasées. Si tu te trompes d'accent, on ne te comprend pas, même avec les bons sons."},
      {t:"words", items:[["**COM**-fortable","pas com-for-TA-ble"],["**VE**-ge-ta-ble","pas vé-gé-TA-ble"],["ho-**TEL**","comme en français"],["**IN**-te-res-ting","pas in-té-res-TING"],["Aus-**TRA**-li-a","« os-TRÉ-lia »"],["ad-**VER**-tise-ment / **AD**-ver-tise","ça change !"],["e-**CO**-no-my / e-co-**NO**-mic","l'accent bouge"]]},
      {t:"tip", label:"Astuce", x:"Écoute le mot et tape dans tes mains sur la syllabe forte."}
    ],
    pairs:[["desert","dessert"],["economy","economic"],["photograph","photographer"],["advertisement","advertise"],["comfortable","vegetable"]],
    sents:["This hotel is very comfortable.","Vegetables are interesting in Australia.","The economy is growing.","I need a photographer for the photo."]}
];

/* ---------------- Missions de conversation (une par jour) ---------------- */
ME.missions = [
  {t:"Présente-toi pendant 2 minutes : d'où tu viens, ce que tu étudies, ta vie à Győr, tes projets en Australie.", en:"We just met at a party in Győr. Ask me about myself: where I'm from, what I study, my life in Hungary and my plans."},
  {t:"Raconte ton dernier week-end en détail : où tu es allé, avec qui, ce que vous avez fait. Uniquement au passé !", en:"You're my flatmate. Ask me what I did last weekend and dig into the details (where, who, what happened). I must use the past tense."},
  {t:"Entretien d'embauche pour un job de barista à Melbourne.", en:"You are the manager of a busy café in Melbourne interviewing me for a barista job. Ask typical interview questions (experience, availability, strengths, why Australia)."},
  {t:"Appelle une agence pour visiter une chambre en colocation à Sydney.", en:"You're a real estate agent in Sydney. I'm calling about a room for rent in a share house. Answer my questions about rent, bond, bills, lease and inspection times."},
  {t:"Ouvre un compte bancaire en Australie et demande ton Tax File Number.", en:"You work at a bank in Brisbane. I'm a new arrival on a Working Holiday visa and I want to open an account. Ask for ID, explain the account, and tell me about the TFN."},
  {t:"Débat amical : vaut-il mieux vivre en ville ou à la campagne ? Défends ton avis.", en:"Let's have a friendly debate: is it better to live in a big city or in the countryside? Take the opposite side to mine and push back on my arguments."},
  {t:"Parle de tes projets pour l'année prochaine : utilise going to, will et might.", en:"Ask me about my plans for next year in Australia. Make me use future forms: going to, will, might, I'm planning to."},
  {t:"Explique ton intérêt pour le trading et les marchés à quelqu'un qui n'y connaît rien.", en:"You know nothing about finance. Ask me naive questions about trading and markets, and make me explain simply."},
  {t:"Commande au restaurant, demande des conseils, puis signale un problème avec ton plat.", en:"You're a waiter in a pub in Perth. Take my order, recommend something, then I'll complain politely about a problem with my meal."},
  {t:"Premier jour de travail dans une ferme (fruit picking) : pose des questions sur les horaires, la paie, les règles.", en:"You're my supervisor on my first day of fruit picking on a farm in Queensland. Explain the job, the roster, the pay rate and the rules. Use some Aussie slang."},
  {t:"Raconte une galère que tu as vécue (voyage, administration, Erasmus…) comme une histoire.", en:"Ask me to tell you about a time something went wrong for me (travel, paperwork, a bad day). Make me tell it like a story, with past continuous and past simple."},
  {t:"Small talk à l'arrêt de bus : météo, week-end, sport. Garde la conversation 3 minutes.", en:"We're two strangers waiting at a bus stop in Adelaide. Start small talk (weather, weekend, sport) in a natural Australian way and keep it going."},
  {t:"Décris ta journée type à Győr, puis compare-la à ta vie en France.", en:"Ask me to describe a typical day in Győr, then ask me to compare it with my life in France. Push me to use comparatives."},
  {t:"Chez le médecin : explique que tu es malade, décris les symptômes.", en:"You're a GP (doctor) in Australia. I'm a patient with a cold and a sore throat. Ask me about my symptoms and give simple advice."},
  {t:"Négocie : tu achètes une voiture d'occasion pour voyager en Australie.", en:"You're selling a used van on Gumtree in Australia. I want to buy it for a road trip. Let me ask questions and negotiate the price."},
  {t:"Donne ton avis sur un film ou une série que tu as vu(e) récemment.", en:"Ask me about a film or TV series I watched recently: the story, the characters, what I liked or didn't like, and whether you should watch it."},
  {t:"Parle de ta famille et de tes amis : qui ils sont, ce qu'ils font.", en:"Ask me about my family and friends: who they are, what they do, what they're like. Ask follow-up questions."},
  {t:"Tu te perds à Sydney : demande ton chemin et des infos sur les transports.", en:"I'm lost in Sydney CBD. You're a local. I'll ask for directions to Circular Quay and about public transport (Opal card, trains, ferries)."},
  {t:"Fais un pitch de 1 minute d'un projet business que tu as en tête, puis réponds aux questions.", en:"You're an investor. I'll pitch you a business idea in one minute. Then ask me tough but friendly questions about customers, costs and profit."},
  {t:"Raconte ce que tu ferais si tu gagnais 1 million (conditionnel : I would…).", en:"Ask me what I would do if I won a million dollars, if I could live anywhere, if I could change one thing. Make me use 'I would' and 'If I…'."}
];

/* ---------------- Sujets pour parler 30 secondes ---------------- */
ME.talks = [
  ["Tell me about yourself.","Parle-moi de toi.","I'm Mathis… / I'm from… / At the moment I'm…"],
  ["What do you usually do on weekends?","Que fais-tu d'habitude le week-end ?","Usually I… / On Saturdays… / Sometimes…"],
  ["Describe your flat in Győr.","Décris ton appart à Győr.","It's a… / There is… / What I like is…"],
  ["What did you do yesterday?","Qu'est-ce que tu as fait hier ?","Yesterday I… / Then… / After that…"],
  ["Why do you want to go to Australia?","Pourquoi veux-tu aller en Australie ?","I want to… because… / The main reason is…"],
  ["What's the best trip you've ever done?","Quel est le meilleur voyage que tu aies fait ?","The best trip was… / We went to… / It was amazing because…"],
  ["What kind of job would you like to do in Australia?","Quel genre de job aimerais-tu faire en Australie ?","I'd like to… / I think I'd be good at… / I've done…"],
  ["Describe a typical Hungarian or French dish.","Décris un plat hongrois ou français typique.","It's made with… / You eat it… / It tastes…"],
  ["What are you going to do this summer?","Que vas-tu faire cet été ?","I'm going to… / I might… / I'm planning to…"],
  ["Explain what trading is to a friend.","Explique ce qu'est le trading à un ami.","Basically… / You buy… / The idea is…"],
  ["What's the most difficult thing about Erasmus?","Qu'est-ce qui est le plus dur en Erasmus ?","The hardest thing is… / At first… / Now…"],
  ["If you could live anywhere, where would you live?","Si tu pouvais vivre n'importe où, où vivrais-tu ?","I would live in… because… / If I could…"],
  ["Tell me about a film you love.","Parle-moi d'un film que tu adores.","It's about… / The main character… / I love it because…"],
  ["How has your English changed since September?","Comment ton anglais a-t-il changé depuis septembre ?","Since September I've… / Now I can… / I still…"],
  ["What do you miss about France?","Qu'est-ce qui te manque de la France ?","I miss… / What I really miss is… / But…"],
  ["Describe your best friend.","Décris ton meilleur ami.","He's… / We met… / What I like about him is…"]
];

/* ---------------- Écoute : anglais parlé, vite et naturel ---------------- */
ME.listen = [
  ["How ya going, mate?","Ça va, mon pote ?"],
  ["No worries, I'll sort it out.","Pas de souci, je vais régler ça."],
  ["Wanna grab a coffee this arvo?","Tu veux prendre un café cet aprem ?"],
  ["I dunno what you're talking about.","Je ne sais pas de quoi tu parles."],
  ["We're gonna be late, hurry up!","On va être en retard, dépêche-toi !"],
  ["Can you give me a hand with this?","Tu peux me donner un coup de main ?"],
  ["I've gotta go, catch you later.","Je dois y aller, à plus tard."],
  ["What are you up to tonight?","Tu fais quoi ce soir ?"],
  ["That's heaps better, cheers!","C'est beaucoup mieux, merci !"],
  ["Hang on a sec, I'll be right back.","Attends une seconde, je reviens tout de suite."],
  ["I reckon it's gonna rain later.","Je pense qu'il va pleuvoir plus tard."],
  ["Do you want me to pick you up?","Tu veux que je passe te chercher ?"],
  ["Sorry, could you say that again?","Désolé, tu peux répéter ?"],
  ["It's not a big deal, don't worry about it.","Ce n'est pas grave, ne t'en fais pas."],
  ["Let me know if you need anything.","Dis-moi si tu as besoin de quoi que ce soit."],
  ["I'm a bit tired, I didn't sleep much.","Je suis un peu fatigué, je n'ai pas beaucoup dormi."]
];
