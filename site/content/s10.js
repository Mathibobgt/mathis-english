/* Section 10 — L'oral de tous les jours : les expressions qu'on entend partout */
ME.unit({
  id:"u59", sec:10, title:"Dire bonjour et au revoir", sub:"take care, catch you later, what's up, have a good one", fiche:"oral-expressions",
  words:[
    ["What's up?","Quoi de neuf ? / Ça va ?"],["How's it going?","Comment ça va ?"],["Long time no see!","Ça fait longtemps !"],["Nice to see you!","Content de te voir !"],
    ["Take care!","Prends soin de toi ! / À plus !"],["See you later!","À plus tard !"],["Catch you later!","À plus !"],["See you around!","À la prochaine !"],
    ["Have a good one!","Bonne journée / soirée !"],["Talk soon!","À bientôt !"],["I'm off.","J'y vais. / Je file."],["Cheers!","Merci ! / Santé ! / Salut !"]
  ],
  sents:[
    ["Hey, what's up?","Salut, quoi de neuf ?|Hé, ça va ?"],
    ["Not much, and you?","Pas grand-chose, et toi ?"],
    ["Long time no see! How have you been?","Ça fait longtemps ! Comment tu vas ?"],
    ["I've been good, thanks.","Ça va bien, merci."],
    ["OK, I'm off. Take care!","Bon, j'y vais. Prends soin de toi !"],
    ["Catch you later!","À plus !"],
    ["Have a good one!","Bonne journée !|Bonne soirée !"],
    ["Say hi to your parents for me.","Passe le bonjour à tes parents."],
    ["It was nice seeing you.","Ça m'a fait plaisir de te voir."],
    ["Let's catch up soon.","On se voit bientôt pour se raconter."],
    ["Cheers, mate!","Merci, mon pote !"],
    ["See you around!","À la prochaine !"],
    ["Talk soon!","À bientôt !"],
    ["Text me when you get home.","Envoie-moi un message quand tu es rentré."]
  ],
  gram:[
    ["Hey, what's ___?","up","on|new up","Quoi de neuf → **What's up?**"],
    ["Long time no ___!","see","seen|saw","Ça fait longtemps → **Long time no see!**"],
    ["Take ___! See you tomorrow.","care","care of|attention","Prends soin de toi → **Take care!**"],
    ["Catch you ___!","later","after|soon later","À plus → **Catch you later!**"],
    ["Have a good ___!","one","day one|time one","Bonne journée → **Have a good one!**"],
    ["Say ___ to your mum for me.","hi","hello to|bonjour","Passe le bonjour → **Say hi** to…"]
  ],
  fix:[
    ["Long time no seen!","Long time no see!","Expression figée : **no see**."],
    ["Take attention!","Take care!","« Prends soin de toi » → **Take care!** (*Be careful!* = fais attention)."],
    ["Say hello at your parents.","Say hi to your parents.|Say hello to your parents.","**to** your parents."]
  ],
  talk:[["You meet an old Erasmus friend in the street. Say hi, chat for 30 seconds, then say goodbye naturally.","Tu croises un ancien pote Erasmus. Salue-le, discute 30 secondes, puis dis au revoir naturellement.","Hey! Long time no see! / What's up? / OK, I'm off… / Take care!"]],
  dialog:{scene:"Tu croises Lena devant la fac.", lines:[
    ["Lena","Mathis! Long time no see! What's up?","Mathis ! Ça fait longtemps ! Quoi de neuf ?"],
    ["me","Not much! I've been busy with exams. How about you?","Pas grand-chose ! J'étais pris par les exams. Et toi ?","Nothing much! I was busy with exams. And you how?|Not many! I've been busy of exams."],
    ["Lena","Same. Anyway, I've got to run!","Pareil. Bon, je dois filer !"],
    ["me","No worries. Let's catch up soon. Take care!","Pas de souci. On se voit bientôt. Prends soin de toi !","No worries. Let's catch on soon. Take attention!|No problem. See you soon, take care of!"],
    ["Lena","You too! See you around!","Toi aussi ! À la prochaine !"]
  ]},
  mission:"Aujourd'hui, finis toutes tes conversations en anglais avec *Take care!*, *Catch you later!* ou *Have a good one!*"
});

