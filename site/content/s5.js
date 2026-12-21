/* Section 5 — Films et oral naturel */
ME.unit(ME.merge(LEGACY.c1, {
  id:"u23", sec:5, title:"L'anglais parlé des films", sub:"gonna, wanna, gotta, dunno, kinda", fiche:"formes-orales",
  sents:[
    ["I'm gonna call you later.","Je vais t'appeler plus tard."],
    ["I wanna go home.","Je veux rentrer à la maison."],
    ["I gotta go.","Je dois y aller.|Il faut que j'y aille."],
    ["I dunno.","Je sais pas."],
    ["Lemme think about it.","Laisse-moi réfléchir."],
    ["Gimme a sec.","Donne-moi une seconde."],
    ["It's kinda weird.","C'est un peu bizarre."],
    ["Whatcha doing?","Tu fais quoi ?"],
    ["Get outta here!","Sors d'ici !|Pas possible !"],
    ["You wanna come with us?","Tu veux venir avec nous ?"]
  ],
  talk:[
    ["Tell me about your plans for tonight, speaking like in a TV series: gonna, wanna, gotta.","Parle de tes plans pour ce soir, comme dans une série : gonna, wanna, gotta.","I'm gonna… / I wanna… / I gotta…"]
  ],
  dialog:{scene:"Comme dans une série : ton pote passe chez toi.", lines:[
    ["Jake","Hey man, whatcha doing?","Salut mec, tu fais quoi ?"],
    ["me","Nothing much. I'm gonna order a pizza.","Pas grand-chose. Je vais commander une pizza.","Nothing much. I'm gonna to order a pizza.|Nothing much. I gonna order pizza."],
    ["Jake","Nice. Wanna watch the game after?","Cool. Tu veux regarder le match après ?"],
    ["me","I dunno, I gotta study for my exam.","Je sais pas, je dois réviser pour mon exam.","I dunno, I gotta to study for my exam.|I don't no, I got study for my exam."],
    ["Jake","Come on, just one half!","Allez, juste une mi-temps !"],
    ["me","OK, lemme finish this chapter first.","OK, laisse-moi finir ce chapitre d'abord.","OK, let me to finish this chapter first.|OK, lemme finishing this chapter."]
  ]}
}));

ME.unit(ME.merge(LEGACY.c2, {
  id:"u24", sec:5, title:"Les mots qui se ressemblent", sub:"though, thought, through, lend, borrow…", fiche:"mots-pieges",
  sents:[
    ["I thought you were busy.","Je pensais que tu étais occupé."],
    ["It's expensive. I love it, though.","C'est cher. J'adore, quand même."],
    ["We drove through the desert.","On a traversé le désert en voiture."],
    ["Can you lend me ten dollars?","Tu peux me prêter dix dollars ?"],
    ["Can I borrow your charger?","Je peux emprunter ton chargeur ?"],
    ["This film is boring.","Ce film est ennuyeux."],
    ["I'm bored.","Je m'ennuie."],
    ["Please be quiet.","Silence, s'il te plaît.|Sois calme, s'il te plaît."],
    ["It's quite cold today.","Il fait assez froid aujourd'hui."],
    ["Don't lose your passport.","Ne perds pas ton passeport."],
    ["Prices are rising.","Les prix augmentent."],
    ["The exam was tough.","L'examen était difficile."]
  ],
  talk:[
    ["Use though, although, thought and through in a short story about a trip.","Utilise though, although, thought et through dans une petite histoire de voyage.","Although… / I thought… / We went through… / … though."]
  ],
  dialog:{scene:"Tu parles avec ta coloc Anna avant un road trip.", lines:[
    ["Anna","Have you got a charger I can borrow?","T'as un chargeur que je peux emprunter ?"],
    ["me","Sure, I can lend you mine.","Bien sûr, je peux te prêter le mien.","Sure, I can borrow you mine.|Sure, you can lend mine."],
    ["Anna","Thanks! The drive is long, isn't it?","Merci ! Le trajet est long, non ?"],
    ["me","Yes, we're driving through the whole country.","Oui, on traverse tout le pays.","Yes, we're driving trough the whole country.|Yes, we're driving thought the whole country."],
    ["Anna","Won't you be bored?","Tu ne vas pas t'ennuyer ?"],
    ["me","Maybe. It's gonna be fun, though.","Peut-être. Ça va être fun, quand même.","Maybe. It's gonna be fun, although.|Maybe. I'm gonna be boring though."]
  ]}
}));

