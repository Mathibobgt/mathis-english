/* Section 8 — Poser des questions : la machine à questions */
ME.unit({
  id:"u47", sec:8, title:"Do / Does : les questions au présent", sub:"Do you…? Does she…? Does it…?", fiche:"machine-questions",
  words:[
    ["Do you…?","Est-ce que tu… ? (I, you, we, they)"],["Does he / she / it…?","Est-ce qu'il / elle… ? (3e personne)"],["Yes, I do.","Oui. (réponse courte)"],["No, she doesn't.","Non. (réponse courte)"],
    ["Does it work?","Ça marche ?"],["Does it hurt?","Ça fait mal ?"],["Do you like it?","Ça te plaît ?"],["Does she know?","Elle est au courant ?"],
    ["Do they live here?","Ils habitent ici ?"],["Does it matter?","C'est important ?"],["Do you mind?","Ça te dérange ?"],["Does he speak English?","Il parle anglais ?"]
  ],
  sents:[
    ["Do you speak English?","Tu parles anglais ?|Est-ce que tu parles anglais ?"],
    ["Does she work here?","Elle travaille ici ?|Est-ce qu'elle travaille ici ?"],
    ["Does it hurt?","Ça fait mal ?|Est-ce que ça fait mal ?"],
    ["Does it work?","Ça marche ?|Est-ce que ça marche ?"],
    ["Do they live in Sydney?","Ils habitent à Sydney ?|Est-ce qu'ils habitent à Sydney ?"],
    ["Do you like your job?","Tu aimes ton travail ?|Est-ce que tu aimes ton travail ?"],
    ["Does your brother play football?","Ton frère joue au foot ?|Est-ce que ton frère joue au foot ?"],
    ["Do we need a ticket?","On a besoin d'un ticket ?|Est-ce qu'on a besoin d'un ticket ?"],
    ["Does the bus stop here?","Le bus s'arrête ici ?|Est-ce que le bus s'arrête ici ?"],
    ["Do you mind if I sit here?","Ça te dérange si je m'assois ici ?"],
    ["Does it matter?","C'est important ?|Est-ce que c'est important ?"],
    ["Does your flat have a balcony?","Ton appart a un balcon ?|Est-ce que ton appart a un balcon ?"],
    ["Do you want a coffee?","Tu veux un café ?|Est-ce que tu veux un café ?"],
    ["Does Nastya know?","Nastya est au courant ?|Est-ce que Nastya sait ?"]
  ],
  gram:[
    ["___ you like sushi?","Do","Does|Are","you → **Do**."],
    ["___ she live in Paris?","Does","Do|Is","she → **Does**."],
    ["___ it work?","Does","Do|Is","it = 3e personne (comme he / she) → **Does**."],
    ["Does he ___ English?","speak","speaks|speaking","Après *does*, le verbe reste **nu** (le -s est déjà dans does)."],
    ["___ your parents know?","Do","Does|Are","your parents = they → **Do**."],
    ["___ the shop open on Sunday?","Does","Do|Is it","the shop = it → **Does**."],
    ["Do you like it? — Yes, I ___.","do","like|am","Réponse courte : Yes, I **do**."],
    ["Does it hurt? — No, it ___.","doesn't","don't|isn't","Réponse courte : No, it **doesn't**."]
  ],
  fix:[
    ["You like pizza.","Do you like pizza?","Transforme : **Do** + sujet + verbe nu.","Transforme cette phrase en question."],
    ["She works in a café.","Does she work in a café?","*works* perd son -s : c'est **does** qui le prend.","Transforme cette phrase en question."],
    ["It hurts.","Does it hurt?","it → **Does** it + verbe nu.","Transforme cette phrase en question."],
    ["They live near the beach.","Do they live near the beach?","they → **Do**.","Transforme cette phrase en question."],
    ["The train stops at Central.","Does the train stop at Central?","the train = it → **Does**.","Transforme cette phrase en question."],
    ["Does she works here?","Does she work here?","Après *does* → verbe **nu**."],
    ["Do he speak English?","Does he speak English?","he → **Does**."],
    ["You like it?","Do you like it?","À l'écrit et en anglais correct, il faut **Do**."]
  ],
  talk:[
    ["Interview a flatmate: ask him 6 questions with do or does about his habits and his family.","Interroge un coloc : pose-lui 6 questions avec do ou does sur ses habitudes et sa famille.","Do you…? / Does your sister…? / Does it…?"]
  ],
  dialog:{scene:"Tu visites une chambre à louer à Bondi.", lines:[
    ["Jess","So, this is the room. What do you think?","Alors, voilà la chambre. T'en penses quoi ?"],
    ["me","It's nice! Does it get a lot of sun?","Elle est sympa ! Est-ce qu'elle a beaucoup de soleil ?","It's nice! Do it get a lot of sun?|It's nice! It gets a lot of sun?"],
    ["Jess","Yes, all afternoon.","Oui, tout l'après-midi."],
    ["me","Great. Do you all work during the day?","Super. Vous travaillez tous la journée ?","Great. Does you all work during the day?|Great. You all work in the day?"],
    ["Jess","Yeah, mostly. Tom works nights though.","Ouais, surtout. Tom travaille de nuit par contre."],
    ["me","OK. Does he make a lot of noise?","OK. Est-ce qu'il fait beaucoup de bruit ?","OK. Does he makes a lot of noise?|OK. Do he make a lot of noise?"],
    ["Jess","No, he's super quiet.","Non, il est hyper calme."]
  ]},
  mission:"Aujourd'hui, pose au moins 5 vraies questions avec *Do you…?* et *Does it…?* (au café, à un pote, en cours)."
});

