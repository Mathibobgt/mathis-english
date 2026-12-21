/* Section 1 — Les bases */
ME.unit(ME.merge(LEGACY.l1, {
  id:"u1", sec:1, title:"Le présent simple", sub:"Ta routine et le -s de he / she / it", fiche:"present-simple",
  sents:[
    ["I wake up at seven.","Je me réveille à sept heures."],
    ["She works in a café.","Elle travaille dans un café."],
    ["My roommate cooks every evening.","Mon coloc cuisine tous les soirs."],
    ["We live near the university.","Nous habitons près de l'université."],
    ["He goes to the gym on Mondays.","Il va à la salle le lundi."],
    ["The bus leaves at eight.","Le bus part à huit heures."],
    ["I study business in Hungary.","J'étudie le commerce en Hongrie."],
    ["My sister has a dog.","Ma sœur a un chien."],
    ["It rains a lot in winter.","Il pleut beaucoup en hiver."],
    ["They play football on Sundays.","Ils jouent au foot le dimanche."],
    ["The company sells cars.","L'entreprise vend des voitures."],
    ["She speaks three languages.","Elle parle trois langues."],
    ["I drink coffee every morning.","Je bois du café tous les matins."],
    ["He watches films in English.","Il regarde des films en anglais."],
    ["Our costs increase every year.","Nos coûts augmentent chaque année."]
  ],
  gram:[
    ["She ___ in a bank.","works","work|working","She → verbe + **s**."],
    ["My friends ___ near the station.","live","lives|living","My friends = they → pas de -s."],
    ["He ___ football every weekend.","watches","watch|watchs","Verbe en -ch → **es**."],
    ["My teacher ___ two kids.","has","have|haves","have → **has** avec he / she / it."],
    ["I ___ the bus every day.","take","takes|taking","Avec I → pas de -s."],
    ["She ___ law at university.","studies","studys|study","Consonne + y → **ies**."],
    ["Everybody ___ him.","knows","know|knowing","*Everybody* est singulier → -s."],
    ["People ___ it's easy.","say","says|saying","*People* est pluriel → pas de -s."]
  ],
  talk:[
    ["Describe your typical morning.","Décris ta matinée type.","I usually wake up at… / Then I… / I always…"],
    ["Tell me about your roommate or a friend: what does he or she do?","Parle de ton coloc ou d'un ami : qu'est-ce qu'il ou elle fait ?","My roommate is… / He studies… / He usually…"]
  ],
  dialog:{scene:"Tu rencontres Emma, une Australienne, à une soirée Erasmus.", lines:[
    ["Emma","Hey! I'm Emma. What do you do here?","Salut ! Moi c'est Emma. Tu fais quoi ici ?"],
    ["me","I study business at the university.","J'étudie le commerce à l'université.","I studies business at the university.|I am study business at the university."],
    ["Emma","Cool! Where do you live?","Cool ! Tu habites où ?"],
    ["me","I live in a student residence near the campus.","J'habite dans une résidence étudiante près du campus.","I lives in a student residence near the campus.|I living in a student residence."],
    ["Emma","Nice. And what do you do in your free time?","Sympa. Et tu fais quoi pendant ton temps libre ?"],
    ["me","I go to the gym and I watch a lot of series.","Je vais à la salle et je regarde plein de séries.","I goes to the gym and I watches series.|I going to the gym and watching series."]
  ]}
}));

