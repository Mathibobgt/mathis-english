/* Fiches de cours (onglet Cours) */
const F = (o) => ME.fiche(o);

/* ---------- Grammaire de base ---------- */
F({id:"present-simple", cat:"Les bases", em:"🧱", title:"Le présent simple", sub:"Habitudes, faits, et le -s de he / she / it", keys:"present simple s does", blocks:LEGACY.l1.blocks});
F({id:"questions", cat:"Les bases", em:"❓", title:"Poser des questions", sub:"Do, does, be, et les mots interrogatifs", keys:"question do does where what how", blocks:LEGACY.l2.blocks});
F({id:"negation", cat:"Les bases", em:"🚫", title:"La négation", sub:"don't, doesn't, isn't, une seule négation", keys:"negative don't doesn't never any", blocks:LEGACY.l3.blocks});
F({id:"present-continu", cat:"Les bases", em:"⏳", title:"Le présent continu", sub:"I'm working : ce qui se passe maintenant", keys:"continuous ing now", blocks:LEGACY.l4.blocks});
F({id:"frequence", cat:"Les bases", em:"🔁", title:"Fréquence et « il y a »", sub:"always, usually, never · there is / there are", keys:"always usually often never there is there are", blocks:[
  {t:"h", x:"Les adverbes de fréquence"},
  {t:"table", head:["Mot","Sens","≈ %"], rows:[["always","toujours","100 %"],["usually","d'habitude","80 %"],["often","souvent","60 %"],["sometimes","parfois","40 %"],["rarely","rarement","10 %"],["never","jamais","0 %"]]},
  {t:"p", x:"**Place** : juste **avant le verbe**, mais **après be**."},
  {t:"ex", en:"I **usually** wake up at 7.", fr:"Je me réveille d'habitude à 7 h."},
  {t:"ex", en:"She **is always** late.", fr:"Elle est toujours en retard."},
  {t:"trap", bad:"I go always to the gym.", good:"I always go to the gym.", note:"Pas comme en français : l'adverbe ne se met pas après le verbe."},
  {t:"tip", label:"Combien de fois ?", x:"*once* (une fois), *twice* (deux fois), puis *three times, four times…* + *a day / a week / a month*. **How often…?** = tous les combien ?"},
  {t:"h", x:"Il y a = there is / there are"},
  {t:"ex", en:"**There is** a bakery near my flat.", fr:"Il y a une boulangerie près de chez moi."},
  {t:"ex", en:"**There are** two Spanish guys in my building.", fr:"Il y a deux Espagnols dans mon immeuble."},
  {t:"ex", en:"**Is there** a bank near here?", fr:"Il y a une banque près d'ici ?"},
  {t:"trap", bad:"It has a supermarket here.", good:"There's a supermarket here.", note:"« Il y a » ne se traduit jamais par *it has*."},
  {t:"tip", label:"Attention", x:"« Il y a deux ans » (temps) = **two years ago**, pas *there is*."}
]});

/* ---------- Le passé ---------- */
F({id:"preterit", cat:"Le passé", em:"⏪", title:"Le prétérit (passé simple)", sub:"worked, played : une action finie dans le passé", keys:"past ed preterit yesterday ago", blocks:[
  {t:"h", x:"Quand l'utiliser"},
  {t:"p", x:"Pour une action **terminée**, à un moment **passé** : *yesterday, last week, in 2024, two days ago, when I was a kid*. En français, c'est souvent le passé composé : « j'ai travaillé » = **I worked**."},
  {t:"h", x:"La forme : verbe + -ed"},
  {t:"p", x:"C'est la **même forme pour tout le monde** : I worked, she worked, they worked. Pas de -s !"},
  {t:"table", head:["Le verbe finit par…","Règle","Exemple"], rows:[["-e","+ d","live → live==d=="],["consonne + y","y → ied","study → stud==ied=="],["voyelle + y","+ ed","play → play==ed=="],["1 voyelle + 1 consonne (court)","on double","stop → sto==pp==ed"]]},
  {t:"h", x:"La prononciation du -ed"},
  {t:"sound", ipa:"/t/", label:"après p, k, f, s, sh, ch", when:"", words:["worked","stopped","watched"]},
  {t:"sound", ipa:"/d/", label:"après les autres sons", when:"", words:["played","lived","called"]},
  {t:"sound", ipa:"/ɪd/", label:"après t ou d : une syllabe en plus", when:"", words:["wanted","needed","visited"]},
  {t:"trap", bad:"I have worked yesterday.", good:"I worked yesterday.", note:"Avec un moment précis du passé, jamais *have + participe*."},
  {t:"tip", label:"ago", x:"*il y a deux jours* = **two days ago**. Le mot *ago* se place **après** la durée."}
]});
F({id:"irreguliers", cat:"Le passé", em:"🧠", title:"Les verbes irréguliers", sub:"Les 40 qu'il faut connaître par cœur", keys:"irregular went saw had got bought", blocks:[
  {t:"p", x:"Ces verbes ne prennent pas -ed. Ce sont justement les **plus utilisés** : impossible de raconter quoi que ce soit sans eux. Apprends-les par petits groupes, à voix haute."},
  {t:"table", head:["Verbe","Prétérit","Participe","Sens"], rows:[
    ["be","was / were","been","être"],["have","had","had","avoir"],["do","did","done","faire"],["go","went","gone","aller"],["get","got","got","obtenir, devenir"],
    ["make","made","made","faire, fabriquer"],["say","said","said","dire"],["tell","told","told","raconter, dire à"],["see","saw","seen","voir"],["come","came","come","venir"],
    ["take","took","taken","prendre"],["give","gave","given","donner"],["know","knew","known","savoir, connaître"],["think","thought","thought","penser"],["find","found","found","trouver"],
    ["leave","left","left","partir, laisser"],["meet","met","met","rencontrer"],["buy","bought","bought","acheter"],["bring","brought","brought","apporter"],["eat","ate","eaten","manger"],
    ["drink","drank","drunk","boire"],["sleep","slept","slept","dormir"],["feel","felt","felt","ressentir"],["keep","kept","kept","garder"],["lose","lost","lost","perdre"],
    ["pay","paid","paid","payer"],["send","sent","sent","envoyer"],["spend","spent","spent","dépenser, passer (du temps)"],["write","wrote","written","écrire"],["speak","spoke","spoken","parler"],
    ["drive","drove","driven","conduire"],["fly","flew","flown","voler, prendre l'avion"],["begin","began","begun","commencer"],["swim","swam","swum","nager"],["run","ran","run","courir"],
    ["sit","sat","sat","s'asseoir"],["stand","stood","stood","être debout"],["understand","understood","understood","comprendre"],["forget","forgot","forgotten","oublier"],["put","put","put","mettre"]]},
  {t:"tip", label:"Astuce", x:"Le **prétérit** sert pour raconter (*I went*). Le **participe** sert avec *have* (*I have gone*) et au passif (*it was made*)."}
]});
F({id:"did", cat:"Le passé", em:"🔎", title:"Questions et négation au passé", sub:"Did you…? I didn't…", keys:"did didn't past question", blocks:[
  {t:"p", x:"Même logique qu'au présent avec *do / does*, mais avec **did** pour tout le monde. Et le verbe redevient **nu** : c'est *did* qui porte le passé."},
  {t:"formula", parts:[["Did","auxiliaire",1],["you","sujet"],["go","verbe nu",1],["out?","complément"]]},
  {t:"ex", en:"**Did** you **sleep** well?", fr:"Tu as bien dormi ?"},
  {t:"ex", en:"I **didn't understand**.", fr:"Je n'ai pas compris."},
  {t:"ex", en:"Where **did** you **go**?", fr:"Où es-tu allé ?"},
  {t:"trap", bad:"Did you went?", good:"Did you go?", note:"Un seul passé par phrase : did + verbe nu."},
  {t:"trap", bad:"I didn't saw it.", good:"I didn't see it."},
  {t:"h", x:"Le cas spécial : quand who / what est le sujet"},
  {t:"ex", en:"**What happened?**", fr:"Qu'est-ce qui s'est passé ? (pas *What did happen?*)"},
  {t:"ex", en:"**Who called** you?", fr:"Qui t'a appelé ?"},
  {t:"tip", label:"Avec be", x:"*be* n'a pas besoin de did : **Were** you tired? **Was** it good? I **wasn't** there."}
]});
F({id:"passe-continu", cat:"Le passé", em:"🎞️", title:"Was / were et le passé continu", sub:"I was walking when… : décor + action", keys:"was were past continuous while when", blocks:[
  {t:"h", x:"Was ou were ?"},
  {t:"table", head:["Sujet","be au passé"], rows:[["I / he / she / it","**was**"],["you / we / they","**were**"]]},
  {t:"h", x:"Le passé continu = l'imparfait « en train de »"},
  {t:"p", x:"**was / were + verbe-ing**. Il décrit une action **en cours** à un moment du passé : le décor de l'histoire."},
  {t:"ex", en:"At 8, I **was cooking**.", fr:"À 8 h, je cuisinais."},
  {t:"h", x:"La combinaison magique pour raconter"},
  {t:"p", x:"Action longue (décor) au **passé continu** + action courte qui l'interrompt au **prétérit**."},
  {t:"ex", en:"I **was walking** home **when** it **started** to rain.", fr:"Je rentrais quand il a commencé à pleuvoir."},
  {t:"ex", en:"**While** I **was cooking**, my phone **rang**.", fr:"Pendant que je cuisinais, mon téléphone a sonné."},
  {t:"tip", label:"Pour raconter une histoire", x:"Commence par le décor : *It was a sunny day. I was sitting on the beach…* puis enchaîne les actions : *Suddenly, a guy came and asked…*"}
]});
F({id:"present-perfect", cat:"Le passé", em:"🔗", title:"Le present perfect", sub:"have + participe : le passé relié au présent", keys:"present perfect have been ever never already yet just", blocks:[
  {t:"formula", parts:[["I","sujet"],["have","have / has",1],["lived","participe passé",1],["here","complément"]]},
  {t:"h", x:"Les 3 cas où on l'utilise"},
  {t:"p", x:"**1. Depuis** (ça dure encore) : avec *for* et *since*."},
  {t:"ex", en:"I**'ve lived** here **since** September.", fr:"J'habite ici depuis septembre."},
  {t:"p", x:"**2. Expérience** (sans dire quand) : avec *ever, never*."},
  {t:"ex", en:"**Have** you **ever been** to Australia?", fr:"Es-tu déjà allé en Australie ?"},
  {t:"p", x:"**3. Résultat maintenant** : avec *just, already, yet*."},
  {t:"ex", en:"I**'ve lost** my keys.", fr:"J'ai perdu mes clés (et je ne les ai toujours pas)."},
  {t:"trap", bad:"I live here since 2 months.", good:"I've lived here for 2 months.", note:"L'erreur n°1 des Français : « depuis » → present perfect, jamais le présent."},
  {t:"trap", bad:"I have seen him yesterday.", good:"I saw him yesterday.", note:"Dès qu'il y a un moment précis passé → prétérit."},
  {t:"table", head:["Mot","Sens","Place"], rows:[["just","venir de","I've **just** eaten."],["already","déjà","I've **already** seen it."],["yet","déjà ? / pas encore","Have you finished **yet**? / I haven't finished **yet**."],["ever","déjà (expérience)","Have you **ever**…?"],["never","jamais","I've **never**…"]]},
  {t:"tip", label:"been ou gone ?", x:"*She has **been** to Spain* = elle y est allée (et revenue). *She has **gone** to Spain* = elle est partie là-bas (elle n'est pas ici)."}
]});
F({id:"for-since", cat:"Le passé", em:"⏱️", title:"For, since, ago, during", sub:"« depuis », « pendant », « il y a »", keys:"for since ago during depuis pendant", blocks:[
  {t:"table", head:["Mot","Sens","Exemple"], rows:[["**for** + durée","depuis / pendant","for two years, for 3 hours"],["**since** + point de départ","depuis","since Monday, since 2024, since I arrived"],["**ago**","il y a","two days ago (après la durée !)"],["**during** + nom","pendant","during the summer, during the meeting"]]},
  {t:"ex", en:"I've been in Győr **for** four months.", fr:"Je suis à Győr depuis quatre mois."},
  {t:"ex", en:"I've been in Győr **since** September.", fr:"Je suis à Győr depuis septembre."},
  {t:"ex", en:"I arrived four months **ago**.", fr:"Je suis arrivé il y a quatre mois."},
  {t:"ex", en:"I worked in a bar **during** the summer.", fr:"J'ai travaillé dans un bar pendant l'été."},
  {t:"trap", bad:"I'm here since two weeks.", good:"I've been here for two weeks."},
  {t:"tip", label:"Question", x:"Depuis combien de temps… ? = **How long have you…?** *How long have you been in Hungary?*"}
]});
F({id:"used-to", cat:"Le passé", em:"🕰️", title:"Used to", sub:"Ce que tu faisais avant (et plus maintenant)", keys:"used to be used to get used to habitude avant", blocks:[
  {t:"p", x:"**used to + verbe** = une habitude du passé qui n'existe plus. C'est souvent l'imparfait français."},
  {t:"ex", en:"I **used to** play football.", fr:"Avant, je jouais au foot."},
  {t:"ex", en:"I **didn't use to** like coffee.", fr:"Avant, je n'aimais pas le café."},
  {t:"ex", en:"**Did** you **use to** live in Paris?", fr:"Tu habitais à Paris avant ?"},
  {t:"h", x:"À ne pas confondre"},
  {t:"table", head:["Forme","Sens","Exemple"], rows:[["used to + verbe","faisais avant","I used to smoke."],["be used to + -ing","être habitué à","I'm used to living abroad."],["get used to + -ing","s'habituer à","I'm getting used to driving on the left."]]},
  {t:"tip", label:"Prononciation", x:"*used to* se dit « youss-tou », le d ne s'entend pas."}
]});