ME.unit({
  id:"u48", sec:8, title:"Did : toutes les questions au passé", sub:"Did you…? Did it work? Where did you go?", fiche:"machine-questions",
  words:[
    ["Did you…?","Est-ce que tu as… ? (passé, pour tout le monde)"],["Did it work?","Ça a marché ?"],["Did you sleep well?","Tu as bien dormi ?"],["Did you have fun?","Tu t'es bien amusé ?"],
    ["Where did you go?","Où es-tu allé ?"],["What did you do?","Qu'est-ce que tu as fait ?"],["When did you arrive?","Quand es-tu arrivé ?"],["Why did you leave?","Pourquoi es-tu parti ?"],
    ["Yes, I did.","Oui. (réponse courte)"],["No, it didn't.","Non. (réponse courte)"],["Did you see that?","T'as vu ça ?"],["Did I miss something?","J'ai raté quelque chose ?"]
  ],
  sents:[
    ["Did you sleep well?","Tu as bien dormi ?|As-tu bien dormi ?"],
    ["Did it work?","Ça a marché ?|Est-ce que ça a marché ?"],
    ["Did you have fun last night?","Tu t'es bien amusé hier soir ?"],
    ["Where did you go on holiday?","Où es-tu allé en vacances ?|T'es allé où en vacances ?"],
    ["What did you eat?","Qu'est-ce que tu as mangé ?|Tu as mangé quoi ?"],
    ["When did you arrive?","Quand es-tu arrivé ?|Tu es arrivé quand ?"],
    ["Did she call you?","Elle t'a appelé ?|Est-ce qu'elle t'a appelé ?"],
    ["Why did you leave so early?","Pourquoi tu es parti si tôt ?"],
    ["Did they pay the rent?","Ils ont payé le loyer ?|Est-ce qu'ils ont payé le loyer ?"],
    ["How did you meet?","Comment vous vous êtes rencontrés ?"],
    ["Did you see that?","T'as vu ça ?|Tu as vu ça ?"],
    ["Who did you go with?","Avec qui tu y es allé ?"],
    ["Did I miss something?","J'ai raté quelque chose ?"],
    ["What time did the film start?","À quelle heure le film a commencé ?"]
  ],
  gram:[
    ["___ you go out last night?","Did","Do|Were","Passé → **Did**, pour tout le monde."],
    ["Did you ___ the match?","watch","watched|watching","Après *did*, verbe **nu** (did porte déjà le passé)."],
    ["Where did you ___ last summer?","go","went|gone","*did* + **go** (jamais *did… went*)."],
    ["___ it rain yesterday?","Did","Was|Does","Passé + verbe *rain* → **Did** it rain?"],
    ["What ___ she say?","did","does said|was","Question au passé → What **did** she say?"],
    ["Did she call? — No, she ___.","didn't","doesn't|wasn't","Réponse courte : No, she **didn't**."],
    ["How ___ you meet your girlfriend?","did","were|do","Passé → How **did** you meet…?"],
    ["Did you ___ fun?","have","had|has","did + **have**."]
  ],
  fix:[
    ["You slept well.","Did you sleep well?","Passé → **Did** + sujet + verbe nu (slept → sleep).","Transforme cette phrase en question."],
    ["It worked.","Did it work?","worked → **Did it work**?","Transforme cette phrase en question."],
    ["She went to the beach.","Did she go to the beach?","went → **did… go**.","Transforme cette phrase en question."],
    ["They bought a van.","Did they buy a van?","bought → **did… buy**.","Transforme cette phrase en question."],
    ["You met him in Sydney.","Did you meet him in Sydney?","met → **did… meet**.","Transforme cette phrase en question."],
    ["Did you went to class?","Did you go to class?","Un seul passé : *did* + **go**."],
    ["Where you went?","Where did you go?","Il faut **did** : Where **did** you **go**?"],
    ["Did it worked?","Did it work?","Après *did* → verbe nu."]
  ],
  talk:[
    ["Ask a friend 6 questions about his last weekend, all with did.","Pose 6 questions à un ami sur son dernier week-end, toutes avec did.","Where did you…? / Did you…? / What did you…? / Who did you…?"],
    ["Ask your mum 5 questions about her day yesterday.","Pose 5 questions à ta mère sur sa journée d'hier.","Did you…? / What did you…? / How did it go?"]
  ],
  dialog:{scene:"Lundi matin, ta collègue revient de vacances.", lines:[
    ["Kate","Morning! I'm back!","Salut ! Je suis de retour !"],
    ["me","Welcome back! Where did you go?","Bon retour ! Tu es allée où ?","Welcome back! Where you went?|Welcome back! Where did you went?"],
    ["Kate","Bali, with my sister.","À Bali, avec ma sœur."],
    ["me","Nice! Did you have a good time?","Sympa ! Tu t'es bien amusée ?","Nice! Did you had a good time?|Nice! You had a good time?"],
    ["Kate","Amazing. We surfed every day.","Incroyable. On a surfé tous les jours."],
    ["me","Wow. Did it rain at all?","Waouh. Il a plu un peu ?","Wow. Was it rain at all?|Wow. Did it rained at all?"],
    ["Kate","Just once. And what did you do?","Juste une fois. Et toi, tu as fait quoi ?"]
  ]},
  mission:"Ce soir, appelle ou écris à quelqu'un et pose-lui 3 questions avec *did* : *Did you…? What did you…? How did it go?*"
});

