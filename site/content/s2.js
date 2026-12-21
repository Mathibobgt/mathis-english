/* Section 2 — Raconter le passé */
ME.unit({
  id:"u6", sec:2, title:"Le prétérit régulier", sub:"worked, played, wanted", fiche:"preterit",
  words:[
    ["yesterday","hier"],["last night","hier soir"],["last week","la semaine dernière"],["two days ago","il y a deux jours"],
    ["to arrive","arriver"],["to visit","visiter, rendre visite"],["to stay","rester, loger"],["to travel","voyager"],
    ["to try","essayer"],["to decide","décider"],["to miss","rater, manquer"],["to enjoy","apprécier, aimer"]
  ],
  sents:[
    ["I worked all day yesterday.","J'ai travaillé toute la journée hier."],
    ["We visited Budapest last weekend.","Nous avons visité Budapest le week-end dernier."],
    ["She arrived two days ago.","Elle est arrivée il y a deux jours."],
    ["I missed the bus this morning.","J'ai raté le bus ce matin."],
    ["They stayed in a hostel.","Ils ont logé dans une auberge de jeunesse."],
    ["He called me last night.","Il m'a appelé hier soir."],
    ["We watched a film and laughed a lot.","On a regardé un film et on a beaucoup ri."],
    ["I tried to cook a Hungarian dish.","J'ai essayé de cuisiner un plat hongrois."],
    ["She decided to stay one more year.","Elle a décidé de rester une année de plus."],
    ["I really enjoyed the party.","J'ai vraiment aimé la soirée."],
    ["We travelled by train.","Nous avons voyagé en train."],
    ["The shop opened at nine.","Le magasin a ouvert à neuf heures."],
    ["I studied until midnight.","J'ai révisé jusqu'à minuit."],
    ["Prices increased last year.","Les prix ont augmenté l'année dernière."]
  ],
  gram:[
    ["Yesterday I ___ football.","played","play|plaied","Passé régulier : play → play**ed** (voyelle + y : on garde le y)."],
    ["She ___ English at school.","studied","studyed|studies","Consonne + y → **ied**."],
    ["We ___ the bus.","missed","miss|misted","Passé de miss → miss**ed**."],
    ["They ___ in Paris last year.","lived","liveed|live","Verbe en -e → on ajoute juste **d**."],
    ["I ___ to call you.","tried","tryed|try","try → tr**ied**."],
    ["He ___ the door.","stopped","stoped|stopt","Consonne doublée : stop → sto**pp**ed."],
    ["We ___ there two years ago.","travelled","travel|travelling","*two years ago* → passé : travell**ed** (traveled en américain)."],
    ["Last week the company ___ 20 people.","hired","hires|hireed","*Last week* → passé : hire**d**."]
  ],
  fix:[
    ["I work yesterday.","I worked yesterday.","*yesterday* → passé : work**ed**."],
    ["She studyed a lot.","She studied a lot.","study → stud**ied**."],
    ["We visit Prague last month.","We visited Prague last month.","*last month* → passé."],
    ["I have arrived yesterday.","I arrived yesterday.","Avec une date passée (*yesterday*), on utilise le prétérit, pas *have + participe*."],
    ["He stoped smoking.","He stopped smoking.","stop → sto**pp**ed."]
  ],
  talk:[
    ["What did you do last weekend? Use at least five verbs in -ed.","Qu'as-tu fait le week-end dernier ? Utilise au moins cinq verbes en -ed.","On Saturday I… / Then we… / In the evening I…"],
    ["Tell me about your first day in Győr.","Raconte-moi ton premier jour à Győr.","I arrived… / I walked… / I tried…"]
  ],
  dialog:{scene:"Lundi matin, ta pote Clara te parle du week-end.", lines:[
    ["Clara","Hey! How was your weekend?","Hey ! C'était comment ton week-end ?"],
    ["me","Great! I visited Vienna with some friends.","Super ! J'ai visité Vienne avec des amis.","Great! I visit Vienna with some friends.|Great! I have visited Vienna last weekend."],
    ["Clara","Oh nice! How did you get there?","Oh sympa ! Vous y êtes allés comment ?"],
    ["me","We travelled by train. It was cheap.","On a pris le train. C'était pas cher.","We travel by train. It is cheap.|We travelled with the train, it was not expensive no."],
    ["Clara","Did you like it?","Ça t'a plu ?"],
    ["me","Yes, I really enjoyed it. We walked all day!","Oui, j'ai vraiment aimé. On a marché toute la journée !","Yes, I really enjoy it. We walk all day!|Yes, I enjoyed really it."]
  ]},
  mission:"Raconte à quelqu'un ce que tu as fait hier, avec au moins 4 verbes réguliers au passé. Fais attention au son du -ed (*worked* = « workt »)."
});