ME.unit({
  id:"u60", sec:10, title:"S'occuper de quelque chose", sub:"handle it, deal with it, I'm on it, leave it to me", fiche:"oral-expressions",
  words:[
    ["I'll handle it.","Je m'en occupe. / Je gère."],["I'll take care of it.","Je m'en charge."],["Leave it to me.","Laisse-moi faire."],["I'm on it.","Je m'en occupe tout de suite."],
    ["I've got this.","Je gère. / C'est bon, j'ai ça."],["to deal with","gérer, s'occuper de"],["to sort out","régler, arranger"],["to figure out","trouver, comprendre"],
    ["It's under control.","C'est sous contrôle."],["Don't worry about it.","T'inquiète pas pour ça."],["Can you handle it?","Tu peux gérer ?"],["I can't deal with this.","Je n'en peux plus de ça. / Je ne gère pas."]
  ],
  sents:[
    ["Don't worry, I'll handle it.","T'inquiète, je m'en occupe."],
    ["I'll take care of the tickets.","Je m'occupe des billets."],
    ["Leave it to me.","Laisse-moi faire."],
    ["The boss asked for the report. — I'm on it!","Le patron veut le rapport. — Je m'en occupe !"],
    ["I've got this, relax.","Je gère, détends-toi."],
    ["I don't know how to deal with my flatmate.","Je ne sais pas comment gérer mon coloc."],
    ["We need to sort out the bill.","Il faut qu'on règle l'addition."],
    ["I can't figure out how this works.","Je n'arrive pas à comprendre comment ça marche."],
    ["Everything is under control.","Tout est sous contrôle."],
    ["Don't worry about it, it's fine.","T'inquiète pas pour ça, c'est bon."],
    ["Can you handle six people at once?","Tu peux gérer six personnes en même temps ?"],
    ["I can't deal with this right now.","Je ne peux pas gérer ça maintenant."],
    ["She handles the money.","C'est elle qui gère l'argent."],
    ["I'll sort it out tomorrow.","Je réglerai ça demain."]
  ],
  gram:[
    ["Don't worry, I'll ___ it.","handle","manage it|deal","Je gère → **I'll handle it**."],
    ["I'll take care ___ the booking.","of","about|for","**take care of** something."],
    ["I don't know how to deal ___ this.","with","about|of","**deal with**."],
    ["Can you ___ it out?","sort","make|do","régler → **sort it out**."],
    ["I can't figure ___ the answer.","out","up|on","trouver → **figure out**."],
    ["Leave it ___ me.","to","for|at","Laisse-moi faire → **Leave it to me**."]
  ],
  fix:[
    ["I take care about the tickets.","I'll take care of the tickets.|I take care of the tickets.","**take care of**."],
    ["I don't know how to deal this.","I don't know how to deal with this.","**deal with**."],
    ["Don't worry, I manage it.","Don't worry, I'll handle it.|Don't worry, I'll manage.","« je gère » → **I'll handle it** / I've got this."]
  ],
  talk:[["Your parents worry about the trip. Reassure them: say you'll handle the bookings, the restaurants and the trains.","Tes parents s'inquiètent pour le voyage. Rassure-les : tu t'occupes des réservations, des restos et des trains.","Don't worry, I'll handle… / I'll take care of… / Leave it to me / It's under control"]],
  dialog:{scene:"Problème au travail : le client n'est pas content.", lines:[
    ["Sam","Mathis, table four is complaining about their food.","Mathis, la table quatre se plaint de leur plat."],
    ["me","Don't worry, I'll handle it.","T'inquiète, je m'en occupe.","Don't worry, I manage it.|Don't worry, I take care about it."],
    ["Sam","Thanks. Can you also sort out the coffee machine?","Merci. Tu peux aussi régler le souci de la machine à café ?"],
    ["me","Sure, I'm on it. It'll be under control in five minutes.","Bien sûr, je m'en occupe. Ce sera réglé dans cinq minutes.","Sure, I'm on. It'll be under the control.|Sure, I'm in it. Five minutes it's controlled."],
    ["Sam","You're a legend.","T'es un chef."]
  ]},
  mission:"Dis *I'll handle it* ou *I'm on it* la prochaine fois que quelqu'un te demande un service (même en français dans ta tête !)."
});