ME.unit({
  id:"u49", sec:8, title:"Be : Is it…? Are you…? Was it…?", sub:"Avec be, pas de do : on inverse", fiche:"machine-questions",
  words:[
    ["Are you…?","Tu es… ? Est-ce que tu es… ?"],["Is it…?","C'est… ? Est-ce que c'est… ?"],["Is she…?","Elle est… ?"],["Are they…?","Ils sont… ?"],
    ["Was it…?","C'était… ?"],["Were you…?","Tu étais… ?"],["Is there…?","Il y a… ?"],["Are there…?","Il y a… ? (pluriel)"],
    ["Yes, it is.","Oui. (réponse courte)"],["No, I'm not.","Non. (réponse courte)"],["Are you OK?","Ça va ? Tu vas bien ?"],["Is it far?","C'est loin ?"]
  ],
  sents:[
    ["Are you tired?","Tu es fatigué ?|Es-tu fatigué ?"],
    ["Is it far?","C'est loin ?|Est-ce que c'est loin ?"],
    ["Is it expensive?","C'est cher ?|Est-ce que c'est cher ?"],
    ["Was it good?","C'était bien ?|C'était bon ?"],
    ["Were you at home?","Tu étais à la maison ?"],
    ["Is she your sister?","C'est ta sœur ?|Est-ce que c'est ta sœur ?"],
    ["Are they ready?","Ils sont prêts ?|Est-ce qu'ils sont prêts ?"],
    ["Is there a bank near here?","Il y a une banque près d'ici ?"],
    ["Are there any questions?","Il y a des questions ?|Est-ce qu'il y a des questions ?"],
    ["Is it raining?","Il pleut ?|Est-ce qu'il pleut ?"],
    ["Are you coming tonight?","Tu viens ce soir ?"],
    ["Was the exam hard?","L'examen était dur ?|Est-ce que l'examen était difficile ?"],
    ["Is it open on Sundays?","C'est ouvert le dimanche ?"],
    ["Were they late?","Ils étaient en retard ?"]
  ],
  gram:[
    ["___ you hungry?","Are","Do|Is","*hungry* est un adjectif → verbe *be* : **Are** you…?"],
    ["___ it far from here?","Is","Does|Are","*far* (adjectif) → **Is** it…? (pas *does*)"],
    ["___ it good yesterday?","Was","Did|Were","Passé de *is* → **Was** it…?"],
    ["___ you at the party?","Were","Did|Was","Passé de *are* → **Were** you…?"],
    ["___ it raining?","Is","Does|Do","*raining* (-ing) → **Is** it raining?"],
    ["___ there a supermarket nearby?","Is","Does|Has","Il y a (singulier) → **Is there**…?"],
    ["Is it expensive? — No, it ___.","isn't","doesn't|not","Réponse courte avec be : No, it **isn't**."],
    ["Were you tired? — Yes, I ___.","was","were|did","I → **was**."]
  ],
  fix:[
    ["It is far.","Is it far?","Avec *be*, on inverse simplement : **Is it**…?","Transforme cette phrase en question."],
    ["You are French.","Are you French?","On inverse : **Are you**…?","Transforme cette phrase en question."],
    ["It was expensive.","Was it expensive?","Passé : **Was it**…?","Transforme cette phrase en question."],
    ["They were at home.","Were they at home?","**Were they**…?","Transforme cette phrase en question."],
    ["There is a pharmacy here.","Is there a pharmacy here?","**Is there**…?","Transforme cette phrase en question."],
    ["Does it is far?","Is it far?","Jamais *does* avec *be*."],
    ["Do you are tired?","Are you tired?","Avec *be*, pas de *do*."],
    ["Did it was good?","Was it good?","Avec *be* au passé : **Was it**…?"]
  ],
  talk:[
    ["You're visiting a flat. Ask 6 questions with is it, is there and are there.","Tu visites un appart. Pose 6 questions avec is it, is there et are there.","Is it…? / Is there a…? / Are there any…?"]
  ],
  dialog:{scene:"Tu demandes ton chemin à Melbourne.", lines:[
    ["Local","Hi, are you lost?","Salut, tu es perdu ?"],
    ["me","A bit! Is the museum far from here?","Un peu ! Le musée est loin d'ici ?","A bit! Does the museum is far from here?|A bit! The museum is far from here, no?"],
    ["Local","No, it's a ten-minute walk.","Non, c'est à dix minutes à pied."],
    ["me","Great. Is it open today?","Super. Il est ouvert aujourd'hui ?","Great. Does it open today is?|Great. It is open today?"],
    ["Local","Yes, until five.","Oui, jusqu'à cinq heures."],
    ["me","And is there a café nearby?","Et il y a un café à côté ?","And there is a café nearby?|And does there a café nearby?"],
    ["Local","Heaps! It's Melbourne!","Plein ! C'est Melbourne !"]
  ]},
  mission:"Pose 3 questions à quelqu'un avec *Is it…?*, *Is there…?* et *Was it…?*"
});