ME.unit(ME.merge(LEGACY.l2, {
  id:"u2", sec:1, title:"Poser des questions", sub:"Do, does, where, how much…", fiche:"questions",
  sents:[
    ["Where are you from?","D'où viens-tu ?|Tu viens d'où ?"],
    ["What do you study?","Qu'est-ce que tu étudies ?|Tu étudies quoi ?"],
    ["Do you like Hungarian food?","Tu aimes la cuisine hongroise ?|Est-ce que tu aimes la cuisine hongroise ?"],
    ["Does she speak English?","Est-ce qu'elle parle anglais ?|Elle parle anglais ?"],
    ["How much does it cost?","Combien ça coûte ?"],
    ["What time does the shop close?","À quelle heure ferme le magasin ?"],
    ["How long are you here for?","Tu es là pour combien de temps ?"],
    ["Are you tired?","Tu es fatigué ?|Es-tu fatigué ?"],
    ["Is it far from here?","C'est loin d'ici ?"],
    ["Do you want to grab a coffee?","Tu veux prendre un café ?"]
  ],
  talk:[
    ["Imagine you meet a new Erasmus student. Ask them five questions.","Imagine que tu rencontres un nouvel Erasmus. Pose-lui cinq questions.","Where…? / What…? / Do you…? / How often…?"]
  ],
  dialog:{scene:"Tu poses des questions à Liam, un nouvel étudiant irlandais.", lines:[
    ["Liam","Hi, I'm Liam. I just arrived yesterday.","Salut, moi c'est Liam. Je suis arrivé hier."],
    ["me","Welcome! Where are you from?","Bienvenue ! Tu viens d'où ?","Welcome! Where you are from?|Welcome! From where you are?"],
    ["Liam","I'm from Dublin, in Ireland.","Je viens de Dublin, en Irlande."],
    ["me","Cool. What do you study?","Cool. Tu étudies quoi ?","Cool. What you study?|Cool. What does you study?"],
    ["Liam","Engineering. And you?","Ingénierie. Et toi ?"],
    ["me","Business. How long are you here for?","Commerce. Tu es là pour combien de temps ?","Business. How long you are here?|Business. How much time you stay here?"],
    ["Liam","Just one semester, until June.","Juste un semestre, jusqu'en juin."]
  ]}
}));

ME.unit(ME.merge(LEGACY.l3, {
  id:"u3", sec:1, title:"La négation", sub:"don't, doesn't, isn't, never", fiche:"negation",
  sents:[
    ["I don't like fish.","Je n'aime pas le poisson."],
    ["She doesn't live here.","Elle n'habite pas ici."],
    ["It isn't cold today.","Il ne fait pas froid aujourd'hui."],
    ["We don't have class on Friday.","On n'a pas cours le vendredi."],
    ["He doesn't speak Hungarian.","Il ne parle pas hongrois."],
    ["They aren't ready yet.","Ils ne sont pas encore prêts."],
    ["I'm not sure.","Je ne suis pas sûr."],
    ["The bus doesn't run on Sundays.","Le bus ne circule pas le dimanche."],
    ["I never eat breakfast.","Je ne prends jamais de petit-déjeuner."],
    ["It doesn't matter.","Ce n'est pas grave.|Peu importe."]
  ],
  talk:[
    ["Tell me five things you don't do or don't like.","Dis-moi cinq choses que tu ne fais pas ou que tu n'aimes pas.","I don't… / I never… / My roommate doesn't…"]
  ],
  dialog:{scene:"Ton coloc te propose des plans pour ce soir.", lines:[
    ["Ben","Do you want to watch a horror film tonight?","Tu veux regarder un film d'horreur ce soir ?"],
    ["me","No thanks, I don't like horror films.","Non merci, je n'aime pas les films d'horreur.","No thanks, I no like horror films.|No thanks, I doesn't like horror films."],
    ["Ben","OK. Pizza then? Tom isn't cooking tonight.","OK. Pizza alors ? Tom ne cuisine pas ce soir."],
    ["me","Sure, it doesn't matter to me.","Bien sûr, ça m'est égal.","Sure, it don't matter to me.|Sure, it not matter to me."],
    ["Ben","Great. Is Anna coming?","Super. Anna vient ?"],
    ["me","I'm not sure, she isn't answering.","Je ne suis pas sûr, elle ne répond pas.","I don't sure, she isn't answering.|I'm not sure, she doesn't answering."]
  ]}
}));

