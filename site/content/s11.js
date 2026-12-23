/* Section 11 — Les mots qui relient : whatever, otherwise, however, though, unless… */
ME.unit({
  id:"u67", sec:11, title:"Les mots en -ever", sub:"whatever, whenever, wherever, whoever, whichever, however", fiche:"mots-liaison",
  words:[
    ["whatever","tout ce que / n'importe quoi"],["Whatever!","Peu importe ! (agacé)"],["…or whatever","…ou un truc du genre"],["whoever","celui qui / n'importe qui"],
    ["wherever","où tu veux / n'importe où"],["whenever","quand tu veux / chaque fois que"],["however (+ adj)","aussi… que ce soit"],["however you want","comme tu veux"],
    ["whichever","celui que (parmi plusieurs)"],["anything","n'importe quoi"],["anywhere","n'importe où"],["Anytime!","Quand tu veux ! (de rien)"]
  ],
  sents:[
    ["You can eat whatever you want.","Tu peux manger ce que tu veux."],
    ["Whatever happens, I'll be there.","Quoi qu'il arrive, je serai là."],
    ["We can go to a bar or whatever.","On peut aller dans un bar ou un truc du genre."],
    ["Whoever arrives first gets the best room.","Celui qui arrive en premier a la meilleure chambre."],
    ["Sit wherever you like.","Assieds-toi où tu veux."],
    ["Call me whenever you want.","Appelle-moi quand tu veux."],
    ["Whenever I speak English, I get nervous.","Chaque fois que je parle anglais, je stresse."],
    ["However hard it is, don't give up.","Aussi dur que ce soit, n'abandonne pas."],
    ["Do it however you want.","Fais-le comme tu veux."],
    ["Take whichever one you prefer.","Prends celui que tu préfères."],
    ["Whatever you say.","Comme tu dis.|Si tu le dis."],
    ["Thanks for your help! — Anytime!","Merci pour ton aide ! — Quand tu veux !"],
    ["I'll go anywhere with you.","J'irai n'importe où avec toi."],
    ["Whatever, it doesn't matter.","Peu importe, ça n'a pas d'importance."]
  ],
  gram:[
    ["You can order ___ you want.","whatever","whenever|wherever","ce que (la chose) → **whatever**."],
    ["Call me ___ you're free.","whenever","whatever|wherever","quand (le moment) → **whenever**."],
    ["Sit ___ you like.","wherever","whatever|whoever","où (le lieu) → **wherever**."],
    ["___ wins pays for dinner.","Whoever","Whatever|Whenever","celui qui (la personne) → **Whoever**."],
    ["Take ___ one you want, they're the same.","whichever","whoever|wherever","lequel, parmi plusieurs → **whichever**."],
    ["Thanks a lot! — ___!","Anytime","Everytime|Sometime","De rien, quand tu veux → **Anytime!**"]
  ],
  fix:[
    ["You can do what you want ever.","You can do whatever you want.","**whatever** = un seul mot, juste avant *you want*."],
    ["Whatever I speak English, I get nervous.","Whenever I speak English, I get nervous.","Chaque fois que (le temps) → **whenever**, pas *whatever*."],
    ["Who wins pays the drinks.","Whoever wins pays for the drinks.","Celui qui → **whoever**, et *pay* **for** something."]
  ],
  talk:[["Your friend asks: 'Where do you want to eat tonight?' Answer using whatever, wherever or whenever.","Ton pote te demande où tu veux manger ce soir. Réponds avec whatever, wherever ou whenever.","I don't mind, wherever you want. / Whatever you prefer… / We can go whenever…"]],
  dialog:{scene:"Ton coloc Sam organise le dîner.", lines:[
    ["Sam","What do you want to eat tonight?","Tu veux manger quoi ce soir ?"],
    ["me","Whatever you want, I'm not fussy.","Ce que tu veux, je ne suis pas difficile.","Whatever do you want, I'm not fussy.|What you want ever, I'm not fussy."],
    ["Sam","Cool. And what time?","Cool. Et à quelle heure ?"],
    ["me","Whenever you're ready. Call me anytime.","Quand tu es prêt. Appelle-moi quand tu veux.","Whatever you're ready. Call me anytime.|Whenever you will be ready. Call me everytime."],
    ["Sam","Perfect. Whoever cooks doesn't wash up!","Parfait. Celui qui cuisine ne fait pas la vaisselle !"]
  ]},
  mission:"Aujourd'hui, place *whatever*, *whenever* et *wherever* au moins une fois chacun, même dans un message."
});