/* ---------- Futur et nuances ---------- */
F({id:"futur", cat:"Futur et nuances", em:"🚀", title:"Parler du futur", sub:"will, going to, présent continu, might", keys:"future will going to gonna might", blocks:[
  {t:"table", head:["Forme","Quand","Exemple"], rows:[
    ["**going to** (gonna)","un projet déjà décidé, ou on voit que ça arrive","I'm going to work in Australia. / It's going to rain."],
    ["**will** ('ll)","une décision sur le moment, une promesse, une prédiction","I'll call you. / I think it'll be fine."],
    ["**présent continu**","un rendez-vous fixé","I'm meeting Tom tonight."],
    ["**might**","peut-être, pas sûr","I might stay longer."],
    ["**présent simple**","horaires officiels","The train leaves at 6."]]},
  {t:"ex", en:"The phone's ringing. — I**'ll** get it!", fr:"Le téléphone sonne. — J'y vais !"},
  {t:"ex", en:"I**'m going to** buy a van.", fr:"Je vais acheter un van (c'est décidé)."},
  {t:"trap", bad:"I will to go.", good:"I will go.", note:"Jamais de *to* après will."},
  {t:"trap", bad:"If it will rain, we'll stay.", good:"If it rains, we'll stay.", note:"Jamais de will juste après *if* ou *when*."},
  {t:"tip", label:"À l'oral", x:"*I will* → **I'll**, *will not* → **won't**, *going to* → **gonna**. Tu les entendras partout."}
]});
F({id:"modaux", cat:"Futur et nuances", em:"🔑", title:"Les modaux", sub:"can, could, should, must, have to, may", keys:"can could should must have to may might mustn't", blocks:[
  {t:"p", x:"Règle d'or : après un modal, **verbe nu**, sans *to* et sans *-s*. *She can swim.*"},
  {t:"table", head:["Modal","Sens","Exemple"], rows:[
    ["can / can't","savoir, pouvoir","I can swim. Can I sit here?"],["could","pouvais / pourrait (poli)","Could you help me?"],
    ["should","devrait (conseil)","You should rest."],["must","doit (obligation forte, souvent perso)","I must call my mum."],
    ["have to","doit (obligation extérieure)","I have to work on Sunday."],["don't have to","pas obligé","You don't have to come."],
    ["mustn't","interdit","You mustn't smoke here."],["may / might","peut-être","It might rain."]]},
  {t:"trap", bad:"You mustn't pay, it's free.", good:"You don't have to pay, it's free.", note:"*mustn't* = interdit. *don't have to* = pas obligé."},
  {t:"trap", bad:"I can to speak English.", good:"I can speak English."},
  {t:"tip", label:"Au passé", x:"can → **could**. must / have to → **had to**. *I had to wait two hours.*"},
  {t:"tip", label:"Être poli", x:"*Can I…?* (normal) → *Could I…?* (poli) → *Would you mind if I…?* (très poli)."}
]});
F({id:"comparer", cat:"Futur et nuances", em:"⚖️", title:"Comparer", sub:"-er than, more … than, the best", keys:"comparative superlative than more most better best worse", blocks:[
  {t:"table", head:["Adjectif","Comparatif","Superlatif"], rows:[["court : cheap","cheap**er** than","the cheap**est**"],["finit par y : easy","eas**ier**","the eas**iest**"],["court en CVC : big","bi**gg**er","the bi**gg**est"],["long : expensive","**more** expensive","**the most** expensive"],["good","**better**","**the best**"],["bad","**worse**","**the worst**"],["far","**further**","**the furthest**"]]},
  {t:"ex", en:"Sydney is **bigger than** Melbourne.", fr:"Sydney est plus grande que Melbourne."},
  {t:"ex", en:"It's **the most beautiful** beach I've ever seen.", fr:"C'est la plus belle plage que j'aie jamais vue."},
  {t:"ex", en:"I'm not **as** tall **as** you.", fr:"Je ne suis pas aussi grand que toi."},
  {t:"trap", bad:"more big / more good", good:"bigger / better"},
  {t:"trap", bad:"taller that me", good:"taller than me", note:"« que » dans une comparaison = **than** (pas *that*, pas *then*)."},
  {t:"tip", label:"De plus en plus", x:"*colder and colder* (de plus en plus froid), *more and more expensive*."}
]});
F({id:"connecteurs", cat:"Futur et nuances", em:"🔗", title:"Though, although, even though, however", sub:"Relier ses idées comme un natif", keys:"though although even though however despite because so but actually", blocks:[
  {t:"h", x:"Les 4 mots qui veulent dire « mais / pourtant »"},
  {t:"table", head:["Mot","Sens","Où ?","Exemple"], rows:[
    ["**although**","bien que","début ou milieu, + phrase","Although it's expensive, I love it."],
    ["**even though**","même si (alors que)","+ phrase, plus fort","Even though I was tired, I went out."],
    ["**though**","pourtant, quand même","à l'oral, souvent en **fin** de phrase","It's expensive. I love it, though."],
    ["**however**","cependant","début de phrase + virgule","The job is hard. However, the pay is good."],
    ["**despite**","malgré","+ **nom** ou -ing","Despite the rain, we went out."]]},
  {t:"trap", bad:"Although it was cold, but we swam.", good:"Although it was cold, we swam.", note:"Jamais although + but dans la même phrase."},
  {t:"trap", bad:"Despite it was raining…", good:"Despite the rain… / Although it was raining…"},
  {t:"trap", bad:"I like it, although.", good:"I like it, though.", note:"En fin de phrase, seul *though* marche."},
  {t:"h", x:"Les autres connecteurs utiles"},
  {t:"words", items:[["because","parce que"],["so","donc"],["but","mais"],["actually","en fait (≠ actuellement = currently)"],["anyway","bref, de toute façon"],["unless","à moins que"],["as well / too","aussi (fin de phrase)"],["by the way","au fait"]]},
  {t:"tip", label:"Prononciation", x:"*though* = « zô » (th doux), *thought* = « sôt » (th dur), *through* = « srou », *tough* = « taf »."}
]});
F({id:"conditionnels", cat:"Futur et nuances", em:"🤔", title:"Les conditionnels", sub:"If I have… / If I had…, I would…", keys:"if would conditional wish", blocks:[
  {t:"table", head:["Situation","Structure","Exemple"], rows:[
    ["toujours vrai","if + présent, présent","If you heat ice, it melts."],
    ["possible (futur)","if + présent, **will**","If it rains, I'll stay home."],
    ["imaginaire","if + **passé**, **would**","If I had money, I would travel."]]},
  {t:"ex", en:"If I **were** you, I**'d** take the job.", fr:"Si j'étais toi, je prendrais le job."},
  {t:"ex", en:"What **would** you do if you **won** the lottery?", fr:"Que ferais-tu si tu gagnais au loto ?"},
  {t:"trap", bad:"If I will have time…", good:"If I have time…", note:"Jamais *will* ni *would* juste après *if*."},
  {t:"tip", label:"Super utile", x:"**I'd like** = je voudrais (poli). **I wish I could…** = j'aimerais pouvoir… **I'd rather** = je préférerais."}
]});

