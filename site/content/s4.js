/* Section 4 — Objectif Australie */
ME.unit({
  id:"u16", sec:4, title:"Arriver en Australie", sub:"aéroport, carte SIM, transports, demander son chemin", fiche:"arriver",
  words:[
    ["arrivals","les arrivées"],["customs","la douane"],["luggage","les bagages"],["a SIM card","une carte SIM"],
    ["a top-up","une recharge"],["an Opal card","la carte de transport de Sydney"],["the CBD","le centre-ville (Central Business District)"],["a return ticket","un aller-retour"],
    ["a one-way ticket","un aller simple"],["the platform","le quai"],["to get off","descendre (du bus, du train)"],["to tap on / tap off","valider à l'entrée / à la sortie"]
  ],
  sents:[
    ["I'm here on a working holiday visa.","Je suis ici avec un visa vacances-travail."],
    ["I'm staying in a hostel in the city.","Je loge dans une auberge en ville."],
    ["Where can I buy a SIM card?","Où est-ce que je peux acheter une carte SIM ?"],
    ["How do I get to the city centre?","Comment je vais au centre-ville ?"],
    ["Which platform is it?","C'est quel quai ?"],
    ["Does this bus go to Bondi Beach?","Est-ce que ce bus va à Bondi Beach ?"],
    ["Where do I get off?","Où est-ce que je descends ?"],
    ["Don't forget to tap off.","N'oublie pas de valider en sortant."],
    ["Excuse me, is it far from here?","Excusez-moi, c'est loin d'ici ?"],
    ["Go straight and turn left at the lights.","Allez tout droit et tournez à gauche au feu."],
    ["It's about ten minutes on foot.","C'est à environ dix minutes à pied."],
    ["My luggage didn't arrive.","Mes bagages ne sont pas arrivés."],
    ["I'd like a prepaid plan with lots of data.","Je voudrais un forfait prépayé avec beaucoup de data."],
    ["Can you write it down, please?","Vous pouvez me l'écrire, s'il vous plaît ?"]
  ],
  gram:[
    ["How do I get ___ the airport?","to","at|in","aller à un lieu → **get to**."],
    ["Get ___ the train at Central.","off","out|down","descendre du train → **get off**."],
    ["I'm here ___ a working holiday visa.","on","with|in","On dit **on a visa**."],
    ["Turn ___ at the traffic lights.","left","to left|at left","tourner à gauche → **turn left**."],
    ["It's ___ to the station.","next","near of|close of","à côté de → **next to** (ou close to, near)."],
    ["How long ___ it take?","does","is|do","Combien de temps ça prend → How long **does** it take?"],
    ["The station is ___ the end of the street.","at","in|on","au bout de la rue → **at** the end."],
    ["I need to ___ up my phone.","top","charge|fill","recharger son crédit → **top up**."]
  ],
  fix:[
    ["How I go to the beach?","How do I get to the beach?|How do I go to the beach?","Question → **How do I**…?"],
    ["I'm staying at Sydney since Monday.","I've been staying in Sydney since Monday.|I've been in Sydney since Monday.","depuis lundi → present perfect, et **in** Sydney."],
    ["Where I can buy a ticket?","Where can I buy a ticket?","Question → **can I**."],
    ["I'm here with a working holiday visa.","I'm here on a working holiday visa.","On dit **on** a visa."],
    ["The bus is going to the city?","Does this bus go to the city?|Is this bus going to the city?","Question → **Does** this bus go…?"]
  ],
  talk:[
    ["You just landed in Sydney. Explain to the customs officer why you're here.","Tu viens d'atterrir à Sydney. Explique à l'agent des douanes pourquoi tu es là.","I'm here on… / I'm going to… / I'm staying…"],
    ["Explain to a tourist how to get from your flat to the train station in Győr.","Explique à un touriste comment aller de ton appart à la gare de Győr.","Go straight… / Turn left… / It takes about…"]
  ],
  dialog:{scene:"À la sortie de l'aéroport de Sydney, au comptoir des cartes SIM.", lines:[
    ["Staff","G'day! What can I do for you?","Bonjour ! Je peux faire quoi pour vous ?"],
    ["me","Hi, I'd like a SIM card, please.","Bonjour, je voudrais une carte SIM, s'il vous plaît.","Hi, I would a SIM card, please.|Hi, I want buy a SIM card."],
    ["Staff","Sure. Prepaid or a monthly plan?","Bien sûr. Prépayé ou forfait mensuel ?"],
    ["me","Prepaid, with lots of data. I'm here for a year.","Prépayé, avec beaucoup de data. Je suis là pour un an.","Prepaid, with many datas. I'm here since a year.|Prepaid, lot of data, I'm here for one years."],
    ["Staff","No worries. That's thirty bucks for 40 gigs.","Pas de souci. C'est trente dollars pour 40 gigas."],
    ["me","Perfect. And how do I get to the city from here?","Parfait. Et comment je vais en ville d'ici ?","Perfect. And how I go to the city from here?|Perfect. And where is the way for the city?"],
    ["Staff","Take the train. Just tap on with your card.","Prenez le train. Validez juste avec votre carte."]
  ]},
  mission:"Entraîne-toi à demander ton chemin en anglais aujourd'hui, même si tu connais la route : *Excuse me, how do I get to…?*"
});