ME.unit({
  id:"u68", sec:11, title:"Dire « mais » et « pourtant »", sub:"though, although, however, despite, whereas, still, yet", fiche:"mots-liaison",
  words:[
    ["but","mais"],["…, though","…quand même / pourtant (fin de phrase)"],["although","bien que"],["even though","même si, alors que"],
    ["however","cependant"],["despite","malgré"],["in spite of","malgré"],["whereas","alors que (contraste)"],
    ["still","quand même, toujours"],["yet","pourtant, et pourtant"],["on the other hand","d'un autre côté"],["even so","malgré tout"]
  ],
  sents:[
    ["It's cold. I'll go swimming, though.","Il fait froid. J'irai nager quand même."],
    ["Although it was late, we went out.","Même s'il était tard, on est sortis.|Bien qu'il soit tard, on est sortis."],
    ["Even though I'm tired, I'll come.","Même si je suis fatigué, je viendrai."],
    ["The job is hard. However, the pay is good.","Le boulot est dur. Cependant, le salaire est bon."],
    ["Despite the rain, we had fun.","Malgré la pluie, on s'est amusés."],
    ["In spite of the traffic, we arrived on time.","Malgré les bouchons, on est arrivés à l'heure."],
    ["I like rice, whereas she prefers pasta.","J'aime le riz, alors qu'elle préfère les pâtes."],
    ["He was rude, but I still like him.","Il a été malpoli, mais je l'aime quand même."],
    ["It's expensive, and yet everyone buys it.","C'est cher, et pourtant tout le monde l'achète."],
    ["On the other hand, it's close to the beach.","D'un autre côté, c'est près de la plage."],
    ["It was risky. Even so, I said yes.","C'était risqué. Malgré tout, j'ai dit oui."],
    ["Nice place. A bit loud, though.","Sympa comme endroit. Un peu bruyant quand même."],
    ["Despite being tired, he worked all night.","Malgré la fatigue, il a travaillé toute la nuit."],
    ["I studied a lot, but I still failed.","J'ai beaucoup révisé, mais j'ai quand même raté."]
  ],
  gram:[
    ["Great hotel. Quite expensive, ___.","though","although|however","En **fin de phrase** à l'oral → **though**."],
    ["___ the rain, we went to the beach.","Despite","Although|Even though","+ un **nom** (the rain) → **Despite**."],
    ["___ it was raining, we went out.","Although","Despite|In spite","+ une **phrase** (it was raining) → **Although**."],
    ["I love it. ___, it's too far.","However","Despite|Whereas","Début de phrase + virgule → **However**."],
    ["I'm a morning person, ___ my girlfriend loves the night.","whereas","despite|however","Contraste entre deux personnes → **whereas**."],
    ["He lied to me, but I ___ trust him.","still","yet still|even","« quand même » juste avant le verbe → **still**."]
  ],
  fix:[
    ["Although it was cold, but we swam.","Although it was cold, we swam.|It was cold, but we swam.","Jamais **although** + **but** dans la même phrase."],
    ["Despite it was raining, we went out.","Despite the rain, we went out.|Although it was raining, we went out.","**Despite** + nom ; **although** + phrase."],
    ["I like it, although.","I like it, though.","En fin de phrase, seulement **though**."]
  ],
  talk:[["Talk about Győr: say one good thing and one bad thing, using though, although or however.","Parle de Győr : une bonne chose et une mauvaise, avec though, although ou however.","I love Győr, although… / It's a nice city. A bit quiet, though. / However…"]],
  dialog:{scene:"Tom te demande ton avis sur ton appart.", lines:[
    ["Tom","So, do you like your flat?","Alors, tu aimes ton appart ?"],
    ["me","Yeah, it's nice. It's a bit small, though.","Ouais, il est bien. Un peu petit, quand même.","Yeah, it's nice. It's a bit small, although.|Yeah, it's nice. Despite it's a bit small."],
    ["Tom","And the area?","Et le quartier ?"],
    ["me","It's quiet, whereas my old area was really loud.","C'est calme, alors que mon ancien quartier était super bruyant.","It's quiet, despite my old area was really loud.|It's quiet, although but my old area was loud."],
    ["Tom","Sounds good!","Ça a l'air bien !"],
    ["me","Yeah. Despite the size, I really like it.","Ouais. Malgré la taille, je l'aime vraiment.","Yeah. Although the size, I really like it.|Yeah. Even though the size, I like it really."]
  ]},
  mission:"Dans tes messages d'aujourd'hui, termine au moins deux phrases par *…though* (ex : *Nice day. A bit cold, though.*)."
});