ME.unit(ME.merge(LEGACY.l4, {
  id:"u4", sec:1, title:"Le présent continu", sub:"I work ou I'm working ?", fiche:"present-continu",
  sents:[
    ["I'm working right now.","Je travaille, là.|Je suis en train de travailler."],
    ["What are you doing?","Qu'est-ce que tu fais ?|Tu fais quoi ?"],
    ["It's raining again.","Il pleut encore."],
    ["She's talking on the phone.","Elle est au téléphone.|Elle parle au téléphone."],
    ["We're looking for a new flat.","On cherche un nouvel appart."],
    ["Are you coming tonight?","Tu viens ce soir ?"],
    ["I'm living in Győr this year.","J'habite à Győr cette année."],
    ["He isn't listening.","Il n'écoute pas."],
    ["Prices are going up.","Les prix augmentent."],
    ["I'm getting ready.","Je me prépare."]
  ],
  talk:[
    ["Look around you: describe what is happening right now.","Regarde autour de toi : décris ce qui se passe en ce moment.","Right now I'm… / Outside, people are… / My roommate is…"]
  ],
  dialog:{scene:"Ta copine t'appelle en visio.", lines:[
    ["Nastya","Hey! What are you doing?","Hey ! Tu fais quoi ?"],
    ["me","I'm cooking pasta for dinner.","Je fais des pâtes pour le dîner.","I cook pasta for dinner right now.|I'm cook pasta for dinner."],
    ["Nastya","Nice! Is your roommate there?","Sympa ! Ton coloc est là ?"],
    ["me","Yes, he's watching football in the living room.","Oui, il regarde le foot dans le salon.","Yes, he watch football in the living room.|Yes, he's watch football."],
    ["Nastya","Are you studying for your exams?","Tu révises pour tes exams ?"],
    ["me","Yes, I'm studying a lot at the moment.","Oui, je révise beaucoup en ce moment.","Yes, I study a lot at the moment now.|Yes, I'm studing a lot."]
  ]}
}));