ME.unit({
  id:"u17", sec:4, title:"Trouver un logement", sub:"rent, bond, lease, share house", fiche:"logement",
  words:[
    ["rent","le loyer"],["per week","par semaine"],["the bond","la caution"],["a lease","un bail"],
    ["a share house","une colocation (maison)"],["a flatmate / housemate","un colocataire"],["bills included","charges comprises"],["an inspection","une visite (du logement)"],
    ["furnished","meublé"],["the landlord","le propriétaire"],["a real estate agent","un agent immobilier"],["to move in","emménager"]
  ],
  sents:[
    ["I'm looking for a room in a share house.","Je cherche une chambre en colocation."],
    ["How much is the rent per week?","Combien coûte le loyer par semaine ?"],
    ["Are bills included?","Les charges sont comprises ?"],
    ["How much is the bond?","Combien est la caution ?"],
    ["Is the room furnished?","La chambre est meublée ?"],
    ["Can I come to the inspection on Saturday?","Je peux venir à la visite samedi ?"],
    ["How long is the lease?","Le bail est de combien de temps ?"],
    ["When can I move in?","Quand est-ce que je peux emménager ?"],
    ["How many people live in the house?","Combien de personnes vivent dans la maison ?"],
    ["Is it close to public transport?","C'est proche des transports en commun ?"],
    ["The landlord wants a six-month lease.","Le propriétaire veut un bail de six mois."],
    ["I'll get my bond back when I leave.","Je récupérerai ma caution quand je partirai."],
    ["The washing machine doesn't work.","La machine à laver ne marche pas."],
    ["I'd like to see the room first.","J'aimerais voir la chambre d'abord."]
  ],
  gram:[
    ["The rent is 250 dollars ___ week.","a","by|for","par semaine → **a week** (ou per week)."],
    ["Are bills ___?","included","include|including","charges comprises → bills **included**."],
    ["When can I move ___?","in","on|into","emménager → **move in**."],
    ["I'm looking ___ a room.","for","after|at","chercher → **look for**."],
    ["How ___ people live here?","many","much|lot","On peut compter → **How many**."],
    ["How ___ is the bond?","much","many|cost","Un prix → **How much**."],
    ["I need to ___ my bond back.","get","take|have","récupérer → **get back**."],
    ["The room ___ a big window.","has","have|is","the room = it → **has**."]
  ],
  fix:[
    ["How much costs the rent?","How much is the rent?|How much does the rent cost?","**How much is** the rent? / How much **does** it cost?"],
    ["Are the charges included?","Are the bills included?|Are bills included?","« charges » = **bills**."],
    ["I search a room.","I'm looking for a room.|I am looking for a room.","chercher → **look for**."],
    ["The caution is 800 dollars.","The bond is 800 dollars.","« caution » = **bond** (deposit)."],
    ["I want to visit the room.","I want to see the room.|I'd like to see the room.","On dit **see** a room (ou inspect)."]
  ],
  talk:[
    ["Call about a room for rent. Ask about the price, the bills, the bond and the flatmates.","Appelle pour une chambre à louer. Demande le prix, les charges, la caution et les colocs.","Hi, I'm calling about… / How much…? / Are…?"],
    ["Describe your ideal share house in Australia.","Décris ta colocation idéale en Australie.","I'd like… / It should be close to… / Ideally…"]
  ],
  dialog:{scene:"Tu appelles pour une annonce de chambre sur Flatmates.", lines:[
    ["Jess","Hello, Jess speaking.","Allô, c'est Jess."],
    ["me","Hi, I'm calling about the room for rent in Coogee.","Bonjour, j'appelle pour la chambre à louer à Coogee.","Hi, I call for the room to rent in Coogee.|Hi, I'm calling for rent the room."],
    ["Jess","Oh yeah. It's 300 a week, bills included.","Ah oui. C'est 300 par semaine, charges comprises."],
    ["me","Great. How much is the bond?","Super. La caution, c'est combien ?","Great. How much is the caution?|Great. How many is the bond?"],
    ["Jess","Two weeks' rent. Do you want to come to the inspection?","Deux semaines de loyer. Tu veux venir à la visite ?"],
    ["me","Yes please. Can I come on Saturday morning?","Oui, avec plaisir. Je peux venir samedi matin ?","Yes please. I can come Saturday in the morning?|Yes please. Can I to come on Saturday?"]
  ]},
  mission:"Lis une vraie annonce de colocation australienne (Flatmates, Gumtree) et note 5 mots que tu ne connaissais pas."
});