ME.unit({
  id:"u69", sec:11, title:"Sinon, sauf si, au cas où", sub:"otherwise, unless, in case, as long as, so that, that's why", fiche:"mots-liaison",
  words:[
    ["otherwise","sinon"],["or else","sinon (menace)"],["unless","sauf si, à moins que"],["as long as","du moment que, tant que"],
    ["in case","au cas où"],["just in case","au cas où (on sait jamais)"],["so","donc, alors"],["so that","pour que"],
    ["that's why","c'est pour ça que"],["then","alors, dans ce cas"],["if not","sinon (si ce n'est pas le cas)"],["no matter what","quoi qu'il arrive"]
  ],
  sents:[
    ["Hurry up, otherwise we'll miss the train.","Dépêche-toi, sinon on va rater le train."],
    ["Take a jacket, otherwise you'll be cold.","Prends une veste, sinon tu auras froid."],
    ["Stop it, or else I'm leaving!","Arrête, sinon je pars !"],
    ["I'll come unless it rains.","Je viendrai sauf s'il pleut."],
    ["You can borrow my car as long as you're careful.","Tu peux emprunter ma voiture du moment que tu fais attention."],
    ["Take an umbrella in case it rains.","Prends un parapluie au cas où il pleuvrait."],
    ["I'll bring some cash, just in case.","Je prendrai du liquide, au cas où."],
    ["I was tired, so I went to bed.","J'étais fatigué, donc je suis allé me coucher."],
    ["Speak slowly so that my parents understand.","Parle lentement pour que mes parents comprennent."],
    ["I missed the bus. That's why I'm late.","J'ai raté le bus. C'est pour ça que je suis en retard."],
    ["You're not hungry? Then let's go later.","Tu n'as pas faim ? Alors allons-y plus tard."],
    ["Are you free tonight? If not, we can do tomorrow.","Tu es libre ce soir ? Sinon, on peut faire demain."],
    ["No matter what, I'll call you.","Quoi qu'il arrive, je t'appellerai."],
    ["Unless you're busy, let's grab a coffee.","Sauf si tu es occupé, allons boire un café."]
  ],
  gram:[
    ["Book the table now, ___ there won't be space.","otherwise","unless|in case","sinon (conséquence) → **otherwise**."],
    ["I'll come ___ I'm sick.","unless","otherwise|as long as","sauf si → **unless**."],
    ["Take some water ___ you get thirsty.","in case","unless|otherwise","au cas où → **in case**."],
    ["You can stay ___ you're quiet.","as long as","in case|otherwise","du moment que → **as long as**."],
    ["I missed the train. That's ___ I'm late.","why","because|reason","c'est pour ça que → **That's why**."],
    ["Speak slowly so ___ they understand you.","that","as|for","pour que → **so that**."]
  ],
  fix:[
    ["Unless you don't hurry, we'll be late.","Unless you hurry, we'll be late.|If you don't hurry, we'll be late.","**unless** = *if not* : pas de négation en plus."],
    ["Hurry up, if not we miss the train.","Hurry up, otherwise we'll miss the train.|Hurry up, or we'll miss the train.","Sinon → **otherwise** + futur (*we'll*)."],
    ["Take a coat in case of it rains.","Take a coat in case it rains.","**in case** + phrase, sans *of*."]
  ],
  talk:[["Your parents are visiting. Give them advice for Budapest using otherwise, unless, in case and as long as.","Tes parents viennent. Donne-leur des conseils pour Budapest avec otherwise, unless, in case et as long as.","Bring good shoes, otherwise… / Take cash in case… / It's safe as long as…"]],
  dialog:{scene:"Tu prépares une rando avec Anna.", lines:[
    ["Anna","Shall we go hiking on Saturday?","On va randonner samedi ?"],
    ["me","Sure, unless it rains.","Oui, sauf s'il pleut.","Sure, unless it doesn't rain.|Sure, otherwise it rains."],
    ["Anna","OK. What should I bring?","OK. Je prends quoi ?"],
    ["me","Bring a jacket, just in case. Otherwise you'll be cold.","Prends une veste, au cas où. Sinon tu auras froid.","Bring a jacket, just in case of. Otherwise you are cold.|Bring a jacket, in case. Unless you'll be cold."],
    ["Anna","Perfect. Can we stop for lunch?","Parfait. On peut s'arrêter pour manger ?"],
    ["me","Sure, as long as we're back by six.","Bien sûr, du moment qu'on est rentrés pour six heures.","Sure, as long as we will be back by six.|Sure, in case we're back by six."]
  ]},
  mission:"Envoie un message avec *otherwise* et un autre avec *unless* aujourd'hui."
});