ME.unit({
  id:"u7", sec:2, title:"Les verbes irréguliers", sub:"went, saw, had, bought… les 40 indispensables", fiche:"irreguliers",
  words:[
    ["go → went","aller → suis allé"],["see → saw","voir → ai vu"],["have → had","avoir → ai eu"],["get → got","obtenir, recevoir → ai eu"],
    ["buy → bought","acheter → ai acheté"],["eat → ate","manger → ai mangé"],["drink → drank","boire → ai bu"],["meet → met","rencontrer → ai rencontré"],
    ["take → took","prendre → ai pris"],["make → made","faire, fabriquer → ai fait"],["say → said","dire → ai dit"],["think → thought","penser → ai pensé"],
    ["come → came","venir → suis venu"],["leave → left","partir, quitter → suis parti"],["find → found","trouver → ai trouvé"],["lose → lost","perdre → ai perdu"]
  ],
  sents:[
    ["I went to Budapest last weekend.","Je suis allé à Budapest le week-end dernier."],
    ["We saw a great film.","On a vu un super film."],
    ["She bought a new phone.","Elle a acheté un nouveau téléphone."],
    ["I met her at a party.","Je l'ai rencontrée à une soirée."],
    ["He left early.","Il est parti tôt."],
    ["We ate goulash in a small restaurant.","On a mangé du goulash dans un petit restaurant."],
    ["I lost my keys yesterday.","J'ai perdu mes clés hier."],
    ["They came back on Sunday.","Ils sont revenus dimanche."],
    ["I thought you were French.","Je pensais que tu étais français."],
    ["She said it was too expensive.","Elle a dit que c'était trop cher."],
    ["I took a lot of photos.","J'ai pris beaucoup de photos."],
    ["We had a good time.","On s'est bien amusés.|On a passé un bon moment."],
    ["I got a message from my boss.","J'ai reçu un message de mon patron."],
    ["He found a job in a hotel.","Il a trouvé un job dans un hôtel."],
    ["I slept for ten hours.","J'ai dormi dix heures."],
    ["She drank too much coffee.","Elle a bu trop de café."]
  ],
  gram:[
    ["Last summer we ___ to Croatia.","went","goed|go","go → **went**."],
    ["I ___ him at the station.","saw","seed|seen","see → **saw** (seen = participe passé)."],
    ["She ___ a new jacket.","bought","buyed|brought","buy → **bought** (brought vient de *bring*)."],
    ["We ___ pizza for dinner.","ate","eated|eat","eat → **ate**."],
    ["They ___ at 6 a.m.","left","leaved|leave","leave → **left**."],
    ["I ___ my wallet in the bus.","lost","losed|loose","lose → **lost**."],
    ["He ___ me a funny story.","told","telled|said","tell → **told**. (On dit *told me*, mais *said to me*.)"],
    ["I ___ it was a good idea.","thought","thinked|though","think → **thought**."],
    ["We ___ a lot of friends in Győr.","made","maked|did","*make friends* → **made**."],
    ["She ___ the train to Vienna.","took","taked|taken","take → **took**."]
  ],
  gapt:[
    ["I ___ a great time at the party.","have","had","have → had."],
    ["We ___ our friends at the bar.","meet","met","meet → met."],
    ["She ___ home at midnight.","come","came","come → came."],
    ["I ___ a job in a café.","find","found","find → found."],
    ["He ___ a beer and went home.","drink","drank","drink → drank."]
  ],
  fix:[
    ["I goed to the cinema.","I went to the cinema.","go → **went**."],
    ["She buyed a car.","She bought a car.","buy → **bought**."],
    ["We eated a lot.","We ate a lot.","eat → **ate**."],
    ["He said me the truth.","He told me the truth.","On dit **tell someone** / *say something*."],
    ["I seen him yesterday.","I saw him yesterday.","Au prétérit : **saw**. *Seen* s'utilise avec *have*."]
  ],
  talk:[
    ["Tell me about your last trip. Where did you go, what did you see and eat?","Raconte ton dernier voyage. Où es-tu allé, qu'as-tu vu et mangé ?","Last month I went to… / We saw… / We ate…"],
    ["How did you meet your best friend?","Comment as-tu rencontré ton meilleur ami ?","We met… / I thought… / We became…"]
  ],
  dialog:{scene:"Ta mère t'appelle pour avoir des nouvelles.", lines:[
    ["Mum","So, what did you do this weekend?","Alors, tu as fait quoi ce week-end ?"],
    ["me","I went to Budapest with my friends.","Je suis allé à Budapest avec mes amis.","I goed to Budapest with my friends.|I go to Budapest with my friends."],
    ["Mum","Oh lovely! What did you see?","Oh génial ! Qu'est-ce que vous avez vu ?"],
    ["me","We saw the Parliament and we ate in a great restaurant.","On a vu le Parlement et on a mangé dans un super resto.","We seen the Parliament and we eated in a great restaurant.|We see the Parliament and eat in a restaurant."],
    ["Mum","And did you sleep in a hotel?","Et vous avez dormi à l'hôtel ?"],
    ["me","No, we slept in a hostel. It was cheap.","Non, on a dormi dans une auberge. C'était pas cher.","No, we sleeped in a hostel. It was cheap.|No, we sleep in a hostel."]
  ]},
  mission:"Raconte une histoire de 1 minute (vraie ou inventée) en utilisant au moins 6 verbes irréguliers : *went, saw, met, ate, took, left…*"
});

