/* Section 3 — Futur et nuances */
ME.unit({
  id:"u11", sec:3, title:"Parler du futur", sub:"will, going to, gonna, might", fiche:"futur",
  words:[
    ["tomorrow","demain"],["next week","la semaine prochaine"],["next year","l'année prochaine"],["soon","bientôt"],
    ["in two weeks","dans deux semaines"],["maybe","peut-être"],["probably","probablement"],["I might","il se peut que je"],
    ["I'm planning to","je prévois de"],["to book","réserver"],["a flight","un vol"],["a plan","un projet, un plan"]
  ],
  sents:[
    ["I'm going to work in Australia next year.","Je vais travailler en Australie l'année prochaine."],
    ["I'll call you tomorrow.","Je t'appellerai demain.|Je t'appelle demain."],
    ["It's going to rain.","Il va pleuvoir."],
    ["I think she'll like it.","Je pense que ça va lui plaire."],
    ["I'm meeting Tom tonight.","Je vois Tom ce soir."],
    ["We're flying to Sydney in March.","On s'envole pour Sydney en mars."],
    ["I might stay one more month.","Il se peut que je reste un mois de plus.|Je vais peut-être rester un mois de plus."],
    ["Don't worry, I'll help you.","Ne t'inquiète pas, je vais t'aider."],
    ["What are you going to do this summer?","Qu'est-ce que tu vas faire cet été ?"],
    ["I'm gonna be late.","Je vais être en retard."],
    ["It won't be easy.","Ça ne sera pas facile."],
    ["Will you be there?","Tu seras là ?|Seras-tu là ?"],
    ["The meeting starts at nine.","La réunion commence à neuf heures."],
    ["Prices will probably go up.","Les prix vont probablement augmenter."]
  ],
  gram:[
    ["Look at those clouds! It ___ rain.","is going to","will|is raining","On voit des signes → **going to**."],
    ["The phone is ringing. — I ___ get it!","'ll","'m going to|get","Décision prise sur le moment → **will** ('ll)."],
    ["I ___ my parents next weekend. It's planned.","am visiting","visit|will to visit","Rendez-vous prévu → **présent continu**."],
    ["I'm not sure. I ___ go to the party.","might","will sure|am","Pas sûr → **might**."],
    ["I think the exam ___ easy.","will be","is being|be","Prédiction avec *I think* → **will**."],
    ["She ___ come. She's sick.","won't","willn't|doesn't will","will not → **won't**."],
    ["We're ___ buy a van in Australia.","going to","go to|gonna to","Projet → **going to** (à l'oral : gonna)."],
    ["The train ___ at 6:15 tomorrow.","leaves","will leaving|is leave","Horaire officiel → **présent simple**."]
  ],
  fix:[
    ["I will to call you.","I will call you.|I'll call you.","Pas de *to* après will."],
    ["I'm going to Sydney work.","I'm going to work in Sydney.|I am going to work in Sydney.","going to + **verbe**."],
    ["Tomorrow I go to the dentist, it's booked.","Tomorrow I'm going to the dentist, it's booked.|I'm going to the dentist tomorrow, it's booked.","Rendez-vous prévu → présent continu."],
    ["It will raining.","It will rain.|It'll rain.","will + verbe **nu**."],
    ["I'm gonna to sleep.","I'm gonna sleep.|I'm going to sleep.","*gonna* contient déjà le *to*."]
  ],
  talk:[
    ["What are your plans for Australia? Use going to, will and might.","Quels sont tes projets pour l'Australie ? Utilise going to, will et might.","I'm going to… / I'll probably… / I might…"],
    ["What will the world be like in 20 years?","À quoi ressemblera le monde dans 20 ans ?","I think… will… / Maybe… / I don't think…"]
  ],
  dialog:{scene:"Ton ami Josh, un Australien, te parle de ton départ.", lines:[
    ["Josh","So, when are you coming to Australia?","Alors, tu viens quand en Australie ?"],
    ["me","I'm flying to Sydney next year, probably in February.","Je pars pour Sydney l'année prochaine, sûrement en février.","I fly to Sydney next year probably in February.|I will flying to Sydney next year."],
    ["Josh","Awesome! What are you going to do there?","Génial ! Tu vas faire quoi là-bas ?"],
    ["me","I'm going to work and travel. I might buy a van.","Je vais bosser et voyager. Je vais peut-être acheter un van.","I'm going work and travel. I might to buy a van.|I go to work and travel, maybe I will to buy a van."],
    ["Josh","Sweet. I'll show you around Bondi!","Trop bien. Je te ferai visiter Bondi !"],
    ["me","Thanks mate, I'll definitely call you.","Merci mon pote, je t'appellerai, c'est sûr.","Thanks mate, I definitely will to call you.|Thanks mate, I'm calling you definitely."]
  ]},
  mission:"Annonce à 2 personnes un vrai projet avec *I'm going to…* et une hypothèse avec *I might…*"
});