ME.unit({
  id:"u70", sec:11, title:"Aussi, non plus, à la place", sub:"also, too, either, neither, besides, plus, even, instead", fiche:"mots-liaison",
  words:[
    ["also","aussi (avant le verbe)"],["too / as well","aussi (fin de phrase)"],["…either","non plus (phrase négative)"],["Me neither.","Moi non plus."],
    ["Me too.","Moi aussi."],["both","les deux"],["besides","d'ailleurs, en plus"],["plus","en plus"],
    ["on top of that","en plus de ça"],["even","même"],["instead","à la place"],["rather than","plutôt que"]
  ],
  sents:[
    ["I also speak a bit of Spanish.","Je parle aussi un peu espagnol."],
    ["I'm hungry. — Me too!","J'ai faim. — Moi aussi !"],
    ["I don't like coffee. — Me neither.","Je n'aime pas le café. — Moi non plus."],
    ["She doesn't smoke, and I don't either.","Elle ne fume pas, et moi non plus."],
    ["My parents are coming, and my grandparents as well.","Mes parents viennent, et mes grands-parents aussi."],
    ["Both of my brothers live in Paris.","Mes deux frères habitent à Paris."],
    ["I don't want to go. Besides, it's too late.","Je n'ai pas envie d'y aller. D'ailleurs, il est trop tard."],
    ["It's cheap, plus it's close to the uni.","C'est pas cher, en plus c'est près de la fac."],
    ["I lost my keys, and on top of that it's raining.","J'ai perdu mes clés, et en plus il pleut."],
    ["Even my grandma uses Instagram.","Même ma grand-mère utilise Instagram."],
    ["There's no fish, so I'll have chicken instead.","Il n'y a pas de poisson, donc je vais prendre du poulet à la place."],
    ["Let's walk instead of taking the bus.","Marchons au lieu de prendre le bus."],
    ["I'll text her rather than call her.","Je vais lui envoyer un message plutôt que l'appeler."],
    ["I didn't even know you were here!","Je ne savais même pas que tu étais là !"]
  ],
  gram:[
    ["I don't like horror films. — Me ___.","neither","too|either too","Après une phrase **négative** → **Me neither**."],
    ["I'm French. — Me ___!","too","neither|also too","Après une phrase **positive** → **Me too**."],
    ["I can't swim, and my sister can't ___.","either","too|neither","non plus, en fin de phrase négative → **either**."],
    ["There's no beer, so I'll have wine ___.","instead","instead of|rather","à la place (fin de phrase) → **instead**."],
    ["Let's cook ___ of ordering pizza.","instead","rather|besides","au lieu de → **instead of** + -ing."],
    ["___ my grandparents came, and they're 80!","Even","Also|Too","Même → **Even**."]
  ],
  fix:[
    ["I don't like it too.","I don't like it either.|I don't like it, either.","Dans une phrase **négative** : *either*, pas *too*."],
    ["I like also pizza.","I also like pizza.|I like pizza too.|I like pizza as well.","*also* se met **avant** le verbe."],
    ["Let's walk instead to take the bus.","Let's walk instead of taking the bus.","**instead of** + verbe en **-ing**."]
  ],
  talk:[["Describe your flat or your city: give two good points using also, plus, besides or on top of that.","Décris ton appart ou ta ville : deux points positifs avec also, plus, besides ou on top of that.","It's cheap, plus… / On top of that… / I also like…"]],
  dialog:{scene:"Au resto avec ta famille, le serveur annonce une mauvaise nouvelle.", lines:[
    ["Waiter","Sorry, we don't have any fish today.","Désolé, on n'a pas de poisson aujourd'hui."],
    ["me","No problem. My grandparents will have the chicken instead.","Pas de souci. Mes grands-parents prendront le poulet à la place.","No problem. My grandparents will have the chicken instead of.|No problem. My grandparents have instead the chicken."],
    ["Waiter","Of course. Anything else?","Bien sûr. Autre chose ?"],
    ["me","Yes, two salads as well, please.","Oui, deux salades aussi, s'il vous plaît.","Yes, two salads also too, please.|Yes, also two salads as well, please."],
    ["Waiter","And to drink? We don't have sparkling water.","Et à boire ? On n'a pas d'eau gazeuse."],
    ["me","Still water is fine. We don't need wine either.","De l'eau plate, c'est très bien. On n'a pas besoin de vin non plus.","Still water is fine. We don't need wine too.|Still water is fine. We need neither wine either."]
  ]},
  mission:"Réponds au moins une fois *Me too* et une fois *Me neither* dans une vraie conversation aujourd'hui."
});

