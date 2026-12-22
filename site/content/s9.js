/* Section 9 — Voyage en famille : Budapest, Vienne, Prague avec les parents (6 personnes) */
ME.unit({
  id:"u52", sec:9, title:"Réserver une table pour 6", sub:"au téléphone ou sur place, l'arrivée au restaurant", fiche:"resto-kit",
  words:[
    ["a table for six","une table pour six"],["a booking / a reservation","une réservation"],["under the name…","au nom de…"],["tonight at eight","ce soir à vingt heures"],
    ["inside / outside","à l'intérieur / dehors"],["a terrace","une terrasse"],["fully booked","complet"],["to wait","attendre"],
    ["How long is the wait?","Combien de temps d'attente ?"],["the menu","la carte, le menu"],["in English","en anglais"],["a high table / a big table","une grande table"]
  ],
  sents:[
    ["Hi, do you have a table for six?","Bonjour, vous avez une table pour six ?"],
    ["I'd like to book a table for six people.","Je voudrais réserver une table pour six personnes."],
    ["Is it possible tonight at eight?","C'est possible ce soir à vingt heures ?"],
    ["We have a reservation under the name Bougeant.","On a une réservation au nom de Bougeant."],
    ["Can we sit outside?","On peut s'asseoir dehors ?"],
    ["Could we have a table by the window?","On pourrait avoir une table près de la fenêtre ?"],
    ["How long is the wait?","Combien de temps faut-il attendre ?"],
    ["Do you have a menu in English?","Vous avez une carte en anglais ?"],
    ["My grandparents can't climb stairs.","Mes grands-parents ne peuvent pas monter d'escaliers."],
    ["Is there a table on the ground floor?","Il y a une table au rez-de-chaussée ?"],
    ["We'll come back in twenty minutes.","On reviendra dans vingt minutes."],
    ["Sorry, we're a bit late.","Désolé, on est un peu en retard."],
    ["Are you open on Sunday?","Vous êtes ouverts le dimanche ?"],
    ["What time does the kitchen close?","À quelle heure ferme la cuisine ?"]
  ],
  gram:[
    ["I'd like to ___ a table for six.","book","reserve me|take","réserver → **book** (ou reserve) a table."],
    ["We have a reservation ___ the name Bougeant.","under","on|at","au nom de → **under the name**."],
    ["Do you have a table ___ six?","for","to|of","pour six → **for** six."],
    ["Can we sit ___?","outside","at outside|out","dehors → **outside**."],
    ["How long ___ the wait?","is","does|are","Combien de temps d'attente → How long **is** the wait?"],
    ["Is it possible ___ eight o'clock?","at","on|for at","à huit heures → **at** eight."],
    ["Sorry, we're fully ___ tonight.","booked","booking|full booked","complet → **fully booked**."],
    ["___ you have a menu in English?","Do","Are|Have","Question au présent → **Do** you have…?"]
  ],
  fix:[
    ["I want to reserve a table for 6 persons.","I'd like to book a table for six people.|I'd like to reserve a table for six people.","Pluriel courant : **people** (persons est très administratif). Et *I'd like* est plus poli."],
    ["It's possible for 6 people?","Is it possible for six people?|Do you have a table for six people?","Question → on inverse : **Is it** possible…?","Transforme cette phrase en question."],
    ["We have a reservation at the name Bougeant.","We have a reservation under the name Bougeant.","au nom de → **under the name**."],
    ["Can we sit in the outside?","Can we sit outside?","**outside** suffit."],
    ["You have a menu in English?","Do you have a menu in English?","Question → **Do** you have…?"]
  ],
  talk:[
    ["Call a restaurant in Budapest: book a table for six tonight, ask for a table outside and a menu in English.","Appelle un resto à Budapest : réserve pour six ce soir, demande une table dehors et une carte en anglais.","Hi, I'd like to book… / Is it possible…? / Could we…? / Do you have…?"]
  ],
  dialog:{scene:"Tu entres avec ta famille dans un restaurant de Budapest, un samedi soir.", lines:[
    ["Waiter","Good evening! How many people?","Bonsoir ! Combien de personnes ?"],
    ["me","Good evening. A table for six, please.","Bonsoir. Une table pour six, s'il vous plaît.","Good evening. A table of six persons, please.|Good evening. We are six, a table please."],
    ["Waiter","Do you have a reservation?","Vous avez réservé ?"],
    ["me","Yes, under the name Bougeant, at eight.","Oui, au nom de Bougeant, à vingt heures.","Yes, at the name Bougeant, for eight.|Yes, on the name Bougeant at eight."],
    ["Waiter","Perfect. Inside or on the terrace?","Parfait. À l'intérieur ou en terrasse ?"],
    ["me","Inside, please. And do you have a menu in English?","À l'intérieur, s'il vous plaît. Et vous avez une carte en anglais ?","Inside, please. And you have a menu in English?|Inside please. And is there an English carte?"],
    ["Waiter","Of course. Follow me.","Bien sûr. Suivez-moi."]
  ]},
  mission:"Entraîne-toi à voix haute : *Hi, I'd like to book a table for six people tonight at eight, under the name Bougeant.* Jusqu'à ce que ça sorte sans réfléchir."
});