ME.unit({
  id:"u61", sec:10, title:"Se presser ou attendre", sub:"hurry up, hang on, take your time, I'm on my way", fiche:"oral-expressions",
  words:[
    ["Hurry up!","Dépêche-toi !"],["Take your time.","Prends ton temps."],["Hang on! / Hold on!","Attends ! / Une seconde !"],["Just a sec.","Juste une seconde."],
    ["I'm on my way.","J'arrive. / Je suis en route."],["I'm running late.","Je suis en retard."],["No rush.","Rien ne presse."],["Right away.","Tout de suite."],
    ["In a minute.","Dans une minute."],["Let's go!","Allons-y !"],["Come on!","Allez !"],["We're in a rush.","On est pressés."]
  ],
  sents:[
    ["Hurry up, we're going to miss the train!","Dépêche-toi, on va rater le train !"],
    ["Take your time, there's no rush.","Prends ton temps, rien ne presse."],
    ["Hang on, I'm coming!","Attends, j'arrive !"],
    ["Hold on a second.","Attends une seconde."],
    ["Just a sec, I'm looking for my keys.","Une seconde, je cherche mes clés."],
    ["I'm on my way, see you in ten minutes.","Je suis en route, on se voit dans dix minutes."],
    ["Sorry, I'm running late.","Désolé, je suis en retard."],
    ["I'll do it right away.","Je le fais tout de suite."],
    ["I'll be there in a minute.","Je suis là dans une minute."],
    ["Come on, let's go!","Allez, on y va !"],
    ["We're in a bit of a rush.","On est un peu pressés."],
    ["Can you wait for me?","Tu peux m'attendre ?"],
    ["Slow down, you're walking too fast!","Ralentis, tu marches trop vite !"],
    ["We have plenty of time.","On a largement le temps."]
  ],
  gram:[
    ["___ up, the bus is leaving!","Hurry","Hurried|Rush","Dépêche-toi → **Hurry up!**"],
    ["Take ___ time.","your","the|a","Prends ton temps → **Take your time**."],
    ["Hang ___, I'm coming!","on","up|out","Attends → **Hang on!**"],
    ["I'm ___ my way.","on","in|at","Je suis en route → **on my way**."],
    ["Sorry, I'm running ___.","late","delay|in late","Je suis en retard → **running late**."],
    ["Can you wait ___ me?","for","to|after","attendre quelqu'un → **wait for**."]
  ],
  fix:[
    ["Depeach you!","Hurry up!","« Dépêche-toi » → **Hurry up!**"],
    ["Wait me!","Wait for me!","attendre quelqu'un → **wait for**."],
    ["I'm in my way.","I'm on my way.","**on** my way."]
  ],
  talk:[["You're late to meet friends. Call them: say you're on your way, apologise and tell them when you'll arrive.","Tu es en retard pour retrouver tes potes. Appelle-les : dis que tu es en route, excuse-toi, donne l'heure d'arrivée.","Sorry, I'm running late… / I'm on my way… / I'll be there in…"]],
  dialog:{scene:"Le matin du départ en train pour Vienne, ta famille traîne.", lines:[
    ["Dad","Wait, where's my passport?","Attends, il est où mon passeport ?"],
    ["me","Hurry up, the train leaves in twenty minutes!","Dépêche-toi, le train part dans vingt minutes !","Depeach, the train goes in twenty minutes!|Hurry on, the train leaves in twenty minutes!"],
    ["Mum","Hang on, Grandma needs to sit down.","Attends, mamie doit s'asseoir."],
    ["me","OK, take your time. We still have a few minutes.","OK, prenez votre temps. On a encore quelques minutes.","OK, take the time. We have still some minutes.|OK, take you time."],
    ["Dad","Found it! Let's go!","Trouvé ! On y va !"]
  ]},
  mission:"Utilise aujourd'hui *Hang on*, *Hurry up* et *Take your time*, même avec toi-même à voix haute."
});