ME.unit({
  id:"u12", sec:3, title:"Les modaux", sub:"can, could, should, must, have to", fiche:"modaux",
  words:[
    ["can","pouvoir, savoir (capacité)"],["could","pourrait, pouvait"],["should","devrait (conseil)"],["must","devoir (obligation forte)"],
    ["have to","devoir, être obligé de"],["don't have to","ne pas être obligé de"],["mustn't","ne pas avoir le droit de"],["may","pouvoir (permission, possibilité)"],
    ["Could you…?","Pourriez-vous… ?"],["Can I…?","Est-ce que je peux… ?"],["You'd better","Tu ferais mieux de"],["allowed to","autorisé à"]
  ],
  sents:[
    ["I can speak three languages.","Je sais parler trois langues.|Je parle trois langues."],
    ["Can I pay by card?","Je peux payer par carte ?|Est-ce que je peux payer par carte ?"],
    ["Could you help me, please?","Pourriez-vous m'aider, s'il vous plaît ?|Tu pourrais m'aider, s'il te plaît ?"],
    ["You should try the local beer.","Tu devrais goûter la bière locale."],
    ["I have to work tomorrow.","Je dois travailler demain."],
    ["You don't have to pay.","Tu n'es pas obligé de payer."],
    ["You mustn't smoke here.","Tu n'as pas le droit de fumer ici.|Il est interdit de fumer ici."],
    ["I couldn't sleep last night.","Je n'ai pas pu dormir hier soir."],
    ["We had to wait two hours.","On a dû attendre deux heures."],
    ["You should see a doctor.","Tu devrais voir un médecin."],
    ["Can you swim?","Tu sais nager ?"],
    ["We must leave now.","Nous devons partir maintenant."],
    ["You'd better hurry.","Tu ferais mieux de te dépêcher."],
    ["Are we allowed to park here?","On a le droit de se garer ici ?"]
  ],
  gram:[
    ["You ___ wear a helmet on a bike in Australia. It's the law.","have to","should|can","Obligation légale → **have to** (ou must)."],
    ["You look tired. You ___ go to bed.","should","must to|have","Conseil → **should**."],
    ["It's free! You ___ pay.","don't have to","mustn't|can't to","Pas obligé → **don't have to**. (mustn't = interdit)"],
    ["You ___ touch that, it's dangerous!","mustn't","don't have to|shouldn't to","Interdit → **mustn't**."],
    ["___ you open the window, please?","Could","Should|Must","Demande polie → **Could** you…?"],
    ["When I was a kid, I ___ swim very well.","could","can|was can","Capacité passée → **could**."],
    ["I ___ go to the bank yesterday.","had to","must|have to","*must* n'a pas de passé → **had to**."],
    ["She can ___ Hungarian.","speak","to speak|speaks","Après un modal → verbe **nu**."]
  ],
  fix:[
    ["I can to swim.","I can swim.","Pas de *to* après can."],
    ["You should to rest.","You should rest.","Pas de *to* après should."],
    ["She cans drive.","She can drive.","Les modaux ne prennent jamais de -s."],
    ["I must go to the doctor yesterday.","I had to go to the doctor yesterday.","Au passé → **had to**."],
    ["Do you can help me?","Can you help me?","Question avec un modal → on inverse : **Can you**…?"]
  ],
  talk:[
    ["Give advice to a friend who wants to move to Australia. Use should and have to.","Donne des conseils à un ami qui veut partir en Australie. Utilise should et have to.","You should… / You have to… / You don't have to…"],
    ["What can you do well, and what can't you do?","Qu'est-ce que tu sais bien faire, et qu'est-ce que tu ne sais pas faire ?","I can… / I can't… / When I was younger I could…"]
  ],
  dialog:{scene:"À la réception d'une auberge de jeunesse à Melbourne.", lines:[
    ["Receptionist","Hi there! How can I help?","Bonjour ! Je peux vous aider ?"],
    ["me","Hi, could I check in, please?","Bonjour, est-ce que je pourrais faire le check-in, s'il vous plaît ?","Hi, I could to check in, please?|Hi, do I can check in please?"],
    ["Receptionist","Sure. You have to pay the deposit now.","Bien sûr. Vous devez payer la caution maintenant."],
    ["me","No problem. Can I pay by card?","Pas de problème. Je peux payer par carte ?","No problem. Can I to pay by card?|No problem. Do I can pay by card?"],
    ["Receptionist","Yes. And you mustn't smoke in the rooms.","Oui. Et il est interdit de fumer dans les chambres."],
    ["me","OK. Should I leave my bag here?","OK. Je devrais laisser mon sac ici ?","OK. Should I to leave my bag here?|OK. I should leave my bag here?"]
  ]},
  mission:"Donne un vrai conseil à quelqu'un avec *You should…* et pose une question polie avec *Could you…?*"
});

