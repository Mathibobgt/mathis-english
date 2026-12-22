/* Histoires (onglet Histoires) et expressions du jour */
ME.stories = [
  {id:"st1", em:"✈️", title:"Arrivée à Sydney", sub:"L'aéroport, la carte SIM et le premier trajet", lines:[
    ["", "Mathis lands in Sydney at six in the morning. He's tired but excited.", "Mathis atterrit à Sydney à six heures du matin. Il est fatigué mais excité."],
    ["Officer", "Good morning. What's the purpose of your visit?", "Bonjour. Quel est le but de votre visite ?"],
    ["Mathis", "I'm here on a working holiday visa. I'm going to work and travel.", "Je suis ici avec un visa vacances-travail. Je vais travailler et voyager."],
    ["Officer", "Lovely. Where are you staying?", "Très bien. Où logez-vous ?"],
    ["Mathis", "In a hostel in Bondi for the first week.", "Dans une auberge à Bondi la première semaine."],
    ["Officer", "No worries. Welcome to Australia!", "Pas de souci. Bienvenue en Australie !"],
    ["", "After customs, Mathis looks for a phone shop. He needs a SIM card.", "Après la douane, Mathis cherche une boutique de téléphone. Il a besoin d'une carte SIM."],
    ["Shop assistant", "This one's thirty bucks for a month, with heaps of data.", "Celle-ci, c'est trente dollars pour un mois, avec plein de data."],
    ["Mathis", "Perfect, I'll take it. How do I get to Bondi from here?", "Parfait, je la prends. Comment je vais à Bondi d'ici ?"],
    ["Shop assistant", "Take the train to the city, then catch the bus. Just tap your card.", "Prends le train jusqu'en ville, puis le bus. Valide juste avec ta carte."],
    ["", "One hour later, Mathis sees the ocean for the first time. He smiles: the adventure is starting.", "Une heure plus tard, Mathis voit l'océan pour la première fois. Il sourit : l'aventure commence."]
  ], qs:[
    {after:4, q:"Where is Mathis staying first?", a:"In a hostel in Bondi", o:["At a friend's house","In a hotel in the city"]},
    {after:8, q:"How much is the SIM card?", a:"Thirty dollars", o:["Thirteen dollars","Forty dollars"], why:"*thirty bucks* = trente dollars (bucks = dollars, à l'oral)."},
    {after:9, q:"How does Mathis get to Bondi?", a:"By train, then by bus", o:["By taxi","On foot"]}
  ]},
  {id:"st2", em:"🏠", title:"La colocation de Coogee", sub:"Visiter une chambre et poser les bonnes questions", lines:[
    ["", "On Saturday morning, Mathis goes to an inspection in Coogee.", "Samedi matin, Mathis va à une visite à Coogee."],
    ["Jess", "Hi! You must be Mathis. Come in, this is the living room.", "Salut ! Tu dois être Mathis. Entre, voici le salon."],
    ["Mathis", "Wow, it's really bright. How many people live here?", "Waouh, c'est vraiment lumineux. Combien de personnes vivent ici ?"],
    ["Jess", "Four of us. Two Aussies, a Brazilian girl and me.", "On est quatre. Deux Australiens, une Brésilienne et moi."],
    ["Mathis", "And how much is the rent?", "Et combien est le loyer ?"],
    ["Jess", "Two eighty a week, bills included. The bond is two weeks' rent.", "Deux cent quatre-vingts par semaine, charges comprises. La caution, c'est deux semaines de loyer."],
    ["Mathis", "That sounds fair. Is the beach far?", "Ça me paraît correct. La plage est loin ?"],
    ["Jess", "It's a five-minute walk. We usually go for a swim before work.", "C'est à cinq minutes à pied. On va souvent se baigner avant le travail."],
    ["Mathis", "That's amazing. When could I move in?", "C'est génial. Quand est-ce que je pourrais emménager ?"],
    ["Jess", "Next Monday, if you want it. I'll send you the lease tonight.", "Lundi prochain, si tu la veux. Je t'envoie le bail ce soir."]
  ], qs:[
    {after:3, q:"How many people live in the house?", a:"Four", o:["Two","Five"]},
    {after:5, q:"What does the rent include?", a:"The bills", o:["Breakfast","The bond"]},
    {after:7, q:"How far is the beach?", a:"Five minutes on foot", o:["Five minutes by car","Fifteen minutes on foot"]},
    {after:9, q:"When can Mathis move in?", a:"Next Monday", o:["Tonight","Next month"]}
  ]},
  {id:"st3", em:"☕", title:"Le service d'essai", sub:"Premier trial shift dans un café de Melbourne", lines:[
    ["", "It's Mathis's trial shift at a busy café in Melbourne. He's a bit nervous.", "C'est le service d'essai de Mathis dans un café animé de Melbourne. Il est un peu stressé."],
    ["Sam", "Morning! I'm Sam, the manager. Have you made coffee before?", "Salut ! Je suis Sam, le responsable. Tu as déjà fait du café ?"],
    ["Mathis", "A little, in France. But I've never made a flat white.", "Un peu, en France. Mais je n'ai jamais fait de flat white."],
    ["Sam", "No dramas, I'll show you. Today you're on the till and taking orders.", "Pas de souci, je vais te montrer. Aujourd'hui tu es à la caisse et tu prends les commandes."],
    ["Customer", "Can I get a large long black and a banana bread, please?", "Je peux avoir un grand long black et un banana bread, s'il vous plaît ?"],
    ["Mathis", "Sure! Is that for here or to go?", "Bien sûr ! Sur place ou à emporter ?"],
    ["Customer", "To go. Sorry, I'm in a rush.", "À emporter. Désolée, je suis pressée."],
    ["Mathis", "No worries. That'll be eleven fifty.", "Pas de souci. Ça fera onze cinquante."],
    ["", "At the end of the day, Sam comes to see him.", "À la fin de la journée, Sam vient le voir."],
    ["Sam", "You did really well, mate. Can you start on Monday? Seven to three.", "Tu t'es super bien débrouillé. Tu peux commencer lundi ? De sept à quinze heures."],
    ["Mathis", "Yes, absolutely! Thanks heaps!", "Oui, carrément ! Merci beaucoup !"]
  ], qs:[
    {after:3, q:"What is Mathis doing today?", a:"Taking orders at the till", o:["Making all the coffees","Cleaning the kitchen"]},
    {after:7, q:"How much does the customer pay?", a:"$11.50", o:["$15.50","$11.15"]},
    {after:10, q:"What happens at the end of the day?", a:"Mathis gets the job", o:["Mathis has to come back for another trial","Sam says he's too slow"]}
  ]},
  {id:"st4", em:"🍓", title:"Les fraises du Queensland", sub:"Travail à la ferme, roster et argot", lines:[
    ["", "To get his second-year visa, Mathis decides to work on a farm in Queensland.", "Pour obtenir son visa de deuxième année, Mathis décide de travailler dans une ferme du Queensland."],
    ["Bruce", "G'day! You the new French bloke? I'm Bruce, your supervisor.", "Salut ! T'es le nouveau Français ? Moi c'est Bruce, ton superviseur."],
    ["Mathis", "Yes, that's me. What time do we start?", "Oui, c'est moi. On commence à quelle heure ?"],
    ["Bruce", "Six sharp. It gets too hot in the arvo, so we finish at two.", "Six heures pile. Il fait trop chaud l'aprem, donc on finit à deux heures."],
    ["Mathis", "OK. How are we paid?", "OK. On est payés comment ?"],
    ["Bruce", "By the hour this week. Check the roster on the board every Sunday.", "À l'heure cette semaine. Regarde le planning sur le tableau chaque dimanche."],
    ["Bruce", "And don't forget your hat, sunnies and heaps of water. The sun's brutal here.", "Et n'oublie pas ton chapeau, tes lunettes et plein d'eau. Le soleil est violent ici."],
    ["", "The first days are hard. Mathis's back hurts, but he makes friends with a Korean guy and two Germans.", "Les premiers jours sont durs. Mathis a mal au dos, mais il se fait des amis : un Coréen et deux Allemands."],
    ["Mathis", "I reckon it's getting easier. I picked twice as much today!", "Je trouve que ça devient plus facile. J'ai cueilli deux fois plus aujourd'hui !"],
    ["Bruce", "Good on ya, mate. Keep it up!", "Bravo, mon pote. Continue comme ça !"]
  ], qs:[
    {after:3, q:"Why do they finish at two?", a:"Because it's too hot in the afternoon", o:["Because the farm closes","Because Bruce goes home"], why:"*arvo* = afternoon."},
    {after:6, q:"Where can Mathis find his schedule?", a:"On the board, every Sunday", o:["By email every morning","Bruce calls him"]},
    {after:9, q:"What does 'Good on ya' mean?", a:"Well done", o:["Good morning","Be careful"]}
  ]},
  {id:"st5", em:"🍷", title:"Le dîner raté", sub:"Raconter une galère au passé", lines:[
    ["", "Last Friday, Mathis wanted to cook a French dinner for his housemates.", "Vendredi dernier, Mathis voulait cuisiner un dîner français pour ses colocs."],
    ["", "He went to the supermarket and bought everything for a beef bourguignon.", "Il est allé au supermarché et a tout acheté pour un bœuf bourguignon."],
    ["", "While the meat was cooking, Jess called him from the beach.", "Pendant que la viande cuisait, Jess l'a appelé depuis la plage."],
    ["Jess", "Come down, the sunset is incredible!", "Descends, le coucher de soleil est incroyable !"],
    ["", "He forgot the pot on the stove. When he came back, the kitchen was full of smoke.", "Il a oublié la casserole sur le feu. Quand il est revenu, la cuisine était pleine de fumée."],
    ["Mathis", "Oh no! I've burnt everything!", "Oh non ! J'ai tout brûlé !"],
    ["Jess", "Don't stress, it happens. Let's order pizza and you can try again next week.", "T'inquiète, ça arrive. Commandons une pizza et tu réessaieras la semaine prochaine."],
    ["", "In the end, they ate pizza on the balcony and laughed about it all night.", "Finalement, ils ont mangé des pizzas sur le balcon et en ont ri toute la soirée."]
  ], qs:[
    {after:1, q:"What did Mathis want to cook?", a:"A beef bourguignon", o:["A pizza","A barbecue"]},
    {after:4, q:"What happened while he was at the beach?", a:"The food burnt", o:["Someone ate the food","The oven broke"]},
    {after:7, q:"How did the evening end?", a:"They ate pizza and laughed", o:["They went to a restaurant","Everyone went to bed hungry"]}
  ]},
  {id:"st6", em:"🚐", title:"Le road trip", sub:"Acheter un van, négocier, partir", lines:[
    ["", "After six months in Sydney, Mathis wants to travel up the east coast.", "Après six mois à Sydney, Mathis veut remonter la côte est."],
    ["", "He finds a van on Gumtree: 2008, a bed in the back, eight thousand dollars.", "Il trouve un van sur Gumtree : 2008, un lit à l'arrière, huit mille dollars."],
    ["Seller", "She's a great van. Never broken down, not once.", "C'est un super van. Jamais tombé en panne, pas une fois."],
    ["Mathis", "It looks good, but the tyres are quite old. Would you take seven thousand?", "Il a l'air bien, mais les pneus sont assez vieux. Vous accepteriez sept mille ?"],
    ["Seller", "Hmm, seven and a half, and I'll throw in the camping gear.", "Hmm, sept mille cinq, et je vous laisse le matériel de camping."],
    ["Mathis", "Deal!", "Marché conclu !"],
    ["", "Two weeks later, Mathis and two friends leave for Byron Bay. They're going to drive for three months.", "Deux semaines plus tard, Mathis et deux amis partent pour Byron Bay. Ils vont rouler pendant trois mois."],
    ["Mathis", "If I'd known Australia was this beautiful, I would have come years ago!", "Si j'avais su que l'Australie était aussi belle, je serais venu il y a des années !"]
  ], qs:[
    {after:1, q:"How much did the seller first ask for?", a:"$8,000", o:["$7,000","$7,500"]},
    {after:5, q:"What was the final price?", a:"$7,500 with the camping gear", o:["$7,000 without the camping gear","$8,000 with new tyres"]},
    {after:6, q:"How long is the trip going to last?", a:"Three months", o:["Two weeks","Six months"]}
  ]}
  ,{id:"st7", em:"🎉", title:"Soirée Erasmus à Győr", sub:"Se présenter, small talk, réagir", lines:[
    ["", "It's Thursday night and the Erasmus party is starting in a bar near the river.", "C'est jeudi soir et la soirée Erasmus commence dans un bar près de la rivière."],
    ["Lena", "Hi! I'm Lena, from Germany. Are you new here?", "Salut ! Moi c'est Lena, d'Allemagne. Tu es nouveau ici ?"],
    ["Mathis", "Not really, I've been here since September. I'm Mathis, from France.", "Pas vraiment, je suis là depuis septembre. Moi c'est Mathis, de France."],
    ["Lena", "Oh nice! What are you studying?", "Oh sympa ! Tu étudies quoi ?"],
    ["Mathis", "Business. And next year I'm going to work in Australia.", "Le commerce. Et l'année prochaine, je vais travailler en Australie."],
    ["Lena", "No way! My cousin lives in Melbourne. She loves it.", "Pas possible ! Ma cousine vit à Melbourne. Elle adore."],
    ["Mathis", "Really? I'd love to talk to her about finding a job.", "Ah bon ? J'aimerais bien lui parler pour trouver un job."],
    ["Lena", "Sure, I'll give you her Instagram. Do you want a drink?", "Bien sûr, je te donne son Instagram. Tu veux un verre ?"],
    ["Mathis", "Yes, but this one's on me!", "Oui, mais c'est moi qui offre !"]
  ], qs:[
    {after:2, q:"How long has Mathis been in Győr?", a:"Since September", o:["Since last week","For two years"]},
    {after:5, q:"Where does Lena's cousin live?", a:"In Melbourne", o:["In Germany","In Sydney"]},
    {after:8, q:"What does 'this one's on me' mean?", a:"I'm paying for this one", o:["I'm drinking this one","This one is mine"]}
  ]},
  {id:"st8", em:"📞", title:"L'appel du recruteur", sub:"Comprendre au téléphone, épeler, confirmer", lines:[
    ["", "Mathis's phone rings. It's an Australian number.", "Le téléphone de Mathis sonne. C'est un numéro australien."],
    ["Recruiter", "Hi, is that Mathis? This is Kate from Bondi Hospitality.", "Bonjour, c'est bien Mathis ? Ici Kate de Bondi Hospitality."],
    ["Mathis", "Yes, speaking. Hi Kate!", "Oui, c'est moi. Bonjour Kate !"],
    ["Recruiter", "We got your resume. Are you still looking for work?", "On a reçu votre CV. Vous cherchez toujours du travail ?"],
    ["Mathis", "Yes, I am. Sorry, could you speak a bit more slowly?", "Oui. Pardon, vous pourriez parler un peu plus lentement ?"],
    ["Recruiter", "Of course. We'd like to offer you an interview on Wednesday at ten.", "Bien sûr. On aimerait vous proposer un entretien mercredi à dix heures."],
    ["Mathis", "That's perfect. Could you send me the address by email?", "C'est parfait. Vous pourriez m'envoyer l'adresse par e-mail ?"],
    ["Recruiter", "Sure. How do you spell your surname?", "Bien sûr. Comment s'écrit votre nom ?"],
    ["Mathis", "B, O, U, G, E, A, N, T.", "B, O, U, G, E, A, N, T."],
    ["Recruiter", "Got it. See you Wednesday!", "C'est noté. À mercredi !"]
  ], qs:[
    {after:2, q:"What does 'Speaking' mean on the phone?", a:"It's me", o:["Please speak","Who is it?"]},
    {after:5, q:"When is the interview?", a:"Wednesday at 10", o:["Wednesday at 2","Tuesday at 10"]},
    {after:7, q:"What does Kate ask Mathis to do?", a:"Spell his surname", o:["Send his passport","Call back later"]}
  ]},
  {id:"st9", em:"🩺", title:"Coup de soleil à Cairns", sub:"Pharmacie, symptômes, conseils", lines:[
    ["", "After a day on a boat at the Great Barrier Reef, Mathis's back is bright red.", "Après une journée en bateau sur la Grande Barrière de corail, le dos de Mathis est tout rouge."],
    ["", "The next morning he goes to a chemist.", "Le lendemain matin, il va à la pharmacie."],
    ["Pharmacist", "Morning. How can I help?", "Bonjour. Je peux vous aider ?"],
    ["Mathis", "I got really bad sunburn yesterday. It hurts a lot.", "J'ai pris un très gros coup de soleil hier. Ça fait très mal."],
    ["Pharmacist", "Ouch. Have you got a fever or a headache?", "Aïe. Vous avez de la fièvre ou mal à la tête ?"],
    ["Mathis", "A small headache, but no fever.", "Un petit mal de tête, mais pas de fièvre."],
    ["Pharmacist", "OK. Use this aloe vera gel three times a day and drink heaps of water.", "OK. Mettez ce gel d'aloe vera trois fois par jour et buvez beaucoup d'eau."],
    ["Pharmacist", "And stay out of the sun for a couple of days. If you get a fever, see a GP.", "Et évitez le soleil pendant deux jours. Si vous avez de la fièvre, allez voir un médecin."],
    ["Mathis", "Thanks. I'll be more careful with the sunscreen!", "Merci. Je ferai plus attention avec la crème solaire !"]
  ], qs:[
    {after:3, q:"Why does Mathis go to the chemist?", a:"Because of sunburn", o:["Because he cut his foot","Because he has a cold"]},
    {after:5, q:"Does Mathis have a fever?", a:"No, just a small headache", o:["Yes, a high fever","Yes, and a cough"]},
    {after:7, q:"When should he see a GP?", a:"If he gets a fever", o:["Tomorrow morning","Three times a day"]}
  ]},
  {id:"st10", em:"🇭🇺", title:"Dernier jour à Győr", sub:"Faire le bilan : le present perfect", lines:[
    ["", "It's June. Mathis is packing his bags in his room in Győr.", "C'est juin. Mathis fait ses valises dans sa chambre à Győr."],
    ["Lena", "I can't believe you're leaving! How was your year?", "J'arrive pas à croire que tu pars ! C'était comment ton année ?"],
    ["Mathis", "Amazing. I've met so many people and I've visited eight countries.", "Incroyable. J'ai rencontré plein de gens et j'ai visité huit pays."],
    ["Lena", "And your English? You've improved a lot.", "Et ton anglais ? Tu as fait d'énormes progrès."],
    ["Mathis", "Thanks! I've practised every day. Now I can watch films without subtitles.", "Merci ! Je me suis entraîné tous les jours. Maintenant je peux regarder des films sans sous-titres."],
    ["Lena", "So, are you ready for Australia?", "Alors, prêt pour l'Australie ?"],
    ["Mathis", "I think so. I've already booked my flight and I've found a room in Sydney.", "Je crois. J'ai déjà réservé mon vol et j'ai trouvé une chambre à Sydney."],
    ["Lena", "You have to send me photos of the kangaroos!", "Tu dois m'envoyer des photos des kangourous !"],
    ["Mathis", "Promise. And you'll come and visit me, won't you?", "Promis. Et tu viendras me voir, hein ?"]
  ], qs:[
    {after:2, q:"How many countries has Mathis visited?", a:"Eight", o:["Eighteen","Four"]},
    {after:4, q:"What can Mathis do now?", a:"Watch films without subtitles", o:["Speak Hungarian","Surf"]},
    {after:6, q:"What has he already done for Australia?", a:"Booked his flight and found a room", o:["Found a job","Bought a van"]}
  ]}
  ,{id:"st11", em:"🍽️", title:"Dîner à six à Budapest", sub:"Réserver, commander pour la famille, la cuisson, payer", lines:[
    ["", "It's Saturday night in Budapest. Mathis is with his parents and grandparents.", "C'est samedi soir à Budapest. Mathis est avec ses parents et ses grands-parents."],
    ["Waiter", "Good evening! Do you have a reservation?", "Bonsoir ! Vous avez réservé ?"],
    ["Mathis", "Yes, a table for six under the name Bougeant.", "Oui, une table pour six au nom de Bougeant."],
    ["Waiter", "Perfect. Here are the menus. What would you like to drink?", "Parfait. Voici les cartes. Qu'est-ce que vous voulez boire ?"],
    ["Mathis", "A bottle of Hungarian red wine and a jug of water, please.", "Une bouteille de vin rouge hongrois et une carafe d'eau, s'il vous plaît."],
    ["", "Ten minutes later, the waiter comes back.", "Dix minutes plus tard, le serveur revient."],
    ["Mathis", "I'll have the steak. My parents will have the chicken paprikash, and my grandparents would like the fish.", "Je prends le steak. Mes parents prennent le poulet au paprika, et mes grands-parents voudraient le poisson."],
    ["Waiter", "How would you like your steak?", "Quelle cuisson pour votre steak ?"],
    ["Mathis", "Medium-rare, please.", "À point, s'il vous plaît."],
    ["", "After dessert, Mathis asks for the bill.", "Après le dessert, Mathis demande l'addition."],
    ["Mathis", "Could we have the bill, please? Is service included?", "On pourrait avoir l'addition ? Le service est compris ?"],
    ["Waiter", "Yes, it's included. Did you enjoy your meal?", "Oui, il est compris. Le repas vous a plu ?"],
    ["Mathis", "It was delicious! My parents say thank you very much.", "C'était délicieux ! Mes parents vous remercient beaucoup."]
  ], qs:[
    {after:4, q:"What do they order to drink?", a:"Red wine and water", o:["Beer and juice","White wine and sparkling water"]},
    {after:6, q:"What do the grandparents order?", a:"The fish", o:["The steak","The chicken paprikash"]},
    {after:8, q:"How does Mathis want his steak?", a:"Medium-rare (à point)", o:["Well done (bien cuit)","Rare (saignant)"]},
    {after:11, q:"Is service included?", a:"Yes", o:["No","The waiter doesn't know"]}
  ]},
  {id:"st12", em:"🏛️", title:"Le Parlement et le train pour Vienne", sub:"Billets, visite en français, quai", lines:[
    ["", "On Monday morning, the family goes to the Hungarian Parliament.", "Lundi matin, la famille va au Parlement hongrois."],
    ["Mathis", "Good morning. Six tickets for the tour, please. Is there a tour in French?", "Bonjour. Six billets pour la visite. Il y a une visite en français ?"],
    ["Staff", "Yes, at eleven. There's a reduced price for EU citizens.", "Oui, à onze heures. Il y a un tarif réduit pour les citoyens européens."],
    ["Mathis", "Great. How long does the tour take?", "Super. Combien de temps dure la visite ?"],
    ["Staff", "About forty-five minutes. No big bags inside, please.", "Environ quarante-cinq minutes. Pas de gros sacs à l'intérieur, s'il vous plaît."],
    ["", "The next day, they take the train to Vienna.", "Le lendemain, ils prennent le train pour Vienne."],
    ["Mathis", "Excuse me, which platform is the train to Vienna?", "Excusez-moi, le train pour Vienne part de quel quai ?"],
    ["Staff", "Platform seven. It leaves in ten minutes, hurry up!", "Quai sept. Il part dans dix minutes, dépêchez-vous !"],
    ["", "In the train, an old man is sitting in their seats.", "Dans le train, un vieil homme est assis à leurs places."],
    ["Mathis", "Excuse me, sir, I think you're in our seats.", "Excusez-moi, monsieur, je crois que vous êtes à nos places."],
    ["Man", "Oh, I'm so sorry! My mistake.", "Oh, je suis vraiment désolé ! C'est mon erreur."]
  ], qs:[
    {after:2, q:"What time is the French tour?", a:"At eleven", o:["At seven","At twelve"]},
    {after:4, q:"What can't they bring inside?", a:"Big bags", o:["Cameras","Water bottles"]},
    {after:7, q:"Which platform is the train to Vienna?", a:"Platform seven", o:["Platform eleven","Platform ten"]}
  ]}
];