ME.unit({
  id:"u8", sec:2, title:"Questions et négation au passé", sub:"did, didn't", fiche:"did",
  words:[
    ["Did you…?","Est-ce que tu as… ?"],["I didn't…","Je n'ai pas…"],["What happened?","Qu'est-ce qui s'est passé ?"],["How was it?","C'était comment ?"],
    ["Where did you go?","Où es-tu allé ?"],["Who did you meet?","Qui as-tu rencontré ?"],["on time","à l'heure"],["late","en retard"],
    ["to forget","oublier"],["to understand","comprendre"],["to pay","payer"],["to happen","se passer, arriver"]
  ],
  sents:[
    ["Did you sleep well?","Tu as bien dormi ?|As-tu bien dormi ?"],
    ["I didn't understand the question.","Je n'ai pas compris la question."],
    ["Where did you go last night?","Où es-tu allé hier soir ?|T'es allé où hier soir ?"],
    ["What did you eat?","Qu'est-ce que tu as mangé ?|Tu as mangé quoi ?"],
    ["She didn't come to class.","Elle n'est pas venue en cours."],
    ["Did they pay the rent?","Est-ce qu'ils ont payé le loyer ?|Ils ont payé le loyer ?"],
    ["We didn't have time.","On n'a pas eu le temps."],
    ["What happened?","Qu'est-ce qui s'est passé ?"],
    ["How was your exam?","C'était comment ton exam ?|Comment s'est passé ton examen ?"],
    ["I didn't forget your birthday.","Je n'ai pas oublié ton anniversaire."],
    ["Why didn't you call me?","Pourquoi tu ne m'as pas appelé ?"],
    ["Who did you meet at the party?","Qui as-tu rencontré à la soirée ?"],
    ["The train didn't arrive on time.","Le train n'est pas arrivé à l'heure."],
    ["Did the company make a profit?","Est-ce que l'entreprise a fait du bénéfice ?"]
  ],
  gram:[
    ["___ you see the match?","Did","Do|Were","Question au passé → **Did** + verbe nu."],
    ["Did she ___ the exam?","pass","passed|passes","Après *did*, le verbe reste **nu** : pass."],
    ["I ___ go out last night.","didn't","don't|wasn't","Négation au passé → **didn't**."],
    ["He didn't ___ anything.","say","said|says","Après *didn't*, verbe nu."],
    ["Where ___ you buy that jacket?","did","do|were","Passé → **did**."],
    ["What ___? Are you OK?","happened","did happen|happen","Quand *what* est le sujet, pas de did : **What happened?**"],
    ["Who ___ you at the airport?","met","did meet|meeted","Who = sujet → **Who met you?** (sans did)."],
    ["___ it expensive?","Was","Did|Were","Avec un adjectif, c'est *be* → **Was** it…?"]
  ],
  fix:[
    ["Did you went to class?","Did you go to class?","Après *did*, le verbe reste nu."],
    ["I didn't saw him.","I didn't see him.","Après *didn't*, verbe nu."],
    ["Where you went?","Where did you go?","Il faut *did* : Where **did** you **go**?"],
    ["What did happen?","What happened?","*What* est le sujet → What happened?"],
    ["Did you was tired?","Were you tired?","Avec *be* : **Were you** tired?"]
  ],
  talk:[
    ["Interview a friend about their last holiday: ask six questions with did.","Interroge un ami sur ses dernières vacances : pose six questions avec did.","Where did you…? / Did you…? / What did you…?"]
  ],
  dialog:{scene:"Tu retrouves ton pote Hugo après sa soirée.", lines:[
    ["Hugo","Man, last night was crazy.","Mec, hier soir c'était dingue."],
    ["me","Why? What happened?","Pourquoi ? Qu'est-ce qui s'est passé ?","Why? What did happen?|Why? What it happened?"],
    ["Hugo","I lost my phone at the bar.","J'ai perdu mon téléphone au bar."],
    ["me","Oh no! Did you find it?","Oh non ! Tu l'as retrouvé ?","Oh no! Did you found it?|Oh no! You found it?"],
    ["Hugo","Yes, the barman kept it for me.","Oui, le barman me l'a gardé."],
    ["me","Lucky! I didn't go out, I was too tired.","Quelle chance ! Moi je ne suis pas sorti, j'étais trop fatigué.","Lucky! I didn't went out, I was too tired.|Lucky! I don't go out, I was too tired."]
  ]},
  mission:"Pose 5 questions au passé à quelqu'un aujourd'hui (*Did you…? Where did you…? What did you…?*) et écoute vraiment les réponses."
});