ME.unit({
  id:"u13", sec:3, title:"Comparer", sub:"bigger, more expensive, the best", fiche:"comparer",
  words:[
    ["cheap / cheaper","pas cher / moins cher"],["expensive","cher"],["big / bigger","grand / plus grand"],["good / better / the best","bon / meilleur / le meilleur"],
    ["bad / worse / the worst","mauvais / pire / le pire"],["far / further","loin / plus loin"],["than","que (comparaison)"],["as … as","aussi … que"],
    ["less","moins"],["the most","le plus"],["crowded","bondé"],["safe","sûr, en sécurité"]
  ],
  sents:[
    ["Sydney is bigger than Melbourne.","Sydney est plus grande que Melbourne."],
    ["Hungary is cheaper than France.","La Hongrie est moins chère que la France."],
    ["This is the best café in town.","C'est le meilleur café de la ville."],
    ["My English is better than last year.","Mon anglais est meilleur que l'année dernière."],
    ["Today is worse than yesterday.","Aujourd'hui c'est pire qu'hier."],
    ["Rent is more expensive in Sydney.","Le loyer est plus cher à Sydney."],
    ["It's the most beautiful beach I've ever seen.","C'est la plus belle plage que j'aie jamais vue."],
    ["He's as tall as me.","Il est aussi grand que moi."],
    ["The train is less expensive than the plane.","Le train est moins cher que l'avion."],
    ["Perth is further than I thought.","Perth est plus loin que je pensais."],
    ["It's getting colder and colder.","Il fait de plus en plus froid."],
    ["Which one is cheaper?","Lequel est le moins cher ?"]
  ],
  gram:[
    ["Brisbane is ___ than Győr.","hotter","more hot|hoter","Adjectif court → **-er** (on double le t : hot → hotter)."],
    ["This phone is ___ than the other one.","more expensive","expensiver|most expensive","Adjectif long → **more** + adjectif."],
    ["This is the ___ day of my life!","best","better|goodest","good → better → **the best**."],
    ["The weather is ___ than yesterday.","worse","badder|worst","bad → **worse** → the worst."],
    ["She's ___ than her brother.","younger","more young|youngest","Court → **younger**."],
    ["It's the ___ city in Australia.","biggest","bigest|most big","big → **biggest** (on double le g)."],
    ["I'm not as tall ___ you.","as","than|like","**as** … **as**."],
    ["Bali is ___ than Australia.","cheaper","more cheap|cheapest","cheap → **cheaper**."]
  ],
  fix:[
    ["Paris is more big than Győr.","Paris is bigger than Győr.","Adjectif court → bigg**er**."],
    ["She is taller that me.","She is taller than me.","que → **than**."],
    ["It's the more beautiful beach.","It's the most beautiful beach.","Superlatif → **the most**."],
    ["My English is more good now.","My English is better now.","good → **better**."],
    ["This is the baddest film.","This is the worst film.","bad → worse → **the worst**."]
  ],
  talk:[
    ["Compare your life in France and your life in Hungary.","Compare ta vie en France et ta vie en Hongrie.","In Hungary it's cheaper… / France is more… / The best thing is…"],
    ["Compare two cities you know. Which one is better for students?","Compare deux villes que tu connais. Laquelle est la meilleure pour les étudiants ?","… is bigger than… / … is the most… / I prefer… because…"]
  ],
  dialog:{scene:"Tu hésites entre Sydney et Melbourne avec ton pote Josh.", lines:[
    ["Josh","Sydney or Melbourne? Where do you want to live?","Sydney ou Melbourne ? Tu veux vivre où ?"],
    ["me","I don't know. Sydney is more expensive, right?","Je sais pas. Sydney est plus cher, non ?","I don't know. Sydney is expensiver, right?|I don't know. Sydney is more expensive that Melbourne?"],
    ["Josh","Yeah, but the beaches are better.","Ouais, mais les plages sont meilleures."],
    ["me","True. But Melbourne has the best coffee in the world!","C'est vrai. Mais Melbourne a le meilleur café du monde !","True. But Melbourne has the better coffee of the world!|True. But Melbourne has the most good coffee."],
    ["Josh","Ha! And it's colder in winter.","Ha ! Et il fait plus froid en hiver."],
    ["me","Still warmer than Győr!","Toujours plus chaud que Győr !","Still more warm than Győr!|Still warmer that Győr!"]
  ]},
  mission:"Compare deux choses à voix haute aujourd'hui (deux villes, deux plats, deux séries) avec *-er than*, *more … than* et *the best*."
});