/* ---------- Australie ---------- */
F({id:"arriver", cat:"Australie", em:"✈️", title:"Arriver et se déplacer", sub:"aéroport, SIM, transports, directions", keys:"airport sim opal myki directions transport", blocks:[
  {t:"h", x:"À l'aéroport"},
  {t:"words", items:[["I'm here on a working holiday visa.","Je suis ici avec un visa vacances-travail."],["I'm staying at a hostel in…","Je loge dans une auberge à…"],["My luggage didn't arrive.","Mes bagages ne sont pas arrivés."],["Where can I buy a SIM card?","Où acheter une carte SIM ?"]]},
  {t:"h", x:"Les transports"},
  {t:"p", x:"Chaque ville a sa carte : **Opal** à Sydney, **Myki** à Melbourne, **Go card** à Brisbane. Souvent tu peux aussi payer directement avec ta carte bancaire sans contact. On **tap on** en montant et on **tap off** en descendant."},
  {t:"words", items:[["Does this bus go to…?","Est-ce que ce bus va à… ?"],["Where do I get off?","Où est-ce que je descends ?"],["Which platform?","Quel quai ?"],["a one-way / return ticket","un aller simple / un aller-retour"]]},
  {t:"h", x:"Demander et comprendre son chemin"},
  {t:"words", items:[["go straight (ahead)","aller tout droit"],["turn left / right","tourner à gauche / droite"],["at the lights","au feu"],["on the corner","au coin"],["it's a ten-minute walk","c'est à dix minutes à pied"],["the CBD","le centre-ville"]]},
  {t:"tip", label:"Ne panique pas", x:"Si tu ne comprends pas : *Sorry, could you say that more slowly?* ou *Can you show me on the map?*"}
]});
F({id:"logement", cat:"Australie", em:"🏠", title:"Trouver un logement", sub:"rent, bond, lease, share house", keys:"rent bond lease flatmate share house inspection", blocks:[
  {t:"p", x:"En Australie, le loyer s'annonce **par semaine** (*$280 a week* ou *$280 pw*). La plupart des backpackers vivent en **share house** (colocation). On trouve les annonces sur Flatmates, Gumtree ou des groupes Facebook."},
  {t:"words", items:[["rent","loyer"],["bond","caution (souvent 2 à 4 semaines de loyer)"],["lease","bail"],["bills included","charges comprises"],["furnished","meublé"],["inspection","visite"],["landlord","propriétaire"],["flatmate / housemate","coloc"],["to move in / out","emménager / déménager"]]},
  {t:"h", x:"Les questions à poser"},
  {t:"ex", en:"How much is the rent per week?", fr:"Combien coûte le loyer par semaine ?"},
  {t:"ex", en:"Are bills included?", fr:"Les charges sont comprises ?"},
  {t:"ex", en:"How much is the bond?", fr:"La caution est de combien ?"},
  {t:"ex", en:"How long is the lease?", fr:"Le bail dure combien de temps ?"},
  {t:"ex", en:"Can I come to the inspection?", fr:"Je peux venir visiter ?"},
  {t:"trap", bad:"The caution is 800 dollars.", good:"The bond is 800 dollars."},
  {t:"tip", label:"Prudence", x:"Ne paie jamais une caution avant d'avoir vu la chambre (en vrai ou en visio) : les arnaques aux annonces existent."}
]});
F({id:"banque", cat:"Australie", em:"🏦", title:"Banque, TFN et paperasse", sub:"compte, Tax File Number, super, fiche de paie", keys:"bank tfn tax super payslip", blocks:[
  {t:"p", x:"Les 3 choses à faire en arrivant : **ouvrir un compte**, **demander ton TFN** (Tax File Number, sur le site officiel des impôts australiens, l'ATO) et **avoir un numéro de téléphone**."},
  {t:"words", items:[["a bank account","un compte bancaire"],["fees","frais"],["a TFN","numéro fiscal"],["tax","impôts"],["a tax return","déclaration d'impôts"],["super (superannuation)","épargne retraite que l'employeur verse en plus de ton salaire"],["a payslip","fiche de paie"],["ID / proof of address","pièce d'identité / justificatif de domicile"]]},
  {t:"ex", en:"I'd like to open a bank account.", fr:"Je voudrais ouvrir un compte."},
  {t:"ex", en:"Are there any monthly fees?", fr:"Il y a des frais mensuels ?"},
  {t:"ex", en:"I haven't received my payslip.", fr:"Je n'ai pas reçu ma fiche de paie."},
  {t:"tip", label:"À savoir", x:"Sans TFN, ton employeur prélève beaucoup plus d'impôts sur ton salaire. Et en partant, tu peux réclamer ta *super* : renseigne-toi sur le site de l'ATO."}
]});
F({id:"job", cat:"Australie", em:"💼", title:"Trouver un job", sub:"resume, interview, trial shift", keys:"job resume interview trial shift rsa hiring apply", blocks:[
  {t:"words", items:[["a resume","un CV"],["a cover letter","une lettre de motivation"],["casual / part-time / full-time","en extra / temps partiel / temps plein"],["a trial shift","un service d'essai"],["availability","disponibilités"],["the RSA","certificat obligatoire pour servir de l'alcool"],["a reference","une référence"],["to hire / to apply for","embaucher / postuler à"]]},
  {t:"h", x:"Ta présentation en 4 phrases"},
  {t:"ex", en:"Hi, I'm Mathis, I'm from France and I'm here on a working holiday visa.", fr:"Bonjour, je suis Mathis, je viens de France et je suis ici en PVT."},
  {t:"ex", en:"I've worked as a waiter for two summers.", fr:"J'ai été serveur pendant deux étés."},
  {t:"ex", en:"I'm a fast learner and I work well in a team.", fr:"J'apprends vite et je travaille bien en équipe."},
  {t:"ex", en:"I'm available every day and I can start straight away.", fr:"Je suis dispo tous les jours et je peux commencer tout de suite."},
  {t:"h", x:"Questions classiques d'entretien"},
  {t:"words", items:[["Tell me about yourself.","Parlez-moi de vous."],["Why do you want this job?","Pourquoi voulez-vous ce poste ?"],["What are your strengths?","Quelles sont vos qualités ?"],["How long are you staying?","Vous restez combien de temps ?"],["When can you start?","Quand pouvez-vous commencer ?"]]},
  {t:"trap", bad:"I worked like a barista.", good:"I worked as a barista."},
  {t:"tip", label:"Astuce", x:"Dans les cafés et bars, on dépose souvent son CV **en main propre**, le matin quand c'est calme, avec le sourire. Demande : *Are you hiring at the moment?*"}
]});
F({id:"travail", cat:"Australie", em:"☕", title:"Au travail (café, bar, resto)", sub:"prendre une commande, shifts, roster", keys:"work shift roster customer order coffee barista", blocks:[
  {t:"h", x:"Avec les clients"},
  {t:"words", items:[["What can I get you?","Qu'est-ce que je vous sers ?"],["For here or to go? / Eat in or take away?","Sur place ou à emporter ?"],["Anything else?","Autre chose ?"],["That'll be $12.","Ça fera 12 $."],["I'll be with you in a sec.","Je suis à vous dans une seconde."],["Sorry, we've run out of…","Désolé, on n'a plus de…"],["Enjoy!","Bonne dégustation !"]]},
  {t:"h", x:"Les cafés australiens"},
  {t:"words", items:[["flat white","café au lait, mousse fine"],["long black","café allongé"],["short black","expresso"],["cappuccino / latte","comme chez nous"],["skim / full cream / oat milk","lait écrémé / entier / d'avoine"]]},
  {t:"h", x:"Avec l'équipe"},
  {t:"words", items:[["shift","service"],["roster","planning"],["break","pause"],["Can you cover my shift?","Tu peux me remplacer ?"],["I'm on a break.","Je suis en pause."],["penalty rates","majoration (soirs, week-ends, fériés)"]]},
  {t:"tip", label:"Survie", x:"Si tu ne comprends pas un client : *Sorry, I didn't catch that. Could you say it again?* C'est normal et poli."}
]});
F({id:"aussie", cat:"Australie", em:"🦘", title:"L'argot australien", sub:"Le slang qu'on entend tous les jours", keys:"slang aussie arvo brekkie mate heaps reckon keen no worries", blocks:[
  {t:"p", x:"Les Australiens **raccourcissent tout** et ajoutent **-ie** ou **-o** : *breakfast → brekkie*, *afternoon → arvo*, *service station → servo*. Pas besoin de tout utiliser, mais il faut **comprendre**."},
  {t:"words", items:[
    ["G'day / How ya going?","Salut / Ça va ?"],["mate","pote (tout le monde)"],["no worries","pas de souci, de rien"],["arvo","après-midi"],["brekkie","petit-déj"],["heaps","plein, beaucoup, vachement"],["reckon","penser"],["keen","partant"],
    ["servo","station-service"],["bottle-o","magasin d'alcool"],["Maccas","McDonald's"],["thongs","tongs (!)"],["sunnies","lunettes de soleil"],["mozzie","moustique"],["barbie","barbecue"],["esky","glacière"],
    ["ute","pick-up"],["Straya","Australie"],["She'll be right.","Ça va aller."],["Good on ya!","Bravo !"],["fair dinkum","vrai, authentique"],["a bit of a…","un peu…"]]},
  {t:"tip", label:"Accent", x:"Le *a* de *mate* sonne presque comme « maïte ». *Today* ressemble à « to-daï ». Et les phrases montent souvent à la fin, même quand ce ne sont pas des questions."},
  {t:"tip", label:"Attention", x:"*thongs* = des tongs en Australie… mais un string aux USA. 😅"}
]});
F({id:"sante", cat:"Australie", em:"🩺", title:"Santé et urgences", sub:"médecin, pharmacie, numéro d'urgence", keys:"doctor gp chemist pharmacy emergency 000 sick", blocks:[
  {t:"tip", label:"Urgence", x:"Le numéro d'urgence en Australie est le **000** (*triple zero*) : police, pompiers, ambulance."},
  {t:"words", items:[["a GP","médecin généraliste"],["a chemist / pharmacy","pharmacie"],["a prescription","ordonnance"],["an appointment","rendez-vous"],["travel insurance","assurance voyage"],["a medical certificate","certificat médical (pour ton employeur)"]]},
  {t:"h", x:"Décrire ce qui ne va pas"},
  {t:"words", items:[["I don't feel well.","Je ne me sens pas bien."],["I've got a headache / a sore throat / a fever / a cough.","J'ai mal à la tête / à la gorge / de la fièvre / une toux."],["My back hurts.","J'ai mal au dos."],["I'm allergic to…","Je suis allergique à…"],["I've had it since Monday.","Je l'ai depuis lundi."],["I got sunburnt.","J'ai pris un coup de soleil."]]},
  {t:"trap", bad:"I have mal at the head.", good:"I've got a headache."},
  {t:"tip", label:"Le soleil", x:"Le soleil australien brûle vite, même quand il fait gris : *slip, slop, slap* (t-shirt, crème, chapeau), c'est le slogan national."}
]});