ME.unit({
  id:"u9", sec:2, title:"Was, were et le passé continu", sub:"I was walking when…", fiche:"passe-continu",
  words:[
    ["was / were","étais / étaient"],["while","pendant que"],["when","quand"],["suddenly","soudain"],
    ["to fall","tomber"],["to break","casser"],["to ring","sonner"],["to wait for","attendre"],
    ["to happen","se passer"],["at that moment","à ce moment-là"],["scared","effrayé"],["lucky","chanceux"]
  ],
  sents:[
    ["I was tired yesterday.","J'étais fatigué hier."],
    ["We were at home all day.","On était à la maison toute la journée."],
    ["It was very cold in Vienna.","Il faisait très froid à Vienne."],
    ["Were you at the party?","Tu étais à la soirée ?|Étais-tu à la soirée ?"],
    ["I was walking home when it started to rain.","Je rentrais à pied quand il a commencé à pleuvoir."],
    ["She was sleeping when I called.","Elle dormait quand j'ai appelé."],
    ["What were you doing at ten?","Qu'est-ce que tu faisais à dix heures ?|Tu faisais quoi à dix heures ?"],
    ["We were waiting for the bus.","Nous attendions le bus.|On attendait le bus."],
    ["While I was cooking, my phone rang.","Pendant que je cuisinais, mon téléphone a sonné."],
    ["He fell while he was skiing.","Il est tombé pendant qu'il skiait."],
    ["The sun was shining.","Le soleil brillait."],
    ["They weren't listening.","Ils n'écoutaient pas."],
    ["I wasn't at home.","Je n'étais pas à la maison."],
    ["Suddenly, the lights went out.","Soudain, les lumières se sont éteintes."]
  ],
  gram:[
    ["I ___ very hungry.","was","were|did","I → **was**."],
    ["They ___ in class.","were","was|did","they → **were**."],
    ["___ you tired last night?","Were","Was|Did","you → **were**."],
    ["I ___ TV when you called.","was watching","watched|were watching","Action en cours, interrompue → **was watching**."],
    ["She was cooking when the fire alarm ___.","rang","was ringing|ringed","L'action courte qui interrompt → prétérit : **rang**."],
    ["While we ___, it started to snow.","were walking","walked|was walking","*while* + action longue → **were walking**."],
    ["What ___ at 8 last night?","were you doing","did you doing|was you doing","Question au passé continu : **were you doing**."],
    ["It ___ a great evening.","was","were|did be","it → **was**."]
  ],
  fix:[
    ["We was at home.","We were at home.","we → **were**."],
    ["I were tired.","I was tired.","I → **was**."],
    ["I was sleep when you called.","I was sleeping when you called.","Passé continu : was + verbe en **-ing**."],
    ["When I arrived, they were eat.","When I arrived, they were eating.","were + **eating**."],
    ["He did was happy.","He was happy.","Avec *be*, pas de did."]
  ],
  talk:[
    ["Tell me a story that starts with: 'I was walking home when…'","Raconte une histoire qui commence par : « Je rentrais chez moi quand… »","I was walking home when… / Suddenly… / At that moment…"],
    ["Where were you and what were you doing at 8 p.m. yesterday?","Où étais-tu et que faisais-tu hier à 20 h ?","At 8 p.m. I was… / My roommate was…"]
  ],
  dialog:{scene:"Ta collègue t'appelle, inquiète.", lines:[
    ["Kate","I called you three times last night!","Je t'ai appelé trois fois hier soir !"],
    ["me","Sorry, I was sleeping.","Désolé, je dormais.","Sorry, I was sleep.|Sorry, I slept when you called me last night."],
    ["Kate","At 8 p.m.? What were you doing before?","À 20 h ? Tu faisais quoi avant ?"],
    ["me","I was working at the café all day. I was exhausted.","Je travaillais au café toute la journée. J'étais épuisé.","I were working at the café all day. I were exhausted.|I was work at the café all day."],
    ["Kate","Ah OK. Was it busy?","Ah OK. Il y avait du monde ?"],
    ["me","Yes, it was crazy! While I was making coffee, a customer fainted.","Oui, c'était dingue ! Pendant que je faisais des cafés, un client s'est évanoui.","Yes, it were crazy! While I made coffee, a customer was fainting.|Yes it was crazy, while I making coffee."]
  ]},
  mission:"Raconte une petite anecdote vraie avec la structure *I was …-ing when …* (par exemple : *I was waiting for the bus when I met…*)."
});