ME.unit({
  id:"u18", sec:4, title:"Banque, TFN et paperasse", sub:"compte, Tax File Number, super, payslip", fiche:"banque",
  words:[
    ["a bank account","un compte bancaire"],["a debit card","une carte bancaire"],["a TFN (Tax File Number)","le numéro fiscal australien"],["super (superannuation)","l'épargne retraite payée par l'employeur"],
    ["a payslip","une fiche de paie"],["tax","les impôts"],["a tax return","la déclaration d'impôts"],["ID","une pièce d'identité"],
    ["proof of address","un justificatif de domicile"],["to apply for","faire une demande de"],["a form","un formulaire"],["to sign","signer"]
  ],
  sents:[
    ["I'd like to open a bank account.","Je voudrais ouvrir un compte bancaire."],
    ["I need to apply for a tax file number.","Je dois demander un numéro fiscal."],
    ["Here's my passport and my visa.","Voici mon passeport et mon visa."],
    ["Do you need proof of address?","Vous avez besoin d'un justificatif de domicile ?"],
    ["When will I get my card?","Quand est-ce que je recevrai ma carte ?"],
    ["Can you explain this form?","Vous pouvez m'expliquer ce formulaire ?"],
    ["Where do I sign?","Où est-ce que je signe ?"],
    ["My employer pays into my super.","Mon employeur cotise pour ma retraite.|Mon employeur verse ma super."],
    ["I haven't received my payslip.","Je n'ai pas reçu ma fiche de paie."],
    ["How much tax do I pay?","Combien d'impôts je paie ?"],
    ["I want to transfer money to France.","Je veux transférer de l'argent en France."],
    ["Are there any monthly fees?","Il y a des frais mensuels ?"],
    ["I'll do my tax return in July.","Je ferai ma déclaration d'impôts en juillet."],
    ["Could you say that more slowly?","Pourriez-vous le dire plus lentement ?"]
  ],
  gram:[
    ["I'd like to ___ a bank account.","open","do|make","ouvrir un compte → **open** an account."],
    ["I need to apply ___ a TFN.","for","to|at","faire une demande de → **apply for**."],
    ["Are there any ___?","fees","costs of|feeses","les frais (bancaires) → **fees**."],
    ["I ___ received my card yet.","haven't","didn't|don't","*yet* → present perfect : **haven't**."],
    ["Can I ___ money to my French account?","transfer","send to|virement","virer → **transfer** (ou send)."],
    ["You need to fill ___ this form.","in","on|at","remplir → **fill in** (ou fill out)."],
    ["Could you speak more ___?","slowly","slow|slower more","plus lentement → **more slowly**."],
    ["How much ___ do I have to pay?","tax","taxes much|taxs","*tax* (indénombrable) → **How much tax**."]
  ],
  fix:[
    ["I want to make a bank account.","I want to open a bank account.","**open** an account."],
    ["Can you fill this form for me?","Can you help me fill in this form?|Can you fill in this form for me?","remplir → **fill in**."],
    ["I didn't receive yet my card.","I haven't received my card yet.","Present perfect + **yet** à la fin."],
    ["How many fees are there?","How much are the fees?|What are the fees?","Pour un montant → **How much**."],
    ["Can you repeat more slow?","Can you repeat more slowly?|Could you say that more slowly?","adverbe → **slowly**."]
  ],
  talk:[
    ["You're at the bank. Explain who you are and what you need.","Tu es à la banque. Explique qui tu es et ce dont tu as besoin.","Hi, I've just arrived… / I'd like to… / I need…"],
    ["Explain to a French friend how to prepare the paperwork for Australia.","Explique à un ami français comment préparer la paperasse pour l'Australie.","First you have to… / Then… / Don't forget…"]
  ],
  dialog:{scene:"Dans une agence bancaire à Brisbane.", lines:[
    ["Banker","Morning! How can I help you today?","Bonjour ! Comment puis-je vous aider ?"],
    ["me","Hi, I've just arrived and I'd like to open an account.","Bonjour, je viens d'arriver et je voudrais ouvrir un compte.","Hi, I just arrive and I want make an account.|Hi, I've just arrived and I'd like to do an account."],
    ["Banker","Sure. Can I see your passport and visa?","Bien sûr. Je peux voir votre passeport et votre visa ?"],
    ["me","Here you go. Are there any monthly fees?","Voilà. Il y a des frais mensuels ?","Here you go. Is there some fees by month?|Here you go. How many fees are there?"],
    ["Banker","No fees for the first year. Have you got a TFN?","Pas de frais la première année. Vous avez un TFN ?"],
    ["me","Not yet. I'm going to apply for it online.","Pas encore. Je vais le demander en ligne.","Not already. I'm going to apply it online.|Not yet. I will apply to it online."]
  ]},
  mission:"Imagine ton premier rendez-vous à la banque australienne et dis à voix haute les 4 phrases dont tu auras besoin."
});