/* ---------- Oral naturel ---------- */
F({id:"formes-orales", cat:"Oral naturel", em:"🎬", title:"Gonna, wanna, gotta…", sub:"L'anglais parlé des films et séries", keys:"gonna wanna gotta dunno kinda lemme gimme films séries", blocks:LEGACY.c1.blocks});
F({id:"mots-pieges", cat:"Pièges et confusions", em:"🪤", title:"Though, thought, through…", sub:"Les mots qui se ressemblent (et lend / borrow…)", keys:"though thought through tough thorough lend borrow bored boring quiet quite rise raise", blocks:LEGACY.c2.blocks});
F({id:"phrasal", cat:"Oral naturel", em:"🧩", title:"Les phrasal verbs du quotidien", sub:"get up, find out, pick up, sort out…", keys:"phrasal verbs get up find out give up pick up look after", blocks:[
  {t:"p", x:"Un **phrasal verb** = verbe + petit mot (*up, out, off, on…*) qui change le sens. Les natifs en utilisent tout le temps à l'oral, à la place des mots « savants »."},
  {t:"table", head:["Phrasal verb","Sens","Exemple"], rows:[
    ["get up","se lever","I get up at 7."],["wake up","se réveiller","I woke up late."],["find out","découvrir, apprendre","I found out he was lying."],["give up","abandonner, arrêter","Don't give up!"],
    ["pick up","aller chercher, ramasser","Can you pick me up?"],["look for","chercher","I'm looking for a job."],["look after","s'occuper de","She looks after kids."],["run out of","ne plus avoir de","We ran out of milk."],
    ["turn on / off","allumer / éteindre","Turn off the lights."],["figure out","comprendre, trouver","I can't figure it out."],["sort out","régler","I'll sort it out."],["hang out","traîner","We hung out at the beach."],
    ["catch up","prendre des nouvelles","Let's catch up soon!"],["set up","installer","I set up my account."],["show up / turn up","se pointer","He showed up late."],["come back","revenir","I'll come back later."]]},
  {t:"tip", label:"Avec un pronom", x:"Le pronom se met **au milieu** : *pick **me** up*, *turn **it** off*, *sort **it** out*. Jamais *pick up me*."}
]});
F({id:"reagir", cat:"Oral naturel", em:"😮", title:"Réagir et faire du small talk", sub:"Really? No way! Fair enough. isn't it?", keys:"small talk react really no way fair enough me too me neither question tags", blocks:[
  {t:"p", x:"Ce qui rend une conversation fluide, ce n'est pas la grammaire parfaite : c'est **réagir** à ce que dit l'autre et **relancer** avec une question."},
  {t:"words", items:[["Really?","Ah bon ?"],["No way!","Pas possible !"],["That's amazing!","C'est génial !"],["Fair enough.","C'est juste, d'accord."],["That makes sense.","C'est logique."],["That sucks.","C'est nul / pas de chance."],["Good on you!","Bravo !"],["Lucky you!","Quelle chance !"],["Me too. / Me neither.","Moi aussi. / Moi non plus."],["Same here.","Pareil."],["Sounds good!","Ça marche !"],["What do you mean?","Qu'est-ce que tu veux dire ?"]]},
  {t:"h", x:"Les question tags (…, non ?)"},
  {t:"p", x:"On reprend l'auxiliaire à l'envers : positif → tag négatif."},
  {t:"ex", en:"It's cold, **isn't it**?", fr:"Il fait froid, hein ?"},
  {t:"ex", en:"You live here, **don't you**?", fr:"Tu habites ici, non ?"},
  {t:"ex", en:"She can't come, **can she**?", fr:"Elle ne peut pas venir, si ?"},
  {t:"h", x:"Les sujets de small talk"},
  {t:"p", x:"La météo, le week-end, le sport, le travail, les projets. Questions faciles : *How was your weekend? Anything fun planned? Are you from around here? How long have you been here?*"},
  {t:"trap", bad:"I don't like it. — Me too.", good:"I don't like it. — Me neither."}
]});
F({id:"avis", cat:"Oral naturel", em:"💬", title:"Donner son avis avec fluidité", sub:"I think, to be honest, I mean, the thing is…", keys:"opinion agree think honest i mean fillers like you know", blocks:[
  {t:"h", x:"Donner son avis"},
  {t:"words", items:[["I think… / I reckon…","Je pense que…"],["In my opinion…","À mon avis…"],["To be honest…","Pour être honnête…"],["Personally…","Personnellement…"],["It depends on…","Ça dépend de…"]]},
  {t:"h", x:"Être d'accord ou pas"},
  {t:"words", items:[["I totally agree.","Je suis tout à fait d'accord."],["I see your point, but…","Je comprends, mais…"],["I'm not so sure.","Je n'en suis pas si sûr."],["I don't think so.","Je ne crois pas."]]},
  {t:"trap", bad:"I am agree.", good:"I agree."},
  {t:"trap", bad:"It depends of…", good:"It depends on…"},
  {t:"h", x:"Gagner du temps (au lieu de « euh… »)"},
  {t:"p", x:"Les natifs utilisent des petits mots pour réfléchir sans silence. Ça te rend **beaucoup plus fluide** :"},
  {t:"words", items:[["Well…","Eh bien…"],["Let me think…","Laisse-moi réfléchir…"],["I mean…","Je veux dire…"],["You know…","Tu vois…"],["The thing is…","Le truc, c'est que…"],["Basically…","En gros…"],["How can I say…","Comment dire…"],["kind of / sort of","un peu, genre"]]},
  {t:"tip", label:"Quand tu ne trouves pas un mot", x:"Décris-le au lieu de bloquer : *It's a thing you use to… / It's like a… / It's the opposite of…* C'est la compétence n°1 pour être fluide."}
]});

/* ---------- Pièges et confusions ---------- */
F({id:"faux-amis", cat:"Pièges et confusions", em:"🎭", title:"Les faux amis", sub:"actually, eventually, library, sensible…", keys:"faux amis false friends actually eventually library sensible", blocks:[
  {t:"table", head:["Mot anglais","Veut dire","Et pas…","« … » se dit"], rows:[
    ["actually","en fait","actuellement","currently, at the moment"],["eventually","finalement","éventuellement","possibly, maybe"],["library","bibliothèque","librairie","bookshop"],["sensible","raisonnable","sensible","sensitive"],
    ["to attend","assister à","attendre","to wait (for)"],["a résumé (resume)","un CV","un résumé","a summary"],["chips (AU/UK)","frites / chips","—","—"],["to pretend","faire semblant","prétendre","to claim"],
    ["a coin","une pièce","un coin","a corner"],["deception","tromperie","déception","disappointment"],["to propose","demander en mariage","proposer","to suggest, to offer"],["a journey","un trajet, un voyage","une journée","a day"],
    ["to rest","se reposer","rester","to stay"],["a location","un emplacement","une location","a rental"],["formation","une formation (géologique)","une formation (cours)","training"],["preservative","conservateur","préservatif","condom"]]},
  {t:"tip", label:"Le plus fréquent", x:"*Actually, I live in Győr* = **En fait**, j'habite à Győr. Pour dire « actuellement » : *At the moment / Currently, I live in Győr.*"}
]});
F({id:"make-do", cat:"Les mots clés", em:"🛠️", title:"Make ou do ?", sub:"Les deux veulent dire « faire »", keys:"make do faire", blocks:[
  {t:"p", x:"**do** = une activité, une tâche (on fait quelque chose). **make** = on crée, on produit quelque chose."},
  {t:"table", head:["do","make"], rows:[["do homework","make a mistake"],["do the dishes","make a decision"],["do sport / exercise","make money"],["do the shopping","make friends"],["do business","make a plan"],["do your best","make a phone call"],["do a job","make dinner / a coffee"],["do me a favour","make noise"]]},
  {t:"trap", bad:"I did a mistake.", good:"I made a mistake."},
  {t:"trap", bad:"I make sport.", good:"I do sport. / I play sport."},
  {t:"tip", label:"Astuce", x:"Quand tu hésites et que c'est une activité vague (*What are you doing?*), c'est **do**."}
]});
F({id:"say-tell", cat:"Pièges et confusions", em:"🗣️", title:"Say, tell, speak, talk", sub:"Quatre façons de « dire / parler »", keys:"say tell speak talk dire parler", blocks:[
  {t:"table", head:["Verbe","Usage","Exemple"], rows:[["**say**","dire quelque chose (sans personne derrière)","She said hello. He said (that) he was tired."],["**tell**","dire **à quelqu'un**, raconter","She told **me** the truth. Tell me a story."],["**speak**","parler une langue, parler (plus formel)","I speak French. Can I speak to the manager?"],["**talk**","discuter, bavarder","We talked for hours. Let's talk about it."]]},
  {t:"trap", bad:"He said me…", good:"He told me… / He said to me…"},
  {t:"trap", bad:"I talk English.", good:"I speak English."},
  {t:"tip", label:"Expressions fixes", x:"*tell the truth, tell a lie, tell a joke, say sorry, say thank you, say yes / no*."}
]});
F({id:"some-any", cat:"Pièges et confusions", em:"🧮", title:"Some, any, much, many, a lot of", sub:"Les quantités", keys:"some any much many a lot of few little quantité", blocks:[
  {t:"table", head:["Mot","Avec","Exemple"], rows:[["some","phrase affirmative, offres","I've got some friends here. Do you want some coffee?"],["any","questions et négations","Have you got any money? I don't have any time."],["many","dénombrable (questions, négations)","How many people? Not many."],["much","indénombrable (questions, négations)","How much money? Not much time."],["a lot of / lots of","tout, surtout à l'affirmatif","I have a lot of work."],["a few / a little","quelques / un peu","a few friends / a little sugar"]]},
  {t:"tip", label:"Indénombrables piégeux", x:"*money, information, advice, news, luggage, furniture, work, homework* : jamais de -s ni de *a*. *Some advice*, *a piece of advice*."},
  {t:"trap", bad:"How many money?", good:"How much money?"},
  {t:"trap", bad:"I have many works.", good:"I have a lot of work."}
]});
F({id:"in-on-at", cat:"Pièges et confusions", em:"📍", title:"In, on, at", sub:"Les prépositions de temps et de lieu", keys:"in on at prepositions temps lieu", blocks:[
  {t:"h", x:"Le temps"},
  {t:"table", head:["Préposition","Avec","Exemples"], rows:[["**at**","une heure, un moment précis","at 7, at night, at the weekend (UK)"],["**on**","un jour, une date","on Monday, on 3 May, on my birthday"],["**in**","mois, année, saison, partie de journée","in May, in 2027, in summer, in the morning"]]},
  {t:"h", x:"Le lieu"},
  {t:"table", head:["Préposition","Avec","Exemples"], rows:[["**at**","un point, un lieu d'activité","at home, at work, at the station, at uni"],["**in**","à l'intérieur, ville, pays","in the kitchen, in Győr, in Australia"],["**on**","sur une surface, une ligne","on the table, on the bus, on the beach (ou at)"]]},
  {t:"tip", label:"Sans préposition", x:"*next week, last year, this morning, tomorrow, yesterday, every day* : pas de in / on / at."},
  {t:"trap", bad:"in Monday", good:"on Monday"},
  {t:"trap", bad:"I arrived to Sydney.", good:"I arrived in Sydney. (at the airport)"}
]});
F({id:"ed-ing", cat:"Pièges et confusions", em:"😴", title:"Bored ou boring ?", sub:"Les adjectifs en -ed et -ing", keys:"bored boring interested interesting tired tiring ed ing", blocks:[
  {t:"p", x:"**-ed** = ce que **tu ressens**. **-ing** = ce qui **provoque** le sentiment."},
  {t:"table", head:["-ed (je ressens)","-ing (ça provoque)"], rows:[["I'm bored. (je m'ennuie)","The film is boring. (ennuyeux)"],["I'm interested.","It's interesting."],["I'm tired.","Work is tiring."],["I'm excited.","It's exciting."],["I'm confused.","It's confusing."],["I'm surprised.","It's surprising."],["I'm embarrassed.","It's embarrassing."]]},
  {t:"trap", bad:"I'm boring.", good:"I'm bored.", note:"*I'm boring* = je suis ennuyeux… pas ce que tu veux dire !"},
  {t:"tip", label:"Faux ami", x:"*embarrassed* = gêné, mal à l'aise. Pas « embarrassé » au sens d'encombré."}
]});
F({id:"still-yet-already", cat:"Pièges et confusions", em:"⏰", title:"Still, yet, already, anymore", sub:"encore, déjà, plus", keys:"still yet already anymore encore déjà", blocks:[
  {t:"table", head:["Mot","Sens","Exemple"], rows:[["**still**","encore, toujours (ça continue)","I'm still hungry. It's still raining."],["**yet**","déjà ? / pas encore","Have you eaten yet? I haven't eaten yet."],["**already**","déjà (plus tôt que prévu)","I've already eaten."],["**not … anymore**","ne… plus","I don't smoke anymore."],["**again**","encore (une fois de plus)","Can you say it again?"]]},
  {t:"trap", bad:"I don't smoke still.", good:"I don't smoke anymore."},
  {t:"trap", bad:"Can you repeat still?", good:"Can you say that again?"}
]});


