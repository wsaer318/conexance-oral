// Contenu de l'oral : c'est le seul fichier à modifier pour changer les prénoms, le script ou les questions.
// « orateur » vaut 0, 1 ou 2 : la position dans la liste « membres ».
window.ORAL = {
  titre: "Que vaut une coopérative de données quand le courrier recule ?",
  sousTitre: "Conexance by Choreograph · analyse stratégique · Innovation Management",
  dureeCible: 600,
  membres: ["Membre 1", "Membre 2", "Membre 3"],
  roles: [
    "L’entreprise, ses chiffres, son avantage",
    "Le diagnostic et la concurrence",
    "Le portefeuille et nos recommandations"
  ],
  cartes: [
    {
      titre: "Ouverture", orateur: 0, duree: 15,
      ecran: "Carte de titre : la question posée, les trois expéditeurs, le cachet « Lille 2006 · 2026 ».",
      script: [
        "Bonjour. Nous avons étudié Conexance by Choreograph, une entreprise lilloise du groupe WPP.",
        "Notre question : que vaut une coopérative de données quand son débouché historique, le courrier publicitaire, recule ?"
      ],
      reperes: ["Regarder la salle, pas l’écran", "Dire le nom complet une seule fois, puis « Conexance »"]
    },
    {
      titre: "Une coopérative de données : donner pour recevoir", orateur: 0, duree: 50,
      ecran: "Schéma de l’effet de réseau, trois étapes numérotées, bandeau « 11 secteurs ».",
      script: [
        "Conexance exerce un métier peu connu : elle gère une coopérative de données. Le principe tient en trois mots : donner pour recevoir.",
        "Des enseignes de la vente à distance, de la presse ou du secteur caritatif lui confient l’historique d’achat de leurs clients. Conexance rapproche ces fichiers et construit des modèles. En échange, chaque enseigne peut recruter de nouveaux clients, réactiver ses clients inactifs ou mieux les connaître.",
        "Point important : aucun membre ne voit les données des autres, et les membres restent responsables de leurs données. Conexance n’est que leur sous-traitant.",
        "Le schéma montre l’effet de réseau : plus il y a de membres, plus les modèles sont précis, plus les campagnes sont rentables, et plus de nouvelles enseignes adhèrent."
      ],
      reperes: ["Suivre la boucle du doigt, dans le sens des flèches", "« Coopérative » décrit l’échange, pas la forme juridique (c’est une SASU)"]
    },
    {
      titre: "Vingt ans d’histoire, un seul actionnaire depuis 2016", orateur: 0, duree: 45,
      ecran: "Chronologie en neuf dates, deux encadrés : trois présidents entre 2022 et 2025, théorie de l’agence.",
      script: [
        "L’entreprise naît à Lille en 2006, quand l’américain Abacus arrête son activité française. Deux de ses dirigeants reprennent l’idée avec vingt enseignes.",
        "En 2016, WPP, l’un des premiers groupes publicitaires mondiaux, rachète l’entreprise. En 2022, la société prend le nom de Choreograph, la marque de données de WPP.",
        "Depuis, les changements s’accélèrent : le fondateur quitte la présidence en 2023, et un troisième président arrive fin 2025.",
        "Le cours nous donne une clé de lecture, la théorie de l’agence : WPP, l’actionnaire unique, confie un métier de niche à une équipe locale qui le connaît mieux que lui. Ce point reviendra dans les problèmes de management."
      ],
      reperes: ["Ne pas lire les neuf dates : 2006, 2016, 2022, puis les présidents", "Principal = WPP, agent = l’équipe lilloise"]
    },
    {
      titre: "Les ventes se stabilisent, la perte se creuse", orateur: 0, duree: 50,
      ecran: "Chiffre d’affaires 2009-2025, résultat net et ciseau salaires / excédent brut, quatre chiffres clés.",
      script: [
        "Passons aux chiffres, tirés des comptes déposés. Le chiffre d’affaires atteint 6,76 millions d’euros en 2021, puis tombe à 4,2 millions en 2024 : plus d’un tiers de moins. En 2025, il se stabilise.",
        "Mais la perte se creuse. Le résultat net passe de 1,24 million en 2021 à une perte de 76 000 euros en 2024, puis de 499 000 euros en 2025.",
        "Jusqu’en 2024, c’est un effet de ciseau : les salaires baissent moins vite que les ventes, et leur poids passe de 40 à 54 %. En 2025, la cause change : à ventes stables, les charges externes augmentent de 358 000 euros.",
        "Conséquence : il reste 1,46 million de capitaux propres, soit environ trois ans à ce rythme. Et les comptes ne donnent pas la répartition par activité."
      ],
      reperes: ["Trois nombres à dire lentement : 6,76 ; 4,2 ; moins 499 000", "Source : comptes 2025 déposés en juillet 2026 (le montant 2024 y figure en comparatif)"]
    },
    {
      titre: "L’avantage n’est pas dans le canal, il est dans l’actif", orateur: 0, duree: 45,
      ecran: "Tableau des quatre ressources face aux trois critères du cours, deux encadrés.",
      script: [
        "D’où vient l’avantage concurrentiel ? Le cours demande un avantage durable, défendable et financièrement tenable. Nous avons passé quatre ressources à ce filtre.",
        "Une seule réussit les trois tests : le référentiel mutualisé d’achats réels. Les concurrents travaillent surtout sur des données déclarées. Conexance observe ce que des millions de foyers achètent réellement, chez des centaines d’enseignes à la fois. Pour l’imiter, il faudrait convaincre ces enseignes une par une.",
        "Mais cet avantage a été construit pour un seul usage, le courrier. Notre idée directrice est donc celle-ci : l’avantage n’est pas dans le canal, il est dans l’actif et dans la confiance des membres.",
        "Je passe la parole pour le diagnostic."
      ],
      reperes: ["Montrer la ligne verte du tableau", "Phrase à retenir : « pas dans le canal, dans l’actif »"]
    },
    {
      titre: "Le diagnostic FFMO : des opportunités, pas encore de priorités", orateur: 1, duree: 45,
      ecran: "Matrice FFMO en quatre cases, trois lignes par case.",
      script: [
        "Le diagnostic FFMO résume la situation. Côté forces : un référentiel difficile à reproduire, une offre complète, et le canal dont le régime juridique est le plus souple.",
        "Côté faiblesses : des ventes en baisse de plus d’un tiers, une perte qui se creuse, une dépendance au courrier.",
        "À l’extérieur, deux opportunités ressortent. Depuis août 2026, le démarchage téléphonique exige un consentement préalable : des budgets de conquête cherchent un autre canal. Et les imprimés sans adresse s’effondrent.",
        "Les menaces : le courrier adressé recule, les concurrents se concentrent, et WPP cède ses actifs non stratégiques. Les opportunités ne manquent pas. Ce qui manque, c’est un ordre de priorité : c’est le rôle de la démarche en cinq étapes."
      ],
      reperes: ["Une phrase par case, pas plus", "Transition : « un ordre de priorité »"]
    },
    {
      titre: "Étape 1 · Les mêmes données, quatre métiers", orateur: 1, duree: 40,
      ecran: "Carte des quatre domaines d’activité autour du référentiel commun, et ce sur quoi chacun se gagne.",
      script: [
        "Première étape : la segmentation. Un domaine d’activité stratégique regroupe des activités dont les facteurs clés de succès sont homogènes.",
        "Chez Conexance, les mêmes données servent quatre métiers. La prospection postale en France se gagne sur le rendement de la campagne. La connaissance client se gagne sur la précision des modèles. Les produits de données, vendus depuis 2025 sur une place de marché, se gagnent sur les droits d’usage. Et la coopérative britannique obéit à un autre droit, face à un autre concurrent.",
        "Limite assumée : les comptes ne ventilent pas les ventes par domaine."
      ],
      reperes: ["Définir DAS et FCS avant de les utiliser", "Quatre domaines, pas sept opérations"]
    },
    {
      titre: "Étape 2 · Un marché en déclin, sous la pression des substituts", orateur: 1, duree: 50,
      ecran: "Volumes et revenus de la publicité adressée (ARCEP), radar des cinq forces et de l’État, quatre chiffres clés.",
      script: [
        "Deuxième étape : l’analyse concurrentielle. D’abord le cycle de vie. Les chiffres de l’ARCEP sont nets : entre 2021 et 2025, la publicité adressée a perdu 24,6 % de ses volumes et 20,9 % de ses revenus. Le cœur de métier est en phase de déclin.",
        "Une nuance utile : les prospectus sans adresse chutent bien plus vite. Le courrier qui repose sur des données résiste mieux.",
        "Ensuite, les cinq forces de Porter, complétées par l’État, notées sur 9 comme dans le cours. La pression totale est de 35 sur 54. Elle vient surtout des substituts numériques, notés 8, et du pouvoir des clients, noté 7. La menace de nouveaux entrants est faible : personne ne veut entrer sur un marché en déclin."
      ],
      reperes: ["Les notes sont les nôtres, justifiées dans le rapport (tableau 7)", "En réserve : 41 sur 54 pour le marché des audiences digitales"]
    },
    {
      titre: "Étape 2 · Une position originale, mais isolée", orateur: 1, duree: 40,
      ecran: "Carte des groupes stratégiques : nature des données et étendue des canaux.",
      script: [
        "La carte des groupes stratégiques confirme ce constat. En abscisse, l’étendue des canaux ; en ordonnée, la nature des données.",
        "Conexance occupe une position originale : des achats réels, mais un canal dominant, le courrier. En bas, les bases nationales, comme MV Group, vingt fois plus gros. À droite, les plateformes des grands groupes : Publicis vient de finaliser le rachat de LiveRamp. En haut à droite, les régies des distributeurs, qui gardent leurs données pour elles.",
        "La flèche montre la trajectoire réaliste : s’appuyer sur les outils de WPP Media plutôt que les affronter."
      ],
      reperes: ["Montrer d’abord les axes, ensuite les groupes", "MV Group : 83 M€ ; Conexance : 4,2 M€"]
    },
    {
      titre: "Étape 3 · Se différencier sur une niche, et le prouver", orateur: 1, duree: 35,
      ecran: "Trois stratégies génériques, dont deux écartées, et le schéma du test avec groupe témoin.",
      script: [
        "Troisième étape : la stratégie générique. La domination par les coûts est hors de portée : Conexance est le plus petit acteur et ne maîtrise pas l’affranchissement.",
        "Nous retenons une différenciation sur une niche : les annonceurs qui recrutent leurs clients à distance. Mais une différenciation doit se prouver. Notre proposition : des tests avec groupe témoin, qui mesurent les ventes réellement créées par le courrier.",
        "Je laisse la parole pour le portefeuille et nos recommandations."
      ],
      reperes: ["Groupe témoin : des foyers comparables qui ne reçoivent rien", "Risque à éviter : baisser les prix tout en se disant haut de gamme"]
    },
    {
      titre: "Étape 4 · L’équilibre d’abord, deux paris ensuite", orateur: 2, duree: 55,
      ecran: "Matrice de portefeuille des quatre domaines, quatre scénarios pour la place dans WPP.",
      script: [
        "Quatrième étape : le portefeuille. Dans la matrice du cours, le courrier est une vache à lait qui s’essouffle : leader d’une niche qui se contracte. La connaissance client et les produits de données sont deux dilemmes. Le Royaume-Uni est un poids mort possible, à examiner chiffres en main. Le courrier devrait financer ces deux paris. Mais avec une perte en 2025, le retour à l’équilibre passe d’abord.",
        "Reste la question de l’actionnaire. WPP veut économiser 500 millions de livres et a cédé plus de quinze actifs en un semestre. Nous avons comparé quatre scénarios.",
        "Nous recommandons le partenariat encadré : rester une coopérative neutre, branchée sur les outils de WPP Media pour des usages précis, autorisés par les membres. L’intégration complète ne viendra que si trois preuves sont réunies, car elle peut détruire la confiance des membres."
      ],
      reperes: ["Positions estimées : seule la croissance du marché postal est mesurée", "Trois preuves : accord des membres, apports maintenus, marge supérieure au coût"]
    },
    {
      titre: "Étape 5 · Sept voies notées, deux priorités", orateur: 2, duree: 40,
      ecran: "Barres empilées des sept options notées sur cinq critères, trois encadrés.",
      script: [
        "Cinquième étape : les voies de développement. Nous avons noté sept options sur cinq critères. Deux priorités se détachent.",
        "La première : proposer le courrier ciblé aux annonceurs qui recrutaient par téléphone, 21 sur 25. La seconde : recruter de nouveaux membres, 19 sur 25. Elles exploitent l’avantage existant avec les équipes actuelles.",
        "Viennent ensuite trois développements qui demandent un investissement ou un partenaire, dont la mesure de l’effet réel des campagnes et l’activation média. Le commerce media mutualisé et la Belgique restent exploratoires. Aucune acquisition : la croissance sera interne ou par alliance."
      ],
      reperes: ["Le report du téléphone vers le courrier est une hypothèse à tester", "Classement d’Ansoff : complément au cours, signalé comme tel"]
    },
    {
      titre: "Nos réponses aux trois questions posées", orateur: 2, duree: 50,
      ecran: "Trois colonnes numérotées et trois repères chiffrés pour 2029.",
      script: [
        "Nos réponses aux trois questions. Les points faibles d’abord : une offre de conquête testée dès 2027, la connaissance client vendue en abonnement, des fonctions support partagées avec le groupe, et une marque stabilisée. Nos repères : l’équilibre d’exploitation dès 2027, puis environ 5 millions de chiffre d’affaires en 2029, dont au moins 1,5 million hors prospection postale.",
        "Les problèmes de management ensuite. Trois présidents en quatre ans : le cap change. Notre mesure centrale est un contrat d’objectifs de trois ans avec WPP Media, complété par une charte d’usage des données et un comité des membres.",
        "Enfin, pour explorer d’autres voies : deux pilotes par an au maximum, chacun avec un client payant, un budget plafonné et un critère d’arrêt écrit à l’avance."
      ],
      reperes: ["Les difficultés de management sont des hypothèses : aucun entretien mené", "Le contrat d’objectifs répond au problème d’agence de la carte 3"]
    },
    {
      titre: "Stabiliser, tester, généraliser", orateur: 2, duree: 40,
      ecran: "Feuille de route 2027-2029, quatre verbes, phrase de conclusion.",
      script: [
        "La feuille de route suit cet ordre : 2027 pour stabiliser, 2028 pour tester, 2029 pour généraliser, avec un point de décision chaque année.",
        "Pour conclure en quatre verbes : prouver la différence, rentabiliser le courrier, rebrancher le référentiel sur les outils du groupe, protéger la confiance des membres.",
        "L’avenir de Conexance dépend moins du courrier que de sa capacité à rester l’endroit où des enseignes concurrentes acceptent de mettre leurs données en commun. Nous vous remercions et répondons à vos questions."
      ],
      reperes: ["Ralentir sur les quatre verbes", "Finir en regardant la salle"]
    }
  ],
  questions: [
    { orateur: 0, q: "Pourquoi parler de « coopérative » alors que la société est une SASU, filiale de WPP ?",
      r: "Le mot décrit le mode d’échange, pas la forme juridique. Les membres apportent leurs données et reçoivent des services en retour ; ils ne détiennent aucune part du capital. Le seul associé est WPP France Holdings.",
      piege: "Ne pas laisser croire que les membres sont actionnaires." },
    { orateur: 0, q: "D’où viennent vos chiffres, et jusqu’où sont-ils fiables ?",
      r: "Les montants de 2021 à 2023 viennent des indicateurs publiés par Pappers à partir des comptes déposés. Ceux de 2024 et 2025 viennent des comptes 2025 eux-mêmes, approuvés le 30 juin 2026 et certifiés par le commissaire aux comptes. Le chiffre d’affaires de 2024 était confidentiel à l’époque ; il apparaît aujourd’hui en colonne comparative. Les chiffres antérieurs à 2020 viennent de la presse et ne sont pas audités.",
      piege: "La valeur de 2020 est déduite d’un taux de croissance publié, il faut le dire." },
    { orateur: 0, q: "Pourquoi la perte se creuse-t-elle en 2025 alors que les ventes ne baissent plus ?",
      r: "Parce que les achats et charges externes augmentent de 358 000 euros, à 2,16 millions, pendant que la masse salariale recule légèrement. L’annexe des comptes n’en détaille pas la nature : nous ne pouvons donc pas dire s’il s’agit de sous-traitance, de données, d’outils ou de refacturations du groupe. C’est la première chose à éclaircir avant de parler d’économies.",
      piege: "Ne pas inventer la cause : dire que l’annexe ne la donne pas." },
    { orateur: 0, q: "Pourquoi le chiffre d’affaires baisse-t-il ?",
      r: "Nous ne pouvons pas le prouver : les comptes ne ventilent pas les ventes par activité. Nous constatons que la baisse suit celle du marché de la publicité adressée, qui a perdu 24,6 % de ses volumes entre 2021 et 2025. C’est l’explication la plus probable, pas une démonstration.",
      piege: "Ne pas affirmer une causalité." },
    { orateur: 0, q: "À qui appartiennent les données de la coopérative ?",
      r: "Selon la politique de confidentialité de l’entreprise, chaque membre reste responsable de traitement et Conexance agit comme sous-traitant, sur instructions et pour le compte de ses clients. Conséquence stratégique : tout nouvel usage du référentiel suppose l’accord des membres.",
      piege: "C’est la raison de la charte d’usage proposée plus loin." },
    { orateur: 0, q: "Votre avantage concurrentiel est-il vraiment durable ?",
      r: "Sous condition. Il dure tant que les membres continuent d’apporter des données récentes. Il a été construit pour le courrier, dont le marché se contracte, et les distributeurs gardent de plus en plus leurs données pour leur propre régie. C’est pourquoi nous parlons d’un actif à protéger et à faire travailler ailleurs.",
      piege: "Ne pas dire « unique en France » : nous ne l’avons pas vérifié." },
    { orateur: 0, q: "En quoi la théorie de l’agence s’applique-t-elle ici ?",
      r: "WPP est le principal, l’équipe lilloise est l’agent. L’agent connaît mieux le métier que le principal : c’est une asymétrie d’information. Elle justifie des objectifs, des comptes rendus et des contrôles, qui ont un coût. Le contrat d’objectifs que nous proposons rend ces engagements lisibles des deux côtés.",
      piege: "Chapitre 1 du cours : logique actionnariale et logique partenariale." },
    { orateur: 0, q: "L’un de vous travaille dans cette entreprise : votre analyse est-elle biaisée ?",
      r: "Nous avons choisi de ne travailler que sur des sources publiques, que chacun peut vérifier : registres légaux, communiqués de WPP, observatoires de l’ARCEP et du SRI, pages de la CNIL. Aucune donnée interne commerciale ou financière n’est utilisée, ce qui explique aussi nos limites sur la répartition par activité.",
      piege: "Rester factuel, sans se justifier longuement." },

    { orateur: 1, q: "Pourquoi quatre domaines d’activité, et non un par opération du catalogue ?",
      r: "Un catalogue n’est pas une segmentation. Le cours définit le domaine d’activité stratégique par des facteurs clés de succès homogènes. La prospection et l’activation se gagnent sur les mêmes critères ; la connaissance client, elle, se gagne sur la qualité des modèles et la relation avec l’équipe du client.",
      piege: "Citer la diapositive 31." },
    { orateur: 1, q: "Pourquoi isoler le Royaume-Uni, qui est un critère géographique ?",
      r: "Parce que trois facteurs y diffèrent en même temps : le droit applicable, le concurrent de référence, qui est la coopérative Abacus d’Epsilon, et la base elle-même, distincte des programmes français. Les ressources communes sont la plateforme et les méthodes.",
      piege: "Nous ne connaissons pas la rentabilité de ce domaine." },
    { orateur: 1, q: "Vos notes sur les cinq forces ne sont-elles pas subjectives ?",
      r: "Ce sont nos notes, et nous le disons. Chacune est justifiée par un fait daté dans le tableau 7 et en annexe B. La grille de 0 à 9 est celle du cours. Elle sert à comparer deux marchés et à hiérarchiser les pressions, pas à mesurer.",
      piege: "Donner un exemple : substituts notés 8 parce que la publicité digitale progresse de 11 % quand le courrier recule." },
    { orateur: 1, q: "Le courrier est en déclin : pourquoi ne pas l’abandonner ?",
      r: "Pour trois raisons. Il finance aujourd’hui tout le reste. Son régime juridique est le plus souple : information et droit d’opposition suffisent, sans consentement préalable. Et le courrier adressé résiste beaucoup mieux que les imprimés sans adresse : indice 62 contre 26 en 2025, base 100 en 2019.",
      piege: "Déclin ne veut pas dire disparition : c’est un marché à rentabiliser." },
    { orateur: 1, q: "Conexance ne fait-elle vraiment que du courrier ?",
      r: "Non. Le courrier est le canal dominant, pas le seul. Sa politique de confidentialité prévoit des campagnes par e-mail, téléphone ou SMS, et Kantar indique s’appuyer sur Conexance en France pour activer ses audiences sur les plateformes publicitaires. Ce qui manque, c’est une offre d’activation du référentiel lui-même, visible et à l’échelle.",
      piege: "Ne pas dire « un seul canal » : dire « un canal dominant »." },
    { orateur: 1, q: "Pourquoi écarter la domination par les coûts ?",
      r: "Elle suppose des volumes sur lesquels amortir des coûts fixes. Conexance est de loin le plus petit acteur de son marché, ses coûts sont surtout des salaires, et le poste le plus visible pour le client, l’affranchissement, ne dépend pas d’elle.",
      piege: "Nous n’avons pas le coût de revient des concurrents : c’est un indice, pas une preuve." },
    { orateur: 1, q: "Qu’est-ce qu’un test avec groupe témoin, et qu’apporte-t-il de plus que le matchback ?",
      r: "On répartit au hasard des foyers comparables en deux groupes : l’un reçoit le courrier, l’autre non. L’écart de ventes mesure ce que le courrier a réellement créé. Le matchback, lui, compte aussi les clients qui auraient acheté sans recevoir de courrier.",
      piege: "C’est ce qu’on appelle la mesure d’incrémentalité." },
    { orateur: 1, q: "Qui sont concrètement les concurrents ?",
      r: "Trois familles. Les bases et fichiers nationaux : MV Group, 83 millions d’euros de chiffre d’affaires en 2023, La Poste, Dékuple. Les plateformes des grands groupes : Publicis avec Epsilon et LiveRamp, Omnicom avec Acxiom. Et les régies des distributeurs, qui exploitent leurs propres données d’achat.",
      piege: "Les tailles ne sont pas comparables terme à terme : ce sont des ordres de grandeur." },

    { orateur: 2, q: "Pourquoi un partenariat plutôt qu’une intégration complète dans WPP Media ?",
      r: "Parce que la valeur du référentiel dépend de la confiance des membres. S’ils pensent que leurs données profitent à leurs concurrents ou au groupe, ils peuvent cesser d’en fournir. Le partenariat encadré limite les usages à ceux que les membres autorisent. L’intégration reste possible si trois preuves sont réunies : accord explicite des principaux contributeurs, apports maintenus, marge supérieure au coût.",
      piege: "Le scénario B est une étape, pas un refus de l’intégration." },
    { orateur: 2, q: "Et si WPP décidait de vendre Conexance ?",
      r: "C’est notre scénario C, le plan de repli, et le risque B de notre matrice des risques. WPP a cédé plus de quinze actifs au premier semestre 2026. Rien de public n’indique que Conexance soit concernée, mais la stratégie présentée en février 2026 ne cite pas Choreograph. La réponse est de préparer un dossier de reprise.",
      piege: "Ne pas affirmer qu’une cession est prévue." },
    { orateur: 2, q: "Vos positions dans la matrice de portefeuille sont-elles mesurées ?",
      r: "Une seule donnée est mesurée : la croissance du marché de la publicité adressée, −3,9 % en 2025 selon l’ARCEP. Les parts de marché relatives et la taille des bulles sont nos estimations, parce que les ventes par domaine ne sont pas publiées. Le tableau 10 du rapport sépare ce qui est mesuré de ce qui est estimé.",
      piege: "Dans la matrice du cours, le leader se lit à droite." },
    { orateur: 2, q: "Pourquoi utiliser la matrice d’Ansoff, qui n’est pas dans le cours ?",
      r: "La diapositive 54 demande quelles offres proposer, sur quels marchés et par quels moyens. Ansoff range simplement les réponses selon ces deux axes. Nous l’avons signalée comme un complément, et la décision repose sur notre grille de notation, pas sur la matrice.",
      piege: "Ne pas la présenter comme un outil du cours." },
    { orateur: 2, q: "5 millions d’euros en 2029 : est-ce réaliste ?",
      r: "C’est le niveau de 2023, soit 18 % de plus qu’en 2025, un peu plus de 4 % par an. C’est un repère, pas une prévision, à recalibrer avec les données internes. Il vient après une condition plus urgente : revenir à l’équilibre d’exploitation dès 2027, puisque la perte d’exploitation atteint 500 000 euros en 2025.",
      piege: "L’ordre compte : l’équilibre d’abord, la croissance ensuite." },
    { orateur: 2, q: "Le report des budgets du téléphone vers le courrier est-il prouvé ?",
      r: "Non. C’est une hypothèse commerciale. La loi prévoit des exceptions, pour les contrats en cours et la presse, et nous n’avons trouvé aucun chiffre public sur ce report. C’est pourquoi nous proposons de le tester en 2027 sur quelques campagnes payantes, avec trois signaux : devis demandés, budgets déplacés, campagnes renouvelées.",
      piege: "Notre classement résiste : même avec un attrait ramené à 2, l’option obtient encore 19." },
    { orateur: 2, q: "Par quoi commenceriez-vous dès demain ?",
      r: "Deux gestes. Ouvrir la discussion sur un contrat d’objectifs de trois ans avec WPP Media, pour stabiliser le cap. Et lancer un premier test avec groupe témoin chez un annonceur volontaire, parce que toute la stratégie de différenciation repose sur cette preuve.",
      piege: "Réponse courte et concrète." },
    { orateur: 2, q: "Que change l’intelligence artificielle pour Conexance ?",
      r: "Deux effets contraires. Elle banalise la modélisation : c’est pourquoi nous classons ce savoir-faire comme un avantage temporaire. Mais elle augmente le besoin de données fiables, ce qui revalorise le référentiel. D’où nos options : une version de MyModel assistée par IA et des jeux de données agrégées pour les équipes d’analyse.",
      piege: "Relier à la carte 5 : l’avantage est dans l’actif." }
  ]
};