ME.unit({
  id:"u19", sec:4, title:"Trouver un job", sub:"resume, interview, trial shift, availability", fiche:"job",
  words:[
    ["a resume","un CV (en Australie)"],["a cover letter","une lettre de motivation"],["a job interview","un entretien d'embauche"],["a trial shift","un service d'essai"],
    ["casual","en extra, sans contrat fixe"],["full-time / part-time","temps plein / temps partiel"],["availability","les disponibilités"],["experience","l'expérience"],
    ["the RSA","le certificat pour servir de l'alcool"],["a reference","une référence (ancien employeur)"],["to hire","embaucher"],["to apply","postuler"]
  ],
  sents:[
    ["I'm looking for a job in hospitality.","Je cherche un job dans la restauration."],
    ["Are you hiring at the moment?","Vous embauchez en ce moment ?"],
    ["Here's my resume.","Voici mon CV."],
    ["I've worked as a waiter for two summers.","J'ai travaillé comme serveur pendant deux étés."],
    ["I'm available every day, including weekends.","Je suis disponible tous les jours, y compris le week-end."],
    ["I'm a fast learner.","J'apprends vite."],
    ["I work well in a team.","Je travaille bien en équipe."],
    ["When can you start?","Quand pouvez-vous commencer ?"],
    ["I can start straight away.","Je peux commencer tout de suite."],
    ["I've got my RSA.","J'ai mon RSA.|J'ai mon certificat RSA."],
    ["Can I do a trial shift?","Je peux faire un service d'essai ?"],
    ["What's the hourly rate?","Quel est le taux horaire ?"],
    ["Is it casual or part-time?","C'est en extra ou à temps partiel ?"],
    ["My previous boss can give you a reference.","Mon ancien patron peut vous donner une référence."]
  ],
  gram:[
    ["I'm applying ___ the barista job.","for","to|at","postuler pour → **apply for**."],
    ["I've worked ___ a waiter.","as","like|how","comme (fonction) → **as**."],
    ["I'm available ___ Mondays.","on","in|at","*on* + jours."],
    ["I've ___ in a bar for two years.","worked","work|working","Expérience jusqu'à maintenant → present perfect : **worked**."],
    ["I'm good ___ talking to customers.","at","in|for","doué pour → **good at** + -ing."],
    ["Why ___ you want this job?","do","are|have","Question → **do**."],
    ["I'm interested ___ working in hospitality.","in","by|for","**interested in** + -ing."],
    ["I can start ___ away.","straight","right now|directly","tout de suite → **straight away** (ou right away)."]
  ],
  fix:[
    ["I have worked like a barista.","I have worked as a barista.|I've worked as a barista.","fonction → **as**."],
    ["I'm good in English.","I'm good at English.","**good at**."],
    ["I'm interested by this job.","I'm interested in this job.","**interested in**."],
    ["I am working here since two years.","I have worked here for two years.|I've been working here for two years.","Durée → present perfect + **for**."],
    ["Here is my CV of two pages.","Here's my two-page resume.|Here is my two-page resume.","En Australie, on dit plutôt **resume**."]
  ],
  talk:[
    ["Job interview: tell me about yourself and your experience.","Entretien : parle-moi de toi et de ton expérience.","I'm 21, I'm from… / I've worked as… / I'm good at…"],
    ["Why should we hire you? Give three reasons.","Pourquoi devrions-nous t'embaucher ? Donne trois raisons.","First, I'm… / I've also… / Finally…"]
  ],
  dialog:{scene:"Tu déposes ton CV dans un café de Melbourne.", lines:[
    ["Manager","Hi mate, what can I get you?","Salut, qu'est-ce que je vous sers ?"],
    ["me","Hi! Actually, I'm looking for a job. Are you hiring?","Bonjour ! En fait, je cherche un job. Vous embauchez ?","Hi! Currently, I search a job. Do you hire?|Hi! Actually I look for job, you hire?"],
    ["Manager","Maybe. Have you got any experience?","Peut-être. Vous avez de l'expérience ?"],
    ["me","Yes, I've worked as a waiter in France for two summers.","Oui, j'ai été serveur en France pendant deux étés.","Yes, I worked like a waiter in France since two summers.|Yes, I am waiter in France for two summers."],
    ["Manager","Great. When are you available?","Super. Vous êtes dispo quand ?"],
    ["me","Every day. I can start straight away.","Tous les jours. Je peux commencer tout de suite.","Every days. I can start straight now.|All the days. I can begin directly."],
    ["Manager","Come in for a trial shift on Saturday.","Venez faire un service d'essai samedi."]
  ]},
  mission:"Prépare à voix haute ta présentation d'entretien en 45 secondes (*I'm Mathis, I'm 21, I've worked as…*). Répète-la 3 fois aujourd'hui."
});