/* ---------- Ajouts ---------- */
F({id:"nombres", cat:"Les bases", em:"🔢", title:"Nombres, prix, heures, dates", sub:"thirteen ou thirty, $12.50, the 3rd of May", keys:"numbers nombres prix heure date time price", blocks:[
  {t:"h", x:"Le piège n°1 : -teen ou -ty"},
  {t:"p", x:"*thir**TEEN*** (13) : l'accent est sur la fin, le « ii » est long. ***THIR**ty* (30) : l'accent est au début, la fin est courte et le t sonne presque comme un d en Australie."},
  {t:"words", items:[["thirteen / thirty","13 / 30"],["fourteen / forty","14 / 40 (attention : *forty* sans u)"],["fifteen / fifty","15 / 50"],["eighteen / eighty","18 / 80"]]},
  {t:"tip", label:"Astuce", x:"En cas de doute, demande : *Sorry, one-three or three-zero?*"},
  {t:"h", x:"Les prix"},
  {t:"ex", en:"$12.50 = twelve fifty / twelve dollars fifty", fr:"12,50 $"},
  {t:"ex", en:"$280 = two hundred and eighty dollars", fr:"280 $ (*hundred* sans s)"},
  {t:"ex", en:"$1,500 = one thousand five hundred / fifteen hundred", fr:"1 500 $ (virgule pour les milliers, point pour les décimales)"},
  {t:"p", x:"À l'oral en Australie : **bucks** = dollars. *Thirty bucks.*"},
  {t:"h", x:"L'heure"},
  {t:"table", head:["Heure","Façon simple","Façon classique"], rows:[["7:15","seven fifteen","quarter past seven"],["7:30","seven thirty","half past seven"],["7:45","seven forty-five","quarter to eight"],["7:10","seven ten","ten past seven"]]},
  {t:"h", x:"Les dates"},
  {t:"p", x:"On dit les nombres **ordinaux** : *the first, the second, the third, the fourth… the twenty-first*. Et **on** + date : *on the 3rd of May*. Les années : *2005 = two thousand and five*, *2027 = twenty twenty-seven*."},
  {t:"h", x:"Les numéros de téléphone"},
  {t:"p", x:"Chiffre par chiffre. 0 se dit **oh** (ou zero). Deux chiffres identiques : **double** (*double four*). En Australie, les mobiles commencent par **04**."}
]});
F({id:"telephone", cat:"Australie", em:"📞", title:"Au téléphone", sub:"Se présenter, épeler, laisser un message", keys:"phone telephone call spell alphabet voicemail", blocks:[
  {t:"words", items:[["Hi, this is Mathis.","Bonjour, c'est Mathis."],["I'm calling about…","J'appelle au sujet de…"],["Could I speak to…?","Pourrais-je parler à… ?"],["Hold on, please.","Ne quittez pas."],["I'll put you through.","Je vous le / la passe."],["Can I leave a message?","Je peux laisser un message ?"],["Could you call me back?","Vous pourriez me rappeler ?"],["Sorry, you're breaking up.","Désolé, ça coupe."],["Speaking.","C'est moi (quand on demande quelqu'un)."]]},
  {t:"trap", bad:"Can you recall me?", good:"Can you call me back?", note:"*recall* = se souvenir."},
  {t:"trap", bad:"I am Mathis.", good:"This is Mathis.", note:"Au téléphone on dit *This is…*"},
  {t:"h", x:"L'alphabet : les lettres pièges"},
  {t:"table", head:["Lettre","Se dit","Piège"], rows:[["A","« éi »","pas « a »"],["E","« ii »","pas « eu »"],["I","« aï »","pas « i »"],["G","« dji »","on confond avec J"],["J","« djéi »","on confond avec G"],["R","« ar »",""],["W","« double you »",""],["Y","« ouaï »",""],["Z","« zèd » (AU/UK)","« zi » aux USA"]]},
  {t:"tip", label:"Les e-mails", x:"@ = **at**, . = **dot**, _ = **underscore**, - = **dash** ou **hyphen**. *mathis dot b at gmail dot com*."}
]});
F({id:"reunions-emails", cat:"Anglais pro", em:"📧", title:"Réunions et e-mails", sub:"Les phrases toutes faites du travail", keys:"email meeting réunion attached regards deadline", blocks:[
  {t:"h", x:"Structure d'un e-mail"},
  {t:"table", head:["Partie","Formel","Plus détendu"], rows:[["Début","Dear Ms Smith,","Hi Anna,"],["But","I'm writing to ask about…","Just a quick question about…"],["Pièce jointe","Please find attached…","I've attached…"],["Demande","Could you please…?","Can you…?"],["Fin","I look forward to hearing from you.","Thanks! / Talk soon."],["Signature","Kind regards, / Best regards,","Cheers, (Australie)"]]},
  {t:"trap", bad:"I look forward to hear from you.", good:"I look forward to hearing from you."},
  {t:"trap", bad:"Please find in attachment…", good:"Please find attached…"},
  {t:"h", x:"En réunion"},
  {t:"words", items:[["Let's get started.","Commençons."],["Let's move on to…","Passons à…"],["I'd like to add something.","J'aimerais ajouter quelque chose."],["Sorry to interrupt, but…","Désolé de vous interrompre, mais…"],["Could you clarify that?","Pourriez-vous préciser ?"],["Let's wrap up.","Terminons."],["I'll follow up on that.","Je m'en occupe / je fais le suivi."]]},
  {t:"tip", label:"Faux ami", x:"*eventually* = finalement. *Actually* = en fait. Et l'ordre du jour = **agenda** (pas *ordre of the day*)."}
]});
F({id:"chiffres", cat:"Anglais pro", em:"📈", title:"Présenter des chiffres", sub:"Décrire une tendance, un graphique", keys:"trend rise fall increase decrease peak chart figures revenue profit", blocks:[
  {t:"table", head:["Mouvement","Verbe","Nom"], rows:[["↗ hausse","increase, rise, go up, grow","an increase, a rise, growth"],["↘ baisse","decrease, fall, drop, go down","a decrease, a fall, a drop"],["→ stable","remain stable, level off","stability"],["⛰ pic","peak, reach a peak","a peak"],["📉 creux","hit a low","a trough (le creux)"]]},
  {t:"h", x:"Préciser la vitesse"},
  {t:"words", items:[["sharply / dramatically","fortement"],["significantly","nettement"],["steadily","régulièrement"],["slightly","légèrement"],["gradually","progressivement"]]},
  {t:"h", x:"Les petits mots qui comptent"},
  {t:"ex", en:"Sales rose **by** 10%.", fr:"Les ventes ont augmenté **de** 10 %. (la variation)"},
  {t:"ex", en:"Sales rose **to** 2 million.", fr:"Les ventes ont atteint 2 millions. (le niveau final)"},
  {t:"ex", en:"Prices went up **from** $10 **to** $12.", fr:"Les prix sont passés de 10 à 12 $."},
  {t:"trap", bad:"The benefit increased.", good:"The profit increased.", note:"*benefit* = avantage. Bénéfice = **profit**."},
  {t:"trap", bad:"The company rose its prices.", good:"The company raised its prices.", note:"*raise* = augmenter quelque chose. *rise* = monter tout seul."},
  {t:"words", items:[["revenue / turnover","chiffre d'affaires"],["profit / loss","bénéfice / perte"],["margin","marge"],["forecast","prévision"],["share price","cours de l'action"],["quarter (Q1)","trimestre"]]}
]});
F({id:"pitch", cat:"Anglais pro", em:"🤝", title:"Se présenter pro", sub:"Pitch de 45 secondes, stage, networking", keys:"pitch internship stage networking linkedin interview strengths", blocks:[
  {t:"h", x:"Ton pitch en 5 phrases"},
  {t:"ex", en:"Hi, I'm Mathis, a 21-year-old business student from France.", fr:"Bonjour, je suis Mathis, étudiant en commerce, 21 ans, français."},
  {t:"ex", en:"I'm currently doing an exchange year in Hungary.", fr:"Je fais actuellement une année d'échange en Hongrie."},
  {t:"ex", en:"I'm majoring in finance and accounting, and I'm really keen on financial markets.", fr:"Je me spécialise en finance et compta, et je suis passionné par les marchés."},
  {t:"ex", en:"I'm looking for a twelve-week internship starting in June.", fr:"Je cherche un stage de douze semaines à partir de juin."},
  {t:"ex", en:"I'd love to learn more about what your company does.", fr:"J'aimerais beaucoup en savoir plus sur votre entreprise."},
  {t:"trap", bad:"I have 21 years.", good:"I'm 21."},
  {t:"trap", bad:"I'm student in business.", good:"I'm a business student."},
  {t:"trap", bad:"I make an internship.", good:"I'm doing an internship."},
  {t:"h", x:"Qualités et défauts"},
  {t:"words", items:[["I'm a fast learner.","J'apprends vite."],["I'm reliable.","Je suis fiable."],["I work well under pressure.","Je travaille bien sous pression."],["I'm good with numbers.","Je suis à l'aise avec les chiffres."],["I can be a bit impatient, but I'm working on it.","Je peux être un peu impatient, mais je travaille dessus."]]}
]});
F({id:"have-has", cat:"Les bases", em:"🔑", title:"Have, has, had", sub:"Avoir : quand dire has, et le passé", keys:"have has had got avoir", unit:"u1", blocks:[
  {t:"p", x:"*have* = **avoir**. Au présent, il a deux formes : **have** et **has**. C'est la même règle que le -s du présent simple : **has** avec he, she, it (et tout ce qui les remplace)."},
  {t:"table", head:["Sujet","Présent","Passé"], rows:[["I / you / we / they","**have**","**had**"],["he / she / it","**has**","**had**"]]},
  {t:"ex", en:"I **have** a dog.", fr:"J'ai un chien."},
  {t:"ex", en:"She **has** a dog.", fr:"Elle a un chien."},
  {t:"ex", en:"My brother **has** two kids.", fr:"Mon frère a deux enfants. (my brother = he)"},
  {t:"ex", en:"We **had** a dog when I was a kid.", fr:"On avait un chien quand j'étais petit."},
  {t:"h", x:"Le piège : la question et la négation"},
  {t:"p", x:"Avec *does* ou *doesn't*, **has redevient have** (c'est *does* qui prend le -s)."},
  {t:"trap", bad:"Does she has a dog?", good:"Does she have a dog?"},
  {t:"trap", bad:"He doesn't has a car.", good:"He doesn't have a car."},
  {t:"trap", bad:"She have a cat.", good:"She has a cat."},
  {t:"h", x:"Have got (très courant à l'oral en Australie et en Angleterre)"},
  {t:"ex", en:"I**'ve got** a dog. / She**'s got** a dog.", fr:"J'ai un chien. / Elle a un chien. (même sens que have / has)"},
  {t:"h", x:"Have dans d'autres expressions"},
  {t:"words", items:[["have breakfast / lunch / dinner","prendre le petit-déj / déjeuner / dîner"],["have a shower","prendre une douche"],["have a good time","passer un bon moment"],["have to + verbe","devoir (I have to work)"],["have + participe","le present perfect (I have lived here since…)"]]},
  {t:"tip", label:"À retenir", x:"Présent : **I have / she has**. Passé : **had** pour tout le monde. Après *does / doesn't / did* : toujours **have**."}
]});
F({id:"articles", cat:"Les bases", em:"🅰️", title:"A, an, the", sub:"Les articles : quand les mettre, quand les enlever", keys:"article a an the", blocks:[
  {t:"table", head:["Article","Quand","Exemple"], rows:[["**a**","un, une, devant un son consonne","a car, a university (« you »)"],["**an**","devant un son voyelle","an apple, an hour (h muet)"],["**the**","une chose précise, déjà connue","the beach near my flat"],["**—** (rien)","une idée générale, un pluriel général","Life is short. I love dogs."]]},
  {t:"h", x:"Les différences avec le français"},
  {t:"trap", bad:"She is nurse.", good:"She is a nurse.", note:"Métier → toujours **a / an**."},
  {t:"trap", bad:"I love the coffee.", good:"I love coffee.", note:"En général → pas d'article (en français on dit « le café »)."},
  {t:"trap", bad:"I live in the France.", good:"I live in France.", note:"Pas d'article devant les pays (sauf *the USA, the UK*)."},
  {t:"trap", bad:"I play the football.", good:"I play football.", note:"Sports sans article ; instruments avec **the** : *I play the guitar*."},
  {t:"tip", label:"Quantités", x:"Pour *some, any, much, many, a lot of*, va voir la fiche « Some, any, much, many »."}
]});
F({id:"relatifs", cat:"Futur et nuances", em:"🔗", title:"Who, which, that, where, whose", sub:"Les pronoms relatifs", keys:"who which that where whose relative relatifs qui que dont où", blocks:[
  {t:"table", head:["Mot","Pour","Exemple"], rows:[["**who**","une personne","the guy **who** lives next door"],["**which**","une chose","the flat **which** I rent"],["**that**","personne ou chose (plus courant à l'oral)","the film **that** we saw"],["**where**","un lieu","the café **where** I work"],["**whose**","dont, à qui (possession)","the girl **whose** brother is a chef"],["**when**","un moment","the day **when** I arrived"]]},
  {t:"h", x:"On peut souvent l'enlever"},
  {t:"p", x:"Quand le relatif est **complément** (il y a un autre sujet derrière), les natifs l'enlèvent : *The film **(that)** we saw was great.* Mais pas quand il est sujet : *The guy **who** lives here* (obligatoire)."},
  {t:"trap", bad:"The man which works here", good:"The man who works here"},
  {t:"trap", bad:"The film what I saw", good:"The film (that) I saw"},
  {t:"trap", bad:"The town where I live in", good:"The town where I live / The town I live in"}
]});
F({id:"passif", cat:"Futur et nuances", em:"🏗️", title:"Le passif", sub:"Quand l'action compte plus que qui la fait", keys:"passive passif made built by", blocks:[
  {t:"formula", parts:[["The bridge","sujet"],["was","be conjugué",1],["built","participe passé",1],["in 1932","complément"]]},
  {t:"table", head:["Temps","Passif","Exemple"], rows:[["présent","is / are + participe","It's made in China."],["prétérit","was / were + participe","It was built in 1932."],["present perfect","has / have been + participe","The flight has been cancelled."],["futur","will be + participe","Results will be published tomorrow."],["modal","can be + participe","It can be done."]]},
  {t:"p", x:"Pour dire qui fait l'action : **by**. *It was invented **by** Bell.*"},
  {t:"tip", label:"Très utile au travail", x:"*I'm paid weekly. Breakfast is included. I was hired yesterday. The shop is closed on Sundays.*"},
  {t:"trap", bad:"It was painted from Picasso.", good:"It was painted by Picasso."}
]});
F({id:"discours-rapporte", cat:"Oral naturel", em:"🗨️", title:"Rapporter ce que quelqu'un a dit", sub:"He said that…, she told me…, he asked if…", keys:"reported speech discours indirect said told asked", blocks:[
  {t:"h", x:"Say ou tell ?"},
  {t:"p", x:"**tell** + personne : *She **told me** (that)…*. **say** sans personne : *She **said** (that)…*."},
  {t:"h", x:"On recule d'un temps"},
  {t:"table", head:["Ce qu'il a dit","Rapporté"], rows:[["« I **am** tired. »","He said he **was** tired."],["« I **will** call you. »","She said she **would** call me."],["« I **can** help. »","He said he **could** help."],["« I **lost** my keys. »","She said she **had lost** her keys."]]},
  {t:"tip", label:"À l'oral", x:"Si c'est encore vrai, on peut garder le présent : *She said she **loves** Sydney.*"},
  {t:"h", x:"Questions et ordres"},
  {t:"ex", en:"He asked **if** I could work on Sunday.", fr:"Il a demandé si je pouvais travailler dimanche."},
  {t:"ex", en:"She asked **where I lived**.", fr:"Elle a demandé où j'habitais. (pas d'inversion !)"},
  {t:"ex", en:"He told me **to** call him. / He told me **not to** worry.", fr:"Il m'a dit de l'appeler. / de ne pas m'inquiéter."},
  {t:"trap", bad:"He said me…", good:"He told me…"},
  {t:"trap", bad:"She asked where did I live.", good:"She asked where I lived."}
]});

