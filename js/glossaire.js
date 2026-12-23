/* Glossaire : terme, domaine (c = ciel, i = IA, p = programmation et maths), définition, activité où on le manipule. */
'use strict';
O.GLOSSAIRE = `
Année-lumière|c|Distance parcourue par la lumière en un an : 9 460 milliards de kilomètres. C'est une distance, pas une durée.|planetarium
Unité astronomique (UA)|c|Distance moyenne de la Terre au Soleil : 149,6 millions de kilomètres.|systeme
Parsec|c|Distance à laquelle le rayon de l'orbite terrestre paraît sous un angle d'une seconde d'arc : 3,26 années-lumière.|ia-1
Parallaxe|c|Une étoile proche semble se balancer quand la Terre change de côté du Soleil. La parallaxe est la moitié de ce balancement. Distance (en parsecs) = 1 / parallaxe (en secondes d'arc).|q-etoile
Seconde d'arc|c|Un degré partagé en 3 600. L'épaisseur d'un cheveu vue à une vingtaine de mètres.|planetarium
Magnitude|c|Mesure de l'éclat, à l'envers : plus elle est petite, plus l'astre brille. Cinq magnitudes d'écart, c'est un rapport de cent.|accueil
Magnitude absolue|c|Magnitude qu'aurait l'étoile si on la plaçait à 10 parsecs. Elle permet de comparer les étoiles à égalité.|hr
Luminosité|c|Énergie totale rayonnée par une étoile chaque seconde, dans toutes les directions.|hr
Azimut|c|Direction mesurée sur l'horizon : 0° au nord, 90° à l'est, 180° au sud, 270° à l'ouest.|chasse
Hauteur|c|Angle entre l'horizon et un astre : 0° au ras du sol, 90° au zénith.|naufrage
Zénith|c|Le point du ciel juste au-dessus de ta tête. Le mot vient de l'arabe samt ar-ra's, la direction de la tête.|planetarium
Ascension droite et déclinaison|c|La longitude et la latitude des étoiles. Elles ne changent presque pas d'une nuit à l'autre.|astrolabe
Équateur céleste|c|L'équateur de la Terre prolongé jusque sur le ciel. Orion le chevauche.|astrolabe
Écliptique|c|Le chemin apparent du Soleil devant les étoiles en un an. Les planètes ne s'en éloignent jamais beaucoup.|zodiaque
Équinoxe|c|Instant où le Soleil traverse l'équateur céleste : le jour et la nuit durent à peu près douze heures partout.|zodiaque
Précession des équinoxes|c|Lente rotation de l'axe de la Terre, comme une toupie : un tour en 26 000 ans environ.|zodiaque
Méridien|c|Ligne nord-sud qui passe par le zénith. Un astre y atteint sa hauteur maximale ; de l'autre côté du pôle, sa hauteur minimale.|naufrage
Jour sidéral|c|Durée d'un tour de la Terre par rapport aux étoiles : 23 h 56 min 4 s.|astrolabe
Constellation|c|Une des 88 régions officielles du ciel. Ses étoiles ont l'air voisines, mais sont souvent à des distances très différentes.|chasse
Amas ouvert|c|Quelques centaines ou milliers d'étoiles jeunes nées ensemble, comme les Pléiades.|hr
Amas globulaire|c|Boule de centaines de milliers d'étoiles très vieilles, en orbite autour de la galaxie.|galerie
Nébuleuse|c|Nuage de gaz et de poussière. Les étoiles y naissent, d'autres y meurent.|galerie
Nébuleuse planétaire|c|Gaz soufflé par une étoile mourante de la taille du Soleil. Aucun rapport avec une planète, malgré son nom.|galerie
Diagramme de Hertzsprung-Russell|c|Graphique qui place les étoiles selon leur température et leur luminosité. On y lit leur âge et leur avenir.|hr
Séquence principale|c|La bande du diagramme où vivent les étoiles qui fusionnent leur hydrogène, comme le Soleil. Elles y passent 90 % de leur vie.|hr
Géante rouge|c|Étoile en fin de vie, gonflée et refroidie en surface, comme Aldébaran.|hr
Naine blanche|c|Cadavre d'une étoile comme le Soleil : la masse d'un soleil dans la taille de la Terre.|hr
Étoile à neutrons|c|Reste d'une étoile massive : plus d'une masse solaire dans une boule d'une vingtaine de kilomètres.|fermi
Pulsar|c|Étoile à neutrons dont le faisceau balaie la Terre à chaque tour, comme un phare. Le premier a été repéré en 1967 par Jocelyn Bell.|signal
Supernova|c|Explosion d'une étoile. Pendant quelques semaines, elle peut briller autant que sa galaxie entière.|galerie
Fusion nucléaire|c|Des noyaux légers s'unissent et libèrent de l'énergie. Dans le Soleil, l'hydrogène devient hélium.|q-sol
Trou noir|c|Région d'où rien ne ressort, pas même la lumière. Le Soleil devrait tenir dans un rayon de 3 km pour en devenir un.|trou-noir
Horizon des événements|c|La frontière du trou noir. On peut la franchir dans un seul sens.|trou-noir
Rayon de Schwarzschild|c|Rayon de l'horizon d'un trou noir qui ne tourne pas : 2GM/c², environ 3 km par masse solaire.|trou-noir
Disque d'accrétion|c|Gaz qui tourne et chauffe avant de tomber dans un trou noir. C'est lui qui brille.|trou-noir
Lentille gravitationnelle|c|Une masse courbe l'espace, donc le trajet de la lumière qui passe près d'elle.|trou-noir
Onde gravitationnelle|c|Vibration de l'espace lui-même, détectée pour la première fois en 2015 par LIGO.|q-hist
Effet Doppler|c|Une source qui s'approche paraît plus bleue, une source qui s'éloigne plus rouge. Le décalage donne la vitesse.|spectres
Spectre|c|La lumière étalée par couleur. Ses raies sont la signature des atomes.|spectres
Raie d'absorption|c|Couleur manquante dans un spectre, avalée par un atome précis sur le trajet.|spectres
Corps noir|c|Objet idéal dont la couleur ne dépend que de sa température. Les étoiles en sont proches.|spectres
Loi de Wien|c|Plus un corps est chaud, plus sa lumière est bleue : λmax = 2 898 / T, en micromètres et kelvins.|spectres
Exoplanète|c|Planète qui tourne autour d'une autre étoile que le Soleil. On en a confirmé plus de six mille.|exoplanetes
Transit|c|Passage d'une planète devant son étoile, dont l'éclat baisse un peu. La baisse donne la taille de la planète.|exoplanetes
Zone habitable|c|Distances où de l'eau liquide pourrait exister en surface. Habitable ne veut pas dire habité.|exoplanetes
Lois de Kepler|c|Ellipses, aires égales, et a³ = T² pour les objets en orbite autour du Soleil (en UA et en années).|systeme
Excentricité|c|Mesure de l'aplatissement d'une orbite : 0 pour un cercle, presque 1 pour une ellipse très allongée.|systeme
Périhélie et aphélie|c|Points de l'orbite le plus proche et le plus lointain du Soleil. La Terre est au périhélie début janvier.|systeme
Vitesse de libération|c|Vitesse minimale pour s'échapper d'un astre sans moteur : 11,2 km/s depuis la Terre.|fronde
Assistance gravitationnelle|c|Frôler une planète pour changer de vitesse ou de direction sans dépenser de carburant. Voyager 2 l'a fait quatre fois.|fronde
Delta-v|c|Le budget de vitesse d'une fusée : tout ce que ses moteurs peuvent ajouter ou retirer.|alunissage
Force de marée|c|Différence d'attraction entre deux côtés d'un même corps. Elle varie comme l'inverse du cube de la distance.|zodiaque
Galaxie|c|Des centaines de millions à des milliers de milliards d'étoiles tenues ensemble par la gravité. La nôtre en compte de 100 à 400 milliards.|galaxies
Matière noire|c|Matière invisible, déduite de sa gravité. Elle serait cinq fois plus abondante que la matière ordinaire. Personne ne sait ce que c'est.|q-cosmo
Loi de Hubble-Lemaître|c|Plus une galaxie est loin, plus elle s'éloigne vite : v = H₀ d. L'Univers est en expansion.|ia-1
Fond diffus cosmologique|c|La plus vieille lumière qu'on puisse voir, émise 380 000 ans après le Big Bang.|q-cosmo
Télescope Webb (JWST)|c|Miroir de 6,5 m, en infrarouge, à 1,5 million de kilomètres de la Terre. En service depuis 2022.|galerie
Astrolabe|c|Carte du ciel en laiton qui donne l'heure, la direction et la hauteur des astres. Perfectionné par les savants du monde musulman.|astrolabe
Sextant|c|Instrument à miroirs qui mesure la hauteur d'un astre au-dessus de l'horizon, même sur un bateau qui bouge.|naufrage
Modèle|i|Une fonction avec des réglages : on lui donne une entrée, elle calcule une sortie.|ia-1
Paramètre, ou poids|i|Un des nombres réglés pendant l'apprentissage. MiniVerne en a 1,58 million, GPT-3 175 milliards.|ia-1
Fonction de perte|i|Le nombre qui mesure à quel point le modèle se trompe. Apprendre, c'est le faire descendre.|ia-1
Descente de gradient|i|On calcule dans quel sens la perte augmente, et on fait un petit pas en sens inverse. Puis on recommence.|ia-2
Gradient|i|La liste des pentes : une par paramètre. Elle indique la direction où la perte monte le plus vite.|ia-2
Taux d'apprentissage|i|La longueur du pas. Trop petit, on n'arrive jamais ; trop grand, on rebondit et on diverge.|ia-2
Neurone artificiel|i|Une somme pondérée, un biais, une fonction d'activation. Il sépare le plan par une droite.|ia-3
Fonction d'activation|i|La courbe appliquée après la somme (ReLU, sigmoïde…). Sans elle, empiler des couches ne servirait à rien.|ia-3
Biais (d'un neurone)|i|Nombre ajouté à la somme : il déplace le seuil. À ne pas confondre avec les biais des données.|ia-3
Couche cachée|i|Neurones situés entre l'entrée et la sortie. Ils fabriquent des caractéristiques intermédiaires.|ia-4
Apprentissage profond|i|L'usage de réseaux à nombreuses couches, chacune travaillant sur ce que la précédente a trouvé.|ia-4
Rétropropagation|i|Calcul de la part de chaque poids dans l'erreur, de la sortie vers l'entrée, par la règle de dérivation en chaîne.|ia-5
Surapprentissage|i|Le modèle apprend les exemples par cœur, bruit compris, et échoue sur du neuf.|ia-6
Ensemble de test|i|Données jamais montrées pendant l'apprentissage. C'est la seule vraie note.|ia-6
Régularisation|i|Toute méthode qui empêche le modèle de trop coller aux exemples : poids limités, arrêt anticipé, plus de données.|ia-6
Convolution|i|Une petite grille de poids qu'on promène sur l'image. La même partout : elle trouve un motif où qu'il soit.|ia-7
Filtre, ou noyau|i|La petite grille de la convolution. Certains détectent les bords, d'autres les points.|ia-7
Softmax|i|Transforme des scores en probabilités positives dont la somme vaut 1.|ia-8
Exemple adversarial|i|Image modifiée de façon presque invisible pour tromper un réseau.|ia-8
Token|i|Morceau de texte que lit un modèle de langage : un mot, un bout de mot, un signe.|ia-9
Vecteur de sens (embedding)|i|Liste de nombres qui représente un mot. Des mots voisins par le sens ont des vecteurs voisins.|ia-10
Cosinus de similarité|i|Mesure de l'accord entre deux vecteurs : 1 s'ils pointent dans le même sens, 0 s'ils sont perpendiculaires.|ia-10
Attention|i|Chaque token pèse l'importance des autres et mélange leurs informations. Le cœur des transformers.|ia-11
Transformer|i|Architecture publiée en 2017, faite de couches d'attention et de petits réseaux. ChatGPT, Claude et MiniVerne en sont.|ia-11
Modèle de langage|i|Modèle entraîné à prédire le token suivant.|ia-12
Température|i|Réglage du hasard au moment d'écrire : basse, le texte est prudent ; haute, il est surprenant.|ia-12
Perplexité|i|Nombre de suites entre lesquelles le modèle hésite en moyenne. Plus elle est basse, mieux il prédit.|ia-12
Pré-entraînement|i|Première étape d'un grand modèle : deviner le token suivant sur des milliards de pages.|ia-13
Affinage (fine-tuning)|i|Deuxième entraînement, plus court, sur des exemples choisis.|ia-13
RLHF|i|Apprentissage par renforcement à partir de retours humains : des personnes comparent des réponses, et le modèle apprend leurs préférences.|ia-13
Loi d'échelle|i|Régularité observée : la perte baisse de façon prévisible quand on augmente la taille, les données et le calcul.|ia-13
Apprentissage par renforcement|i|Apprendre par essais et récompenses, sans corrigé.|ia-14
Q-learning|i|Apprendre combien vaut chaque action dans chaque situation, en supposant qu'on jouera ensuite au mieux.|rover
SARSA|i|Cousin prudent du Q-learning : il compte l'action qu'il va vraiment faire ensuite, faux pas compris. Son nom : situation, action, récompense, situation, action.|rover
Politique|i|La règle de conduite d'un agent : dans telle situation, faire telle action.|ia-14
Exploration et exploitation|i|Tester du nouveau ou profiter de ce qui marche déjà : le dilemme de tout apprentissage.|ia-14
Détournement de récompense|i|La machine maximise ce que tu as écrit, pas ce que tu voulais.|ia-14
Agent|i|Modèle qui agit en boucle : il réfléchit, appelle un outil, lit le résultat, recommence.|ia-15
Fenêtre de contexte|i|Tout le texte que le modèle peut lire d'un coup avant de répondre.|ia-15
RAG|i|Chercher d'abord les bons documents, puis répondre à partir d'eux.|ia-15
Injection de consignes|i|Texte piégé, caché dans une page ou un document, qui essaie de donner des ordres à un agent.|ia-15
Hallucination|i|Réponse inventée mais vraisemblable, donnée avec assurance.|ia-16
Biais (des données)|i|Déséquilibre présent dans les exemples et reproduit par le modèle.|ia-16
Calibration|i|Être sûr à 70 % et avoir raison 7 fois sur 10.|ia-16
Hypertrucage (deepfake)|i|Image, voix ou vidéo fabriquée pour faire croire à quelque chose qui n'a pas eu lieu.|ia-16
Algorithme|p|Suite d'instructions précises qui résout un problème. Le mot vient du nom d'al-Khwārizmī, savant de Bagdad au IXe siècle.|python
Variable|p|Un nom qui désigne une valeur en mémoire.|py-1
Boucle|p|Répéter des instructions, un nombre fixé de fois (for) ou tant qu'une condition est vraie (while).|py-4
Fonction|p|Un morceau de programme qui a un nom, des entrées et une sortie.|py-2
Vecteur|p|Liste ordonnée de nombres : une position, une vitesse, ou le sens d'un mot.|py-20
Matrice|p|Tableau de nombres. Multiplier par une matrice, c'est transformer un vecteur.|py-21
Dérivée|p|La pente d'une courbe en un point. Elle dit de combien la sortie bouge quand on touche un peu à l'entrée.|ia-2
Échelle logarithmique|p|Chaque graduation multiplie au lieu d'ajouter. Indispensable quand les nombres vont de l'atome à la galaxie.|fermi
Écart type|p|Mesure de la dispersion autour de la moyenne.|q-math
Méthode de Monte-Carlo|p|Calculer en tirant au hasard un très grand nombre de fois.|py-28
Binaire|p|Écriture des nombres avec 0 et 1 seulement. 13 s'écrit 1101.|signal
Nombre premier|p|Entier supérieur à 1, divisible seulement par 1 et par lui-même. Bon candidat pour un message que toute civilisation reconnaîtrait.|signal
`.trim().split('\n').map(l => { const [t, d, x, u] = l.split('|'); return { t, d, x, u }; });