ME.unit({
  id:"u5", sec:1, title:"Ta vie, ta routine", sub:"always, usually, there is / there are", fiche:"frequence",
  words:[
    ["always","toujours"],["usually","d'habitude"],["often","souvent"],["sometimes","parfois"],["rarely","rarement"],["never","jamais"],
    ["once a week","une fois par semaine"],["twice a month","deux fois par mois"],["there is","il y a (singulier)"],["there are","il y a (pluriel)"],
    ["a flatmate","un colocataire"],["the weekend","le week-end"]
  ],
  sents:[
    ["I always have breakfast at home.","Je prends toujours le petit-déjeuner à la maison."],
    ["She's usually late.","Elle est généralement en retard.|Elle est souvent en retard."],
    ["We sometimes go out on Thursdays.","On sort parfois le jeudi."],
    ["I go to the gym three times a week.","Je vais à la salle trois fois par semaine."],
    ["He never drinks alcohol.","Il ne boit jamais d'alcool."],
    ["There is a supermarket near my flat.","Il y a un supermarché près de mon appart."],
    ["There are two Spanish students in my building.","Il y a deux étudiants espagnols dans mon immeuble."],
    ["Is there a bank near here?","Il y a une banque près d'ici ?"],
    ["There isn't any milk in the fridge.","Il n'y a pas de lait dans le frigo."],
    ["How often do you call your parents?","Tous les combien tu appelles tes parents ?"],
    ["I call my parents once a week.","J'appelle mes parents une fois par semaine."],
    ["On weekends I usually sleep late.","Le week-end, je dors généralement tard."],
    ["My flatmate is always on his phone.","Mon coloc est toujours sur son téléphone."],
    ["We rarely eat out.","On mange rarement au restaurant."]
  ],
  gram:[
    ["She ___ late.","is always","always is|always","Avec *be*, l'adverbe va **après** : She is always late."],
    ["I ___ go to bed before midnight.","never","don't never|no","*never* suffit, pas besoin de *don't*."],
    ["___ a gym in my building.","There is","There are|It has","Un seul gym → There **is**."],
    ["___ many students in Győr.","There are","There is|It has","Pluriel → There **are**."],
    ["How ___ do you go home?","often","many|much","Tous les combien → How **often**."],
    ["I see my friends ___ a week.","twice","two times by|two once","deux fois → **twice**."],
    ["___ there a pharmacy near here?","Is","Are|Has","Question avec there is → **Is** there…?"],
    ["I ___ drink coffee in the evening.","rarely","rare|rarelly","rarement → **rarely**."]
  ],
  fix:[
    ["I go always to the gym.","I always go to the gym.","L'adverbe se place **avant** le verbe."],
    ["It has a bakery near my flat.","There is a bakery near my flat.|There's a bakery near my flat.","« Il y a » = **There is**, jamais *it has*."],
    ["There is many people here.","There are many people here.|There are a lot of people here.","Pluriel → There **are**."],
    ["I don't never eat meat.","I never eat meat.|I don't ever eat meat.","Une seule négation."],
    ["She is late always.","She is always late.|She's always late.","Avec be : She is **always** late."]
  ],
  talk:[
    ["How often do you do sport, cook, go out and call home?","À quelle fréquence fais-tu du sport, cuisines-tu, sors-tu, appelles-tu chez toi ?","I usually… / About twice a week… / I never…"],
    ["Describe your building and your neighbourhood in Győr.","Décris ton immeuble et ton quartier à Győr.","There is… / There are… / There isn't any…"]
  ],
  dialog:{scene:"Une nouvelle étudiante te demande des infos sur le quartier.", lines:[
    ["Sofia","Hi! Is there a supermarket near here?","Salut ! Il y a un supermarché près d'ici ?"],
    ["me","Yes, there's a big Spar five minutes away.","Oui, il y a un grand Spar à cinq minutes.","Yes, it has a big Spar five minutes away.|Yes, there are a big Spar five minutes away."],
    ["Sofia","Great. Do you go to the gym?","Super. Tu vas à la salle ?"],
    ["me","Yes, I usually go three times a week.","Oui, j'y vais généralement trois fois par semaine.","Yes, I go usually three times in week.|Yes, I usually go three time a week."],
    ["Sofia","Are there any good bars in town?","Il y a de bons bars en ville ?"],
    ["me","There are lots! We sometimes go out on Thursdays.","Plein ! On sort parfois le jeudi.","There is lots! We go sometimes out on Thursdays.|It has lots! We sometimes go out."]
  ]},
  mission:"Aujourd'hui, réponds à une vraie question avec un adverbe de fréquence (*I usually…, I never…*) et décris un lieu avec *there is / there are*."
});

