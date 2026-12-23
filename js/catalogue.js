/* Tout ce que la page propose. id = adresse ; ph = photons au plus ; g = groupe. */
'use strict';
{
  const a = (dom, g, id, ph, t, d) => O.cat.push({ id, dom, g, ph, t, d });
  a('ciel', 'labo', 'planetarium', 20, 'Le planétarium', '118 000 vraies étoiles, au-dessus de ta tête ou à Louxor, à n’importe quelle date.');
  a('ciel', 'jeu', 'chasse', 60, 'Chasse aux étoiles', 'Retrouve Véga, Antarès ou Orion dans le vrai ciel, contre la montre.');
  a('ciel', 'jeu', 'naufrage', 80, 'Le naufragé', 'Perdu en mer, un sextant et une montre : calcule où tu es.');
  a('ciel', 'labo', 'systeme', 40, 'Le système solaire de Kepler', 'Les planètes à leur place d’aujourd’hui, et les trois lois à vérifier toi-même.');
  a('ciel', 'jeu', 'fronde', 100, 'Fronde gravitationnelle', 'Douze missions : courbe ta trajectoire autour des planètes, comme Voyager.');
  a('ciel', 'labo', 'trou-noir', 40, 'Le trou noir', 'La lumière déviée calculée pixel par pixel, avec la relativité d’Einstein.');
  a('ciel', 'jeu', 'spectres', 80, 'Détective des spectres', 'De quoi est faite une étoile ? La réponse est dans les raies noires de sa lumière.');
  a('ciel', 'jeu', 'exoplanetes', 80, 'Chasseur d’exoplanètes', 'Trouve la planète cachée dans une courbe de lumière, puis mesure-la.');
  a('ciel', 'jeu', 'hr', 60, 'La vie des étoiles', 'Le diagramme de Hertzsprung-Russell avec de vraies données : date des amas d’étoiles.');
  a('ciel', 'labo', 'astrolabe', 80, 'L’astrolabe', 'L’ordinateur de poche des savants arabes : lis l’heure sur une étoile.');
  a('ciel', 'labo', 'eclipse', 40, 'L’éclipse du 2 août 2027', 'Six minutes de nuit en plein jour à Louxor : calcule ce que tu verras, ville par ville.');
  a('ciel', 'labo', 'galaxies', 30, 'Collision de galaxies', 'Lance deux galaxies l’une contre l’autre et regarde naître les bras de marée.');
  a('ciel', 'jeu', 'galerie', 60, 'L’œil de Webb', 'Photos de Webb et de Hubble : nébuleuse, amas, galaxie ? À toi le diagnostic.');
  a('ciel', 'jeu', 'fermi', 60, 'Ordres de grandeur', 'Combien d’étoiles, combien de grains de sable ? Estime comme Enrico Fermi.');
  a('ciel', 'jeu', 'signal', 80, 'Le signal', 'Un message venu d’ailleurs. Six énigmes pour le décoder, jusqu’à celui d’Arecibo.');
  const C = [
    ['Apprendre, c’est régler des boutons', 'Un modèle, une erreur, des réglages : la droite qui a révélé l’expansion de l’Univers.'],
    ['Descendre dans le brouillard', 'La descente de gradient : trouver le fond d’une vallée sans la voir.'],
    ['Un neurone, une frontière', 'Des poids, une somme, un seuil. Ce qu’un neurone sait faire, et ce qu’il ne pourra jamais.'],
    ['Plier l’espace', 'Plusieurs couches : un réseau que tu entraînes sous tes yeux.'],
    ['Qui est responsable de l’erreur ?', 'La rétropropagation, calculée à la main, nombre par nombre.'],
    ['Le piège du par cœur', 'Surapprentissage : pourquoi un élève parfait peut rater l’examen.'],
    ['Voir avec neuf nombres', 'La convolution : comment une machine trouve un bord, un cratère, une étoile.'],
    ['Reconnaître une constellation', 'Dessine, le réseau reconnaît. Puis trompe-le avec un léger bruit.'],
    ['Découper la langue', 'Les tokens : pourquoi une IA compte mal les lettres.'],
    ['Des mots sur une carte', 'Les vecteurs de sens : roi − homme + femme, calculé pour de vrai.'],
    ['À qui parle ce mot ?', 'L’attention, le mécanisme au cœur des transformers.'],
    ['Le mot suivant', 'MiniVerne : un vrai modèle de langage qui tourne dans cette page.'],
    ['De MiniVerne à Claude', 'Mille milliards de mots, des humains qui notent, une facture d’électricité.'],
    ['Apprendre par essais et erreurs', 'Récompense, politique, exploration : un rover apprend Mars tout seul.'],
    ['Donner des outils', 'Un agent qui calcule, cherche et agit. Et ce qu’il ne doit jamais croire.'],
    ['Ce qu’elle ne sait pas', 'Inventions, biais, secrets, triche : les limites, et ta méthode.']];
  C.forEach((c, i) => a('ia', 'chapitre', 'ia-' + (i + 1), 60, c[0], c[1]));
  a('ia', 'jeu', 'alunissage', 100, 'Alunissage : toi contre l’IA', 'Pose le module lunaire. Puis élève un réseau qui apprend à le poser mieux que toi.');
  a('ia', 'jeu', 'mot-cache', 60, 'Le mot caché', 'Chaque essai te dit si tu brûles, mesuré dans l’espace des sens.');
  a('ia', 'jeu', 'duel', 60, 'Bats MiniVerne', 'Devine le mot suivant dans Jules Verne. La machine joue la même partie.');
  a('ia', 'jeu', 'rover', 60, 'Le rover qui apprend', 'Dessine un terrain martien, règle la récompense, regarde-le trouver son chemin.');
  a('ia', 'jeu', 'arbre', 60, 'L’arbre de décision', 'Trie de vraies étoiles avec trois questions seulement. L’algorithme fait-il mieux ?');
  a('ia', 'jeu', 'mensonge', 60, 'Attrape l’erreur', 'Des réponses d’IA bien écrites, et fausses par endroits. Trouve où.');
  a('ia', 'jeu', 'agent', 80, 'Tu es l’agent', 'Cinq missions, quatre outils, un budget de tokens. Et des pièges.');
  a('ia', 'jeu', 'annotateur', 40, 'Tu dresses une IA', 'Choisis la meilleure réponse vingt fois. Puis découvre ce que tu lui as vraiment appris.');
}