ME.unit({
  id:"u10", sec:2, title:"Le present perfect", sub:"I have lived here since… / Have you ever…?", fiche:"present-perfect",
  words:[
    ["ever","déjà (dans une question)"],["never","jamais"],["already","déjà"],["yet","déjà / encore (question, négation)"],
    ["just","venir de"],["since","depuis (un moment précis)"],["for","depuis / pendant (une durée)"],["so far","jusqu'ici"],
    ["How long have you…?","Depuis combien de temps tu… ?"],["recently","récemment"],["been","été (participe de be)"],["gone","allé (participe de go)"]
  ],
  sents:[
    ["I've lived in Győr since September.","J'habite à Győr depuis septembre."],
    ["She has worked here for two years.","Elle travaille ici depuis deux ans."],
    ["Have you ever been to Australia?","Es-tu déjà allé en Australie ?|Tu es déjà allé en Australie ?"],
    ["I've never eaten kangaroo.","Je n'ai jamais mangé de kangourou."],
    ["I've just finished my exam.","Je viens de finir mon examen."],
    ["Have you finished yet?","Tu as déjà fini ?|As-tu fini ?"],
    ["I haven't decided yet.","Je n'ai pas encore décidé."],
    ["We've already booked the flights.","On a déjà réservé les vols."],
    ["How long have you known him?","Depuis combien de temps tu le connais ?"],
    ["I've known him for five years.","Je le connais depuis cinq ans."],
    ["My English has improved a lot.","Mon anglais s'est beaucoup amélioré."],
    ["Sales have increased this year.","Les ventes ont augmenté cette année."],
    ["He's lost his wallet again.","Il a encore perdu son portefeuille."],
    ["I've been here for four months.","Je suis ici depuis quatre mois."]
  ],
  gram:[
    ["I've lived here ___ September.","since","for|from","Un point de départ (septembre) → **since**."],
    ["She's studied English ___ ten years.","for","since|during","Une durée (dix ans) → **for**."],
    ["Have you ___ been to London?","ever","never|already","Dans une question → **ever**."],
    ["I haven't finished ___.","yet","already|still","Négation, en fin de phrase → **yet**."],
    ["I've ___ eaten. I'm not hungry.","already","yet|ever","déjà (affirmation) → **already**."],
    ["I ___ to Paris in 2023.","went","have gone|have been","Date précise passée → **prétérit**."],
    ["I ___ my keys! I can't find them.","have lost","lost|am losing","Résultat visible maintenant → **present perfect**."],
    ["How long ___ in Hungary?","have you been","are you|do you be","Depuis combien de temps → **have you been**."],
    ["She has ___ to Spain. She's not here.","gone","been|went","*gone* = elle y est encore. *been* = elle y est allée et revenue."]
  ],
  fix:[
    ["I live here since September.","I've lived here since September.|I have lived here since September.","« J'habite ici depuis » → **I've lived** (present perfect)."],
    ["I know him since five years.","I've known him for five years.|I have known him for five years.","Durée → **for**, et present perfect."],
    ["Have you ever went to Italy?","Have you ever been to Italy?","Participe passé : **been** (ou gone)."],
    ["I have seen him yesterday.","I saw him yesterday.","*yesterday* → prétérit."],
    ["I didn't finish yet.","I haven't finished yet.|I have not finished yet.","*yet* → present perfect : haven't finished."]
  ],
  talk:[
    ["How long have you been in Hungary, and what have you learned?","Depuis combien de temps es-tu en Hongrie, et qu'as-tu appris ?","I've been here for… / I've learned… / I've never…"],
    ["Name five things you have never done but want to do in Australia.","Cite cinq choses que tu n'as jamais faites mais veux faire en Australie.","I've never… / I've always wanted to…"]
  ],
  dialog:{scene:"Un recruteur australien te pose des questions en visio.", lines:[
    ["Recruiter","How long have you lived in Hungary?","Depuis combien de temps vivez-vous en Hongrie ?"],
    ["me","I've lived here since September.","J'habite ici depuis septembre.","I live here since September.|I've lived here for September."],
    ["Recruiter","Have you ever worked in hospitality?","Avez-vous déjà travaillé dans la restauration ?"],
    ["me","Yes, I've worked in a bar in France for two summers.","Oui, j'ai travaillé dans un bar en France pendant deux étés.","Yes, I've ever worked in a bar since two summers.|Yes, I work in a bar for two summers."],
    ["Recruiter","Great. Have you applied for your visa yet?","Parfait. Avez-vous déjà demandé votre visa ?"],
    ["me","Not yet, but I've already prepared the documents.","Pas encore, mais j'ai déjà préparé les documents.","Not already, but I've yet prepared the documents.|Not yet, but I already prepare the documents."]
  ]},
  mission:"Utilise aujourd'hui *since* et *for* dans une vraie conversation : *I've been in Győr since September*, *I've known him for…*"
});