ME.unit({
  id:"u20", sec:4, title:"Au travail", sub:"shifts, roster, clients, au café et au bar", fiche:"travail",
  words:[
    ["a shift","un service, un créneau"],["the roster","le planning"],["a break","une pause"],["a customer","un client"],
    ["the boss / the manager","le patron / le responsable"],["a tip","un pourboire"],["to take an order","prendre une commande"],["eat in or take away?","sur place ou à emporter ?"],
    ["a flat white","café au lait australien"],["to cover a shift","remplacer quelqu'un"],["to clock in / out","pointer à l'arrivée / au départ"],["overtime","les heures sup"]
  ],
  sents:[
    ["What can I get you?","Qu'est-ce que je vous sers ?"],
    ["Is that for here or to go?","C'est sur place ou à emporter ?"],
    ["Would you like anything else?","Vous voulez autre chose ?"],
    ["That'll be twelve dollars.","Ça fera douze dollars."],
    ["Your coffee will be ready in a minute.","Votre café sera prêt dans une minute."],
    ["Sorry, we've run out of milk.","Désolé, on n'a plus de lait."],
    ["When is my next shift?","C'est quand mon prochain service ?"],
    ["Can you cover my shift on Sunday?","Tu peux me remplacer dimanche ?"],
    ["I'm on my break.","Je suis en pause."],
    ["The roster is out.","Le planning est sorti."],
    ["Sorry, I didn't catch that. Could you repeat?","Désolé, je n'ai pas compris. Vous pouvez répéter ?"],
    ["I'll be with you in a sec.","Je suis à vous dans une seconde."],
    ["Can I take your order?","Je peux prendre votre commande ?"],
    ["I worked a ten-hour shift today.","J'ai fait un service de dix heures aujourd'hui."]
  ],
  gram:[
    ["What can I ___ you?","get","give to|take","Qu'est-ce que je vous sers → What can I **get** you?"],
    ["Would you like ___ else?","anything","something other|nothing","Question → **anything** else."],
    ["We've run ___ of oat milk.","out","off|away","ne plus avoir → **run out of**."],
    ["I'll be with you ___ a minute.","in","after|on","dans une minute → **in** a minute."],
    ["Can you ___ my shift tomorrow?","cover","replace me|remplace","remplacer quelqu'un → **cover** a shift."],
    ["Sorry, I didn't ___ that.","catch","take|got","pas compris (entendu) → didn't **catch** that."],
    ["Is that ___ here or to go?","for","to|at","sur place → **for here**."],
    ["I usually ___ the late shift.","work","make|do the","faire un service → **work** a shift."]
  ],
  fix:[
    ["What do you want to drink, you?","What would you like to drink?|What can I get you to drink?","Avec un client : **What would you like…?**"],
    ["We don't have no more milk.","We've run out of milk.|We don't have any more milk.","Une seule négation."],
    ["Can you replace me on Sunday?","Can you cover my shift on Sunday?|Can you cover for me on Sunday?","On dit **cover** (my shift / for me)."],
    ["I didn't understood.","I didn't understand.|Sorry, I didn't catch that.","Après didn't → verbe nu."],
    ["It makes twelve dollars.","That'll be twelve dollars.|That's twelve dollars.","Le prix → **That'll be / That's**."]
  ],
  talk:[
    ["You're a barista. Take an order from a customer, from hello to payment.","Tu es barista. Prends la commande d'un client, du bonjour au paiement.","Hi, what can I get you? / Anything else? / That'll be…"],
    ["Describe a busy day at work: what happened, what did you do?","Décris une journée chargée au travail : ce qui s'est passé, ce que tu as fait.","It was really busy… / First… / Then a customer…"]
  ],
  dialog:{scene:"Ton premier service comme barista à Sydney. Une cliente arrive.", lines:[
    ["Customer","Hi, can I get a large flat white, please?","Bonjour, je peux avoir un grand flat white, s'il vous plaît ?"],
    ["me","Sure! Is that for here or to go?","Bien sûr ! Sur place ou à emporter ?","Sure! It's for here or for take?|Sure! You eat here or you go?"],
    ["Customer","To go, please. With oat milk.","À emporter, s'il vous plaît. Avec du lait d'avoine."],
    ["me","Sorry, we've run out of oat milk. Is almond OK?","Désolé, on n'a plus de lait d'avoine. Amande, ça vous va ?","Sorry, we don't have no oat milk. Almond is OK?|Sorry, oat milk is finish. You want almond?"],
    ["Customer","Yeah, no worries.","Ouais, pas de souci."],
    ["me","Great. Would you like anything else?","Super. Vous voulez autre chose ?","Great. You want something other?|Great. Would you like nothing else?"],
    ["Customer","No, that's all, thanks.","Non, c'est tout, merci."],
    ["me","That'll be six dollars. It'll be ready in a sec.","Ça fera six dollars. Ce sera prêt dans une seconde.","It makes six dollars. It's ready in one second.|That will make six dollars."]
  ]},
  mission:"Quand tu commandes un café ou une bière cette semaine, écoute bien les phrases du serveur et répète-les dans ta tête : ce sont les tiennes l'an prochain."
});