/* ---------- Les mots clés ---------- */
F({id:"get", cat:"Les mots clés", em:"🧲", title:"GET : le verbe n°1 de l'oral", sub:"get / got / got : obtenir, devenir, arriver, comprendre, prendre", keys:"get got gotten obtenir devenir arriver comprendre", blocks:[
  {t:"p", x:"**get → got → got** (*gotten* aux USA). C'est un des verbes les plus utilisés à l'oral : les natifs le mettent partout à la place d'un verbe plus précis. À l'écrit formel, on préfère le verbe exact (*receive, become, understand…*)."},
  {t:"h", x:"Les 5 sens de base"},
  {t:"table", head:["Sens","Exemple","Traduction"], rows:[["obtenir, recevoir","I **got** your message. She **got** a job.","J'ai reçu ton message. Elle a trouvé un job."],["devenir","I'm **getting** tired. It's **getting** late.","Je commence à fatiguer. Il se fait tard."],["arriver","What time did you **get home**? How do I **get to** the beach?","Tu es rentré à quelle heure ? Comment je vais à la plage ?"],["comprendre","I **get it**. I don't **get it**.","Je comprends. Je ne comprends pas."],["prendre, acheter","Let's **get** a coffee. We **got** a taxi.","Allons prendre un café. On a pris un taxi."]]},
  {t:"trap", bad:"I arrived to home.", good:"I got home.", note:"Pas de *to* devant *home*."},
  {t:"h", x:"À apprendre en priorité"},
  {t:"words", items:[["I get it / I don't get it","je comprends / je ne comprends pas"],["get up","se lever"],["get home / get back","rentrer / revenir"],["get on / get off","monter / descendre (bus, train)"],["I'm getting tired / it's getting late","je commence à fatiguer / il se fait tard"],["get ready","se préparer"],["Can I get a…?","Je peux avoir un… ? (au café)"]]},
  {t:"tip", label:"La suite", x:"Les phrasal verbs avec get (get along, get over, get rid of…) sont dans la fiche « GET : les phrasal verbs »."}
]});
F({id:"get-phrasal", cat:"Les mots clés", em:"🧲", title:"GET : les phrasal verbs", sub:"get up, get in/out, get on/off, get along, get over…", keys:"get up get on get off get in get out get along get over get rid get by", blocks:[
  {t:"table", head:["Phrasal verb","Sens","Exemple"], rows:[["get up","se lever","I get up at 7."],["get in / get out (of)","monter / descendre d'une **voiture, d'un taxi**","Get in the car!"],["get on / get off","monter / descendre d'un **bus, train, avion, vélo**","Get off at Central."],["get back","revenir, rentrer","When are you getting back?"],["get along (with)","bien s'entendre (avec)","I get along with my flatmates."],["get over","se remettre de","She got over the flu."],["get rid of","se débarrasser de","Get rid of that old sofa."],["get by","se débrouiller","My English is enough to get by."],["get together","se retrouver","Let's get together on Friday."],["get used to + -ing","s'habituer à","I'm getting used to driving on the left."]]},
  {t:"tip", label:"Astuce in / on", x:"Si tu peux **marcher debout dedans** (bus, train, avion) → **on / off**. Si tu dois **te baisser pour entrer** (voiture, taxi) → **in / out**."},
  {t:"trap", bad:"I get off the car.", good:"I get out of the car."}
]});
F({id:"take", cat:"Les mots clés", em:"✋", title:"TAKE", sub:"take time, take a photo, take off, take place", keys:"take took taken prendre", blocks:[
  {t:"p", x:"**take → took → taken**. Le sens de base est « prendre », mais il sert surtout dans des expressions toutes faites."},
  {t:"words", items:[["It takes 10 minutes.","Ça prend 10 minutes."],["How long does it take?","Combien de temps ça prend ?"],["take a photo / a shower / a break","prendre une photo / une douche / une pause"],["take an exam","passer un examen (≠ pass = réussir)"],["take off","décoller ; enlever un vêtement"],["take place","avoir lieu"],["take part in","participer à"],["take it easy","se détendre, y aller doucement"],["take care!","prends soin de toi !"],["take after","ressembler à (un parent)"]]},
  {t:"trap", bad:"Can you make a photo?", good:"Can you take a photo?"},
  {t:"trap", bad:"It needs two hours.", good:"It takes two hours."}
]});
F({id:"go-come", cat:"Les mots clés", em:"🚶", title:"GO et COME", sub:"aller / venir, et leurs expressions", keys:"go went gone come came going on come on", blocks:[
  {t:"p", x:"**go → went → gone** : aller (s'éloigner). **come → came → come** : venir (se rapprocher de la personne à qui tu parles)."},
  {t:"trap", bad:"Wait, I arrive!", good:"Wait, I'm coming!", note:"« J'arrive » (vers toi) → **I'm coming**."},
  {t:"words", items:[["How's it going?","Ça va ?"],["What's going on?","Qu'est-ce qui se passe ?"],["go out","sortir"],["go on","continuer"],["go ahead","vas-y"],["go wrong","mal tourner"],["come on!","allez ! / sérieux ?"],["come back","revenir"],["come in","entrer"],["come up with","trouver (une idée)"],["come across","tomber sur"]]},
  {t:"tip", label:"been ou gone ?", x:"*I've **been** to Bali* = j'y suis allé (et revenu). *He's **gone** to Bali* = il est parti là-bas."}
]});
F({id:"put", cat:"Les mots clés", em:"📦", title:"PUT", sub:"put on, put off, put up with, put away", keys:"put mettre on off up with away", blocks:[
  {t:"p", x:"**put → put → put** (même forme au présent, au passé et au participe). Sens de base : mettre, poser."},
  {t:"words", items:[["put on","mettre (vêtement), allumer"],["put off","repousser, reporter"],["put up with","supporter (une situation, quelqu'un)"],["put away","ranger"],["put back","remettre à sa place"],["put down","poser"],["put out","éteindre (un feu, une cigarette)"],["put up","monter (une tente), afficher"],["put someone up","héberger quelqu'un"],["put on weight","prendre du poids"]]},
  {t:"trap", bad:"I can't support the noise.", good:"I can't put up with the noise.", note:"*support* = soutenir."},
  {t:"trap", bad:"I putted it here.", good:"I put it here."}
]});
F({id:"look", cat:"Les mots clés", em:"👀", title:"LOOK", sub:"look at, look for, look after, look forward to, look like", keys:"look at for after forward like up", blocks:[
  {t:"words", items:[["look at","regarder"],["look for","chercher"],["look after","s'occuper de"],["look forward to + -ing","avoir hâte de"],["look like + nom","ressembler à"],["look + adjectif","avoir l'air (you look tired)"],["look up","chercher (un mot, une info)"],["look out!","attention !"],["look around","jeter un œil, faire le tour"],["look into","se pencher sur"],["look up to","admirer"]]},
  {t:"trap", bad:"I search a job.", good:"I'm looking for a job."},
  {t:"trap", bad:"You look like tired.", good:"You look tired.", note:"*look like* + nom ; *look* + adjectif."},
  {t:"trap", bad:"I look forward to see you.", good:"I look forward to seeing you."}
]});
F({id:"give-keep", cat:"Les mots clés", em:"🤲", title:"GIVE et KEEP", sub:"give up, give back, keep going, keep in touch", keys:"give gave given keep kept up back going touch", blocks:[
  {t:"p", x:"**give → gave → given** (donner). **keep → kept → kept** (garder). Avec *keep* et *give up*, le verbe qui suit est en **-ing** : *keep going, give up smoking*."},
  {t:"words", items:[["give up (+ -ing)","abandonner, arrêter"],["give back","rendre"],["give someone a hand","donner un coup de main"],["give someone a call","passer un coup de fil"],["give it a try / give it a go","essayer"],["keep going","continuer"],["keep in touch","rester en contact"],["keep an eye on","surveiller"],["keep up with","suivre le rythme"],["keep the change","gardez la monnaie"]]},
  {t:"trap", bad:"Don't abandon!", good:"Don't give up!"},
  {t:"trap", bad:"Keep to go!", good:"Keep going!"}
]});
F({id:"turn-run-work", cat:"Les mots clés", em:"🔄", title:"TURN, RUN et WORK", sub:"turn on/off, turn out, run out of, run into, work out", keys:"turn run work on off out into", blocks:[
  {t:"table", head:["Expression","Sens","Exemple"], rows:[["turn on / off","allumer / éteindre","Turn off the lights."],["turn up / down","monter / baisser (le son)","Turn the music down."],["turn down","refuser","He turned down the offer."],["turn out","s'avérer","It turned out great."],["run out of","ne plus avoir de","We've run out of milk."],["run into","tomber sur quelqu'un","I ran into Jess."],["be running late","être en retard","Sorry, I'm running late."],["run a business","gérer une entreprise","She runs a café."],["work out","faire du sport ; trouver ; bien se passer","I work out daily. It'll work out."]]},
  {t:"trap", bad:"Close the light. / Open the TV.", good:"Turn off the light. / Turn on the TV."}
]});
F({id:"petits-mots", cat:"Les mots clés", em:"💬", title:"Les petits mots qui rendent fluide", sub:"actually, basically, anyway, stuff, pretty, kind of, like", keys:"actually basically anyway stuff thing pretty kind of like literally by the way", blocks:[
  {t:"p", x:"Ces mots ne changent pas le sens de la phrase, mais ils te donnent du temps pour réfléchir et rendent ton anglais **naturel**. Les natifs en mettent partout."},
  {t:"words", items:[["actually","en fait (≠ actuellement)"],["basically","en gros"],["anyway","bref, bon (pour changer de sujet)"],["stuff","des trucs, des affaires (jamais de -s)"],["the thing is…","le truc, c'est que…"],["pretty + adjectif","plutôt (pretty good, pretty expensive)"],["kind of / sort of","un peu, genre"],["like","genre (à l'oral)"],["literally","carrément"],["by the way","au fait"],["I mean…","je veux dire…"],["you know…","tu vois…"]]},
  {t:"tip", label:"Attention", x:"N'en mets pas dans chaque phrase : 1 ou 2 par réponse, c'est parfait. Et à l'écrit formel (e-mail pro), on les évite."}
]});