ME.unit({
  id:"u25", sec:5, title:"Les phrasal verbs du quotidien", sub:"get up, find out, give up, pick up…", fiche:"phrasal",
  words:[
    ["get up","se lever"],["find out","découvrir, apprendre"],["give up","abandonner, arrêter"],["pick up","aller chercher, ramasser"],
    ["look after","s'occuper de"],["run out of","ne plus avoir de"],["turn up","arriver, se pointer"],["figure out","comprendre, trouver"],
    ["catch up","se voir pour prendre des nouvelles"],["hang out","traîner (avec des amis)"],["set up","installer, organiser"],["sort out","régler, arranger"]
  ],
  sents:[
    ["I get up at seven.","Je me lève à sept heures."],
    ["I found out the truth yesterday.","J'ai découvert la vérité hier."],
    ["Don't give up!","N'abandonne pas !|Ne lâche rien !"],
    ["Can you pick me up at the airport?","Tu peux venir me chercher à l'aéroport ?"],
    ["I'm looking after my friend's dog.","Je garde le chien de mon ami."],
    ["We've run out of coffee.","On n'a plus de café."],
    ["He turned up two hours late.","Il est arrivé avec deux heures de retard."],
    ["I can't figure out this form.","Je n'arrive pas à comprendre ce formulaire."],
    ["Let's catch up next week.","On se voit la semaine prochaine pour se donner des nouvelles."],
    ["We hung out at the beach all day.","On a traîné à la plage toute la journée."],
    ["I need to set up my bank account.","Je dois mettre en place mon compte bancaire."],
    ["Don't worry, I'll sort it out.","Ne t'inquiète pas, je vais régler ça."],
    ["She gave up smoking.","Elle a arrêté de fumer."],
    ["Turn off the lights, please.","Éteins la lumière, s'il te plaît."]
  ],
  gram:[
    ["I usually get ___ at 7.","up","on|out","se lever → **get up**."],
    ["I need to find ___ how it works.","out","up|in","découvrir → **find out**."],
    ["Can you pick me ___ at 6?","up","on|after","venir chercher → **pick up**."],
    ["Don't give ___, you're nearly there!","up","out|off","abandonner → **give up**."],
    ["We've run ___ of milk.","out","off|away","ne plus avoir → **run out of**."],
    ["Who's looking ___ your cat?","after","for|at","s'occuper de → **look after**. (look for = chercher)"],
    ["Let's catch ___ soon!","up","on|with","prendre des nouvelles → **catch up**."],
    ["I'll sort it ___.","out","up|off","régler → **sort out**."],
    ["She ___ up two hours late.","turned","came|got","se pointer → **turn up**."]
  ],
  fix:[
    ["I look after my keys, I can't find them.","I'm looking for my keys, I can't find them.","chercher → **look for** (look after = s'occuper de)."],
    ["Can you pick up me?","Can you pick me up?","Avec un pronom : pick **me** up."],
    ["I gave up to smoke.","I gave up smoking.","give up + **-ing**."],
    ["We have run off of coffee.","We have run out of coffee.|We've run out of coffee.","**run out of**."],
    ["Turn of the TV.","Turn off the TV.","éteindre → turn **off**."]
  ],
  talk:[
    ["Describe your typical day using at least five phrasal verbs.","Décris ta journée type avec au moins cinq phrasal verbs.","I get up… / I pick up… / In the evening I hang out…"],
    ["Tell me about something you gave up or found out recently.","Parle-moi de quelque chose que tu as arrêté ou découvert récemment.","I gave up… / I found out that…"]
  ],
  dialog:{scene:"Tu organises ton arrivée avec ta cousine qui vit à Perth.", lines:[
    ["Lucie","When do you land in Perth?","Tu atterris quand à Perth ?"],
    ["me","On Friday at 6. Can you pick me up?","Vendredi à 18 h. Tu peux venir me chercher ?","On Friday at 6. Can you pick up me?|On Friday at 6. Can you take me up?"],
    ["Lucie","Sure! Have you set up your phone plan?","Bien sûr ! T'as mis en place ton forfait ?"],
    ["me","Not yet, I'll sort it out at the airport.","Pas encore, je réglerai ça à l'aéroport.","Not yet, I'll sort out it at the airport.|Not yet, I'll sort it off at the airport."],
    ["Lucie","Great. Let's hang out at the beach on Saturday!","Top. On ira traîner à la plage samedi !"],
    ["me","Perfect, I can't wait to catch up!","Parfait, j'ai hâte qu'on se raconte tout !","Perfect, I can't wait to catch on!|Perfect, I can't wait catching up!"]
  ]},
  mission:"Utilise 3 phrasal verbs dans une vraie conversation aujourd'hui (*pick up, find out, hang out…*)."
});