ME.unit({
  id:"u28", sec:1, title:"Nombres, prix, heures, dates", sub:"thirteen ou thirty, $12.50, the 3rd of May", fiche:"nombres",
  words:[
    ["thirteen / thirty","13 / 30"],["fifteen / fifty","15 / 50"],["a hundred","cent"],["a thousand","mille"],
    ["half past seven","sept heures et demie"],["quarter to nine","neuf heures moins le quart"],["the first","le premier (1st)"],["the third","le troisième (3rd)"],
    ["a bill","une facture, l'addition"],["change","la monnaie"],["a discount","une réduction"],["How much is it?","C'est combien ?"]
  ],
  sents:[
    ["It's twelve fifty.","C'est douze dollars cinquante.|Ça fait douze cinquante."],
    ["The bus leaves at half past seven.","Le bus part à sept heures et demie."],
    ["My birthday is on the third of May.","Mon anniversaire est le trois mai."],
    ["I was born in two thousand and five.","Je suis né en deux mille cinq."],
    ["My number is oh four one two.","Mon numéro est zéro quatre un deux."],
    ["It costs thirty dollars, not thirteen.","Ça coûte trente dollars, pas treize."],
    ["Can I have the bill, please?","Je peux avoir l'addition, s'il vous plaît ?"],
    ["Do you have change for fifty?","Vous avez la monnaie sur cinquante ?"],
    ["It's quarter to nine.","Il est neuf heures moins le quart."],
    ["The meeting is on Tuesday the fifth.","La réunion est le mardi cinq."],
    ["There's a twenty percent discount.","Il y a une réduction de vingt pour cent."],
    ["I work twenty hours a week.","Je travaille vingt heures par semaine."],
    ["The rent is two hundred and eighty a week.","Le loyer est de deux cent quatre-vingts par semaine."],
    ["What's the date today?","On est le combien aujourd'hui ?"]
  ],
  gram:[
    ["The bus leaves ___ 8:15.","at","on|in","Une heure → **at**."],
    ["My birthday is ___ the 3rd of May.","on","in|at","Une date → **on**."],
    ["I was born ___ 2005.","in","on|at","Une année → **in**."],
    ["It's half ___ seven.","past","after|and","sept heures et demie → **half past seven**."],
    ["It's quarter ___ nine.","to","before|less","moins le quart → **quarter to**."],
    ["Three ___ dollars.","hundred","hundreds|hundreds of","Après un nombre, **hundred** reste au singulier."],
    ["It's the ___ of June.","twenty-first","twenty-one|twentieth-one","date → nombre ordinal : **twenty-first**."],
    ["How ___ is it?","much","many|cost","Un prix → **How much**."]
  ],
  fix:[
    ["I was born the 5 May.","I was born on the 5th of May.|I was born on May 5th.","Date → **on the 5th of May**."],
    ["It costs three hundreds dollars.","It costs three hundred dollars.","*hundred* sans -s après un nombre."],
    ["It's seven and half.","It's half past seven.","**half past** seven."],
    ["We are the 10 of June.","It's the tenth of June.|Today is the tenth of June.","« On est le 10 juin » → **It's the 10th of June**."],
    ["How many it costs?","How much does it cost?|How much is it?","Prix → **How much**."]
  ],
  talk:[
    ["Tell me your phone number, your birthday and what time you usually get up.","Dis ton numéro de téléphone, ta date d'anniversaire et à quelle heure tu te lèves d'habitude.","My number is… / My birthday is on… / I get up at…"],
    ["Describe your monthly budget in Győr: rent, food, going out.","Décris ton budget mensuel à Győr : loyer, nourriture, sorties.","My rent is… / I spend about… on food / Going out costs…"]
  ],
  dialog:{scene:"Tu paies ton dîner dans un pub à Perth.", lines:[
    ["Waiter","How was everything?","Tout s'est bien passé ?"],
    ["me","Great, thanks. Can I have the bill, please?","Super, merci. Je peux avoir l'addition, s'il vous plaît ?","Great, thanks. Can I have the addition, please?|Great. Can I have the note, please?"],
    ["Waiter","Sure. That's forty-two fifty.","Bien sûr. Ça fait quarante-deux cinquante."],
    ["me","Sorry, forty or fourteen?","Pardon, quarante ou quatorze ?","Sorry, fourty or fourteen?|Sorry, how many it is?"],
    ["Waiter","Forty. Four, two, fifty.","Quarante. Quatre, deux, cinquante."],
    ["me","OK. Do you have change for fifty?","OK. Vous avez la monnaie sur cinquante ?","OK. Do you have money back for fifty?|OK. Do you have changes for fifty?"]
  ]},
  mission:"Toute la journée, lis dans ta tête en anglais les prix, les heures et les dates que tu vois (tickets, téléphone, magasins)."
});