ME.unit({
  id:"u62", sec:10, title:"Accepter ou refuser poliment", sub:"sounds good, I'm in, I'll pass, maybe next time", fiche:"oral-expressions",
  words:[
    ["Sounds good!","Ça marche ! Bonne idée !"],["Deal!","Marché conclu ! Ça marche !"],["I'm in!","Je suis partant !"],["Count me in!","Compte sur moi !"],
    ["Why not?","Pourquoi pas ?"],["I don't mind.","Ça m'est égal. / Ça ne me dérange pas."],["Whatever you want.","Comme tu veux."],["I'd rather not.","Je préfère pas."],
    ["I'll pass.","Je passe mon tour."],["Maybe next time.","Peut-être la prochaine fois."],["Not really.","Pas vraiment."],["I'm not in the mood.","Je ne suis pas d'humeur."]
  ],
  sents:[
    ["Pizza tonight? — Sounds good!","Pizza ce soir ? — Ça marche !"],
    ["You pay, I cook. Deal?","Tu paies, je cuisine. Ça marche ?"],
    ["A road trip to Vienna? I'm in!","Un road trip à Vienne ? Je suis partant !"],
    ["Count me in for Saturday.","Compte sur moi pour samedi."],
    ["Sushi or burgers? I don't mind.","Sushi ou burgers ? Ça m'est égal."],
    ["We can do whatever you want.","On peut faire ce que tu veux."],
    ["I'd rather stay home tonight.","Je préfère rester à la maison ce soir."],
    ["Thanks, but I'll pass.","Merci, mais je passe mon tour."],
    ["Maybe next time!","Peut-être la prochaine fois !"],
    ["I'm not in the mood for a party.","Je ne suis pas d'humeur à faire la fête."],
    ["Do you mind if I open the window?","Ça te dérange si j'ouvre la fenêtre ?"],
    ["Not at all, go ahead.","Pas du tout, vas-y."],
    ["That works for me.","Ça me va."],
    ["I'm down for a coffee.","Je suis chaud pour un café."]
  ],
  gram:[
    ["Pizza? — Sounds ___!","good","well|nice to","Ça marche → **Sounds good!**"],
    ["A trip to Prague? I'm ___!","in","on|into","Je suis partant → **I'm in!**"],
    ["I'd ___ not go.","rather","prefer|better","Je préfère pas → **I'd rather not**."],
    ["Thanks, but I'll ___.","pass","skip it on|leave","Je passe mon tour → **I'll pass**."],
    ["Do you ___ if I sit here?","mind","disturb|bother you","Ça te dérange si… → **Do you mind if**…?"],
    ["That ___ for me.","works","goes|makes","Ça me va → **That works for me**."]
  ],
  fix:[
    ["Count on me in!","Count me in!","**Count me in!**"],
    ["I prefer to not go.","I'd rather not go.|I'd prefer not to go.","**I'd rather not** + verbe."],
    ["It's egal for me.","I don't mind.|It's all the same to me.","« Ça m'est égal » → **I don't mind**."]
  ],
  talk:[["Friends invite you to 3 things. Accept one with enthusiasm, accept one without caring, and politely refuse one.","Des potes t'invitent à 3 trucs. Accepte-en un avec enthousiasme, un sans préférence, et refuse poliment le dernier.","I'm in! / I don't mind… / Thanks, but I'll pass, maybe next time"]],
  dialog:{scene:"Ton coloc organise ton week-end.", lines:[
    ["Ben","Beach on Saturday?","Plage samedi ?"],
    ["me","Sounds good! Count me in.","Ça marche ! Compte sur moi.","Sound well! Count on me in.|Sounds well! I'm into."],
    ["Ben","Then a party on Saturday night?","Et une soirée samedi soir ?"],
    ["me","Thanks, but I'll pass. I'd rather sleep.","Merci, mais je passe mon tour. Je préfère dormir.","Thanks but I pass my turn. I prefer to sleeping.|Thanks, I'd rather not to go."],
    ["Ben","Fair enough. Maybe next time!","D'accord. Peut-être la prochaine fois !"]
  ]},
  mission:"Réponds à une invitation (vraie ou imaginaire) avec *I'm in!* et refuse-en une autre avec *Thanks, but I'll pass*."
});