ME.unit({
  id:"u71", sec:11, title:"Raconter dans l'ordre", sub:"as soon as, until, while, at first, in the end, eventually", fiche:"mots-liaison",
  words:[
    ["as soon as","dès que"],["until / till","jusqu'à (ce que)"],["by the time","le temps que"],["while","pendant que"],
    ["meanwhile","pendant ce temps"],["at first","au début"],["in the end","au final"],["eventually","finalement, à la longue (≠ éventuellement)"],
    ["finally","enfin (après une attente)"],["once","une fois que"],["after that","après ça"],["since","depuis (que)"]
  ],
  sents:[
    ["Call me as soon as you land.","Appelle-moi dès que tu atterris."],
    ["Wait here until I come back.","Attends ici jusqu'à ce que je revienne."],
    ["By the time we arrived, the shop was closed.","Le temps qu'on arrive, le magasin était fermé."],
    ["I listen to podcasts while I cook.","J'écoute des podcasts pendant que je cuisine."],
    ["I'll book the hotel. Meanwhile, you check the trains.","Je réserve l'hôtel. Pendant ce temps, tu regardes les trains."],
    ["At first, I didn't understand anything.","Au début, je ne comprenais rien."],
    ["In the end, we stayed at home.","Au final, on est restés à la maison."],
    ["Eventually, he found a job.","Il a fini par trouver un boulot.|Finalement, il a trouvé un boulot."],
    ["The bus is finally here!","Le bus est enfin là !"],
    ["Once you get used to it, it's easy.","Une fois que tu t'y habitues, c'est facile."],
    ["We had dinner. After that, we went to a bar.","On a dîné. Après ça, on est allés dans un bar."],
    ["I've lived here since September.","J'habite ici depuis septembre."],
    ["I'll wait until you're ready.","J'attendrai que tu sois prêt."],
    ["As soon as I get paid, I'll pay you back.","Dès que je suis payé, je te rembourse."]
  ],
  gram:[
    ["Text me as soon as you ___ home.","get","will get|got","Après **as soon as** → présent, pas *will*."],
    ["Stay here ___ I come back.","until","since|while","jusqu'à ce que → **until**."],
    ["___, I was scared, but now I love it.","At first","In the end|Eventually","Au début → **At first**."],
    ["I'm studying ___ you're cooking.","while","meanwhile|until","pendant que → **while**."],
    ["I've been in Hungary ___ September.","since","for|from","depuis + date → **since**."],
    ["It took ages, but ___ I passed my driving test.","eventually","eventual|possibly","j'ai fini par → **eventually** (pas « éventuellement » !)."]
  ],
  fix:[
    ["Call me as soon as you will arrive.","Call me as soon as you arrive.","Après **as soon as** : présent, jamais *will*."],
    ["I will eventually come, if I have time.","I might come, if I have time.|Maybe I'll come, if I have time.|I'll possibly come, if I have time.","**eventually** = finalement. « Éventuellement » = *maybe / might*."],
    ["I live here since September.","I've lived here since September.|I've been living here since September.","**since** → present perfect (*I've lived*)."]
  ],
  talk:[["Tell the story of your arrival in Győr using at first, after that, eventually and in the end.","Raconte ton arrivée à Győr avec at first, after that, eventually et in the end.","At first, I didn't know anyone… / After that… / In the end…"]],
  dialog:{scene:"Ta mère t'appelle pour l'arrivée à Budapest.", lines:[
    ["Mum","We land at 2 pm. What do we do?","On atterrit à 14 h. On fait quoi ?"],
    ["me","Text me as soon as you land.","Envoie-moi un message dès que vous atterrissez.","Text me as soon as you will land.|Text me since you land."],
    ["Mum","And if you're late?","Et si tu es en retard ?"],
    ["me","Just wait at the café until I get there.","Attendez juste au café jusqu'à ce que j'arrive.","Just wait at the café until I will get there.|Just wait at the café while I get there."],
    ["Mum","OK. And the luggage?","OK. Et les bagages ?"],
    ["me","Meanwhile, Dad can pick up the bags.","Pendant ce temps, papa peut récupérer les valises.","While, Dad can pick up the bags.|Eventually, Dad picks up meanwhile the bags."]
  ]},
  mission:"Raconte ta journée d'hier à voix haute en 1 minute avec *at first*, *after that* et *in the end*."
});

ME.unit({
  id:"u72", sec:11, title:"Les mots qui donnent ton avis", sub:"actually, apparently, hopefully, definitely, honestly, no wonder", fiche:"mots-liaison",
  words:[
    ["actually","en fait (≠ actuellement)"],["currently","actuellement"],["obviously","évidemment"],["apparently","apparemment, il paraît que"],
    ["hopefully","j'espère que, avec un peu de chance"],["definitely","carrément, c'est sûr"],["probably","probablement"],["honestly","honnêtement"],
    ["luckily","heureusement"],["unfortunately","malheureusement"],["seriously","sérieusement"],["no wonder","pas étonnant"]
  ],
  sents:[
    ["Actually, it's cheaper than I thought.","En fait, c'est moins cher que je pensais."],
    ["I'm currently studying in Hungary.","J'étudie actuellement en Hongrie."],
    ["Obviously, I said yes.","Évidemment, j'ai dit oui."],
    ["Apparently, the restaurant is amazing.","Apparemment, le resto est génial.|Il paraît que le resto est génial."],
    ["Hopefully, it won't rain tomorrow.","J'espère qu'il ne pleuvra pas demain."],
    ["I'll definitely come to your party.","Je viendrai à ta soirée, c'est sûr."],
    ["We'll probably be a bit late.","On sera probablement un peu en retard."],
    ["Honestly, I didn't like the film.","Honnêtement, je n'ai pas aimé le film."],
    ["Luckily, I had my passport with me.","Heureusement, j'avais mon passeport sur moi."],
    ["Unfortunately, the museum is closed on Mondays.","Malheureusement, le musée est fermé le lundi."],
    ["Seriously? You've never been to Vienna?","Sérieux ? Tu n'es jamais allé à Vienne ?"],
    ["You worked all night? No wonder you're tired.","Tu as bossé toute la nuit ? Pas étonnant que tu sois fatigué."],
    ["Is it good? — Definitely!","C'est bien ? — Carrément !"],
    ["Hopefully see you soon!","À bientôt, j'espère !"]
  ],
  gram:[
    ["I'm ___ living in Győr for my Erasmus.","currently","actually|eventually","actuellement → **currently** (*actually* = en fait)."],
    ["___, the bar closes at midnight. That's what Tom said.","Apparently","Hopefully|Obviously","il paraît que → **Apparently**."],
    ["___ the weather will be nice for my parents.","Hopefully","Apparently|Definitely","j'espère que → **Hopefully**."],
    ["Do you want to come? — ___!","Definitely","Eventually|Currently","carrément, bien sûr → **Definitely!**"],
    ["You didn't sleep? No ___ you're tired.","wonder","surprise|question","pas étonnant → **No wonder**."],
    ["___, I forgot my wallet, but my friend paid.","Unfortunately","Luckily|Hopefully","malheureusement → **Unfortunately**."]
  ],
  fix:[
    ["Actually I study in Hungary for my Erasmus.","I'm currently studying in Hungary for my Erasmus.|Currently I'm studying in Hungary for my Erasmus.","actuellement = **currently**. *Actually* = en fait."],
    ["I hope that hopefully it will be sunny.","Hopefully it will be sunny.|Hopefully, it will be sunny.|I hope it will be sunny.","**Hopefully** veut déjà dire « j'espère que »."],
    ["It's not wonder you're tired.","No wonder you're tired.","Expression figée : **No wonder…**"]
  ],
  talk:[["Give your opinion about Hungarian food using honestly, actually and definitely.","Donne ton avis sur la nourriture hongroise avec honestly, actually et definitely.","Honestly, … / Actually, I thought… / I'd definitely recommend…"]],
  dialog:{scene:"Tu parles du voyage à Vienne avec Lucia.", lines:[
    ["Lucia","Are you going to Vienna with your parents?","Tu vas à Vienne avec tes parents ?"],
    ["me","Definitely! Apparently the palaces are amazing.","Carrément ! Il paraît que les palais sont incroyables.","Definitively! Apparently the palaces are amazing.|Definitely! Hopefully the palaces are amazings."],
    ["Lucia","Have you booked the train?","Tu as réservé le train ?"],
    ["me","Not yet, actually. Hopefully it won't be too expensive.","Pas encore, en fait. J'espère que ce ne sera pas trop cher.","Not yet, currently. Hopefully it won't be too expensive.|Not already, actually. I hope hopefully it's not too expensive."],
    ["Lucia","Book it soon, it gets busy!","Réserve vite, il y a du monde !"]
  ]},
  mission:"Chaque fois que tu veux dire « actuellement », dis *currently* — et utilise *apparently* pour raconter un truc qu'on t'a dit."
});