/* ---------- Poser des questions ---------- */
F({id:"machine-questions", cat:"Poser des questions", em:"❓", title:"La machine à questions", sub:"Do, does, did, is, was, can, have… : la formule unique", keys:"question do does did is are was were can will have it interrogatif", blocks:[
  {t:"p", x:"En anglais, une question se construit presque toujours de la même façon. Il faut juste choisir le bon **auxiliaire** (le petit verbe qui « porte » la question)."},
  {t:"formula", parts:[["(Where)","mot interrogatif"],["does","auxiliaire",1],["she","sujet"],["live","verbe nu",1],["?",""]]},
  {t:"h", x:"Étape 1 : quel auxiliaire ?"},
  {t:"table", head:["Situation","Auxiliaire","Exemple","Traduction"], rows:[
    ["présent, avec I / you / we / they","**do**","**Do** you like it?","Ça te plaît ?"],
    ["présent, avec he / she / **it**","**does**","**Does** it hurt?","Ça fait mal ?"],
    ["passé (tout le monde)","**did**","**Did** it work?","Ça a marché ?"],
    ["avec un adjectif, un lieu, -ing (verbe *be*)","**is / are**","**Is** it far?","C'est loin ?"],
    ["*be* au passé","**was / were**","**Was** it good?","C'était bien ?"],
    ["modal","**can / could / will / would / should**","**Can** I pay by card?","Je peux payer par carte ?"],
    ["present perfect","**have / has**","**Have** you ever been…?","Es-tu déjà allé… ?"]]},
  {t:"h", x:"Étape 2 : le verbe redevient nu"},
  {t:"p", x:"Avec *do / does / did*, c'est l'auxiliaire qui porte le temps et le -s. Le verbe principal reste **nu**."},
  {t:"table", head:["Phrase","Question"], rows:[["She **works** here.","**Does** she **work** here?"],["It **works**.","**Does** it **work**?"],["You **went** out.","**Did** you **go** out?"],["It **worked**.","**Did** it **work**?"]]},
  {t:"tip", label:"Pourquoi « does it » ?", x:"*it* est une 3e personne du singulier, exactement comme *he* et *she*. Donc *it* prend **does** au présent : *Does it hurt?* se construit comme *Does she work?*. Au passé, plus de différence : **did** pour tout le monde (*Did you…? Did she…? Did it…?*)."},
  {t:"h", x:"Le cas spécial : be"},
  {t:"p", x:"Avec *be* (am, is, are, was, were), **pas de do** : on inverse simplement le sujet et le verbe."},
  {t:"trap", bad:"Does it is far?", good:"Is it far?"},
  {t:"trap", bad:"Did it was good?", good:"Was it good?"},
  {t:"h", x:"Les pièges classiques"},
  {t:"trap", bad:"Does she works here?", good:"Does she work here?"},
  {t:"trap", bad:"Did you went out?", good:"Did you go out?"},
  {t:"trap", bad:"Where you live?", good:"Where do you live?"},
  {t:"trap", bad:"Do you can help me?", good:"Can you help me?", note:"Avec un modal, pas de *do*."},
  {t:"h", x:"Les réponses courtes"},
  {t:"p", x:"On reprend l'auxiliaire de la question : *Do you…? — Yes, I **do**.* · *Does it…? — No, it **doesn't**.* · *Did you…? — Yes, I **did**.* · *Is it…? — No, it **isn't**.* · *Can you…? — Yes, I **can**.*"},
  {t:"h", x:"Le « …, non ? » anglais (question tags)"},
  {t:"p", x:"On reprend l'auxiliaire en l'inversant : *It's cold, **isn't it**?* · *You live here, **don't you**?* · *It works, **doesn't it**?* · *You called her, **didn't you**?*"}
]});
F({id:"mots-interrogatifs", cat:"Poser des questions", em:"🔍", title:"Les mots interrogatifs", sub:"where, what, when, who, why, how, which, whose, how much…", keys:"where what when who why how which whose how much how many how long how often", blocks:[
  {t:"table", head:["Mot","Sens","Exemple"], rows:[
    ["where","où","**Where** do you live?"],["what","quoi, que, quel","**What** do you do?"],["when","quand","**When** does it close?"],["who","qui","**Who** is that?"],
    ["why","pourquoi","**Why** are you late?"],["how","comment","**How** do you say…?"],["which","lequel, quel (choix)","**Which** one do you want?"],["whose","à qui","**Whose** phone is this?"],
    ["what time","à quelle heure","**What time** is it?"],["how much","combien (prix, indénombrable)","**How much** is it?"],["how many","combien (dénombrable)","**How many** people?"],["how long","combien de temps","**How long** does it take?"],
    ["how often","tous les combien","**How often** do you train?"],["how far","à quelle distance","**How far** is the beach?"],["how old","quel âge","**How old** are you?"]]},
  {t:"p", x:"Ensuite, c'est la même machine : **mot interrogatif + auxiliaire + sujet + verbe nu**. *Where **did** you **go**? How long **does** it **take**? Why **are** you late?*"},
  {t:"tip", label:"Quand who / what est le sujet", x:"Pas d'auxiliaire : ***Who called** you?* (qui t'a appelé ?) · ***What happened**?* (qu'est-ce qui s'est passé ?). Comparé à ***Who did** you **call**?* (qui as-tu appelé ?)."},
  {t:"trap", bad:"How long time do you stay?", good:"How long are you staying?"},
  {t:"trap", bad:"How much people?", good:"How many people?"}
]});