ME.unit({
  id:"u63", sec:10, title:"Quand tu ne comprends pas", sub:"what do you mean, I didn't get that, how do you say…", fiche:"oral-expressions",
  words:[
    ["Sorry?","Pardon ? (je n'ai pas entendu)"],["What do you mean?","Qu'est-ce que tu veux dire ?"],["I didn't get that.","Je n'ai pas compris."],["Could you say that again?","Tu peux répéter ?"],
    ["How do you say … in English?","Comment on dit … en anglais ?"],["What's the word for…?","C'est quoi le mot pour… ?"],["It's on the tip of my tongue.","Je l'ai sur le bout de la langue."],["Never mind.","Laisse tomber."],
    ["Forget it.","Oublie."],["You know what I mean?","Tu vois ce que je veux dire ?"],["Does that make sense?","C'est clair ?"],["I'm lost.","Je suis perdu."]
  ],
  sents:[
    ["Sorry, I didn't get that.","Désolé, je n'ai pas compris."],
    ["Could you say that again, please?","Tu pourrais répéter, s'il te plaît ?"],
    ["What do you mean by that?","Qu'est-ce que tu veux dire par là ?"],
    ["How do you say « boulangerie » in English?","Comment on dit « boulangerie » en anglais ?"],
    ["What's the word for the thing you use to open a bottle?","C'est quoi le mot pour le truc qui sert à ouvrir une bouteille ?"],
    ["It's on the tip of my tongue!","Je l'ai sur le bout de la langue !"],
    ["Never mind, it's not important.","Laisse tomber, ce n'est pas important."],
    ["Does that make sense?","C'est clair ?|Tu vois ?"],
    ["You know what I mean?","Tu vois ce que je veux dire ?"],
    ["Sorry, I'm a bit lost.","Désolé, je suis un peu perdu."],
    ["Can you speak a bit slower?","Tu peux parler un peu plus lentement ?"],
    ["Can you write it down?","Tu peux me l'écrire ?"],
    ["What does « arvo » mean?","Ça veut dire quoi « arvo » ?"],
    ["Ah, I see!","Ah, je vois !"]
  ],
  gram:[
    ["What do you ___?","mean","want say|mean to say it","Qu'est-ce que tu veux dire → **What do you mean?**"],
    ["Sorry, I didn't ___ that.","get","got|understood","Je n'ai pas compris → I didn't **get** that."],
    ["How do you ___ this in English?","say","tell|speak","Comment on dit → How do you **say**…?"],
    ["What does it ___?","mean","means|say","Ça veut dire quoi → What does it **mean**?"],
    ["Does that make ___?","sense","sens|signification","C'est clair → Does that make **sense**?"],
    ["Never ___, forget it.","mind","matter|minds","Laisse tomber → **Never mind**."]
  ],
  fix:[
    ["What do you want to say?","What do you mean?","« Qu'est-ce que tu veux dire » → **What do you mean?**"],
    ["How we say this in English?","How do you say this in English?","**How do you say**…?"],
    ["What means arvo?","What does arvo mean?","Question → **What does** … **mean**?"]
  ],
  talk:[["Describe 3 objects without knowing their name, using 'It's a thing you use to…'","Décris 3 objets sans connaître leur nom, avec « It's a thing you use to… ».","What's the word for…? / It's a thing you use to… / You know what I mean?"]],
  dialog:{scene:"Un Australien parle vite, tu ne suis pas tout.", lines:[
    ["Josh","Mate, wanna grab a servo pie this arvo?","Mec, ça te dit de prendre une tourte à la station-service cet aprem ?"],
    ["me","Sorry, I didn't get that. What do you mean by « servo »?","Désolé, je n'ai pas compris. Tu veux dire quoi par « servo » ?","Sorry, I didn't got that. What you mean « servo »?|Sorry I don't understood, what means servo?"],
    ["Josh","Ha, a petrol station! And « arvo » is the afternoon.","Ha, une station-service ! Et « arvo », c'est l'après-midi."],
    ["me","Ah, I see! Could you say it again a bit slower?","Ah, je vois ! Tu peux redire un peu plus lentement ?","Ah, I look! Could you repeat it slower more?|Ah I see! Can you say again more slow?"],
    ["Josh","Do you want to get lunch at the petrol station this afternoon?","Tu veux manger à la station-service cet après-midi ?"]
  ]},
  mission:"Au lieu de dire « What? », entraîne-toi à dire *Sorry, I didn't get that* et *What do you mean?*"
});