ME.unit({
  id:"u26", sec:5, title:"Réagir et faire du small talk", sub:"Really? No way! Fair enough. That makes sense.", fiche:"reagir",
  words:[
    ["Really?","Ah bon ? Vraiment ?"],["No way!","Pas possible !"],["Fair enough.","C'est juste. / D'accord."],["That makes sense.","C'est logique."],
    ["Good on you!","Bravo à toi !"],["That sucks.","C'est nul. / Pas de chance."],["Me too. / Me neither.","Moi aussi. / Moi non plus."],["Same here.","Pareil pour moi."],
    ["I see.","Je vois."],["Sounds good!","Ça marche ! Ça me va !"],["Fingers crossed!","Croisons les doigts !"],["Lucky you!","Quelle chance !"]
  ],
  sents:[
    ["Really? I didn't know that.","Ah bon ? Je ne savais pas."],
    ["No way! That's amazing!","Pas possible ! C'est génial !"],
    ["Fair enough, I understand.","D'accord, je comprends."],
    ["That makes sense.","C'est logique."],
    ["Oh, that sucks. I'm sorry.","Oh, c'est nul. Je suis désolé."],
    ["Me neither.","Moi non plus."],
    ["Sounds good, see you at eight.","Ça marche, à huit heures."],
    ["Lovely weather today, isn't it?","Il fait beau aujourd'hui, non ?"],
    ["How was your weekend?","Ton week-end, c'était comment ?"],
    ["Anything exciting planned?","Quelque chose de sympa de prévu ?"],
    ["Good on you!","Bravo à toi !"],
    ["Wait, what do you mean?","Attends, qu'est-ce que tu veux dire ?"],
    ["Sorry, I didn't catch your name.","Désolé, je n'ai pas compris ton prénom."],
    ["Nice to meet you!","Enchanté !"]
  ],
  gram:[
    ["I don't like coffee. — Me ___.","neither","too|either not","Accord avec une négation → **Me neither**."],
    ["I love surfing. — Me ___!","too","neither|also","Accord avec une phrase positive → **Me too**."],
    ["It's cold today, ___ it?","isn't","is|doesn't","Question tag : it's → **isn't it**?"],
    ["You live in Győr, ___ you?","don't","doesn't|aren't","Verbe normal → **don't you**?"],
    ["I got the job! — Good ___ you!","on","for|to","Bravo → **Good on you!**"],
    ["My flight is cancelled. — Oh, that ___!","sucks","sucked off|is suck","pas de chance → **That sucks**."],
    ["Sorry, I didn't ___ your name.","catch","take|understood","pas saisi → didn't **catch**."],
    ["She was at the party, ___ she?","wasn't","didn't|isn't","was → **wasn't she**?"]
  ],
  fix:[
    ["I don't like it. — Me too.","I don't like it. — Me neither.","Après une négation → **Me neither**."],
    ["It's beautiful, no?","It's beautiful, isn't it?","Question tag : **isn't it**?"],
    ["Enchanted to meet you.","Nice to meet you.|Pleased to meet you.","« Enchanté » → **Nice to meet you**."],
    ["What do you want to say?","What do you mean?","« Qu'est-ce que tu veux dire » → **What do you mean?**"],
    ["It's logic.","That makes sense.|It's logical.","« C'est logique » → **That makes sense**."]
  ],
  talk:[
    ["React to this news: 'I'm moving to Australia next month!' Keep the conversation going.","Réagis à cette nouvelle : « Je pars en Australie le mois prochain ! » Fais durer la conversation.","No way! / That's amazing! / Where are you…? / Good on you!"],
    ["Start small talk with a stranger at a bus stop.","Lance une conversation avec un inconnu à un arrêt de bus.","Lovely day, isn't it? / Are you from around here? / How's your day going?"]
  ],
  dialog:{scene:"Tu croises une collègue australienne le lundi matin.", lines:[
    ["Chloe","Morning! How was your weekend?","Salut ! C'était comment ton week-end ?"],
    ["me","Pretty good, thanks! I went surfing for the first time.","Plutôt bien, merci ! J'ai fait du surf pour la première fois.","Very well, thank! I went to surf for the first time.|Pretty good, thanks! I have surfed the first time."],
    ["Chloe","No way! How did it go?","Pas possible ! Ça s'est passé comment ?"],
    ["me","I fell a lot, but it was fun. And you?","Je suis beaucoup tombé, mais c'était fun. Et toi ?","I falled a lot, but it was fun. And you?|I fell a lot, but it was funny. And you how?"],
    ["Chloe","I just stayed home. I was exhausted.","Je suis juste restée chez moi. J'étais épuisée."],
    ["me","Fair enough. Same here last week!","Normal. Pareil pour moi la semaine dernière !","Fair enough. Me neither last week!|Fair enough. Same for me the last week!"]
  ]},
  mission:"Aujourd'hui, réagis au moins 3 fois avec une vraie réaction anglaise (*No way!*, *Fair enough*, *That makes sense*) au lieu de *OK* ou *yes*."
});

