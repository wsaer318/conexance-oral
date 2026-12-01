// Contenu de l'oral, version diaporama du groupe : script et questions alignés sur « Analyse stratégique Conexance » (14 diapositives).
// « orateur » vaut 0, 1 ou 2 : la position dans la liste « membres ».
window.ORAL = {
  titre: "Comment transformer un avantage fondé sur les données d’achat et le courrier en une position durable ?",
  sousTitre: "Conexance by Choreograph · analyse stratégique · version diaporama du groupe",
  dureeCible: 600,
  cle: "conexance-groupe",
  lienCarte: "Analyse_strategique_Conexance.pdf#page={n}",
  vignette: "vignettes/d{nn}.png",
  membres: ["Vaneck Duramel DAGAR", "Alain Evina", "Linda Boukhit"],
  roles: [
    "L’entreprise, son avantage, le SWOT",
    "La démarche en cinq étapes",
    "Notre analyse et la conclusion"
  ],
  cartes: [
    {
      titre: "Ouverture", orateur: 0, duree: 20,
      ecran: "Diapositive de titre : la question posée et les trois noms.",
      script: [
        "Bonjour. Nous avons étudié Conexance by Choreograph, une entreprise lilloise du groupe WPP. Je précise que j’y travaille : notre analyse repose pourtant sur des sources publiques, que chacun peut vérifier.",
        "Notre question : comment transformer un avantage fondé sur les données d’achat et le courrier en une position durable ?"
      ],
      reperes: ["Dire d’emblée que l’analyse repose sur des sources publiques", "Regarder la salle, pas l’écran"]
    },
    {
      titre: "Le plan", orateur: 0, duree: 10,
      ecran: "Plan en cinq parties numérotées.",
      script: [
        "Nous suivrons cinq temps : l’entreprise, son avantage concurrentiel, le SWOT, l’analyse stratégique en cinq étapes, puis nos recommandations. Je présente les trois premiers, Alain la démarche, Linda nos recommandations."
      ],
      reperes: ["Ne pas lire les cinq titres un par un", "Annoncer qui parle ensuite"]
    },
    {
      titre: "Description de l’entreprise", orateur: 0, duree: 40,
      ecran: "Frise en cinq dates (2006 à 2025) et trois chiffres : 32 salariés, 4,2 M€, deux territoires.",
      script: [
        "Conexance naît à Lille en 2006. WPP, l’un des premiers groupes publicitaires mondiaux, la rachète en 2016. En 2022, la société prend le nom de Choreograph, la marque de données de WPP ; la marque Conexance revient en 2024, et en 2025 l’entreprise rejoint WPP Media, le nouveau nom de GroupM.",
        "Trois chiffres la résument : 32 salariés en moyenne en 2025, 4,2 millions d’euros de chiffre d’affaires, soit 37 % de moins qu’en 2021, et deux territoires, la France et le Royaume-Uni, où elle anime la coopérative i-Behaviour.",
        "Retenez cette tension : une entreprise de vingt ans, reconnue dans son métier, dont les ventes ont reculé d’un tiers en quatre ans et qui a perdu 499 000 euros en 2025."
      ],
      reperes: ["Insister sur −37 %, le chiffre qui pose le problème", "La perte de 2025 vient des comptes déposés en juillet 2026", "Londres figure sur la diapositive mais pas dans le rapport, faute de source publique : à confirmer avant l’oral"]
    },
    {
      titre: "Le modèle : une coopérative de données", orateur: 0, duree: 45,
      ecran: "Boucle de l’effet de réseau avec ses deux freins ; trois étapes numérotées ; les sept opérations.",
      script: [
        "Le métier est peu connu. Des enseignes de la vente à distance, de la presse ou du secteur caritatif confient à Conexance l’historique d’achat de leurs clients. Conexance rapproche ces fichiers et construit des modèles ; aucun membre ne voit les données des autres. En retour, chaque enseigne peut recruter, réactiver ou mieux connaître ses clients, à travers sept opérations, de la prospection au matchback.",
        "Le schéma montre l’effet de réseau : plus d’enseignes, plus de transactions observées, des modèles plus précis, des campagnes plus rentables, donc plus d’enseignes.",
        "Deux freins peuvent l’enrayer : une enseigne peut garder ses données pour sa propre régie, le retail media ; et si le courrier recule, l’adhésion perd de son intérêt."
      ],
      reperes: ["Suivre la boucle dans le sens des flèches", "« Coopérative » décrit l’échange, pas la forme juridique (c’est une SASU)"]
    },
    {
      titre: "L’avantage concurrentiel", orateur: 0, duree: 45,
      ecran: "Tableau des quatre ressources face aux trois critères d’un avantage durable ; bandeau −24,6 %.",
      script: [
        "Pour compter, l’avantage de Conexance doit être durable, défendable et tenable. Nous avons testé quatre ressources. Seul le référentiel mutualisé d’achats réels passe les trois critères : c’est la ressource clé. Le savoir-faire de modélisation est imitable, surtout avec l’IA. Les relations avec les enseignes sont un atout. L’adossement à WPP Media reste peu exploité.",
        "Ce que les concurrents n’ont pas : des transactions constatées, chez des centaines d’enseignes à la fois, et non des données déclarées.",
        "Cet avantage a été construit avec le courrier, mais il ne s’y réduit pas : il tient aux données et à la confiance des membres qui les partagent. C’est aussi sa limite : le courrier a perdu 24,6 % de ses volumes entre 2021 et 2025, et tout repose sur cette confiance."
      ],
      reperes: ["Montrer la ligne « ressource clé » sur le tableau", "Le −24,6 % vient de l’ARCEP (volumes de publicité adressée)"]
    },
    {
      titre: "Le SWOT", orateur: 0, duree: 50,
      ecran: "Matrice SWOT en quatre cases et lecture croisée en bas.",
      script: [
        "En forces : un référentiel unique d’achats réels, plusieurs bases mutualisées, une offre complète et vingt ans d’expertise en modélisation. En faiblesses : des ventes en recul de 37 %, une perte en 2025, une dépendance au courrier et une marque changée deux fois.",
        "Côté externe, l’opportunité majeure est la réforme du démarchage téléphonique : depuis août 2026, il exige le consentement préalable, et des budgets de conquête pourraient chercher un autre canal, ce qui reste à vérifier. S’y ajoutent la croissance du retail media et le besoin de données fiables pour l’IA. Les menaces : le recul du courrier, un droit plus strict, de grands concurrents et les arbitrages de WPP.",
        "La lecture croisée donne trois priorités : saisir la réforme, prouver la performance, réduire la dépendance au courrier. Je laisse la parole à Alain pour la démarche en cinq étapes."
      ],
      reperes: ["Finir sur les trois priorités, puis passer la parole", "La réforme du téléphone est une opportunité à tester, pas un report de budgets prouvé"]
    },
    {
      titre: "Étape 1 · La segmentation", orateur: 1, duree: 40,
      ecran: "Le référentiel au centre, quatre domaines d’activité stratégique autour, Lille et Londres.",
      script: [
        "Première étape : découper l’entreprise en domaines d’activité stratégique, là où les facteurs clés de succès changent. Nous en retenons quatre.",
        "La prospection par courrier en France, qui se gagne sur la fraîcheur des achats, le taux de retour, le prix au mille et la conformité. La connaissance et la réactivation client, qui se gagnent sur la qualité prédictive et l’autonomie, avec MyModel. Les produits de données vendus sur Snowflake, qui reposent sur les droits d’usage et l’interopérabilité. Et i-Behaviour au Royaume-Uni, avec les facteurs du courrier mais un autre cadre juridique.",
        "Les quatre puisent dans le même socle : le référentiel, les méthodes et l’équipe."
      ],
      reperes: ["Le Royaume-Uni est isolé parce que le droit et les concurrents y changent", "Les comptes ne ventilent pas le chiffre d’affaires par domaine"]
    },
    {
      titre: "Étape 2 · L’analyse concurrentielle", orateur: 1, duree: 55,
      ecran: "À gauche, les quatre domaines sur le cycle de vie ; à droite, les six forces notées de 0 à 9, total 35 sur 54.",
      script: [
        "Le cycle de vie montre un portefeuille déséquilibré : les produits de données en introduction, la connaissance client en croissance, le Royaume-Uni en maturité, et la prospection par courrier, sans doute l’essentiel du chiffre d’affaires, en déclin. Un déclin lent : −3,9 % en 2025, contre −9,9 % en 2024.",
        "Sur le courrier, nous avons noté les cinq forces de Porter et les pouvoirs publics de 0 à 9. Les pressions les plus fortes viennent des substituts, l’e-mail, les réseaux sociaux et le retail media, à 8, et des clients, qui comparent facilement les coûts, à 7. Les nouveaux entrants pèsent peu, à 3 : réunir des centaines d’enseignes prend des années. Le total est de 35 sur 54.",
        "Conclusion : la trésorerie vient d’un marché en déclin lent, et la rentabilité du courrier dépend de la preuve de sa performance."
      ],
      reperes: ["Les notes sont des estimations argumentées, pas des mesures", "Lire seulement les deux barres rouges et la grise"]
    },
    {
      titre: "Étape 3 · La stratégie générique", orateur: 1, duree: 35,
      ecran: "Matrice des quatre stratégies génériques ; la niche par la différenciation est cochée.",
      script: [
        "Troisième étape : quelle stratégie générique ? La domination par les coûts est hors de portée : avec 4,2 millions d’euros de chiffre d’affaires, contre 83 millions pour MV Group, Conexance n’a pas les volumes, et l’affranchissement ne dépend pas d’elle.",
        "Nous retenons une différenciation sur une niche : les annonceurs qui recrutent leurs clients à distance. La différence repose sur trois éléments : des achats réels, une performance prouvée et la conformité. Prouvée veut dire mesurée avec un groupe témoin, pour ne compter que les clients que le courrier a vraiment apportés."
      ],
      reperes: ["Le risque à éviter : baisser les prix tout en se disant haut de gamme", "MV Group : chiffre d’affaires 2023"]
    },
    {
      titre: "Étape 4 · Le portefeuille", orateur: 1, duree: 45,
      ecran: "Matrice BCG : le courrier en vache à lait, connaissance client et produits de données en dilemmes, le Royaume-Uni en poids mort.",
      script: [
        "Quatrième étape : arbitrer entre les domaines avec la matrice BCG. Les positions sont qualitatives, car ni les parts de marché ni les ventes par domaine ne sont publiées.",
        "Sur le courrier, Conexance est leader de sa niche, les données d’achat mutualisées, même si elle reste petite face à l’ensemble des fichiers de prospection. Trois orientations. Consolider le courrier, la vache à lait, qui doit financer le reste. Investir dans la connaissance client et les produits de données, deux dilemmes sur des marchés en croissance. Arbitrer le Royaume-Uni : mutualiser davantage avec la France, ou céder.",
        "Vu du groupe WPP, nous recommandons un partenariat encadré avec WPP Media plutôt qu’une cession, avec un contrat d’objectifs. La neutralité vis-à-vis des enseignes membres est ce qui rend le partage de données possible."
      ],
      reperes: ["Dire que la vache à lait est en perte en 2025 : d’où l’équilibre d’abord", "Partenariat avant intégration : la confiance des membres est l’actif"]
    },
    {
      titre: "Étape 5 · Les voies de développement", orateur: 1, duree: 50,
      ecran: "Matrice d’Ansoff : quatre voies notées sur 25 (21, 20, 18, 13).",
      script: [
        "Dernière étape : les voies de développement, classées avec la matrice d’Ansoff et notées sur cinq critères : attrait du marché, cohérence avec l’avantage, faisabilité, risque et rapidité.",
        "Deux priorités. La pénétration du marché, 21 sur 25 : recruter des adhérents dans les secteurs actuels grâce à la preuve de performance. Le développement de produits, 20 sur 25 : digitaliser l’offre, avec des ciblages activables en e-mail, sur les réseaux sociaux et en bannières grâce à WPP Media, MyModel enrichi par l’IA et des jeux de données.",
        "Ensuite, le développement de marchés, 18 sur 25 : de nouvelles bases sectorielles, dans l’assurance, l’énergie ou la restauration, et d’autres pays européens. Enfin la diversification, 13 sur 25 : un commerce media mutualisé, que nous gardons au stade de pilote. Linda va maintenant présenter nos recommandations."
      ],
      reperes: ["Un point d’écart entre 21 et 20 : les deux priorités avancent ensemble", "Attrait de 5 pour le digital : c’est la taille du marché ; sa forte concurrence est comptée dans la faisabilité et le risque", "Pour l’e-mail, seulement avec un consentement qui couvre cet usage"]
    },
    {
      titre: "Remédier aux points faibles", orateur: 2, duree: 45,
      ecran: "Trois réponses numérotées : rentabiliser le courrier, rendre la différence visible, au moins 1,5 M€ hors courrier.",
      script: [
        "Nous répondons d’abord aux points faibles : rentabiliser et prouver, puis diversifier.",
        "Première réponse : rentabiliser le courrier. Le levier le plus sûr est de vendre davantage à chaque adhérent, avec des campagnes mesurées par groupe témoin dès 2027. Les annonceurs qui recrutaient par téléphone sont une cible complémentaire, à tester. Il faut aussi comprendre la hausse des charges externes, qui explique l’essentiel de la perte de 2025.",
        "Deuxième réponse : rendre la différence visible, avec une marque enfin stabilisée et un baromètre annuel de la performance du courrier ciblé.",
        "Troisième réponse : réaliser au moins 1,5 million d’euros hors courrier en 2029, avec des offres nouvelles, lancées après 2026. Un montant en euros, et non un pourcentage, parce qu’un pourcentage pourrait monter simplement parce que le courrier s’effondre."
      ],
      reperes: ["Les repères sont à recalibrer avec les données internes", "Charges externes : +358 k€ en 2025, nature non détaillée dans l’annexe"]
    },
    {
      titre: "Management et autres voies", orateur: 2, duree: 70,
      ecran: "Diagnostic en une ligne, quatre cercles (vision, organisation, performance, culture), puis la démarche d’exploration et ses pilotes.",
      script: [
        "Côté management, nous relevons quatre difficultés : une marque changée deux fois, une gouvernance lointaine, une fatigue de la transformation dans le groupe et des équipes cloisonnées. Ce sont des hypothèses tirées de faits publics, à confronter aux équipes.",
        "Nous proposons une réponse par facette du management stratégique. Une vision, Conexance 2029. Une organisation avec un mandat clair pour le président. La performance pilotée par un contrat d’objectifs de trois ans avec WPP Media, qui répond au problème d’agence entre l’actionnaire et l’équipe locale. Et une culture appuyée sur des parcours de carrière et un comité des adhérents.",
        "Pour explorer d’autres voies, nous repérons les occasions, nous en testons deux par an au plus, avec des critères d’arrêt fixés à l’avance, et nous ne généralisons que ce qui réussit. Premier pilote, en 2028 : un commerce media mutualisé avec cinq à dix adhérents, parce que c’est l’hypothèse la plus incertaine et qu’on peut la tester avec un engagement limité. Ensuite, les données pour l’IA et un MyModel conversationnel. Puis la Belgique. Les pilotes de données commencent par une analyse juridique : vendre des données à des tiers ferait de Conexance un responsable de traitement, et non plus un simple sous-traitant."
      ],
      reperes: ["Deux pilotes par an : une équipe de 32 personnes ne peut pas faire plus", "Dire « hypothèses » pour le diagnostic de management"]
    },
    {
      titre: "Conclusion : cinq recommandations", orateur: 2, duree: 50,
      ecran: "Cinq recommandations, feuille de route 2027-2029, quatre repères, citation finale.",
      script: [
        "En conclusion, cinq recommandations : consolider le courrier ; réinvestir dans la connaissance client et les données ; s’appuyer sur WPP en restant neutre ; clarifier le management ; explorer par des pilotes.",
        "Le calendrier tient en trois temps : stabiliser en 2027, innover et tester en 2028, généraliser en 2029. Nos repères : l’équilibre dès 2027, environ 5 millions d’euros de chiffre d’affaires en 2029, au moins 1,5 million d’offres nouvelles hors courrier et un excédent brut d’exploitation d’au moins 10 %. Le financement suit le même ordre : la marge du courrier une fois l’équilibre retrouvé, puis une enveloppe négociée avec WPP, et sinon une reprise par un tiers.",
        "L’avenir de Conexance dépend moins du courrier que de sa capacité à rester l’endroit où des enseignes concurrentes acceptent de mettre leurs données en commun. Merci de votre attention, nous répondons à vos questions."
      ],
      reperes: ["Dire la dernière phrase lentement, sans regarder l’écran", "5 M€ en 2029 : le niveau de 2023, soit +18 % par rapport à 2025"]
    }
  ],
  questions: [
    { orateur: 0, q: "Vous travaillez chez Conexance : votre analyse n’est-elle pas biaisée ?",
      r: "C’est pour cette raison que nous nous sommes limités aux sources publiques : registres légaux, comptes déposés, communiqués de WPP, observatoires de l’ARCEP et du SRI, pages de la CNIL. Seule la description des types d’opérations s’appuie aussi sur une présentation interne non confidentielle. Aucun chiffre interne n’est utilisé, et nos positionnements sont présentés comme des estimations.",
      piege: "Ne donner aucune information interne non publique, même pour répondre à une question précise." },
    { orateur: 0, q: "Pourquoi parler de « coopérative » alors que la société est une SASU, filiale de WPP ?",
      r: "Le mot décrit le mode d’échange, pas la forme juridique. Les membres apportent leurs données et reçoivent des services en retour ; ils ne détiennent aucune part du capital. Le seul associé est WPP France Holdings.",
      piege: "Ne pas laisser croire que les membres sont actionnaires." },
    { orateur: 0, q: "D’où viennent vos chiffres financiers, et jusqu’où sont-ils fiables ?",
      r: "Les montants de 2021 à 2023 viennent des indicateurs publiés par Pappers à partir des comptes déposés. Ceux de 2024 et 2025 viennent des comptes 2025, approuvés le 30 juin 2026 et certifiés par le commissaire aux comptes. Le chiffre d’affaires de 2024 apparaît dans leur colonne comparative. Les chiffres antérieurs viennent de la presse et ne sont pas audités.",
      piege: "Les comptes couvrent toute la société, sans ventilation par activité." },
    { orateur: 0, q: "Le RGPD n’interdit-il pas de mettre en commun les données de clients de plusieurs enseignes ?",
      r: "Non, mais il l’encadre. Chaque enseigne reste responsable de traitement et Conexance agit comme sous-traitant, sur ses instructions. Pour le courrier, la prospection peut reposer sur l’intérêt légitime, à condition d’informer les personnes et de leur permettre de s’opposer simplement. Les canaux électroniques exigent, eux, un consentement.",
      piege: "Ne pas dire qu’il n’y a aucune contrainte : la vigilance reste constante." },
    { orateur: 0, q: "Les ventes baissent de 37 % alors que la publicité adressée ne recule que de 25 %. Comment l’expliquez-vous ?",
      r: "Les comptes ne permettent pas de trancher, car ils ne ventilent les ventes ni par activité ni par client. Un indice existe : un quart du chiffre d’affaires était déclaré à l’export en 2023, et tout est classé en France en 2025. Le reste relève d’hypothèses : prix, volumes par client, départs de membres.",
      piege: "Ne pas présenter une hypothèse comme une cause établie." },
    { orateur: 0, q: "Pourquoi l’adossement à WPP Media est-il « peu exploité » ?",
      r: "Parce qu’aucun budget d’investissement ni projet commun n’est public. Le plan stratégique de WPP de février 2026 met en avant Open Intelligence, construit sur InfoSum, sans citer Choreograph, et le groupe cède des actifs non stratégiques. L’accès aux grands annonceurs et aux canaux digitaux existe sur le papier ; il reste à l’organiser.",
      piege: "Rien de public n’indique que Conexance soit à vendre : ne pas le suggérer." },
    { orateur: 1, q: "Pourquoi isoler le Royaume-Uni comme un domaine à part ?",
      r: "Parce que plusieurs facteurs y changent à la fois : le droit applicable, le concurrent de référence, la coopérative Abacus d’Epsilon, et les enseignes qui alimentent i-Behaviour, qui sont britanniques. Les méthodes, la plateforme et l’équipe restent communes avec la France.",
      piege: "La part du Royaume-Uni dans les ventes n’est pas publiée : ne pas l’estimer de mémoire." },
    { orateur: 1, q: "Comment avez-vous attribué les notes des cinq forces ?",
      r: "De 0 pour une pression nulle à 9 pour une pression maximale. Chaque note est justifiée par un fait : la progression de la publicité digitale pour les substituts, la facilité de comparer les coûts au mille pour les clients, la taille de MV Group pour la rivalité. Le total de 35 sur 54 indique une pression moyenne à forte.",
      piege: "Reconnaître que ce sont des estimations argumentées, à confronter à des entretiens." },
    { orateur: 1, q: "Le courrier est-il vraiment une vache à lait, alors que l’entreprise perd de l’argent ?",
      r: "La matrice classe un domaine selon la croissance de son marché et sa part relative, pas selon sa rentabilité réelle. Le courrier est bien en position forte sur sa niche, sur un marché qui recule, mais les comptes 2025 montrent une perte de 499 000 euros. C’est pourquoi le retour à l’équilibre dès 2027 passe avant les investissements.",
      piege: "Ne pas défendre la matrice au-delà de ce qu’elle mesure." },
    { orateur: 1, q: "Comment avez-vous obtenu 21, 20, 18 et 13 sur 25 ?",
      r: "Chaque voie est notée de 1 à 5 sur cinq critères : attrait du marché, cohérence avec l’avantage, faisabilité, maîtrise du risque et rapidité. Le détail figure dans la figure 11 du rapport. La pénétration a la note maximale en cohérence, faisabilité et rapidité, mais seulement 2 en attrait, parce que ses secteurs reculent. Le développement de produits a le profil inverse : 5 en attrait, une mise en œuvre moins directe. La diversification est la plus risquée et la plus lente : 2 en risque, 1 en rapidité.",
      piege: "Un point d’écart entre 21 et 20 ne départage pas vraiment : les deux priorités avancent ensemble." },
    { orateur: 1, q: "Conexance est petite face à MV Group, mais leader dans votre matrice BCG : n’est-ce pas contradictoire ?",
      r: "Non, parce que les deux comparaisons ne portent pas sur le même marché. Face à l’ensemble des fichiers de prospection, Conexance est petite : 4,2 millions d’euros, contre 83 pour MV Group. Mais sur la niche des données d’achat mutualisées entre enseignes, nous ne lui avons pas trouvé de rival en France : elle y est leader. C’est cette niche que nous plaçons dans la matrice, et sa croissance est approchée par celle du courrier adressé.",
      piege: "Dire clairement quelle définition du marché on retient, et pourquoi." },
    { orateur: 1, q: "Le marché digital subit la plus forte pression, 41 sur 54, et vous lui donnez pourtant 5 en attrait ?",
      r: "L’attrait mesure la taille et la croissance du marché visé, et la publicité digitale progresse de 11 % par an. La pression concurrentielle n’est pas oubliée : elle est comptée dans la faisabilité et dans le risque, notés 4 et 3. C’est pour cela que nous passons par les outils de WPP Media au lieu d’entrer seuls.",
      piege: "Ne pas confondre attrait du marché et facilité à y gagner." },
    { orateur: 1, q: "Digitaliser l’offre avec l’e-mail, n’est-ce pas contradictoire avec le droit de la prospection ?",
      r: "C’est la condition à respecter. L’e-mail de prospection exige un consentement, qui ne se transmet pas librement à des partenaires. Nous visons donc deux choses : activer les ciblages sur les plateformes publicitaires grâce aux outils de WPP Media, avec l’accord des adhérents, et n’utiliser l’e-mail que pour des adresses dont le consentement couvre cet usage.",
      piege: "Ne pas proposer de vendre des adresses e-mail de prospects : l’avantage juridique de Conexance est le courrier." },
    { orateur: 1, q: "Pourquoi un partenariat avec WPP Media plutôt qu’une intégration complète ?",
      r: "Parce que l’intégration peut détruire la valeur qu’elle cherche à exploiter. Des enseignes concurrentes acceptent de partager leurs données parce que Conexance est neutre. Si elles pensent que leurs données profitent au groupe ou à leurs concurrents, elles peuvent cesser de les fournir. Le partenariat est réversible ; l’intégration ne l’est pas.",
      piege: "L’intégration n’est pas exclue : elle vient ensuite, si les membres suivent et si la marge est meilleure." },
    { orateur: 2, q: "L’équilibre dès 2027, est-ce réaliste ?",
      r: "C’est un repère, pas une prévision. Les ventes se sont stabilisées en 2025 ; la perte vient surtout d’une hausse de 358 000 euros des charges externes, qu’il faut comprendre poste par poste. Le retour à l’équilibre d’exploitation viendrait d’abord de ces charges, puis de la mise en commun des fonctions support avec WPP Media et de ventes supplémentaires aux adhérents. Le téléphone n’est qu’un gain possible, non compté.",
      piege: "Ne pas promettre : les données internes peuvent conduire à recalibrer." },
    { orateur: 2, q: "Pourquoi fixer 1,5 M€ hors courrier, plutôt qu’un pourcentage ?",
      r: "Parce qu’un pourcentage peut s’améliorer sans que rien n’ait été construit : si le courrier s’effondre, la part du reste augmente mécaniquement. Un montant en euros oblige à créer réellement de nouveaux revenus. Et nous ne comptons que les offres lancées après 2026 : l’enrichissement ou la réactivation, qui existent déjà, n’entrent pas dans ce montant.",
      piege: "Réponse courte : c’est un argument de méthode, pas un chiffre interne." },
    { orateur: 2, q: "Qu’est-ce qu’un test avec groupe témoin, concrètement ?",
      r: "Chaque méthode, le ciblage Conexance et le ciblage habituel de l’enseigne, choisit ses foyers. Dans chaque sélection, une part tirée au hasard ne reçoit rien et sert de témoin. L’écart d’achats entre les foyers contactés et leur témoin donne les ventes réellement dues au courrier. On compare alors la marge supplémentaire par euro dépensé, après les coûts de données, d’impression et d’affranchissement. Le matchback actuel compte aussi les clients qui auraient acheté sans courrier ; le groupe témoin les écarte.",
      piege: "Ne pas confondre avec le matchback : c’est la différence qui fait la preuve." },
    { orateur: 2, q: "Que contiendrait le contrat d’objectifs avec WPP Media ?",
      r: "Trois ans, une revue trimestrielle et des points de décision annuels. Quatre indicateurs, dont deux en euros : la marge par domaine, le chiffre d’affaires hors courrier en euros, le volume et la fraîcheur des données apportées par les membres, le taux de renouvellement des campagnes. Le groupe obtient des engagements lisibles ; l’équipe locale obtient un budget protégé.",
      piege: "C’est la réponse au problème d’agence entre WPP et l’équipe locale." },
    { orateur: 2, q: "Pourquoi commencer par le commerce media, alors qu’il n’obtient que 13 sur 25 ?",
      r: "Justement parce que c’est un pilote, pas un investissement. C’est l’hypothèse la plus incertaine, et on peut la tester avec un engagement limité : quelques adhérents volontaires et un acheteur. Le retail media croît vite, mais près de 77 % de ses revenus viennent de la recherche sponsorisée sur les sites des distributeurs, un inventaire qu’une alliance d’enseignes moyennes ne possède pas. Un test limité avec cinq à dix adhérents et un critère d’arrêt écrit à l’avance dira si l’idée tient.",
      piege: "Ne pas le présenter comme une priorité : les priorités sont la pénétration et la digitalisation." },
    { orateur: 2, q: "Vendre des jeux de données ou faire du commerce media, est-ce compatible avec le statut de sous-traitant ?",
      r: "Pas en l’état. Aujourd’hui, Conexance traite les données sur instruction de chaque membre. Vendre des audiences ou des jeux de données à des tiers en ferait un responsable de traitement, ou un coresponsable avec les membres : il faudrait une base légale propre, une information des consommateurs et une analyse d’impact. C’est pourquoi ces pilotes commencent par une analyse juridique.",
      piege: "Ne pas répondre que « l’accord des membres » suffit." },
    { orateur: 2, q: "Pourquoi la Belgique ?",
      r: "Pour la proximité de langue et l’accès au réseau de WPP Media. Mais rien ne la désigne plus qu’un autre pays tant qu’aucun partenaire local ni premier client n’est identifié : c’est pourquoi elle vient en dernier dans l’ordre des pilotes.",
      piege: "Ne pas affirmer qu’un marché belge comparable existe : c’est à vérifier." },
    { orateur: 2, q: "Et si WPP décide de céder l’entreprise ?",
      r: "C’est l’un des risques de notre feuille de route. La réponse prévue est un plan de repli : avec l’accord de WPP, étudier une reprise par un tiers, par exemple par la direction avec un fonds, comme avant 2016, avec ses conditions et les acquéreurs possibles. La difficulté serait de financer une activité sur un marché en déclin et de perdre l’accès aux outils du groupe.",
      piege: "Rester factuel : aucune information publique n’annonce une cession." },
    { orateur: 2, q: "Que change l’intelligence artificielle pour Conexance ?",
      r: "Deux effets contraires. Elle banalise la modélisation : c’est pourquoi ce savoir-faire n’est qu’un avantage temporaire. Mais elle augmente le besoin de données fiables, ce qui revalorise le référentiel d’achats réels. D’où MyModel enrichi par l’IA, puis conversationnel, et les données pour l’IA en pilote.",
      piege: "Relier à l’avantage : il est dans l’actif, pas dans l’algorithme." }
  ]
};