ME.unit({
  id:"u64", sec:10, title:"Dire comment tu te sens", sub:"I'm fed up, I'm starving, I can't be bothered, I'm stoked", fiche:"oral-expressions",
  words:[
    ["I'm fed up.","J'en ai marre."],["I'm exhausted / knackered.","Je suis crevé."],["I'm starving.","Je meurs de faim."],["I'm stressed out.","Je suis stressé."],
    ["I can't be bothered.","J'ai la flemme."],["I'm freaking out.","Je panique."],["I'm stoked! (AU)","Je suis trop content !"],["I'm gutted.","Je suis dégoûté / déçu."],
    ["It's driving me crazy.","Ça me rend fou."],["Chill out!","Détends-toi !"],["I'm over it.","C'est bon, je suis passé à autre chose."],["I'm in a good mood.","Je suis de bonne humeur."]
  ],
  sents:[
    ["I'm fed up with this rain.","J'en ai marre de cette pluie."],
    ["I'm knackered after work.","Je suis crevé après le travail."],
    ["I'm starving, let's eat!","Je meurs de faim, on mange !"],
    ["I'm so stressed out about my exams.","Je suis trop stressé par mes exams."],
    ["I can't be bothered to cook tonight.","J'ai la flemme de cuisiner ce soir."],
    ["Don't freak out, it's fine.","Panique pas, ça va."],
    ["I'm stoked about the trip!","Je suis trop content pour le voyage !"],
    ["I'm gutted we lost the match.","Je suis dégoûté qu'on ait perdu le match."],
    ["This noise is driving me crazy.","Ce bruit me rend fou."],
    ["Chill out, we have time.","Détends-toi, on a le temps."],
    ["It was annoying, but I'm over it now.","C'était énervant, mais c'est bon maintenant."],
    ["I'm in a really good mood today.","Je suis de très bonne humeur aujourd'hui."],
    ["I'm not feeling great.","Je ne me sens pas super bien."],
    ["I'm a bit homesick.","J'ai un peu le mal du pays."]
  ],
  gram:[
    ["I'm fed up ___ this weather.","with","of|about","en avoir marre de → fed up **with**."],
    ["I'm ___, when do we eat?","starving","starve|starved to","mourir de faim → **I'm starving**."],
    ["I can't be ___ to go out.","bothered","bother|bothering","avoir la flemme → **I can't be bothered** to…"],
    ["This music is driving me ___.","crazy","craziness|mad of","ça me rend fou → driving me **crazy**."],
    ["I'm stressed ___ about work.","out","up|in","stressé → **stressed out**."],
    ["I'm in a bad ___ today.","mood","humour|humor","d'humeur → in a bad **mood**."]
  ],
  fix:[
    ["I have the flemme.","I can't be bothered.","« J'ai la flemme » → **I can't be bothered**."],
    ["I'm fed up of the rain, it makes me crazy.","I'm fed up with the rain, it's driving me crazy.","**fed up with**, **driving me crazy**."],
    ["I am in good humour.","I'm in a good mood.|I am in a good mood.","« humeur » → **mood** (*humour* = l'humour)."]
  ],
  talk:[["Tell me about your week with 5 feelings: what stressed you, what you're fed up with, what made you happy.","Raconte ta semaine avec 5 émotions : ce qui t'a stressé, ce dont tu as marre, ce qui t'a rendu content.","I was stressed out about… / I'm fed up with… / I'm stoked about…"]],
  dialog:{scene:"Tu rentres crevé à la coloc.", lines:[
    ["Jess","Hey! You look exhausted.","Hé ! T'as l'air crevé."],
    ["me","I'm knackered. And I'm starving!","Je suis crevé. Et je meurs de faim !","I'm knackered. And I'm hungry of death!|I'm tired dead. And I starve!"],
    ["Jess","Do you want to cook together?","Tu veux qu'on cuisine ensemble ?"],
    ["me","Honestly, I can't be bothered. Let's order pizza.","Franchement, j'ai la flemme. Commandons une pizza.","Honestly, I have the flemme. Let's order pizza.|Honestly I can't bother. Order pizza."],
    ["Jess","Ha, deal! Chill out on the couch, I'll order.","Ha, ça marche ! Détends-toi sur le canapé, je commande."]
  ]},
  mission:"Ce soir, raconte ta journée à voix haute avec au moins 3 expressions : *I'm knackered*, *I'm fed up with…*, *I can't be bothered to…*"
});