ME.unit({
  id:"u27", sec:5, title:"Donner son avis, parler avec fluidité", sub:"I think, to be honest, I mean, like…", fiche:"avis",
  words:[
    ["In my opinion","À mon avis"],["To be honest","Pour être honnête"],["I mean…","Je veux dire…"],["You know…","Tu vois…"],
    ["Basically","En gros"],["I'm not sure, but…","Je ne suis pas sûr, mais…"],["I totally agree.","Je suis tout à fait d'accord."],["I see your point, but…","Je comprends, mais…"],
    ["It depends.","Ça dépend."],["As far as I know","Pour autant que je sache"],["Let me think…","Laisse-moi réfléchir…"],["The thing is…","Le truc, c'est que…"]
  ],
  sents:[
    ["In my opinion, Melbourne is better.","À mon avis, Melbourne est mieux."],
    ["To be honest, I didn't like the film.","Pour être honnête, je n'ai pas aimé le film."],
    ["I mean, it's not bad, but it's expensive.","Je veux dire, c'est pas mal, mais c'est cher."],
    ["Basically, you buy low and sell high.","En gros, tu achètes bas et tu vends haut."],
    ["I totally agree with you.","Je suis tout à fait d'accord avec toi."],
    ["I see your point, but I disagree.","Je comprends ton point de vue, mais je ne suis pas d'accord."],
    ["It depends on the price.","Ça dépend du prix."],
    ["The thing is, I don't have a car.","Le truc, c'est que je n'ai pas de voiture."],
    ["Let me think for a second.","Laisse-moi réfléchir une seconde."],
    ["What do you think about it?","Qu'est-ce que tu en penses ?"],
    ["I'm not sure, but I think so.","Je ne suis pas sûr, mais je crois."],
    ["As far as I know, it's free.","Pour autant que je sache, c'est gratuit."]
  ],
  gram:[
    ["I ___ with you.","agree","am agree|agree to","être d'accord → **I agree** (jamais *I am agree*)."],
    ["What do you think ___ it?","about","of about|on","penser de → think **about** (ou of)."],
    ["___ my opinion, it's too expensive.","In","For|According","À mon avis → **In** my opinion."],
    ["It depends ___ the weather.","on","of|from","dépendre de → depend **on**."],
    ["To be ___, I don't know.","honest","honestly|frank","Pour être honnête → To be **honest**."],
    ["I think ___.","so","it|yes","Je crois (que oui) → I think **so**."],
    ["I don't ___ so.","think","believe it|agree","Je ne crois pas → I don't **think** so."],
    ["I see your ___, but…","point","idea of view|opinion point","Je comprends → I see your **point**."]
  ],
  fix:[
    ["I am agree with you.","I agree with you.","On dit **I agree**."],
    ["It depends of the price.","It depends on the price.","**depend on**."],
    ["According to me, it's good.","In my opinion, it's good.|I think it's good.","« Selon moi » → **In my opinion / I think**."],
    ["I think yes.","I think so.","« Je crois que oui » → **I think so**."],
    ["What do you think of it about?","What do you think about it?|What do you think of it?","Une seule préposition."]
  ],
  talk:[
    ["Is social media good or bad for young people? Give your opinion for 45 seconds.","Les réseaux sociaux sont-ils bons ou mauvais pour les jeunes ? Donne ton avis pendant 45 secondes.","In my opinion… / The thing is… / To be honest… / I mean…"],
    ["Should everyone do an Erasmus? Why?","Tout le monde devrait-il faire un Erasmus ? Pourquoi ?","Honestly, I think… / Basically… / It depends on…"]
  ],
  dialog:{scene:"Un débat entre potes au bar : vaut-il mieux vivre en ville ou à la campagne ?", lines:[
    ["Sam","I reckon living in the city is way better.","Je pense que vivre en ville c'est bien mieux."],
    ["me","I see your point, but it's so expensive.","Je comprends, mais c'est tellement cher.","I see your idea, but it's so expensive.|I am agree, but it's so expensive."],
    ["Sam","True, but there's so much to do!","C'est vrai, mais il y a tellement de choses à faire !"],
    ["me","To be honest, I prefer nature. I mean, the beach, the mountains…","Pour être honnête, je préfère la nature. Je veux dire, la plage, la montagne…","To be honestly, I prefer the nature. I want to say, the beach…|For be honest, I prefer nature."],
    ["Sam","Fair enough. So what about Australia?","D'accord. Et l'Australie alors ?"],
    ["me","It depends on the job, but I'd like to live near the coast.","Ça dépend du job, mais j'aimerais vivre près de la côte.","It depends of the job, but I'd like to live near the coast.|It depends the job, but I like to live near coast."]
  ]},
  mission:"Donne ton avis sur un sujet aujourd'hui en utilisant *To be honest*, *I mean* et *It depends on*."
});