ME.unit({
  id:"u53", sec:9, title:"Commander pour toute la famille", sub:"I'll have…, my parents will have…, la cuisson", fiche:"resto-kit",
  words:[
    ["I'll have…","je vais prendre…"],["My parents will have…","mes parents vont prendre…"],["My grandparents would like…","mes grands-parents voudraient…"],["for everyone","pour tout le monde"],
    ["rare","saignant"],["medium-rare","à point (rosé)"],["medium","à point / cuit"],["well done","bien cuit"],
    ["blue / very rare","bleu"],["a side dish","un accompagnement"],["chips / fries","des frites"],["to share","partager"]
  ],
  sents:[
    ["Are you ready to order? — Yes, we are.","Vous êtes prêts à commander ? — Oui."],
    ["I'll have the burger, please.","Je vais prendre le burger, s'il vous plaît."],
    ["My parents will have the salad.","Mes parents vont prendre la salade."],
    ["My grandparents would like the fish.","Mes grands-parents voudraient le poisson."],
    ["And two goulash soups to start.","Et deux soupes goulash en entrée."],
    ["How would you like your steak?","Quelle cuisson pour votre steak ?|Comment voulez-vous votre steak ?"],
    ["Medium-rare, please.","À point, s'il vous plaît.|Rosé, s'il vous plaît."],
    ["Well done for my dad, please.","Bien cuit pour mon père, s'il vous plaît."],
    ["Could we have some bread for the table?","On pourrait avoir du pain pour la table ?"],
    ["Can I have chips instead of rice?","Je peux avoir des frites à la place du riz ?"],
    ["We'd like to share two desserts.","On voudrait partager deux desserts."],
    ["That's all for now, thanks.","Ce sera tout pour l'instant, merci."],
    ["Could we order now? We're in a bit of a hurry.","On pourrait commander maintenant ? On est un peu pressés."],
    ["Excuse me, this isn't what I ordered.","Excusez-moi, ce n'est pas ce que j'ai commandé."]
  ],
  gram:[
    ["I'll ___ the steak, please.","have","take me|eat","Pour commander : **I'll have**…"],
    ["My parents ___ have the salad.","will","are|would to","Ils vont prendre → My parents **will** have…"],
    ["My grandparents ___ like the fish.","would","will to|wants","Poli → **would like**."],
    ["How would you like your steak? — ___, please.","Medium-rare","Point|Middle","à point → **medium-rare** (ou medium)."],
    ["Saignant = ___","rare","bloody|red","saignant → **rare**."],
    ["Bien cuit = ___","well done","good cooked|very cooked","bien cuit → **well done**."],
    ["Can I have chips ___ of salad?","instead","in place|replace","à la place de → **instead of**."],
    ["That's ___ for now, thanks.","all","everything|finish","Ce sera tout → **That's all**."]
  ],
  gapt:[
    ["How would you like your steak? — Saignant : ___, please.","saignant","rare","saignant = rare."],
    ["Bien cuit pour mon père : ___ for my dad.","bien cuit","well done|well-done","bien cuit = well done."],
    ["À point (rosé) : ___, please.","à point","medium-rare|medium rare","à point / rosé = medium-rare."],
    ["Bleu : ___, please.","bleu","blue|very rare","bleu = blue / very rare."]
  ],
  fix:[
    ["Me, I take the burger.","I'll have the burger.|I'd like the burger.","Pour commander : **I'll have** / I'd like."],
    ["My parents take the salad.","My parents will have the salad.|My parents would like the salad.","**will have** / would like."],
    ["My grandparents want to fish.","My grandparents would like the fish.|My grandparents would like some fish.","*to fish* = pêcher ! Le poisson → **the fish**."],
    ["I want the meat bloody.","I'd like it rare, please.|Rare, please.","saignant → **rare**."],
    ["The steak cooked well for my dad.","Well done for my dad, please.|My dad would like it well done.","bien cuit → **well done**."]
  ],
  talk:[
    ["Order for all six people: you, your parents, your grandparents. Starters, mains and how you want the meat.","Commande pour les six : toi, tes parents, tes grands-parents. Entrées, plats et cuisson de la viande.","To start, we'll have… / I'll have… / My parents will have… / My grandparents would like…"]
  ],
  dialog:{scene:"Le serveur revient prendre la commande de la famille.", lines:[
    ["Waiter","Are you ready to order?","Vous êtes prêts à commander ?"],
    ["me","Yes. To start, two goulash soups to share, please.","Oui. En entrée, deux soupes goulash à partager, s'il vous plaît.","Yes. For begin, two goulash soups for share.|Yes. In entry, two goulash soups."],
    ["Waiter","And for the mains?","Et en plat ?"],
    ["me","I'll have the burger. My parents will have the chicken salad.","Je prends le burger. Mes parents prennent la salade au poulet.","Me, I take the burger. My parents take the chicken salad.|I have the burger, my parents has the salad."],
    ["Waiter","Lovely. And the grandparents?","Très bien. Et les grands-parents ?"],
    ["me","They would like the fish, and my dad wants the steak.","Ils voudraient le poisson, et mon père veut le steak.","They want to fish, and my dad wants the steak.|They would like fish to, and my dad want the steak."],
    ["Waiter","How would he like it?","Quelle cuisson pour lui ?"],
    ["me","Medium-rare, please.","À point, s'il vous plaît.","At point, please.|Medium-raw, please."]
  ]},
  mission:"Prends la carte d'un restaurant de Budapest sur internet et commande à voix haute pour 6 personnes, avec la cuisson de la viande."
});