ME.unit({
  id:"u65", sec:10, title:"Les petites phrases qui sauvent", sub:"my bad, no worries, good for you, that's a shame, bless you", fiche:"oral-expressions",
  words:[
    ["My bad.","Ma faute, désolé."],["No worries.","Pas de souci, de rien."],["Good for you!","Tant mieux pour toi ! Bravo !"],["That's a shame.","C'est dommage."],
    ["Bless you!","À tes souhaits !"],["Go ahead.","Vas-y."],["After you.","Après vous."],["Here you go.","Tiens. / Voilà."],
    ["Help yourself.","Sers-toi."],["Make yourself at home.","Fais comme chez toi."],["Excuse me.","Pardon (pour passer, interpeller)."],["You're welcome.","Je t'en prie."]
  ],
  sents:[
    ["Oops, I took your seat. My bad!","Oups, j'ai pris ta place. Ma faute !"],
    ["Thanks for your help! — No worries.","Merci pour ton aide ! — De rien."],
    ["I got the job! — Good for you!","J'ai eu le job ! — Bravo !"],
    ["You can't come? That's a shame.","Tu ne peux pas venir ? C'est dommage."],
    ["Atchoo! — Bless you!","Atchoum ! — À tes souhaits !"],
    ["Can I ask a question? — Sure, go ahead.","Je peux poser une question ? — Bien sûr, vas-y."],
    ["After you, please.","Après vous, je vous en prie."],
    ["Here you go, your coffee.","Tiens, ton café."],
    ["There's food in the kitchen, help yourself.","Il y a à manger dans la cuisine, sers-toi."],
    ["Come in, make yourself at home.","Entre, fais comme chez toi."],
    ["Excuse me, can I get past?","Pardon, je peux passer ?"],
    ["Thank you so much! — You're welcome.","Merci beaucoup ! — Je t'en prie."],
    ["Sorry to bother you.","Désolé de te déranger."],
    ["Fingers crossed!","Croisons les doigts !"]
  ],
  gram:[
    ["Oops, my ___!","bad","fault|error","Ma faute → **My bad!**"],
    ["Thanks! — No ___.","worries","worry|problems of","De rien → **No worries.**"],
    ["Atchoo! — ___ you!","Bless","Health|Save","À tes souhaits → **Bless you!**"],
    ["Make yourself at ___.","home","house|your home","Fais comme chez toi → **Make yourself at home**."],
    ["Help ___, there's plenty of food.","yourself","you|your self","Sers-toi → **Help yourself**."],
    ["Here you ___.","go","are going|have","Tiens / voilà → **Here you go**."]
  ],
  fix:[
    ["At your wishes!","Bless you!","« À tes souhaits » → **Bless you!**"],
    ["Make like at home.","Make yourself at home.","**Make yourself at home**."],
    ["It's a shame for you.","That's a shame.|What a shame.","« C'est dommage » → **That's a shame**."]
  ],
  talk:[["You host your Erasmus friends for dinner. Welcome them, offer food, react to their news.","Tu reçois tes potes Erasmus à dîner. Accueille-les, propose à manger, réagis à leurs nouvelles.","Come in, make yourself at home / Help yourself / Good for you! / That's a shame"]],
  dialog:{scene:"Tu reçois Liam et Lena dans ton appart à Győr.", lines:[
    ["Liam","Hey! Thanks for inviting us.","Salut ! Merci de nous avoir invités."],
    ["me","No worries! Come in, make yourselves at home.","De rien ! Entrez, faites comme chez vous.","No worry! Come in, make like at home.|No problems! Enter, you are at home."],
    ["Lena","I passed my exam today!","J'ai réussi mon exam aujourd'hui !"],
    ["me","Good for you! There's pizza in the kitchen, help yourselves.","Bravo ! Il y a de la pizza dans la cuisine, servez-vous.","Good of you! There's pizza, serve you.|Well for you! Help you the pizza."],
    ["Liam","Atchoo!","Atchoum !"],
    ["me","Bless you!","À tes souhaits !","At your wishes!|Health!"]
  ]},
  mission:"Utilise *No worries*, *My bad* et *Good for you!* au moins une fois chacun cette semaine."
});