ME.unit({
  id:"u73", sec:11, title:"Presque, à peine, assez, trop", sub:"almost, hardly, quite, enough, too much, so, such", fiche:"mots-liaison",
  words:[
    ["almost / nearly","presque, faillir"],["hardly","à peine, presque pas"],["barely","tout juste, à peine"],["quite","assez, plutôt"],
    ["a bit","un peu"],["at least","au moins"],["not… at all","pas du tout"],["enough","assez (suffisamment)"],
    ["too","trop"],["too much / too many","trop (de)"],["so (+ adj)","tellement, si"],["such a (+ adj + nom)","un(e) si…"]
  ],
  sents:[
    ["I'm almost ready.","Je suis presque prêt."],
    ["We nearly missed the flight.","On a failli rater l'avion."],
    ["I can hardly hear you.","Je t'entends à peine."],
    ["I barely slept last night.","J'ai à peine dormi cette nuit."],
    ["The hotel is quite nice.","L'hôtel est plutôt sympa."],
    ["I'm a bit tired.","Je suis un peu fatigué."],
    ["It takes at least two hours.","Ça prend au moins deux heures."],
    ["I don't mind at all.","Ça ne me dérange pas du tout."],
    ["Is there enough food for six people?","Il y a assez à manger pour six personnes ?"],
    ["This coffee is too hot.","Ce café est trop chaud."],
    ["There are too many people here.","Il y a trop de monde ici."],
    ["I ate too much.","J'ai trop mangé."],
    ["The view is so beautiful!","La vue est tellement belle !"],
    ["It was such a good day!","C'était une si bonne journée !"]
  ],
  gram:[
    ["We ___ missed the train, we had to run!","nearly","hardly|enough","on a failli → **nearly** (ou *almost*)."],
    ["I can ___ understand him, he speaks so fast.","hardly","nearly|almost","à peine → **hardly** (sens négatif)."],
    ["Is the room big ___ for three?","enough","too|so","Après l'adjectif → **big enough**."],
    ["There are too ___ tourists.","many","much|lot","Pluriel qu'on compte → **too many**."],
    ["It was ___ a nice evening!","such","so|too","**such a** + adjectif + nom."],
    ["The food was ___ good!","so","such|too much","**so** + adjectif seul."]
  ],
  fix:[
    ["The room is enough big.","The room is big enough.","**enough** se met **après** l'adjectif."],
    ["It was so a nice day.","It was such a nice day.|It was a really nice day.","**such a** + adj + nom (*so* + adj seul)."],
    ["There is too much people.","There are too many people.","*people* est pluriel → **there are too many**."]
  ],
  talk:[["Describe your last weekend using almost, a bit, too, so and at least.","Décris ton dernier week-end avec almost, a bit, too, so et at least.","It was so… / I almost… / There were too many… / At least…"]],
  dialog:{scene:"Tu visites un appart à louer pour ta famille à Budapest.", lines:[
    ["Agent","So, what do you think of the flat?","Alors, que pensez-vous de l'appart ?"],
    ["me","It's quite nice, but it's a bit small for six.","Il est plutôt sympa, mais un peu petit pour six.","It's quite nice, but it's a bit few for six.|It's enough nice, but it's too much small for six."],
    ["Agent","There are three bedrooms, though.","Il y a trois chambres, pourtant."],
    ["me","Is the kitchen big enough?","La cuisine est assez grande ?","Is the kitchen enough big?|Is the kitchen big too much?"],
    ["Agent","Yes, and it's so close to the Parliament!","Oui, et c'est tellement près du Parlement !"],
    ["me","That's such a good location. We'll take it!","C'est vraiment bien situé. On le prend !","That's so a good location. We'll take it!|That's such good location. We take it!"]
  ]},
  mission:"Aujourd'hui, utilise *too*, *enough* et *so* pour décrire ce que tu manges ou ce que tu vois."
});