ME.unit({
  id:"u54", sec:9, title:"Poser des questions sur les plats", sub:"allergies, ingrédients, conseils, boissons", fiche:"resto-kit",
  words:[
    ["What do you recommend?","Qu'est-ce que vous conseillez ?"],["What's in it?","Qu'est-ce qu'il y a dedans ?"],["allergic to","allergique à"],["nuts","les fruits à coque"],
    ["gluten-free","sans gluten"],["vegetarian","végétarien"],["pork","le porc"],["spicy","épicé"],
    ["still / sparkling water","eau plate / gazeuse"],["a bottle of red wine","une bouteille de vin rouge"],["a jug of water","une carafe d'eau"],["the local speciality","la spécialité locale"]
  ],
  sents:[
    ["What do you recommend?","Qu'est-ce que vous nous conseillez ?|Qu'est-ce que vous recommandez ?"],
    ["What's the local speciality?","Quelle est la spécialité locale ?"],
    ["What's in this dish?","Qu'est-ce qu'il y a dans ce plat ?"],
    ["Is it spicy?","C'est épicé ?|C'est piquant ?"],
    ["My mum is allergic to nuts.","Ma mère est allergique aux fruits à coque."],
    ["Is there pork in it?","Il y a du porc dedans ?"],
    ["Do you have any vegetarian dishes?","Vous avez des plats végétariens ?"],
    ["Is the fish fresh?","Le poisson est frais ?"],
    ["Is it a big portion?","C'est une grosse portion ?"],
    ["Could we have a jug of water, please?","On pourrait avoir une carafe d'eau, s'il vous plaît ?"],
    ["Still or sparkling? — Still, please.","Plate ou gazeuse ? — Plate, s'il vous plaît."],
    ["A bottle of Hungarian red wine, please.","Une bouteille de vin rouge hongrois, s'il vous plaît."],
    ["Can you make it without onions?","Vous pouvez le faire sans oignons ?"],
    ["What kind of dessert do you have?","Quel genre de desserts vous avez ?"]
  ],
  gram:[
    ["What do you ___?","recommend","recommends|advise me to","Qu'est-ce que vous conseillez → What do you **recommend**?"],
    ["My mum is allergic ___ nuts.","to","at|of","allergique à → allergic **to**."],
    ["Is ___ pork in it?","there","it|they","Il y a → **Is there**…?"],
    ["Could we have a ___ of water?","jug","carafe|pot","une carafe → **a jug** of water."],
    ["Sparkling or ___?","still","flat|normal","eau plate → **still** water."],
    ["Can you make it ___ onions?","without","with no of|sans","sans → **without**."],
    ["What's ___ it?","in","inside of|on","Qu'est-ce qu'il y a dedans → What's **in** it?"],
    ["Is it ___? I don't like hot food.","spicy","spice|spiced up","épicé → **spicy**."]
  ],
  fix:[
    ["What you recommend?","What do you recommend?","Question → **do**."],
    ["My mother is allergic of nuts.","My mother is allergic to nuts.|My mum is allergic to nuts.","**allergic to**."],
    ["There is pork inside?","Is there pork in it?","Question → **Is there**…?","Transforme cette phrase en question."],
    ["A carafe of water, please.","A jug of water, please.|Could we have some tap water, please?","carafe → **jug** (ou tap water)."],
    ["Gas water, please.","Sparkling water, please.","gazeuse → **sparkling**."]
  ],
  talk:[
    ["Ask the waiter 5 questions: recommendation, ingredients, spicy, allergies, drinks.","Pose 5 questions au serveur : conseil, ingrédients, épicé, allergies, boissons.","What do you recommend? / What's in…? / Is it…? / My mum is allergic to… / Could we have…?"]
  ],
  dialog:{scene:"Ta mère hésite devant la carte en hongrois.", lines:[
    ["Waiter","Do you have any questions about the menu?","Vous avez des questions sur la carte ?"],
    ["me","Yes. What do you recommend? It's our first time in Hungary.","Oui. Qu'est-ce que vous conseillez ? C'est notre première fois en Hongrie.","Yes. What you recommend? It's our first time in Hungary.|Yes. What do you advise us? It's the first time for us."],
    ["Waiter","The chicken paprikash is our speciality.","Le poulet au paprika est notre spécialité."],
    ["me","Is it spicy? My grandparents don't like spicy food.","C'est épicé ? Mes grands-parents n'aiment pas la nourriture épicée.","It's spicy? My grandparents don't like spice food.|Is it spice? My grandparents doesn't like spicy."],
    ["Waiter","Just a little. Any allergies?","Juste un peu. Des allergies ?"],
    ["me","Yes, my mum is allergic to nuts.","Oui, ma mère est allergique aux fruits à coque.","Yes, my mum is allergic of nuts.|Yes, my mother has allergy at nuts."],
    ["Waiter","No problem, there are no nuts in it.","Pas de problème, il n'y en a pas dedans."]
  ]},
  mission:"Apprends par cœur : *What do you recommend?*, *Is it spicy?*, *What's in it?* et la phrase d'allergie qui concerne ta famille, si quelqu'un en a une."
});