ME.unit({
  id:"u66", sec:10, title:"Parler comme un natif", sub:"to be fair, at the end of the day, it is what it is, so yeah", fiche:"oral-expressions",
  words:[
    ["to be fair","pour être juste, faut dire que"],["at the end of the day","au final, en fin de compte"],["it is what it is","c'est comme ça"],["so yeah","bref, voilà"],
    ["no wonder","pas étonnant"],["it's up to you","c'est toi qui vois"],["fair point","bien vu, c'est vrai"],["I guess","je suppose"],
    ["for real?","sérieux ?"],["that's the thing","c'est ça le truc"],["out of nowhere","de nulle part, d'un coup"],["the thing is…","le truc, c'est que…"]
  ],
  sents:[
    ["To be fair, he worked really hard.","Faut dire qu'il a vraiment bossé dur."],
    ["At the end of the day, it's your choice.","Au final, c'est ton choix."],
    ["We lost, but it is what it is.","On a perdu, mais c'est comme ça."],
    ["So yeah, that was my weekend.","Bref, voilà mon week-end."],
    ["You didn't sleep? No wonder you're tired.","T'as pas dormi ? Pas étonnant que tu sois fatigué."],
    ["It's up to you, I'm fine with both.","C'est toi qui vois, les deux me vont."],
    ["Fair point, I didn't think of that.","Bien vu, je n'y avais pas pensé."],
    ["I guess you're right.","Je suppose que tu as raison."],
    ["You got the job? For real?","T'as eu le job ? Sérieux ?"],
    ["The thing is, I don't have enough money.","Le truc, c'est que je n'ai pas assez d'argent."],
    ["A kangaroo appeared out of nowhere!","Un kangourou est apparu de nulle part !"],
    ["That's the thing, nobody knows.","C'est ça le truc, personne ne sait."],
    ["I mean, it's not the end of the world.","Je veux dire, c'est pas la fin du monde."],
    ["Honestly, I loved it.","Franchement, j'ai adoré."]
  ],
  gram:[
    ["At the end of the ___, it's your decision.","day","time|story","au final → **at the end of the day**."],
    ["It ___ what it is.","is","was|be","c'est comme ça → **it is what it is**."],
    ["You didn't eat? No ___ you're hungry.","wonder","surprise|wondering","pas étonnant → **no wonder**."],
    ["It's ___ to you.","up","on|for","c'est toi qui vois → **it's up to you**."],
    ["To be ___, it wasn't his fault.","fair","just|right","pour être juste → **to be fair**."],
    ["It came out of ___!","nowhere","anywhere|nothing","de nulle part → **out of nowhere**."]
  ],
  fix:[
    ["It's like that.","It is what it is.","« C'est comme ça » (résigné) → **It is what it is**."],
    ["At the end of the days, it's fine.","At the end of the day, it's fine.","**at the end of the day**."],
    ["It's on you, I don't care.","It's up to you, I don't mind.|It's up to you.","« C'est toi qui vois » → **It's up to you**."]
  ],
  talk:[["Tell a story about something that went wrong, using 'out of nowhere', 'to be fair', 'at the end of the day' and 'so yeah'.","Raconte un truc qui a mal tourné avec « out of nowhere », « to be fair », « at the end of the day » et « so yeah ».","So, last week… / Out of nowhere… / To be fair… / At the end of the day… / So yeah."]],
  dialog:{scene:"Tu racontes ton entretien raté à Josh.", lines:[
    ["Josh","So, how was the interview?","Alors, l'entretien ?"],
    ["me","Not great. The thing is, I was really nervous.","Pas top. Le truc, c'est que j'étais super stressé.","Not great. The thing it is, I was really nervous.|No great. The thing, I was nervous really."],
    ["Josh","No wonder, it was your first one!","Pas étonnant, c'était ton premier !"],
    ["me","Fair point. At the end of the day, it's good practice.","Bien vu. Au final, c'est un bon entraînement.","Fair point. At the end of the days, it's good practise.|Good point. In the end of day, it's a good training."],
    ["Josh","Exactly. It is what it is!","Exactement. C'est comme ça !"]
  ]},
  mission:"Regarde une interview ou un podcast en anglais et note combien de fois tu entends *to be fair*, *I guess* ou *at the end of the day*."
});

/* Fiche récapitulative générée à partir des unités ci-dessus */
ME.fiche({id:"oral-expressions", cat:"Oral naturel", em:"🗣️", title:"Les expressions de l'oral", sub:"take care, handle it, hurry up, I'm in, my bad… toutes au même endroit", keys:"take care handle it hurry up hang on deal with sounds good my bad no worries fed up can't be bothered expressions oral", blocks:
  [{t:"p", x:"Les petites phrases que les anglophones disent **tout le temps** à l'oral. Touche une phrase pour l'écouter. Le mieux : en choisir 3 par jour et les placer dans de vraies conversations."}]
  .concat(...ME.units.filter(u => u.sec === 10).map(u => [{t:"h", x:u.title}, {t:"words", items:u.words}]))
});