ME.unit({
  id:"u21", sec:4, title:"Parler comme un Aussie", sub:"arvo, brekkie, servo, no worries, heaps", fiche:"aussie",
  words:[
    ["arvo","l'après-midi"],["brekkie","le petit-déj"],["servo","la station-service"],["bottle-o","le magasin d'alcool"],
    ["thongs","les tongs"],["sunnies","les lunettes de soleil"],["mozzie","un moustique"],["Maccas","McDonald's"],
    ["heaps","plein, vachement"],["reckon","penser, croire"],["keen","partant, motivé"],["How ya going?","Ça va ?"],
    ["no worries","pas de souci, de rien"],["fair enough","c'est juste, d'accord"],["a barbie","un barbecue"],["an esky","une glacière"]
  ],
  sents:[
    ["How ya going, mate?","Ça va, mon pote ?"],
    ["No worries!","Pas de souci !|De rien !"],
    ["Wanna go to the beach this arvo?","Tu veux aller à la plage cet aprem ?"],
    ["I reckon it's gonna be hot today.","Je pense qu'il va faire chaud aujourd'hui."],
    ["Are you keen for a barbie tonight?","Tu es partant pour un barbecue ce soir ?"],
    ["I'm heaps tired.","Je suis vachement fatigué."],
    ["Grab some drinks from the bottle-o.","Prends des boissons au magasin d'alcool."],
    ["Don't forget your sunnies and sunscreen.","N'oublie pas tes lunettes de soleil et ta crème solaire."],
    ["Let's stop at the servo.","On s'arrête à la station-service."],
    ["The mozzies are crazy tonight.","Les moustiques sont dingues ce soir."],
    ["Thanks heaps!","Merci beaucoup !"],
    ["She'll be right.","Ça va aller.|Ça va s'arranger."],
    ["Fancy some brekkie?","Ça te dit un petit-déj ?"],
    ["Put the drinks in the esky.","Mets les boissons dans la glacière."]
  ],
  gram:[
    ["See you this ___!","arvo","after|aftie","cet après-midi → this **arvo**."],
    ["Thanks ___!","heaps","many|plenty","merci beaucoup → thanks **heaps**."],
    ["I ___ he's right.","reckon","recon|count","je pense → I **reckon**."],
    ["Are you ___ for a surf?","keen","kind|key","partant → **keen** for."],
    ["How ya ___?","going","doing well|go","Ça va ? → How ya **going**?"],
    ["We need petrol. Let's stop at the ___.","servo","bottle-o|esky","station-service → **servo**."],
    ["Put your ___ on, it's sunny.","sunnies","sunnys|sunglass","lunettes de soleil → **sunnies**."],
    ["Don't worry, she'll be ___.","right","good|fine done","ça va aller → she'll be **right**."]
  ],
  fix:[
    ["How are you going? — Good, and you how?","How are you going? — Good, and you?|How are you going? — Good thanks, and you?","Réponse simple : Good thanks, and you?"],
    ["Thanks a heaps!","Thanks heaps!","Pas de *a* : **Thanks heaps**."],
    ["I am keen of the barbie.","I'm keen for the barbie.|I am keen for the barbie.","**keen for** / keen to + verbe."],
    ["Let's go to the beach in the arvo of today.","Let's go to the beach this arvo.","cet après-midi → **this arvo**."],
    ["I recon it's far.","I reckon it's far.","Orthographe : **reckon**."]
  ],
  talk:[
    ["Invite a friend to a barbecue at the beach, the Aussie way.","Invite un ami à un barbecue à la plage, façon australienne.","Hey mate, are you keen…? / This arvo… / Bring…"],
    ["Tell a friend about your day using at least four Aussie words.","Raconte ta journée à un ami avec au moins quatre mots australiens.","This morning I had brekkie… / This arvo… / I reckon…"]
  ],
  dialog:{scene:"Ton coloc australien te propose un plan.", lines:[
    ["Josh","How ya going, mate?","Ça va, mon pote ?"],
    ["me","Good thanks, and you?","Bien merci, et toi ?","Good thanks, and you how?|I go well, and you go?"],
    ["Josh","Not bad. Keen for a barbie at the beach this arvo?","Pas mal. Partant pour un barbecue à la plage cet aprem ?"],
    ["me","Yeah, I'm keen! Should I bring something?","Ouais, je suis partant ! Je ramène quelque chose ?","Yeah, I'm keen of it! I should bring something?|Yeah, I'm key! Do I must bring something?"],
    ["Josh","Grab some drinks from the bottle-o and put them in the esky.","Prends des boissons au magasin d'alcool et mets-les dans la glacière."],
    ["me","No worries. Thanks heaps for the invite!","Pas de souci. Merci beaucoup pour l'invitation !","No worry. Thanks a heaps for the invite!|No problems. Thank heaps for invite."]
  ]},
  mission:"Regarde 10 minutes d'une vidéo YouTube d'Australiens (vlog, émission) avec les sous-titres anglais et note 3 mots d'argot."
});