ME.unit({
  id:"u14", sec:3, title:"Relier ses idées", sub:"because, so, but, although, however", fiche:"connecteurs",
  words:[
    ["because","parce que"],["so","donc, alors"],["but","mais"],["although","bien que"],
    ["however","cependant"],["even though","même si (alors que)"],["though","pourtant, quand même (fin de phrase)"],["despite","malgré"],
    ["actually","en fait"],["anyway","bref, de toute façon"],["unless","à moins que"],["as well","aussi"]
  ],
  sents:[
    ["I stayed home because I was sick.","Je suis resté à la maison parce que j'étais malade."],
    ["It was raining, so we took a taxi.","Il pleuvait, donc on a pris un taxi."],
    ["Although it's expensive, I love Sydney.","Bien que ce soit cher, j'adore Sydney."],
    ["It's cold. I like it, though.","Il fait froid. J'aime bien quand même."],
    ["Even though I was tired, I went out.","Même si j'étais fatigué, je suis sorti."],
    ["The job is hard. However, the pay is good.","Le travail est dur. Cependant, le salaire est bon."],
    ["Despite the rain, we had fun.","Malgré la pluie, on s'est amusés."],
    ["Actually, I'm not French, I'm Belgian.","En fait, je ne suis pas français, je suis belge."],
    ["Anyway, let's talk about something else.","Bref, parlons d'autre chose."],
    ["I won't go unless you come with me.","Je n'irai pas à moins que tu viennes avec moi."],
    ["I speak English and Spanish as well.","Je parle anglais et espagnol aussi."],
    ["I wanted to call you but I forgot.","Je voulais t'appeler mais j'ai oublié."]
  ],
  gram:[
    ["I'm tired ___ I worked all night.","because","so|although","La cause → **because**."],
    ["I worked all night, ___ I'm tired.","so","because|despite","La conséquence → **so**."],
    ["___ it was late, we stayed.","Although","Despite|However","bien que + phrase → **Although**."],
    ["___ the rain, we went to the beach.","Despite","Although|Even though","malgré + nom → **Despite**."],
    ["The flat is small. I love it, ___.","though","although|however","En fin de phrase → **though**."],
    ["It's a good job. ___, it's far from home.","However","Although|Because","Nouvelle phrase, idée contraire → **However,**"],
    ["___, I don't think that's true.","Actually","Actually that|Currently","en fait → **Actually** (faux ami : pas « actuellement »)."],
    ["You'll fail ___ you study.","unless","if|although","à moins que → **unless**."]
  ],
  fix:[
    ["Although it was cold but we swam.","Although it was cold, we swam.|It was cold but we swam.","Jamais *although* et *but* ensemble."],
    ["Despite it was raining, we went out.","Although it was raining, we went out.|Despite the rain, we went out.","*despite* + nom ; *although* + phrase."],
    ["I like it, although.","I like it, though.","En fin de phrase → **though**."],
    ["Actually I live in Győr, before I lived in France.","At the moment I live in Győr. Before, I lived in France.|Currently I live in Győr. Before, I lived in France.","*actually* = en fait. « actuellement » = **currently / at the moment**."],
    ["I was tired, because I went to bed.","I was tired, so I went to bed.","Conséquence → **so**."]
  ],
  talk:[
    ["Talk about the good and bad sides of Erasmus. Use although, however and though.","Parle des bons et mauvais côtés d'Erasmus. Utilise although, however et though.","Although… / However… / I love it, though."],
    ["Why do you want to go to Australia, and what worries you?","Pourquoi veux-tu partir en Australie, et qu'est-ce qui t'inquiète ?","Because… / So… / Even though…"]
  ],
  dialog:{scene:"Tu parles de ton job d'été avec Mia.", lines:[
    ["Mia","Did you like your summer job?","Ton job d'été t'a plu ?"],
    ["me","Yes, although the hours were long.","Oui, même si les horaires étaient longs.","Yes, although the hours were long but I liked.|Yes, despite the hours were long."],
    ["Mia","Was the pay good at least?","Au moins, c'était bien payé ?"],
    ["me","Not really. It was fun, though.","Pas vraiment. C'était sympa, quand même.","Not really. It was fun, although.|Not really. Though it was fun, though."],
    ["Mia","Would you do it again?","Tu le referais ?"],
    ["me","Actually, yes, because I met great people.","En fait, oui, parce que j'ai rencontré des gens super.","Currently, yes, so I met great people.|Actually yes, despite I met great people."]
  ]},
  mission:"Place *though* en fin de phrase au moins 2 fois aujourd'hui à l'oral (*It's expensive. I like it, though.*)."
});