ME.unit({
  id:"u74", sec:11, title:"Les petits pièges du quotidien", sub:"still, already, yet, anymore, just, ever, else, whether", fiche:"mots-liaison",
  words:[
    ["still","encore, toujours (ça continue)"],["already","déjà"],["not… yet","pas encore"],["not… anymore","ne… plus"],
    ["no longer","ne… plus (plus formel)"],["just","juste / venir de"],["ever","déjà (dans une question)"],["never","jamais"],
    ["else","d'autre"],["something else","autre chose"],["whether","si (ou pas)"],["Anything else?","Autre chose ?"]
  ],
  sents:[
    ["Are you still in Győr?","Tu es toujours à Győr ?"],
    ["I've already eaten.","J'ai déjà mangé."],
    ["I haven't finished yet.","Je n'ai pas encore fini."],
    ["I don't smoke anymore.","Je ne fume plus."],
    ["He no longer works here.","Il ne travaille plus ici."],
    ["I've just arrived.","Je viens d'arriver."],
    ["Have you ever been to Prague?","Tu es déjà allé à Prague ?"],
    ["I've never tried goulash.","Je n'ai jamais goûté le goulash."],
    ["Who else is coming?","Qui d'autre vient ?"],
    ["Let's do something else.","Faisons autre chose."],
    ["I don't know whether he's coming.","Je ne sais pas s'il vient."],
    ["Anything else? — No, that's all, thanks.","Autre chose ? — Non, c'est tout, merci."],
    ["Is it still raining?","Il pleut encore ?"],
    ["Have you booked the hotel yet?","Tu as déjà réservé l'hôtel ?"]
  ],
  gram:[
    ["Have you ___ been to Australia?","ever","already|yet","Expérience de vie (déjà, une fois) → **ever**."],
    ["I've ___ arrived, I'm at the station.","just","yet|ever","Je viens de → **I've just…**"],
    ["I don't live in Caen ___.","anymore","yet|already","ne… plus → **not… anymore**."],
    ["Have you finished ___?","yet","already yet|still","Question « déjà ? » en fin de phrase → **yet**."],
    ["Do you want anything ___?","else","other|more else","d'autre → **anything else**."],
    ["I don't know ___ I'll stay or leave.","whether","if or|either","si… ou → **whether**."]
  ],
  fix:[
    ["I already haven't finished.","I haven't finished yet.","pas encore → **not… yet**, en fin de phrase."],
    ["Did you ever went to Prague?","Have you ever been to Prague?","Expérience → **Have you ever been…?**"],
    ["Who other is coming?","Who else is coming?","qui d'autre → **who else**."]
  ],
  talk:[["Talk about your Erasmus: what have you already done, what haven't you done yet, and what do you still want to do?","Parle de ton Erasmus : ce que tu as déjà fait, pas encore fait, et ce que tu veux encore faire.","I've already… / I haven't… yet / I still want to…"]],
  dialog:{scene:"Ton père t'appelle pour préparer le voyage.", lines:[
    ["Dad","Have you booked the hotel yet?","Tu as déjà réservé l'hôtel ?"],
    ["me","Yes, I've just booked it. Three double rooms.","Oui, je viens de le réserver. Trois chambres doubles.","Yes, I've yet booked it. Three double rooms.|Yes, I just have booked it. Three doubles room."],
    ["Dad","Great. Have you ever been to Vienna?","Super. Tu es déjà allé à Vienne ?"],
    ["me","No, never. But I've already been to Prague.","Non, jamais. Mais je suis déjà allé à Prague.","No, ever. But I've already been to Prague.|No, never. But I already went in Prague yet."],
    ["Dad","Do we need anything else?","On a besoin d'autre chose ?"],
    ["me","I don't know whether we need a car. I'll check.","Je ne sais pas si on a besoin d'une voiture. Je regarde.","I don't know whether or we need a car. I'll check.|I don't know either we need a car. I check."]
  ]},
  mission:"Envoie aujourd'hui un message avec *already*, un avec *yet* et un avec *anymore*."
});