ME.unit({
  id:"u22", sec:4, title:"Santé et urgences", sub:"le médecin, la pharmacie, le 000", fiche:"sante",
  words:[
    ["a GP","un médecin généraliste"],["a chemist","une pharmacie (en Australie)"],["a prescription","une ordonnance"],["an appointment","un rendez-vous"],
    ["a sore throat","un mal de gorge"],["a headache","un mal de tête"],["a fever","de la fièvre"],["a cough","une toux"],
    ["sunburn","un coup de soleil"],["travel insurance","l'assurance voyage"],["an emergency","une urgence"],["to hurt","faire mal"]
  ],
  sents:[
    ["I'd like to make an appointment with a GP.","Je voudrais prendre rendez-vous avec un généraliste."],
    ["I've got a sore throat and a fever.","J'ai mal à la gorge et de la fièvre."],
    ["My back hurts.","J'ai mal au dos."],
    ["I've had a headache since yesterday.","J'ai mal à la tête depuis hier."],
    ["Do I need a prescription?","Est-ce que j'ai besoin d'une ordonnance ?"],
    ["I'm allergic to penicillin.","Je suis allergique à la pénicilline."],
    ["I got really bad sunburn.","J'ai pris un très gros coup de soleil."],
    ["I have travel insurance.","J'ai une assurance voyage."],
    ["Where's the nearest chemist?","Où est la pharmacie la plus proche ?"],
    ["Call triple zero, it's an emergency!","Appelle le triple zéro, c'est une urgence !"],
    ["I don't feel well.","Je ne me sens pas bien."],
    ["How often should I take it?","Je dois le prendre tous les combien ?"],
    ["I cut my finger at work.","Je me suis coupé le doigt au travail."],
    ["I need a medical certificate for my boss.","J'ai besoin d'un certificat médical pour mon patron."]
  ],
  gram:[
    ["I've ___ a cold.","got","get|had got","**I've got** a cold = j'ai un rhume."],
    ["My head ___.","hurts","hurt me|is hurting me","J'ai mal à la tête → My head **hurts**."],
    ["I've had a cough ___ Monday.","since","for|from","depuis lundi → **since**."],
    ["I'm allergic ___ nuts.","to","at|of","**allergic to**."],
    ["I'd like to ___ an appointment.","make","take|do","prendre rendez-vous → **make** an appointment."],
    ["I don't feel ___.","well","good health|fine well","Je ne me sens pas bien → I don't feel **well**."],
    ["Where's the ___ chemist?","nearest","most near|nearer","le plus proche → the **nearest**."],
    ["I ___ my ankle playing football.","hurt","hurted|hurts","hurt → **hurt** → hurt (irrégulier)."]
  ],
  fix:[
    ["I have mal at the head.","I've got a headache.|I have a headache.","mal à la tête → **a headache**."],
    ["I want to take an appointment.","I want to make an appointment.|I'd like to make an appointment.","**make** an appointment."],
    ["I am sick since two days.","I've been sick for two days.|I have been sick for two days.","depuis deux jours → present perfect + **for**."],
    ["Where is the pharmacy more near?","Where's the nearest chemist?|Where is the nearest pharmacy?","le plus proche → **the nearest**."],
    ["My leg is hurting me a lot since yesterday.","My leg has been hurting since yesterday.|My leg has hurt since yesterday.","depuis → present perfect."]
  ],
  talk:[
    ["You're at the GP. Describe your symptoms and since when you've had them.","Tu es chez le médecin. Décris tes symptômes et depuis quand tu les as.","I've got… / Since… / It hurts when…"],
    ["Explain to a friend what to do in an emergency in Australia.","Explique à un ami quoi faire en cas d'urgence en Australie.","First, call… / Then… / Don't forget your insurance…"]
  ],
  dialog:{scene:"Au cabinet d'un généraliste à Cairns.", lines:[
    ["Doctor","Hi, take a seat. What seems to be the problem?","Bonjour, asseyez-vous. Qu'est-ce qui ne va pas ?"],
    ["me","I've got a sore throat and a fever.","J'ai mal à la gorge et de la fièvre.","I have mal of throat and fever.|I've got a throat sore and a fever."],
    ["Doctor","How long have you had it?","Depuis combien de temps ?"],
    ["me","Since Tuesday. And I've got a bad cough.","Depuis mardi. Et j'ai une grosse toux.","Since Tuesday. And I am coughing since Tuesday.|For Tuesday. And I've got a bad cough."],
    ["Doctor","Are you allergic to anything?","Vous êtes allergique à quelque chose ?"],
    ["me","No, I'm not. Do I need a medical certificate for work?","Non. J'ai besoin d'un certificat médical pour le travail ?","No, I'm not allergic of nothing. I need a medical certificate?|No. Do I need a certificate medical?"]
  ]},
  mission:"Apprends par cœur 3 phrases de survie : *I don't feel well*, *I've got a…*, *Where's the nearest chemist?* et le numéro d'urgence australien (000)."
});