ME.unit({
  id:"u50", sec:8, title:"Les mots interrogatifs", sub:"where, what, when, who, why, how, which + how much, how long…", fiche:"mots-interrogatifs",
  words:[
    ["where","où"],["what","quoi, que, quel"],["when","quand"],["who","qui"],
    ["why","pourquoi"],["how","comment"],["which","lequel, quel (choix)"],["whose","à qui"],
    ["how much","combien (indénombrable, prix)"],["how many","combien (dénombrable)"],["how long","combien de temps"],["how often","tous les combien"]
  ],
  sents:[
    ["Where do you live?","Où est-ce que tu habites ?|Tu habites où ?"],
    ["What do you do?","Qu'est-ce que tu fais dans la vie ?"],
    ["When does the shop close?","Quand ferme le magasin ?|Le magasin ferme quand ?"],
    ["Who is your best friend?","Qui est ton meilleur ami ?|C'est qui ton meilleur ami ?"],
    ["Why are you laughing?","Pourquoi tu ris ?"],
    ["How do you say this in English?","Comment on dit ça en anglais ?"],
    ["Which one do you want?","Lequel tu veux ?|Lequel veux-tu ?"],
    ["Whose phone is this?","À qui est ce téléphone ?|C'est le téléphone de qui ?"],
    ["How much is it?","C'est combien ?|Combien ça coûte ?"],
    ["How many people are coming?","Combien de personnes viennent ?"],
    ["How long does it take?","Combien de temps ça prend ?"],
    ["How often do you go to the gym?","Tous les combien tu vas à la salle ?"],
    ["What time is it?","Quelle heure est-il ?"],
    ["How far is the beach?","La plage est à quelle distance ?"]
  ],
  gram:[
    ["___ do you live? — In Győr.","Where","What|When","un lieu → **Where**."],
    ["___ is your birthday? — In May.","When","Where|What","un moment → **When**."],
    ["___ called you? — My boss.","Who","Whose|Which","une personne → **Who**."],
    ["___ are you sad? — Because I lost.","Why","How|What","une raison → **Why**."],
    ["___ is the rent? — $300 a week.","How much","How many|What cost","un prix → **How much**."],
    ["___ brothers do you have?","How many","How much|How lot","on peut compter → **How many**."],
    ["___ have you been here? — Four months.","How long","How much time do|When","une durée → **How long**."],
    ["___ do you go home? — Twice a year.","How often","How many|When often","une fréquence → **How often**."],
    ["___ one do you prefer, red or blue?","Which","What|Who","un choix limité → **Which**."]
  ],
  fix:[
    ["Where you live?","Where do you live?","Mot interrogatif + **do** + sujet + verbe."],
    ["What you did yesterday?","What did you do yesterday?","Passé → What **did** you **do**?"],
    ["How much people are there?","How many people are there?","*people* se compte → **How many**."],
    ["How many it costs?","How much does it cost?|How much is it?","Prix → **How much**."],
    ["Why you are late?","Why are you late?","Avec *be* → on inverse : Why **are you**…?"],
    ["How long time do you stay?","How long are you staying?|How long do you stay?","« combien de temps » → **How long** (sans *time*)."]
  ],
  talk:[
    ["Prepare 8 questions to ask a recruiter at the end of a job interview.","Prépare 8 questions à poser à un recruteur à la fin d'un entretien.","How many hours…? / When can I…? / What does… include? / How often…?"],
    ["Ask me about my life: use where, when, why, how long and how often.","Interroge-moi sur ma vie : utilise where, when, why, how long et how often.","Where…? / How long have…? / How often do…?"]
  ],
  dialog:{scene:"Entretien pour un job dans un hôtel, à la fin c'est toi qui poses les questions.", lines:[
    ["Manager","Do you have any questions for me?","Vous avez des questions ?"],
    ["me","Yes. How many hours a week is the job?","Oui. Le poste fait combien d'heures par semaine ?","Yes. How much hours a week is the job?|Yes. How many hours the job is?"],
    ["Manager","About thirty.","Environ trente."],
    ["me","And when does the first shift start?","Et quand commence le premier service ?","And when the first shift starts?|And when does the first shift starts?"],
    ["Manager","At six a.m.","À six heures du matin."],
    ["me","OK. How long is the trial period?","OK. Combien de temps dure la période d'essai ?","OK. How long time is the trial period?|OK. How much long is the trial?"],
    ["Manager","Two weeks. Any other questions?","Deux semaines. D'autres questions ?"]
  ]},
  mission:"Écris 10 questions que tu poserais à un Australien qui vit à Sydney, avec 10 mots interrogatifs différents."
});