/* ---------- Voyage en famille ---------- */
F({id:"resto-kit", cat:"Voyage en famille", em:"🍽️", title:"Au restaurant : le kit complet", sub:"réserver, commander pour 6, la cuisson, les allergies, payer", keys:"restaurant table commander cuisson rare medium well done saignant bien cuit addition bill pourboire tip allergie", blocks:[
  {t:"h", x:"1. Arriver et réserver"},
  {t:"words", items:[["A table for six, please.","Une table pour six, s'il vous plaît."],["I'd like to book a table for six people tonight at eight.","Je voudrais réserver une table pour six ce soir à 20 h."],["We have a reservation under the name Bougeant.","On a réservé au nom de Bougeant."],["Inside or outside? — Inside, please.","Dedans ou dehors ? — Dedans."],["Do you have a menu in English?","Vous avez une carte en anglais ?"]]},
  {t:"h", x:"2. Commander pour tout le monde"},
  {t:"p", x:"La formule magique : **I'll have…** (je prends) et **… will have / would like…** pour les autres."},
  {t:"ex", en:"To start, we'll have two goulash soups to share.", fr:"En entrée, on prend deux soupes goulash à partager."},
  {t:"ex", en:"I'll have the burger. My parents will have the salad. My grandparents would like the fish.", fr:"Je prends le burger. Mes parents la salade. Mes grands-parents voudraient le poisson."},
  {t:"trap", bad:"Me, I take the burger.", good:"I'll have the burger."},
  {t:"trap", bad:"My grandparents want to fish.", good:"My grandparents would like the fish.", note:"*to fish* = pêcher 🎣 !"},
  {t:"h", x:"3. La cuisson de la viande"},
  {t:"p", x:"Le serveur demande : ***How would you like your steak?*** (Quelle cuisson ?)"},
  {t:"table", head:["Français","Anglais","À l'intérieur"], rows:[["bleu","**blue** / very rare","presque cru"],["saignant","**rare**","rouge"],["à point","**medium-rare**","rose foncé (le plus courant en France)"],["à point / cuit","**medium**","rose clair"],["bien cuit","**well done**","plus du tout rose"]]},
  {t:"tip", label:"Attention", x:"Un « à point » français correspond plutôt à **medium-rare**. Si tu dis *medium*, ce sera un peu plus cuit."},
  {t:"h", x:"4. Questions et allergies"},
  {t:"words", items:[["What do you recommend?","Qu'est-ce que vous conseillez ?"],["What's in it?","Qu'est-ce qu'il y a dedans ?"],["Is it spicy?","C'est épicé ?"],["My mum is allergic to nuts.","Ma mère est allergique aux fruits à coque."],["Is there pork in it?","Il y a du porc ?"],["Can you make it without onions?","Sans oignons, c'est possible ?"],["Still or sparkling? — Still, please.","Plate ou gazeuse ? — Plate."],["Could we have a jug of tap water?","Une carafe d'eau, s'il vous plaît ?"]]},
  {t:"h", x:"5. Payer"},
  {t:"words", items:[["Could we have the bill, please?","L'addition, s'il vous plaît ?"],["Can I pay by card?","Je peux payer par carte ?"],["Is service included?","Le service est compris ?"],["How much is it altogether?","Ça fait combien en tout ?"],["It's on me.","C'est moi qui paie."],["Keep the change.","Gardez la monnaie."],["I think there's a mistake on the bill.","Je crois qu'il y a une erreur."],["Thank you, it was delicious!","Merci, c'était délicieux !"]]},
  {t:"tip", label:"En Hongrie", x:"On paie en **forints (HUF)**. Beaucoup de restaurants ajoutent déjà des **frais de service** (*service charge*) sur l'addition : regarde avant de laisser un pourboire, et demande *Is service included?* en cas de doute."}
]});
F({id:"voyage-kit", cat:"Voyage en famille", em:"🧳", title:"Hôtel, visites, trains : le kit voyage", sub:"check-in, billets, réductions, quais, demander de l'aide, traduire", keys:"hotel check-in billets tickets train platform quai discount réduction visite parlement taxi traduire", blocks:[
  {t:"h", x:"À l'hôtel ou à l'appart"},
  {t:"words", items:[["We have a booking for three double rooms.","On a réservé trois chambres doubles."],["Is breakfast included?","Le petit-déj est compris ?"],["What time is check-out?","À quelle heure on doit partir ?"],["Can we leave our luggage here?","On peut laisser nos bagages ?"],["What's the Wi-Fi password?","Le code du Wi-Fi ?"],["The heating doesn't work.","Le chauffage ne marche pas."],["Can you call us a taxi for six people?","Vous pouvez appeler un taxi pour six ?"]]},
  {t:"h", x:"Visites"},
  {t:"words", items:[["Six tickets for the Parliament tour, please.","Six billets pour la visite du Parlement."],["Is there a tour in French?","Il y a une visite en français ?"],["Is there a discount for seniors / over-65s?","Il y a une réduction seniors ?"],["Is there a family ticket?","Il y a un billet famille ?"],["How long does the tour take?","La visite dure combien de temps ?"],["Can we take photos inside?","On peut prendre des photos dedans ?"]]},
  {t:"h", x:"Trains (Budapest → Vienne → Prague)"},
  {t:"words", items:[["Six one-way tickets to Vienna, please.","Six allers simples pour Vienne."],["Do we need to book seats?","Il faut réserver les places ?"],["Which platform is the train to Prague?","Le train pour Prague, c'est quel quai ?"],["Is this the train to Vienna?","C'est bien le train pour Vienne ?"],["Excuse me, I think you're in our seats.","Pardon, je crois que vous êtes à nos places."]]},
  {t:"h", x:"Servir d'interprète"},
  {t:"words", items:[["Sorry, my parents don't speak English. I'll translate.","Désolé, mes parents ne parlent pas anglais, je traduis."],["My mum is asking if…","Ma mère demande si…"],["My dad says thank you.","Mon père vous remercie."],["They'd like to know…","Ils aimeraient savoir…"]]},
  {t:"trap", bad:"My mother asks if is it open.", good:"My mum is asking if it's open.", note:"Après *if*, l'ordre est normal : *if it is*."},
  {t:"tip", label:"Le réflexe", x:"Tu ne comprends pas ? ***Sorry, could you say that again more slowly?*** Personne ne t'en voudra, c'est même très poli."}
]});