ME.unit({
  id:"u55", sec:9, title:"L'addition, payer, le pourboire", sub:"the bill, by card, is service included?, how much…", fiche:"resto-kit",
  words:[
    ["the bill / the check","l'addition"],["by card / in cash","par carte / en liquide"],["Is service included?","Le service est compris ?"],["a tip","un pourboire"],
    ["forints (HUF)","les forints (monnaie hongroise)"],["euros","les euros"],["a receipt","un reçu, un ticket"],["Keep the change.","Gardez la monnaie."],
    ["It's on me.","C'est moi qui paie."],["altogether","en tout, ensemble"],["How much is it?","C'est combien ?"],["Can I pay contactless?","Je peux payer sans contact ?"]
  ],
  sents:[
    ["Could we have the bill, please?","On pourrait avoir l'addition, s'il vous plaît ?"],
    ["Can I pay by card?","Je peux payer par carte ?"],
    ["Do you take euros?","Vous acceptez les euros ?"],
    ["Is service included?","Le service est compris ?"],
    ["How much is it altogether?","Ça fait combien en tout ?"],
    ["How much is that in euros?","Ça fait combien en euros ?"],
    ["I'll pay for everyone.","Je paie pour tout le monde."],
    ["It's on me tonight.","C'est moi qui invite ce soir."],
    ["Can I have a receipt, please?","Je peux avoir un reçu, s'il vous plaît ?"],
    ["Keep the change.","Gardez la monnaie."],
    ["I think there's a mistake on the bill.","Je crois qu'il y a une erreur dans l'addition."],
    ["We didn't order this.","On n'a pas commandé ça."],
    ["Can we pay separately?","On peut payer séparément ?"],
    ["Thank you, it was delicious!","Merci, c'était délicieux !"]
  ],
  gram:[
    ["Could we have the ___, please?","bill","addition|note","l'addition → **the bill** (the check aux USA)."],
    ["Can I pay ___ card?","by","with|in","par carte → **by** card."],
    ["Can I pay ___ cash?","in","by|with the","en liquide → **in** cash."],
    ["Is service ___?","included","include|including","compris → **included**."],
    ["How much is it ___?","altogether","all together the|in total of","en tout → **altogether** (ou in total)."],
    ["___ the change.","Keep","Take|Hold","Gardez la monnaie → **Keep** the change."],
    ["It's ___ me tonight!","on","for|to","c'est moi qui invite → It's **on** me."],
    ["We didn't ___ this.","order","ordered|command","Après *didn't* → verbe nu : **order**."]
  ],
  fix:[
    ["The addition, please.","The bill, please.|Could we have the bill, please?","« l'addition » = **the bill**."],
    ["Can I pay with card?","Can I pay by card?","**by** card."],
    ["The service is comprised?","Is service included?","« compris » = **included**."],
    ["How much it costs in total?","How much is it altogether?|How much is it in total?","Question → **How much is it**…?"],
    ["We didn't commanded this.","We didn't order this.","commander → **order**, et verbe nu après *didn't*."]
  ],
  talk:[
    ["End of the meal: ask for the bill, check if service is included, pay by card for everyone and thank the waiter.","Fin du repas : demande l'addition, vérifie si le service est compris, paie par carte pour tous et remercie.","Could we have…? / Is service…? / Can I pay…? / Thank you, it was…"]
  ],
  dialog:{scene:"Fin du dîner à six, c'est toi qui paies.", lines:[
    ["me","Excuse me, could we have the bill, please?","Excusez-moi, on pourrait avoir l'addition, s'il vous plaît ?","Excuse me, the addition please?|Excuse me, can we have the note?"],
    ["Waiter","Of course. Here you are.","Bien sûr. Voilà."],
    ["me","Thank you. Is service included?","Merci. Le service est compris ?","Thank you. The service is include?|Thanks. Service is comprised?"],
    ["Waiter","Yes, there's a service charge on the bill.","Oui, il y a des frais de service sur l'addition."],
    ["me","OK. Can I pay by card for everyone?","OK. Je peux payer par carte pour tout le monde ?","OK. Can I pay with card for all the people?|OK. I can pay by card for everybody?"],
    ["Waiter","Sure. Was everything OK?","Bien sûr. Tout s'est bien passé ?"],
    ["me","It was delicious, thank you so much!","C'était délicieux, merci beaucoup !","It was delicious, thank you very much a lot!|It was very delicious, thanks you!"]
  ]},
  mission:"Chaque fois que tu paies quelque chose cette semaine, dis la phrase en anglais dans ta tête : *Can I pay by card?*, *How much is it?*"
});