ME.unit({
  id:"u29", sec:4, title:"Au téléphone", sub:"appeler, épeler, laisser un message", fiche:"telephone",
  words:[
    ["to call / to ring","appeler"],["to hang up","raccrocher"],["to hold on","patienter"],["to call back","rappeler"],
    ["a voicemail","une messagerie, un message vocal"],["to put through","passer (quelqu'un)"],["Speaking.","C'est moi. (au téléphone)"],["to spell","épeler"],
    ["the line is busy","la ligne est occupée"],["to leave a message","laisser un message"],["Who's calling?","Qui est à l'appareil ?"],["You're breaking up","Ça coupe"]
  ],
  sents:[
    ["Hi, this is Mathis calling about the job.","Bonjour, c'est Mathis, j'appelle pour le job."],
    ["Could I speak to the manager, please?","Pourrais-je parler au responsable, s'il vous plaît ?"],
    ["Hold on, I'll put you through.","Ne quittez pas, je vous le passe."],
    ["Sorry, could you spell that?","Pardon, vous pouvez épeler ?"],
    ["My name is spelt B, O, U, G, E, A, N, T.","Mon nom s'écrit B, O, U, G, E, A, N, T."],
    ["Can I leave a message?","Je peux laisser un message ?"],
    ["Could you ask him to call me back?","Pourriez-vous lui demander de me rappeler ?"],
    ["Sorry, you're breaking up.","Désolé, ça coupe."],
    ["I'll call you back in five minutes.","Je te rappelle dans cinq minutes."],
    ["Who's calling, please?","Qui est à l'appareil, s'il vous plaît ?"],
    ["Sorry, I've got the wrong number.","Désolé, je me suis trompé de numéro."],
    ["Could you speak a bit more slowly?","Pourriez-vous parler un peu plus lentement ?"],
    ["I'm calling to confirm my appointment.","J'appelle pour confirmer mon rendez-vous."],
    ["Thanks for calling, bye!","Merci d'avoir appelé, au revoir !"]
  ],
  gram:[
    ["Hi, ___ is Mathis.","this","I|it's me","Au téléphone, on se présente avec **This is**…"],
    ["Hold ___, please.","on","in|up","patienter → **hold on**."],
    ["Can you call me ___?","back","again back|return","rappeler → **call back**."],
    ["I'll put you ___ to the manager.","through","across|on","passer quelqu'un → **put through**."],
    ["Can I ___ a message?","leave","let|give","laisser un message → **leave** a message."],
    ["Could you ___ your surname?","spell","write me|say letters","épeler → **spell**."],
    ["Sorry, I ___ the wrong number.","have got","took|made","se tromper de numéro → I**'ve got** the wrong number."],
    ["She hung ___ before I could answer.","up","off|down","raccrocher → **hang up**."]
  ],
  fix:[
    ["Hello, I am Mathis on the phone.","Hello, this is Mathis.|Hi, this is Mathis.","Au téléphone : **This is** Mathis."],
    ["Can you recall me?","Can you call me back?|Could you call me back?","*recall* = se souvenir. Rappeler → **call back**."],
    ["Wait the line, please.","Hold on, please.|Hold the line, please.","**Hold on** / Hold the line."],
    ["I call for the job.","I'm calling about the job.|I am calling about the job.","Action en cours → **I'm calling about**."],
    ["Can you speak more slow?","Can you speak more slowly?|Could you speak more slowly?","adverbe → **slowly**."]
  ],
  talk:[
    ["Leave a voicemail for a café manager: who you are, why you're calling, how to reach you.","Laisse un message vocal à un gérant de café : qui tu es, pourquoi tu appelles, comment te joindre.","Hi, this is… / I'm calling about… / You can reach me on…"],
    ["Spell your full name and your email address out loud.","Épelle ton nom complet et ton adresse e-mail à voix haute.","My name is spelt… / My email is… at gmail dot com"]
  ],
  dialog:{scene:"Tu appelles un hôtel de Cairns qui recrute.", lines:[
    ["Receptionist","Good afternoon, Reef Hotel, Kylie speaking.","Bonjour, Reef Hotel, Kylie à l'appareil."],
    ["me","Hi, this is Mathis. I'm calling about the housekeeping job.","Bonjour, c'est Mathis. J'appelle pour le poste de ménage.","Hi, I am Mathis on the phone. I call for the job.|Hello, here Mathis, for the job."],
    ["Receptionist","Sure. Hold on, I'll put you through to the manager.","Bien sûr. Ne quittez pas, je vous passe la responsable."],
    ["Receptionist","Sorry, she's in a meeting. Can I take a message?","Désolée, elle est en réunion. Je peux prendre un message ?"],
    ["me","Yes, could you ask her to call me back?","Oui, pourriez-vous lui demander de me rappeler ?","Yes, could you ask her to recall me?|Yes, she can call me again back?"],
    ["Receptionist","Of course. Could you spell your surname?","Bien sûr. Vous pouvez épeler votre nom ?"],
    ["me","Sure, it's B, O, U, G, E, A, N, T.","Bien sûr, c'est B, O, U, G, E, A, N, T.","Sure, it's spelt like that: Bougeant.|Sure, I write it B O U G E A N T please."]
  ]},
  mission:"Entraîne-toi à épeler à voix haute ton nom et ton e-mail en anglais jusqu'à ce que ce soit automatique (attention : E = « i », I = « aï », G = « dji », J = « djé »)."
});