/* Expressions du jour : [anglais, français, exemple] */
ME.expressions = [
  ["No worries","Pas de souci / de rien","— Thanks for your help! — No worries!"],
  ["It's not my cup of tea","Ce n'est pas mon truc","Horror films aren't my cup of tea."],
  ["Break a leg!","Bonne chance ! (merde !)","You have an interview today? Break a leg!"],
  ["I'm all ears","Je suis tout ouïe","Tell me everything, I'm all ears."],
  ["Piece of cake","Fastoche","The exam was a piece of cake."],
  ["Hit the road","Prendre la route","It's late, let's hit the road."],
  ["Call it a day","S'arrêter là pour aujourd'hui","We've worked enough, let's call it a day."],
  ["Under the weather","Pas dans son assiette","I'm feeling a bit under the weather today."],
  ["Spill the beans","Vendre la mèche","Come on, spill the beans! What happened?"],
  ["It's up to you","C'est toi qui vois","Pizza or sushi? It's up to you."],
  ["Fair enough","C'est juste / d'accord","— I'm too tired to go out. — Fair enough."],
  ["I can't be bothered","J'ai la flemme","I can't be bothered to cook tonight."],
  ["Long time no see!","Ça fait longtemps !","Hey Tom! Long time no see!"],
  ["To be honest","Pour être honnête","To be honest, I didn't like it."],
  ["What's the catch?","C'est quoi l'arnaque ?","A free room by the beach? What's the catch?"],
  ["Keep me posted","Tiens-moi au courant","Keep me posted about the job."],
  ["Better late than never","Mieux vaut tard que jamais","You finally called! Better late than never."],
  ["Hang in there","Tiens bon","Exams are almost over, hang in there!"],
  ["I'm running late","Je suis en retard","Sorry, I'm running late, I'll be there in ten."],
  ["Out of the blue","Tout à coup, sans prévenir","She called me out of the blue."],
  ["On the same page","Sur la même longueur d'onde","Let's make sure we're on the same page."],
  ["Give it a go","Tenter le coup","You've never surfed? Give it a go!"],
  ["It's a rip-off","C'est de l'arnaque (trop cher)","Twelve dollars for a beer? It's a rip-off!"],
  ["Sleep on it","La nuit porte conseil","Don't decide now, sleep on it."],
  ["Cut to the chase","Aller droit au but","Let's cut to the chase: how much?"],
  ["My bad","Ma faute, désolé","Oops, I took your seat. My bad!"],
  ["Same old, same old","Toujours pareil","— How's work? — Same old, same old."],
  ["I'm keen","Je suis partant","A barbecue on Sunday? I'm keen!"],
  ["Suit yourself","Comme tu veux","You don't want to come? Suit yourself."],
  ["Get the hang of it","Prendre le coup de main","Driving on the left is weird, but you'll get the hang of it."],
  ["It's been ages","Ça fait une éternité","It's been ages since I saw my family."],
  ["Bite the bullet","Prendre son courage à deux mains","I bit the bullet and called the landlord."],
  ["No way!","Pas possible !","You got the job? No way!"],
  ["Make ends meet","Joindre les deux bouts","It's hard to make ends meet in Sydney."],
  ["Hit the books","Se mettre à réviser","I need to hit the books this weekend."],
  ["As far as I know","Pour autant que je sache","As far as I know, the shop is closed on Sunday."],
  ["Take it easy","Doucement / repose-toi","You worked all week, take it easy."],
  ["Over the moon","Aux anges","She was over the moon about her visa."],
  ["Learn the ropes","Apprendre les ficelles","The first week, you'll learn the ropes."],
  ["She'll be right","Ça va aller (australien)","Don't worry about the car, she'll be right."]
];