ME.unit({
  id:"u56", sec:9, title:"L'hôtel ou l'appart pour 6", sub:"check-in, 3 chambres doubles, petit-déj, problème", fiche:"voyage-kit",
  words:[
    ["three double rooms","trois chambres doubles"],["check-in / check-out","l'arrivée / le départ"],["Is breakfast included?","Le petit-déjeuner est compris ?"],["the key / the key card","la clé / la carte"],
    ["the Wi-Fi password","le mot de passe du Wi-Fi"],["to leave our luggage","laisser nos bagages"],["the heating","le chauffage"],["a towel","une serviette"],
    ["It doesn't work.","Ça ne marche pas."],["the lift","l'ascenseur"],["the reception","la réception"],["a late check-out","un départ tardif"]
  ],
  sents:[
    ["Hi, we have a booking for three double rooms.","Bonjour, on a une réservation pour trois chambres doubles."],
    ["The booking is under the name Bougeant.","La réservation est au nom de Bougeant."],
    ["What time is check-out?","À quelle heure est le départ ?"],
    ["Is breakfast included?","Le petit-déjeuner est compris ?"],
    ["What time is breakfast?","À quelle heure est le petit-déjeuner ?"],
    ["Can we leave our luggage here?","On peut laisser nos bagages ici ?"],
    ["What's the Wi-Fi password?","Quel est le mot de passe du Wi-Fi ?"],
    ["The heating doesn't work in our room.","Le chauffage ne marche pas dans notre chambre."],
    ["Could we have two more towels?","On pourrait avoir deux serviettes de plus ?"],
    ["Is there a lift? My grandparents have heavy bags.","Il y a un ascenseur ? Mes grands-parents ont des sacs lourds."],
    ["Could we have a late check-out?","On pourrait partir plus tard ?"],
    ["Can you call us a taxi for six people?","Vous pouvez nous appeler un taxi pour six personnes ?"],
    ["Is there a good restaurant nearby?","Il y a un bon restaurant près d'ici ?"],
    ["Thank you, we had a great stay.","Merci, on a passé un super séjour."]
  ],
  gram:[
    ["We have a booking ___ three double rooms.","for","of|with","pour trois chambres → **for** three rooms."],
    ["Is breakfast ___?","included","include|inclusive in","compris → **included**."],
    ["What time is ___?","check-out","the departure out|leaving time of","le départ → **check-out**."],
    ["Can we ___ our luggage here?","leave","let|lay","laisser → **leave**."],
    ["The heating ___ work.","doesn't","don't|isn't","the heating = it → **doesn't**."],
    ["Could we have two ___ towels?","more","others|plus","de plus → **more**."],
    ["Is there a ___? We have heavy bags.","lift","elevator up|ascensor","ascenseur → **lift** (elevator aux USA)."],
    ["Can you call ___ a taxi?","us","we|to us","nous appeler → call **us** a taxi."]
  ],
  fix:[
    ["We have a reservation of three double rooms.","We have a booking for three double rooms.|We have a reservation for three double rooms.","**for** three rooms."],
    ["The breakfast is it included?","Is breakfast included?","Question → **Is** breakfast included?"],
    ["The heating don't work.","The heating doesn't work.","the heating = it → **doesn't**."],
    ["Can we let our bags here?","Can we leave our bags here?","laisser → **leave**."],
    ["What hour is the check-out?","What time is check-out?","à quelle heure → **What time**."]
  ],
  talk:[
    ["Check in for the whole family: the booking, breakfast, check-out time, Wi-Fi, and ask for a restaurant nearby.","Fais le check-in pour la famille : réservation, petit-déj, heure de départ, Wi-Fi, et demande un resto à côté.","Hi, we have a booking… / Is breakfast…? / What time…? / Is there…?"]
  ],
  dialog:{scene:"Arrivée à l'hôtel à Budapest avec la famille et les valises.", lines:[
    ["Receptionist","Good afternoon! Welcome to Budapest.","Bonjour ! Bienvenue à Budapest."],
    ["me","Hi! We have a booking for three double rooms, under Bougeant.","Bonjour ! On a une réservation pour trois chambres doubles, au nom de Bougeant.","Hi! We have a reservation of three double rooms, at the name Bougeant.|Hi! We booked three rooms doubles, name Bougeant."],
    ["Receptionist","Yes, here it is. Three nights.","Oui, la voilà. Trois nuits."],
    ["me","Great. Is breakfast included?","Super. Le petit-déjeuner est compris ?","Great. The breakfast is included?|Great. Breakfast is it include?"],
    ["Receptionist","Yes, from seven to ten.","Oui, de sept à dix heures."],
    ["me","Perfect. And is there a lift? My grandparents have heavy bags.","Parfait. Et il y a un ascenseur ? Mes grands-parents ont des sacs lourds.","Perfect. And there is a lift? My grandparents has heavy bags.|Perfect. Is there an ascensor?"],
    ["Receptionist","Yes, just on your left.","Oui, juste à votre gauche."]
  ]},
  mission:"Lis une vraie annonce d'appart à Budapest en anglais (Booking, Airbnb) et note 5 mots que tu ne connaissais pas dans « Mes mots »."
});