ME.unit({
  id:"u15", sec:3, title:"Les conditionnels", sub:"If I have… / If I had…, I would…", fiche:"conditionnels",
  words:[
    ["if","si"],["I would","je ferais, je voudrais"],["I'd like","je voudrais"],["I wish","j'aimerais que, si seulement"],
    ["unless","à moins que"],["in case","au cas où"],["to win","gagner"],["to afford","avoir les moyens de"],
    ["rich","riche"],["the lottery","le loto"],["a choice","un choix"],["anywhere","n'importe où"]
  ],
  sents:[
    ["If it rains, we'll stay home.","S'il pleut, on restera à la maison."],
    ["If you heat ice, it melts.","Si on chauffe de la glace, elle fond."],
    ["If I had money, I would travel.","Si j'avais de l'argent, je voyagerais."],
    ["If I were you, I'd take the job.","Si j'étais toi, je prendrais le job."],
    ["What would you do if you won the lottery?","Que ferais-tu si tu gagnais au loto ?"],
    ["I'd buy a van and travel around Australia.","J'achèterais un van et je ferais le tour de l'Australie."],
    ["If I can't find a job, I'll go to a farm.","Si je ne trouve pas de job, j'irai dans une ferme."],
    ["I'd like a coffee, please.","Je voudrais un café, s'il vous plaît."],
    ["I wish I spoke English better.","J'aimerais parler mieux anglais.|Si seulement je parlais mieux anglais."],
    ["Take an umbrella in case it rains.","Prends un parapluie au cas où il pleuvrait."],
    ["If I could live anywhere, I'd live by the beach.","Si je pouvais vivre n'importe où, je vivrais au bord de la mer."],
    ["We can't afford a hotel.","On n'a pas les moyens de prendre un hôtel."]
  ],
  gram:[
    ["If it ___ tomorrow, we'll go to the beach.","is sunny","will be sunny|would be sunny","Après *if*, jamais *will* : **is**."],
    ["If I had more time, I ___ learn to surf.","would","will|did","If + passé → **would**."],
    ["If I ___ rich, I'd buy a house in Bali.","were","am|would be","If + passé : **were** (ou was à l'oral)."],
    ["If you ___ me, I'll help you.","call","will call|would call","If + présent, puis **will**."],
    ["What ___ you do if you lost your passport?","would","will|did","Situation imaginaire → **would**."],
    ["I wish I ___ a car.","had","have|would have","*I wish* + passé → **had**."],
    ["I'll come ___ I'm too tired.","unless","if|in case","à moins que → **unless**."],
    ["If I ___ you, I'd apply.","were","am|would be","If I were you = si j'étais toi."]
  ],
  fix:[
    ["If I will have time, I'll call you.","If I have time, I'll call you.","Pas de *will* après *if*."],
    ["If I would be rich, I'd travel.","If I were rich, I'd travel.|If I was rich, I'd travel.","Pas de *would* après *if*."],
    ["If I had money, I will buy a car.","If I had money, I would buy a car.|If I had money, I'd buy a car.","If + passé → **would**."],
    ["I wish I can speak Hungarian.","I wish I could speak Hungarian.","*I wish* + **could**."],
    ["If I am you, I would go.","If I were you, I would go.|If I were you, I'd go.","**If I were you**."]
  ],
  talk:[
    ["What would you do if you won a million dollars?","Que ferais-tu si tu gagnais un million de dollars ?","If I won… I would… / First, I'd… / I wouldn't…"],
    ["If you could change one thing in your life, what would it be?","Si tu pouvais changer une chose dans ta vie, ce serait quoi ?","If I could… / I'd… / I wish…"]
  ],
  dialog:{scene:"Tu discutes de l'avenir avec ton coloc Ben.", lines:[
    ["Ben","What will you do if you don't find a job in Sydney?","Tu feras quoi si tu ne trouves pas de job à Sydney ?"],
    ["me","If I don't find a job, I'll work on a farm.","Si je ne trouve pas de job, je travaillerai dans une ferme.","If I won't find a job, I'll work on a farm.|If I don't find a job, I would working on a farm."],
    ["Ben","And if you had the choice, where would you live?","Et si tu avais le choix, tu vivrais où ?"],
    ["me","I'd live in Byron Bay. It's beautiful.","Je vivrais à Byron Bay. C'est magnifique.","I will live in Byron Bay. It's beautiful.|I would to live in Byron Bay."],
    ["Ben","Nice. If I were you, I'd save money first.","Sympa. Si j'étais toi, j'économiserais d'abord."],
    ["me","You're right. I wish I had more savings!","Tu as raison. J'aimerais avoir plus d'économies !","You're right. I wish I have more savings!|You're right. I would wish more savings."]
  ]},
  mission:"Réponds à voix haute (seul ou avec quelqu'un) : *What would you do if you could live anywhere?* en 3 phrases avec *I would*."
});