/* Fiche récap : les règles + tous les mots */
ME.fiche({id:"mots-liaison", cat:"Oral naturel", em:"🔗", title:"Les mots qui relient", sub:"whatever, otherwise, however, though, unless, eventually… avec les pièges", keys:"whatever whenever wherever whoever however otherwise unless though although despite whereas in case as long as either neither instead eventually actually currently hopefully enough such still yet anymore else whether mots de liaison connecteurs", blocks:[
  {t:"p", x:"Ces petits mots ne se traduisent pas toujours mot à mot, c'est pour ça qu'on les oublie. Retiens surtout **la question à laquelle ils répondent** (quoi ? quand ? où ? sinon ? malgré quoi ?)."},
  {t:"h", x:"Les mots en -ever = « n'importe… / peu importe… »"},
  {t:"table", head:["Mot","Question","Sens","Exemple"], rows:[
    ["**whatever**","quoi ?","tout ce que, n'importe quoi","Eat whatever you want."],
    ["**whenever**","quand ?","quand tu veux, chaque fois que","Call me whenever you want."],
    ["**wherever**","où ?","où tu veux, n'importe où","Sit wherever you like."],
    ["**whoever**","qui ?","celui qui, n'importe qui","Whoever wins pays."],
    ["**whichever**","lequel ?","celui que (parmi plusieurs)","Take whichever you prefer."],
    ["**however**","comment ?","comme tu veux / aussi… que","Do it however you want."]]},
  {t:"tip", label:"À l'oral", x:"*Whatever.* tout seul = « Peu importe » (souvent agacé). *…or whatever* = « …ou un truc du genre ». *Anytime!* = « Quand tu veux ! » pour répondre à un merci."},
  {t:"h", x:"Mais / pourtant / malgré"},
  {t:"table", head:["Mot","Se met où ?","Exemple"], rows:[
    ["**though**","en **fin** de phrase (oral)","Nice place. A bit loud, though."],
    ["**although / even though**","+ une phrase complète","Although it was late, we went out."],
    ["**however**","début de phrase + virgule","However, the pay is good."],
    ["**despite / in spite of**","+ un **nom** ou -ing","Despite the rain, we had fun."],
    ["**whereas**","entre deux contrastes","I like rice, whereas she prefers pasta."],
    ["**still**","avant le verbe = quand même","I studied, but I still failed."]]},
  {t:"trap", bad:"Although it was cold, but we swam.", good:"Although it was cold, we swam.", note:"Jamais *although* + *but* ensemble."},
  {t:"trap", bad:"Despite it was raining…", good:"Despite the rain… / Although it was raining…"},
  {t:"h", x:"Sinon, sauf si, au cas où"},
  {t:"table", head:["Mot","Sens","Exemple"], rows:[
    ["**otherwise**","sinon","Hurry up, otherwise we'll be late."],
    ["**unless**","sauf si (= if… not)","I'll come unless it rains."],
    ["**in case**","au cas où","Take cash in case."],
    ["**as long as**","du moment que","OK, as long as you're careful."],
    ["**so that**","pour que","Speak slowly so that they understand."],
    ["**that's why**","c'est pour ça que","That's why I'm late."]]},
  {t:"trap", bad:"Unless you don't hurry…", good:"Unless you hurry… / If you don't hurry…", note:"*unless* contient déjà la négation."},
  {t:"h", x:"Aussi / non plus / à la place"},
  {t:"ex", en:"I'm tired. — **Me too.**", fr:"Je suis fatigué. — Moi aussi."},
  {t:"ex", en:"I'm not tired. — **Me neither.**", fr:"Je ne suis pas fatigué. — Moi non plus."},
  {t:"ex", en:"I don't like it **either**.", fr:"Je n'aime pas ça non plus."},
  {t:"ex", en:"No fish? I'll have chicken **instead**.", fr:"Pas de poisson ? Je prends du poulet à la place."},
  {t:"trap", bad:"I don't like it too.", good:"I don't like it either."},
  {t:"h", x:"Les 3 faux amis à ne plus jamais rater"},
  {t:"table", head:["Anglais","Veut dire","« Français » à dire en anglais"], rows:[
    ["**actually**","en fait","actuellement = **currently**"],
    ["**eventually**","finalement, à la longue","éventuellement = **maybe / might**"],
    ["**hopefully**","j'espère que","(pas besoin d'ajouter *I hope*)"]]},
  {t:"h", x:"Trop, assez, tellement"},
  {t:"table", head:["Mot","Règle","Exemple"], rows:[
    ["**enough**","**après** l'adjectif","big enough"],
    ["**too / too much / too many**","trop / trop de (indénombrable / pluriel)","too hot, too much food, too many people"],
    ["**so**","+ adjectif seul","so beautiful"],
    ["**such a**","+ adjectif + nom","such a nice day"]]},
  {t:"h", x:"Still, already, yet, anymore"},
  {t:"table", head:["Mot","Sens","Exemple"], rows:[
    ["**still**","toujours (ça continue)","Is it still raining?"],
    ["**already**","déjà (c'est fait)","I've already eaten."],
    ["**yet**","pas encore / déjà ? (fin de phrase)","Not yet. / Have you finished yet?"],
    ["**anymore**","ne… plus","I don't smoke anymore."],
    ["**ever**","déjà, une fois dans ta vie","Have you ever been to Prague?"]]}
].concat(...ME.units.filter(u => u.sec === 11).map(u => [{t:"h", x:"Mots — " + u.title}, {t:"words", items:u.words}]))
});