ME.unit({
  id:"u36", sec:5, title:"Rapporter ce que quelqu'un a dit", sub:"He said that…, she told me…, she asked if…", fiche:"discours-rapporte",
  words:[
    ["he said (that)","il a dit que"],["she told me (that)","elle m'a dit que"],["he asked if","il a demandé si"],["she asked me to","elle m'a demandé de"],
    ["he promised to","il a promis de"],["she explained that","elle a expliqué que"],["apparently","apparemment"],["according to","d'après"],
    ["to mention","mentionner"],["to warn","prévenir"],["to admit","admettre"],["to complain","se plaindre"]
  ],
  sents:[
    ["He said he was tired.","Il a dit qu'il était fatigué."],
    ["She told me she loved Sydney.","Elle m'a dit qu'elle adorait Sydney."],
    ["My boss asked if I could work on Sunday.","Mon patron a demandé si je pouvais travailler dimanche."],
    ["She asked me to call her back.","Elle m'a demandé de la rappeler."],
    ["He told me not to worry.","Il m'a dit de ne pas m'inquiéter."],
    ["They said they would come.","Ils ont dit qu'ils viendraient."],
    ["Jess said she had lost her keys.","Jess a dit qu'elle avait perdu ses clés."],
    ["Apparently, the shop is closed.","Apparemment, le magasin est fermé."],
    ["He promised to pay me on Friday.","Il a promis de me payer vendredi."],
    ["She asked where I was from.","Elle a demandé d'où je venais."],
    ["The doctor told me to rest.","Le médecin m'a dit de me reposer."],
    ["He admitted that he was wrong.","Il a admis qu'il avait tort."]
  ],
  gram:[
    ["She ___ me she was French.","told","said|said to","**tell** + personne : she **told me**."],
    ["He ___ he was hungry.","said","told|told that","Sans personne derrière → **said**."],
    ["'I'm tired.' → He said he ___ tired.","was","is|were","Au discours rapporté, on recule d'un temps : am → **was**."],
    ["'I will call you.' → She said she ___ call me.","would","will|wants","will → **would**."],
    ["'Can you help me?' → He asked if I ___ help him.","could","can|may","can → **could**."],
    ["She asked me ___ close the door.","to","that|for","demander de → ask someone **to** + verbe."],
    ["He told me ___ to be late.","not","don't|no","dire de ne pas → told me **not to**."],
    ["She asked where I ___.","lived","did live|do live","Question rapportée : ordre normal, pas de *did* → where I **lived**."]
  ],
  fix:[
    ["He said me that he was busy.","He told me that he was busy.|He said that he was busy.","**told me** / said (that)."],
    ["She asked me where did I live.","She asked me where I lived.","Pas d'inversion dans une question rapportée."],
    ["He told me to not worry.","He told me not to worry.","**not to** + verbe."],
    ["She said she will come.","She said she would come.","will → **would**."],
    ["My boss asked me that I work Sunday.","My boss asked me to work on Sunday.|My boss asked if I could work on Sunday.","ask someone **to** do something."]
  ],
  talk:[
    ["Tell me about the last conversation you had with a friend: what did they say?","Raconte ta dernière conversation avec un ami : qu'est-ce qu'il a dit ?","He told me that… / He said… / He asked me if…"],
    ["Report what your parents always tell you.","Rapporte ce que tes parents te disent toujours.","My mum always tells me to… / My dad says that…"]
  ],
  dialog:{scene:"Tu racontes un appel du gérant à ta coloc.", lines:[
    ["Jess","Who was on the phone?","C'était qui au téléphone ?"],
    ["me","My manager. He told me he needed me on Sunday.","Mon gérant. Il m'a dit qu'il avait besoin de moi dimanche.","My manager. He said me he needs me on Sunday.|My manager. He told that he needed me Sunday."],
    ["Jess","On Sunday? But we're going to the beach!","Dimanche ? Mais on va à la plage !"],
    ["me","I know. I asked if I could start later.","Je sais. J'ai demandé si je pouvais commencer plus tard.","I know. I asked if can I start later.|I know. I asked that I could start later."],
    ["Jess","And what did he say?","Et il a dit quoi ?"],
    ["me","He said it was fine and asked me to come at two.","Il a dit que c'était bon et m'a demandé de venir à deux heures.","He said it is fine and asked me come at two.|He told it was fine and asked to me to come at two."]
  ]},
  mission:"Ce soir, raconte (à voix haute ou par message en anglais) une conversation de ta journée : *He told me… / She asked me if…*"
});