ME.unit({
  id:"u34", sec:3, title:"Who, which, that, where", sub:"Relier deux phrases : le gars qui…, la ville où…", fiche:"relatifs",
  words:[
    ["who","qui (personne)"],["which","qui, que (chose)"],["that","qui, que (personne ou chose)"],["where","où (lieu)"],
    ["whose","dont, à qui"],["when","où, quand (moment)"],["a flatmate","un colocataire"],["a landlord","un propriétaire"],
    ["a shop","un magasin"],["to recommend","recommander"],["to rent","louer"],["a town","une ville"]
  ],
  sents:[
    ["The guy who lives next door is Australian.","Le gars qui habite à côté est australien."],
    ["This is the café where I work.","C'est le café où je travaille."],
    ["The film that we watched was great.","Le film qu'on a regardé était génial."],
    ["I have a friend who speaks five languages.","J'ai un ami qui parle cinq langues."],
    ["The flat which I rent is small.","L'appart que je loue est petit."],
    ["Do you know a place where I can surf?","Tu connais un endroit où je peux surfer ?"],
    ["She's the girl whose brother is a chef.","C'est la fille dont le frère est chef."],
    ["The day when I arrived, it was raining.","Le jour où je suis arrivé, il pleuvait."],
    ["The book you lent me is amazing.","Le livre que tu m'as prêté est incroyable."],
    ["Győr is a town where students love to live.","Győr est une ville où les étudiants adorent vivre."],
    ["The job that I want is in Sydney.","Le job que je veux est à Sydney."],
    ["The people I met in Hungary are great.","Les gens que j'ai rencontrés en Hongrie sont super."]
  ],
  gram:[
    ["The man ___ called you is my boss.","who","which|where","Une personne → **who** (ou that)."],
    ["The phone ___ I bought is broken.","that","who|where","Une chose → **that** / which."],
    ["This is the city ___ I was born.","where","which|who","Un lieu → **where**."],
    ["She's the girl ___ dad is a pilot.","whose","who|which","dont le père → **whose** dad."],
    ["I remember the day ___ we met.","when","where|which","Un moment → **when**."],
    ["The film ___ we saw was boring.","—","what|who","Si c'est le complément, on peut supprimer le relatif : *The film we saw…* (choisis « — »)."],
    ["Do you know someone ___ can help me?","who","which|whose","Une personne sujet → **who**."],
    ["The house ___ we rent has a pool.","which","who|where","Une chose → **which** / that."]
  ],
  fix:[
    ["The man which works here is nice.","The man who works here is nice.|The man that works here is nice.","Personne → **who** / that."],
    ["The town where I live in is small.","The town where I live is small.|The town I live in is small.","*where* contient déjà le *in*."],
    ["The film what I saw was good.","The film that I saw was good.|The film I saw was good.","*what* n'est pas un relatif ici → **that**."],
    ["She's the girl who her brother is a chef.","She's the girl whose brother is a chef.","dont le frère → **whose** brother."],
    ["This is the café that I work.","This is the café where I work.|This is the café that I work in.","Un lieu → **where**."]
  ],
  talk:[
    ["Describe three people who are important in your life, using who.","Décris trois personnes importantes dans ta vie avec who.","My girlfriend is someone who… / I have a friend who…"],
    ["Describe the town where you grew up.","Décris la ville où tu as grandi.","Le Mans is a town where… / There's a place where… / The thing that I like…"]
  ],
  dialog:{scene:"Tu parles de ton quartier à un nouvel arrivant.", lines:[
    ["Leo","Do you know a good place to eat around here?","Tu connais un bon endroit pour manger dans le coin ?"],
    ["me","Yes, there's a pub where they make great burgers.","Oui, il y a un pub où ils font de super burgers.","Yes, there's a pub which they make great burgers.|Yes, there is a pub who makes great burgers there."],
    ["Leo","Nice. And who's the guy at the bar?","Sympa. Et c'est qui le gars au bar ?"],
    ["me","He's the guy who owns the place. He's from Ireland.","C'est le gars à qui appartient l'endroit. Il est irlandais.","He's the guy which owns the place.|He's the guy whose owns the place."],
    ["Leo","Cool. Is it the pub that Jess was talking about?","Cool. C'est le pub dont Jess parlait ?"],
    ["me","Yes, the one she goes to every Friday.","Oui, celui où elle va tous les vendredis.","Yes, the one where she goes to every Friday.|Yes, the one who she goes every Friday."]
  ]},
  mission:"Décris à quelqu'un (ou à voix haute) 3 lieux de Győr avec *where* : *the bar where…, the shop where…*"
});