ME.unit({
  id:"u57", sec:9, title:"Visites, billets et trains", sub:"le Parlement, réductions seniors, Budapest → Vienne → Prague", fiche:"voyage-kit",
  words:[
    ["six tickets, please","six billets, s'il vous plaît"],["a guided tour","une visite guidée"],["in French / in English","en français / en anglais"],["a senior discount","une réduction senior"],
    ["over 65","plus de 65 ans"],["the opening hours","les horaires d'ouverture"],["the entrance","l'entrée"],["a return ticket","un aller-retour"],
    ["a one-way ticket","un aller simple"],["second class","seconde classe"],["the platform","le quai"],["Which platform?","Quel quai ?"]
  ],
  sents:[
    ["Six tickets for the Parliament tour, please.","Six billets pour la visite du Parlement, s'il vous plaît."],
    ["Is there a tour in French?","Il y a une visite en français ?"],
    ["What time does the next tour start?","À quelle heure commence la prochaine visite ?"],
    ["Is there a discount for over-65s?","Il y a une réduction pour les plus de 65 ans ?"],
    ["Is there a family ticket?","Il y a un billet famille ?"],
    ["How long does the tour take?","Combien de temps dure la visite ?"],
    ["Can we take photos inside?","On peut prendre des photos à l'intérieur ?"],
    ["Six one-way tickets to Vienna, please.","Six allers simples pour Vienne, s'il vous plaît."],
    ["Which platform is the train to Prague?","Le train pour Prague part de quel quai ?"],
    ["Do we need to book seats?","Il faut réserver les places ?"],
    ["Is this the train to Vienna?","C'est bien le train pour Vienne ?"],
    ["Excuse me, I think you're in our seats.","Excusez-moi, je crois que vous êtes à nos places."],
    ["Could you take a photo of us, please?","Vous pourriez nous prendre en photo, s'il vous plaît ?"],
    ["Where's the nearest metro station?","Où est la station de métro la plus proche ?"]
  ],
  gram:[
    ["Six tickets ___ the Parliament tour.","for","to|of","billets pour une visite → tickets **for**."],
    ["Is there a tour ___ French?","in","on|at","en français → **in** French."],
    ["Is there a discount for ___?","over-65s","more 65|old people of 65","les plus de 65 ans → **over-65s**."],
    ["Six one-way tickets ___ Vienna.","to","for to|in","pour (destination) → tickets **to** Vienna."],
    ["Which ___ is the train to Prague?","platform","quay|track of","quai → **platform**."],
    ["How long ___ the tour take?","does","is|do","Question avec *take* → How long **does**…?"],
    ["Could you take a photo ___ us?","of","to|for","nous prendre en photo → a photo **of** us."],
    ["Where's the ___ metro station?","nearest","most near|nearer","la plus proche → the **nearest**."]
  ],
  fix:[
    ["There is a reduction for old people?","Is there a discount for seniors?|Is there a senior discount?|Is there a discount for over-65s?","« réduction » = **discount** ; et question → **Is there**…?"],
    ["Six tickets for go to Vienna.","Six tickets to Vienna, please.|Six tickets to Vienna.","**tickets to** + ville."],
    ["Which quay for Prague?","Which platform for Prague?|Which platform is the train to Prague?","quai → **platform**."],
    ["Can you take us in photo?","Could you take a photo of us?|Can you take a photo of us?","**take a photo of us**."],
    ["How long the visit takes?","How long does the tour take?|How long does the visit take?","Question → **does**."]
  ],
  talk:[
    ["At the Parliament ticket office: buy 6 tickets, ask for a tour in French, senior discounts and the length of the visit.","Au guichet du Parlement : achète 6 billets, demande une visite en français, les réductions seniors et la durée.","Six tickets… / Is there a tour in…? / Is there a discount…? / How long…?"],
    ["At the train station: buy tickets from Budapest to Vienna for the family and find the platform.","À la gare : achète les billets Budapest-Vienne pour la famille et trouve le quai.","Six one-way tickets to… / Do we need…? / Which platform…?"]
  ],
  dialog:{scene:"Au guichet du Parlement de Budapest.", lines:[
    ["Staff","Hello! How can I help?","Bonjour ! Je peux vous aider ?"],
    ["me","Hi! Six tickets for the Parliament tour, please.","Bonjour ! Six billets pour la visite du Parlement, s'il vous plaît.","Hi! Six tickets to visit the Parliament inside.|Hi! We want six tickets of the tour."],
    ["Staff","Which language? We have English, German, French…","Quelle langue ? On a anglais, allemand, français…"],
    ["me","French, please. Is there a discount for over-65s?","Français, s'il vous plaît. Il y a une réduction pour les plus de 65 ans ?","French, please. There is a reduction for old people?|French. Is there discount for the more of 65?"],
    ["Staff","There's a reduced price for EU citizens. The next French tour is at 2:15.","Il y a un tarif réduit pour les citoyens européens. La prochaine visite en français est à 14 h 15."],
    ["me","Perfect. How long does the tour take?","Parfait. Combien de temps dure la visite ?","Perfect. How long the tour takes?|Perfect. How much time is the tour?"],
    ["Staff","About forty-five minutes.","Environ quarante-cinq minutes."]
  ]},
  mission:"Va sur le site officiel du Parlement de Budapest en anglais et lis les infos de visite (langues, horaires, réductions). Note les mots utiles dans « Mes mots »."
});