ME.unit({
  id:"u33", sec:1, title:"A, an, the et les quantités", sub:"some, any, much, many, a lot of", fiche:"articles",
  words:[
    ["a / an","un, une"],["the","le, la, les"],["some","du, des, quelques"],["any","du, des (question, négation)"],
    ["much","beaucoup (indénombrable)"],["many","beaucoup (dénombrable)"],["a lot of","beaucoup de"],["a few","quelques"],
    ["a little","un peu de"],["advice","des conseils"],["information","des informations"],["luggage","des bagages"]
  ],
  sents:[
    ["I need an umbrella.","J'ai besoin d'un parapluie."],
    ["She's a nurse.","Elle est infirmière."],
    ["I love Australia.","J'adore l'Australie."],
    ["Life is short.","La vie est courte."],
    ["The beach near my flat is beautiful.","La plage près de mon appart est magnifique."],
    ["Can I have some water, please?","Je peux avoir de l'eau, s'il vous plaît ?"],
    ["Do you have any questions?","Vous avez des questions ?"],
    ["I don't have much time.","Je n'ai pas beaucoup de temps."],
    ["How many people are coming?","Combien de personnes viennent ?"],
    ["I've got a few friends in Sydney.","J'ai quelques amis à Sydney."],
    ["Can you give me some advice?","Tu peux me donner des conseils ?"],
    ["There isn't any milk left.","Il ne reste plus de lait."],
    ["I play tennis on Sundays.","Je joue au tennis le dimanche."],
    ["He's an engineer at a big company.","Il est ingénieur dans une grande entreprise."]
  ],
  gram:[
    ["I'm ___ student.","a","an|the","Métier, statut → **a** (on le met en anglais !)."],
    ["She's ___ engineer.","an","a|the","Devant un son voyelle → **an**."],
    ["It's ___ hour away.","an","a|the","*hour* : le h ne se prononce pas → **an** hour."],
    ["___ life is beautiful.","—","The|A","Un nom général sans article : **Life** is beautiful (choisis « — »)."],
    ["I don't have ___ money.","any","some|many","Négation → **any**."],
    ["How ___ money do you need?","much","many|lot","*money* est indénombrable → **much**."],
    ["How ___ people live here?","many","much|lot of","*people* se compte → **many**."],
    ["Can I have ___ advice?","some","an|many","*advice* est indénombrable → **some** advice."],
    ["I play ___ guitar.","the","a|—","Instruments → **the** guitar (mais : play football, sans article)."]
  ],
  fix:[
    ["She is nurse.","She is a nurse.|She's a nurse.","Métier → **a** nurse."],
    ["I love the Australia.","I love Australia.","Pas d'article devant un pays."],
    ["Can you give me an advice?","Can you give me some advice?|Can you give me a piece of advice?","*advice* est indénombrable."],
    ["How many money do you have?","How much money do you have?","Indénombrable → **much**."],
    ["I have many informations.","I have a lot of information.|I have lots of information.","*information* : jamais de -s."]
  ],
  talk:[
    ["What's in your fridge right now? Use some, any, a lot of and a few.","Qu'y a-t-il dans ton frigo en ce moment ? Utilise some, any, a lot of et a few.","There's some… / There isn't any… / I've got a few…"],
    ["Describe the people in your family: their jobs and what they're like.","Décris ta famille : leurs métiers et leur caractère.","My mum is a… / My brother is an… / He's got a lot of…"]
  ],
  dialog:{scene:"Tu fais les courses avec ta coloc.", lines:[
    ["Jess","Do we need anything for dinner?","On a besoin de quelque chose pour le dîner ?"],
    ["me","Yes, we need some rice and a few tomatoes.","Oui, il faut du riz et quelques tomates.","Yes, we need any rice and a few of tomatoes.|Yes, we need rice some and few tomatos."],
    ["Jess","Is there any milk left?","Il reste du lait ?"],
    ["me","No, there isn't any. Let's buy two bottles.","Non, il n'y en a plus. Prenons deux bouteilles.","No, there isn't some. Let's buy two bottle.|No, there is no any. Buy two bottles."],
    ["Jess","OK. How much money have we got?","OK. On a combien d'argent ?"],
    ["me","Not much, about twenty dollars.","Pas beaucoup, environ vingt dollars.","Not many, about twenty dollars.|No much, about twenty dollar."]
  ]},
  mission:"Fais ta liste de courses de la semaine en anglais, avec *some*, *a few* et *a lot of*."
});