ME.unit({
  id:"u35", sec:3, title:"Le passif", sub:"It's made in…, it was built in…", fiche:"passif",
  words:[
    ["to be made","être fabriqué"],["to be built","être construit"],["to be sold","être vendu"],["to be paid","être payé"],
    ["to be founded","être fondé"],["to be invented","être inventé"],["to be cancelled","être annulé"],["to be hired","être embauché"],
    ["by","par"],["a bridge","un pont"],["a factory","une usine"],["a contract","un contrat"]
  ],
  sents:[
    ["This phone is made in China.","Ce téléphone est fabriqué en Chine."],
    ["The Opera House was built in 1973.","L'Opéra a été construit en 1973."],
    ["I'm paid every two weeks.","Je suis payé toutes les deux semaines."],
    ["The flight was cancelled.","Le vol a été annulé."],
    ["English is spoken all over the world.","L'anglais est parlé dans le monde entier."],
    ["The company was founded in 2010.","L'entreprise a été fondée en 2010."],
    ["I was hired after the trial shift.","J'ai été embauché après le service d'essai."],
    ["The room is cleaned every day.","La chambre est nettoyée tous les jours."],
    ["The telephone was invented by Bell.","Le téléphone a été inventé par Bell."],
    ["Breakfast is included.","Le petit-déjeuner est inclus."],
    ["My bike was stolen last night.","Mon vélo a été volé hier soir."],
    ["The results will be published tomorrow.","Les résultats seront publiés demain."]
  ],
  gram:[
    ["This car ___ in Germany.","is made","made|is make","Passif présent → **is made**."],
    ["The bridge ___ in 1932.","was built","is built|built","Passif passé → **was built**."],
    ["We ___ every Friday.","are paid","pay|are pay","Passif → **are paid**."],
    ["My wallet ___ yesterday.","was stolen","stole|is stolen","Passé → **was stolen**."],
    ["The meeting ___ cancelled.","has been","have been|was be","Present perfect passif → **has been** cancelled."],
    ["It was invented ___ a French guy.","by","from|of","par → **by**."],
    ["The results ___ published next week.","will be","will|are going","Futur passif → **will be** published."],
    ["Spanish ___ in Mexico.","is spoken","speaks|is speaking","Passif → **is spoken**."]
  ],
  fix:[
    ["This shirt is make in Italy.","This shirt is made in Italy.","Passif → be + **participe passé** (made)."],
    ["I was hire last week.","I was hired last week.","Participe → **hired**."],
    ["The house built in 1900.","The house was built in 1900.","Il faut **be** : was built."],
    ["It was painted from Picasso.","It was painted by Picasso.","par → **by**."],
    ["The flight is cancelled yesterday.","The flight was cancelled yesterday.","*yesterday* → **was**."]
  ],
  talk:[
    ["Describe a famous building or monument: when it was built, by whom, what it's used for.","Décris un monument célèbre : quand il a été construit, par qui, à quoi il sert.","It was built in… / It was designed by… / It's used for…"],
    ["Explain how your favourite product is made.","Explique comment ton produit préféré est fabriqué.","It's made in… / First, … is … / Then it's…"]
  ],
  dialog:{scene:"Une visite guidée de Sydney.", lines:[
    ["Guide","This is the Harbour Bridge. Does anyone know when it was built?","Voici le Harbour Bridge. Quelqu'un sait quand il a été construit ?"],
    ["me","I think it was built in the 1930s.","Je crois qu'il a été construit dans les années 1930.","I think it built in the 1930s.|I think it was build in the 1930s."],
    ["Guide","Exactly, 1932. And the Opera House?","Exactement, 1932. Et l'Opéra ?"],
    ["me","It was designed by a Danish architect, right?","Il a été conçu par un architecte danois, non ?","It was designed from a Danish architect, right?|It designed by a Danish architect?"],
    ["Guide","Spot on! Tickets for the tour are sold over there.","Exactement ! Les billets pour la visite sont vendus là-bas."],
    ["me","Great. Is the audio guide included?","Super. L'audioguide est inclus ?","Great. Is the audio guide include?|Great. The audio guide is including?"]
  ]},
  mission:"Regarde 3 objets autour de toi et dis à voix haute où ils sont fabriqués : *My phone is made in…*"
});