ME.unit({
  id:"u58", sec:9, title:"Parler aux gens et traduire pour ta famille", sub:"small talk, demander de l'aide, servir d'interprète", fiche:"voyage-kit",
  words:[
    ["My parents don't speak English.","Mes parents ne parlent pas anglais."],["I'll translate.","Je vais traduire."],["They're asking if…","Ils demandent si…"],["My mum says…","Ma mère dit que…"],
    ["Excuse me, could you help us?","Excusez-moi, vous pourriez nous aider ?"],["We're looking for…","On cherche…"],["Is it walking distance?","On peut y aller à pied ?"],["Where are you from?","D'où venez-vous ?"],
    ["We're from France.","On vient de France."],["It's our first time here.","C'est notre première fois ici."],["Any tips?","Des conseils ?"],["Have a nice day!","Bonne journée !"]
  ],
  sents:[
    ["Sorry, my parents don't speak English. I'll translate.","Désolé, mes parents ne parlent pas anglais. Je vais traduire."],
    ["My mum is asking if it's open tomorrow.","Ma mère demande si c'est ouvert demain."],
    ["My dad says thank you very much.","Mon père vous dit merci beaucoup."],
    ["Excuse me, could you help us?","Excusez-moi, vous pourriez nous aider ?"],
    ["We're looking for the Chain Bridge.","On cherche le pont des Chaînes."],
    ["Is it walking distance?","C'est faisable à pied ?|On peut y aller à pied ?"],
    ["We're from France, it's our first time in Budapest.","On vient de France, c'est notre première fois à Budapest."],
    ["Do you have any tips for tonight?","Vous avez des conseils pour ce soir ?"],
    ["What's the best thing to see here?","Qu'est-ce qu'il y a de mieux à voir ici ?"],
    ["My grandparents need to sit down for a bit.","Mes grands-parents ont besoin de s'asseoir un peu."],
    ["Where are the toilets, please?","Où sont les toilettes, s'il vous plaît ?"],
    ["Can you say it again more slowly?","Vous pouvez le redire plus lentement ?"],
    ["Thanks a lot, have a nice day!","Merci beaucoup, bonne journée !"],
    ["I live in Győr, I'm an Erasmus student.","J'habite à Győr, je suis étudiant Erasmus."]
  ],
  gram:[
    ["My parents ___ speak English.","don't","doesn't|aren't","my parents = they → **don't**."],
    ["My mum is asking ___ it's open.","if","that|what","demander si → asking **if**."],
    ["We're looking ___ the Chain Bridge.","for","after|at","chercher → look **for**."],
    ["Is it walking ___?","distance","far|away","à pied → walking **distance**."],
    ["We're ___ France.","from","of|in","venir de → **from**."],
    ["It's our first time ___ Budapest.","in","at|to","**in** + ville."],
    ["My dad ___ thank you.","says","say|tells","my dad = he → **says**."],
    ["Could you ___ us?","help","helping|to help","Après *could* → verbe nu."]
  ],
  fix:[
    ["My parents doesn't speak English.","My parents don't speak English.","they → **don't**."],
    ["My mother asks if is it open.","My mum is asking if it's open.|My mother is asking if it is open.","Après *if*, ordre normal : if **it is** open."],
    ["We search the bridge.","We're looking for the bridge.|We are looking for the bridge.","chercher → **look for**."],
    ["We come from France, it's our first time at Budapest.","We're from France, it's our first time in Budapest.","**in** Budapest."],
    ["Where is the toilets?","Where are the toilets?","*toilets* est pluriel → **are**."]
  ],
  talk:[
    ["You're the family's interpreter: a waiter asks 3 questions, translate for your parents and answer for them.","Tu es l'interprète de la famille : un serveur pose 3 questions, traduis pour tes parents et réponds pour eux.","Sorry, my parents don't speak English… / My mum says… / They'd like…"],
    ["Small talk with a Hungarian: where you're from, why you're in Budapest, what you're visiting.","Small talk avec un Hongrois : d'où vous venez, pourquoi Budapest, ce que vous visitez.","We're from… / It's our first time… / We're going to visit… / Any tips?"]
  ],
  dialog:{scene:"Dans la rue à Budapest, ta grand-mère est fatiguée et vous êtes perdus.", lines:[
    ["me","Excuse me, could you help us? We're looking for the Chain Bridge.","Excusez-moi, vous pourriez nous aider ? On cherche le pont des Chaînes.","Excuse me, can you help? We search the Chain Bridge.|Excuse me, you could help us? We look the bridge."],
    ["Local","Sure! It's about fifteen minutes on foot.","Bien sûr ! C'est à environ quinze minutes à pied."],
    ["me","Is there a bus? My grandmother is tired.","Il y a un bus ? Ma grand-mère est fatiguée.","There is a bus? My grandmother is tiring.|Is there bus? My grandmother has tired."],
    ["Local","Yes, the number 16 goes there. Where are you from?","Oui, le 16 y va. Vous venez d'où ?"],
    ["me","We're from France. It's their first time in Budapest.","On vient de France. C'est leur première fois à Budapest.","We are of France. It's their first time at Budapest.|We come of France, it's first time for them in Budapest."],
    ["Local","Welcome! Enjoy the view from the bridge at night.","Bienvenue ! Profitez de la vue depuis le pont la nuit."],
    ["me","Thanks a lot, have a nice day!","Merci beaucoup, bonne journée !","Thanks a lot, good day to you!|Thank a lot, have a nice journey!"]
  ]},
  mission:"Prépare et dis à voix haute ta phrase d'interprète : *Sorry, my parents don't speak English, I'll translate for them.*"
});