ME.unit({
  id:"u51", sec:8, title:"Can, will, have… et les questions-réflexes", sub:"Can I…? Will you…? Have you ever…? isn't it?", fiche:"machine-questions",
  words:[
    ["Can I…?","Je peux… ?"],["Could you…?","Pourriez-vous… ?"],["Will you…?","Tu vas… ? / Tu veux bien… ?"],["Would you like…?","Voudrais-tu… ?"],
    ["Have you ever…?","As-tu déjà… ?"],["Have you finished?","Tu as fini ?"],["Should I…?","Je devrais… ?"],["Shall we…?","On… ? (proposition)"],
    ["…, isn't it?","…, non ? (avec is)"],["…, don't you?","…, non ? (avec un verbe au présent)"],["…, didn't you?","…, non ? (au passé)"],["What about…?","Et… ? Que dis-tu de… ?"]
  ],
  sents:[
    ["Can I pay by card?","Je peux payer par carte ?"],
    ["Could you help me?","Pourriez-vous m'aider ?|Tu pourrais m'aider ?"],
    ["Will you be there?","Tu seras là ?"],
    ["Would you like a drink?","Tu voudrais un verre ?|Voulez-vous boire quelque chose ?"],
    ["Have you ever been to Australia?","Es-tu déjà allé en Australie ?|Tu es déjà allé en Australie ?"],
    ["Have you finished your homework?","Tu as fini tes devoirs ?"],
    ["Should I bring something?","Je devrais apporter quelque chose ?|Je ramène quelque chose ?"],
    ["Shall we go?","On y va ?"],
    ["It's cold, isn't it?","Il fait froid, non ?|Il fait froid, hein ?"],
    ["You live here, don't you?","Tu habites ici, non ?"],
    ["You called her, didn't you?","Tu l'as appelée, non ?"],
    ["What about tomorrow?","Et demain ?|Que dis-tu de demain ?"],
    ["Can you speak more slowly?","Tu peux parler plus lentement ?"],
    ["How long have you lived here?","Depuis combien de temps tu habites ici ?"]
  ],
  gram:[
    ["___ I sit here?","Can","Do|Am","Permission → **Can** I…?"],
    ["___ you ever been to London?","Have","Did|Do","Expérience → **Have** you ever **been**…?"],
    ["Can you ___ me?","help","helping|to help","Après un modal → verbe **nu**."],
    ["___ you like some tea?","Would","Do|Will","Proposition polie → **Would** you like…?"],
    ["It's hot today, ___ it?","isn't","doesn't|is","it's → **isn't it**?"],
    ["You work here, ___ you?","don't","aren't|doesn't","verbe au présent → **don't you**?"],
    ["She called you, ___ she?","didn't","doesn't|wasn't","passé → **didn't she**?"],
    ["___ we go to the beach?","Shall","Do|Are","Proposition → **Shall** we…?"]
  ],
  fix:[
    ["You can help me.","Can you help me?","Modal : on inverse → **Can you**…?","Transforme cette phrase en question."],
    ["You have been to Japan.","Have you been to Japan?","Present perfect : on inverse → **Have you**…?","Transforme cette phrase en question."],
    ["She will come tomorrow.","Will she come tomorrow?","**Will she**…?","Transforme cette phrase en question."],
    ["Do you can swim?","Can you swim?","Pas de *do* avec un modal."],
    ["Have you ever went to Bali?","Have you ever been to Bali?","Après *have* → participe passé : **been**."],
    ["It's nice, no?","It's nice, isn't it?","En anglais : **isn't it?**"]
  ],
  talk:[
    ["Ask a new Erasmus friend 5 'Have you ever…?' questions.","Pose 5 questions « Have you ever… ? » à un nouvel ami Erasmus.","Have you ever been to…? / Have you ever tried…? / Have you ever…?"],
    ["Make small talk with 4 question tags.","Fais du small talk avec 4 question tags.","It's…, isn't it? / You…, don't you? / That was…, wasn't it?"]
  ],
  dialog:{scene:"Au barbecue d'un collègue australien.", lines:[
    ["Liam","Would you like a beer?","Tu voudrais une bière ?"],
    ["me","Yes please! Can I help with anything?","Oui, avec plaisir ! Je peux aider ?","Yes please! Do I can help with anything?|Yes please! I can help with something?"],
    ["Liam","No worries. Have you ever been to a real Aussie barbie?","Pas de souci. T'es déjà allé à un vrai barbecue australien ?"],
    ["me","Never! It's amazing, isn't it?","Jamais ! C'est génial, hein ?","Never! It's amazing, no?|Never! It's amazing, doesn't it?"],
    ["Liam","It is! Should I put more sausages on?","Carrément ! Je remets des saucisses ?"],
    ["me","Yes! Shall we eat outside?","Oui ! On mange dehors ?","Yes! Do we shall eat outside?|Yes! We eat outside, shall?"]
  ]},
  mission:"Utilise aujourd'hui *Have you ever…?* une fois et un *…, isn't it?* une fois dans une vraie conversation."
});
