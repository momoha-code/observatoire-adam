/* Les 36 défis Python : titre, photons, leçon, départ, indices, solution, tests [expression, attendu, tolérance]. */
'use strict';
O.PYG = ['Les bases', 'Le ciel en Python', 'Apprendre à partir d’exemples', 'La langue', 'Voir et décider', 'Les grands défis'];
O.PY = [
  /* ---------- 1. Les bases ---------- */
  { t: 'La lumière du Soleil', ph: 10, l: `<p>Une <strong>variable</strong> est une boîte avec un nom. <code>distance = 149597870</code> range un nombre dans la boîte <code>distance</code>. Les opérations s'écrivent <code>+ - * /</code>, et <code>print(...)</code> affiche.</p><p>Range dans <code>minutes</code> le nombre de minutes que met la lumière pour venir du Soleil : distance divisée par vitesse, puis divisée par 60.</p>`, c: `distance = 149597870   # en kilomètres
vitesse = 299792       # en kilomètres par seconde

minutes = 0   # à toi de corriger cette ligne
print(minutes)
`, h: ['Remplace le 0 par un calcul qui utilise les deux variables.', '<code>distance / vitesse</code> donne des secondes. Il reste à diviser par 60.'], s: `distance = 149597870
vitesse = 299792

minutes = distance / vitesse / 60
print(minutes)
`, e: [['minutes', '8.3168', .001]] },
  { t: 'Une fonction', ph: 10, l: `<p>Une <strong>fonction</strong> est une petite machine : elle reçoit des valeurs, elle rend un résultat avec <code>return</code>.</p><pre>def double(x):
    return 2 * x</pre><p>La température d'une étoile se donne en kelvins. Écris <code>celsius(k)</code>, qui convertit : on enlève 273.15. En Python, la virgule des nombres est un point.</p>`, c: `def celsius(k):
    return 0

print(celsius(5772))   # la surface du Soleil
`, h: ['La ligne <code>return</code> doit contenir un calcul avec <code>k</code>.'], s: `def celsius(k):
    return k - 273.15

print(celsius(5772))
`, e: [['celsius(5772)', '5498.85', 1e-6], ['celsius(273.15)', '0', 1e-6], ['celsius(0)', '-273.15', 1e-6]] },
  { t: 'Classer une étoile', ph: 10, l: `<p>Un programme choisit avec <code>if</code>, <code>elif</code> (« sinon, si ») et <code>else</code> (« sinon »). N'oublie pas les deux-points et le décalage de quatre espaces.</p><p>Écris <code>type_spectral(t)</code> : au moins 30000 K c'est <code>'O'</code>, au moins 10000 <code>'B'</code>, 7500 <code>'A'</code>, 6000 <code>'F'</code>, 5200 <code>'G'</code>, 3700 <code>'K'</code>, et en dessous <code>'M'</code>.</p>`, c: `def type_spectral(t):
    if t >= 30000:
        return 'O'
    # continue ici
    return 'M'

print(type_spectral(5772))
`, h: ['Ajoute une ligne <code>elif t >= 10000:</code>, puis <code>return \'B\'</code> décalé dessous, et ainsi de suite.', 'Commence par la plus chaude : dès qu’une condition est vraie, les suivantes ne sont pas lues.'], s: `def type_spectral(t):
    if t >= 30000:
        return 'O'
    elif t >= 10000:
        return 'B'
    elif t >= 7500:
        return 'A'
    elif t >= 6000:
        return 'F'
    elif t >= 5200:
        return 'G'
    elif t >= 3700:
        return 'K'
    return 'M'

print(type_spectral(5772))
`, e: [['type_spectral(5772)', "'G'"], ['type_spectral(9940)', "'A'"], ['type_spectral(12100)', "'B'"], ['type_spectral(3500)', "'M'"], ['type_spectral(30000)', "'O'"], ['type_spectral(6500)', "'F'"], ['type_spectral(4300)', "'K'"]] },
  { t: 'Plier jusqu’à la Lune', ph: 10, l: `<p>La boucle <code>while</code> recommence tant que sa condition est vraie.</p><p>Une feuille de papier fait 0.1 mm d'épaisseur. Chaque pliage double l'épaisseur. Écris <code>pliages(cible)</code>, qui rend le nombre de pliages nécessaires pour atteindre ou dépasser <code>cible</code> millimètres. La Lune est à 384400 km, soit 384400000000 mm. Devine avant de lancer.</p>`, c: `def pliages(cible):
    epaisseur = 0.1
    n = 0
    while epaisseur < cible:
        # à compléter : deux lignes
        break
    return n

print(pliages(384400000000))
`, h: ['Dans la boucle, l’épaisseur est multipliée par 2 et <code>n</code> augmente de 1.', 'Retire <code>break</code> : il fait sortir de la boucle tout de suite.'], s: `def pliages(cible):
    epaisseur = 0.1
    n = 0
    while epaisseur < cible:
        epaisseur = epaisseur * 2
        n = n + 1
    return n

print(pliages(384400000000))
`, e: [['pliages(384400000000)', '42'], ['pliages(1)', '4'], ['pliages(0.05)', '0']] },
  { t: 'La plus brillante', ph: 10, l: `<p>Une <strong>liste</strong> range des valeurs dans l'ordre : <code>L = [1.25, 0.03, 0.77]</code>. <code>L[0]</code> est la première, <code>len(L)</code> le nombre d'éléments. <code>for m in L:</code> les parcourt une à une.</p><p>Plus la magnitude est petite, plus l'étoile brille. Écris <code>indice_plus_brillante(L)</code>, qui rend le <strong>numéro</strong> de la plus brillante. Sans utiliser <code>min</code>, pour apprendre.</p>`, c: `def indice_plus_brillante(L):
    meilleur = 0
    for i in range(len(L)):
        pass   # si L[i] est plus petit que L[meilleur], retiens i
    return meilleur

print(indice_plus_brillante([1.25, 0.03, 0.77, -0.05]))
`, h: ['Il faut un <code>if</code> dans la boucle : <code>if L[i] < L[meilleur]:</code>', 'Dans le <code>if</code> : <code>meilleur = i</code>.'], s: `def indice_plus_brillante(L):
    meilleur = 0
    for i in range(len(L)):
        if L[i] < L[meilleur]:
            meilleur = i
    return meilleur

print(indice_plus_brillante([1.25, 0.03, 0.77, -0.05]))
`, e: [['indice_plus_brillante([1.25, 0.03, 0.77, -0.05])', '3'], ['indice_plus_brillante([-1.46, 2, 3])', '0'], ['indice_plus_brillante([5, 4, 3, 4])', '2']] },
  { t: 'Compter les lettres', ph: 10, l: `<p>Un <strong>dictionnaire</strong> associe une clé à une valeur : <code>d = {'a': 3}</code>. <code>d['b'] = 1</code> ajoute une clé, <code>'a' in d</code> dit si elle existe.</p><p>Écris <code>compte(texte)</code>, qui rend un dictionnaire : pour chaque signe, combien de fois il apparaît. C'est en comptant ainsi des paires de signes qu'on fabrique les tokens d'un modèle de langage.</p>`, c: `def compte(texte):
    d = {}
    for c in texte:
        d[c] = 1   # presque, mais il oublie de compter
    return d

print(compte('abracadabra'))
`, h: ['Si <code>c</code> est déjà dans <code>d</code>, ajoute 1. Sinon, mets 1.', '<code>d.get(c, 0)</code> rend la valeur, ou 0 si la clé n’existe pas encore.'], s: `def compte(texte):
    d = {}
    for c in texte:
        d[c] = d.get(c, 0) + 1
    return d

print(compte('abracadabra'))
`, e: [["compte('abracadabra')", "{'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1}"], ["compte('')", '{}'], ["compte('zzz')", "{'z': 3}"]] },
  /* ---------- 2. Le ciel ---------- */
  { t: 'Mesurer avec la parallaxe', ph: 15, l: `<p>Quand la Terre tourne autour du Soleil, une étoile proche semble se balancer un peu devant les autres. La moitié de ce balancement est sa parallaxe <em>p</em>, en secondes d'arc. Elle donne sa distance : <code>3.2616 / p</code> années-lumière.</p><p>Écris <code>distances(P)</code>, qui reçoit une <strong>liste</strong> de parallaxes et rend la liste des distances. Une parallaxe nulle ou négative est une erreur de mesure : ignore-la.</p>`, c: `def distances(P):
    D = []
    for p in P:
        D.append(p)
    return D

# Proxima, Sirius, Véga
print(distances([0.7685, 0.3792, 0.1302]))
`, h: ['<code>D.append(x)</code> ajoute <code>x</code> au bout de la liste.', 'Protège le calcul par <code>if p > 0:</code>.'], s: `def distances(P):
    D = []
    for p in P:
        if p > 0:
            D.append(3.2616 / p)
    return D

print(distances([0.7685, 0.3792, 0.1302]))
`, e: [['distances([0.7685, 0.3792, 0.1302])', '[4.24411, 8.60127, 25.05069]', 1e-4], ['distances([1, 0, -0.2, 2])', '[3.2616, 1.6308]', 1e-6], ['distances([])', '[]']] },
  { t: 'La troisième loi de Kepler', ph: 15, l: `<p>Autour d'une étoile de masse <em>M</em> (en Soleils), sur une orbite de demi-grand axe <em>a</em> (en ua), une planète met <code>racine(a³ / M)</code> années. En Python, la puissance s'écrit <code>**</code> et la racine carrée <code>** 0.5</code>.</p><p>Écris <code>periode(a, M=1)</code>. Le <code>=1</code> donne une valeur par défaut : <code>periode(4)</code> marche aussi.</p>`, c: `def periode(a, M=1):
    return a

print(periode(5.2034))        # Jupiter
print(periode(1035, 4.3e6))   # l'étoile S2, autour du trou noir central
`, h: ['<code>(a ** 3 / M) ** 0.5</code>'], s: `def periode(a, M=1):
    return (a ** 3 / M) ** 0.5

print(periode(5.2034))
print(periode(1035, 4.3e6))
`, e: [['periode(1)', '1', 1e-9], ['periode(5.2034)', '11.8693', 1e-3], ['periode(1035, 4.3e6)', '16.0574', 1e-3], ['periode(4, 4)', '4', 1e-9]] },
  { t: 'Des magnitudes aux éclats', ph: 15, l: `<p>Cinq magnitudes d'écart, c'est exactement cent fois plus de lumière. Une étoile de magnitude <em>m1</em> est donc <code>10 ** (0.4 * (m2 - m1))</code> fois plus éclatante qu'une étoile de magnitude <em>m2</em>.</p><p>Écris <code>rapport(m1, m2)</code>, puis <code>somme(m1, m2)</code> : la magnitude de deux étoiles si serrées que l'œil n'en voit qu'une. Le logarithme décimal s'importe : <code>from math import log10</code>.</p>`, c: `from math import log10

def rapport(m1, m2):
    return 1

def somme(m1, m2):
    # éclat total, compté en étoiles de magnitude 0
    e = 10 ** (-0.4 * m1)
    return m1

print(rapport(-1.46, 1.97))   # Sirius contre l'étoile polaire
print(somme(1, 1))
`, h: ['Les éclats s’additionnent, pas les magnitudes.', 'Pour revenir en magnitude : <code>-2.5 * log10(e)</code>.'], s: `from math import log10

def rapport(m1, m2):
    return 10 ** (0.4 * (m2 - m1))

def somme(m1, m2):
    e = 10 ** (-0.4 * m1) + 10 ** (-0.4 * m2)
    return -2.5 * log10(e)

print(rapport(-1.46, 1.97))
print(somme(1, 1))
`, e: [['rapport(0, 5)', '100', 1e-6], ['rapport(-1.46, 1.97)', '23.55', 1e-2], ['somme(1, 1)', '0.24743', 1e-3], ['somme(0, 20)', '0', 1e-3]] },
  { t: 'Le message de César', ph: 15, l: `<p>Jules César décalait chaque lettre de trois rangs dans l'alphabet. <code>ord('A')</code> donne le numéro d'une lettre (65), <code>chr(65)</code> fait l'inverse, et <code>%</code> donne le reste d'une division : après Z, on revient à A.</p><p>Écris <code>decode(texte, cle)</code>, qui recule chaque lettre majuscule de <code>cle</code> rangs et laisse les autres signes tels quels.</p>`, c: `def decode(texte, cle):
    r = ''
    for c in texte:
        if 'A' <= c <= 'Z':
            r = r + c
        else:
            r = r + c
    return r

print(decode('OD OXQH HVW OHYHH', 3))
`, h: ['Numéro de 0 à 25 : <code>ord(c) - 65</code>.', '<code>chr((ord(c) - 65 - cle) % 26 + 65)</code>'], s: `def decode(texte, cle):
    r = ''
    for c in texte:
        if 'A' <= c <= 'Z':
            r = r + chr((ord(c) - 65 - cle) % 26 + 65)
        else:
            r = r + c
    return r

print(decode('OD OXQH HVW OHYHH', 3))
`, e: [["decode('OD OXQH HVW OHYHH', 3)", "'LA LUNE EST LEVEE'"], ["decode('ABC', 1)", "'ZAB'"], ["decode('XYZ!', 0)", "'XYZ!'"]] },
  { t: 'Simuler une chute', ph: 15, l: `<p>Un ordinateur ne résout pas toujours une équation : il avance à petits pas. À chaque pas de durée <code>dt</code> : la vitesse augmente de <code>g * dt</code>, puis la hauteur diminue de <code>v * dt</code>. C'est la méthode d'Euler, celle de tous les simulateurs de cette page.</p><p>Écris <code>chute(h, g)</code>, qui rend la durée de la chute depuis la hauteur <code>h</code>, avec <code>dt = 0.001</code>.</p>`, c: `def chute(h, g):
    dt = 0.001
    v = 0
    t = 0
    while h > 0:
        h = 0   # à remplacer par trois mises à jour
    return t

print('Terre :', chute(2, 9.81))
print('Lune  :', chute(2, 1.62))
`, h: ['Trois lignes dans la boucle : <code>v = v + g * dt</code>, puis <code>h</code>, puis <code>t</code>.', 'La formule exacte est racine(2h/g). Compare !'], s: `def chute(h, g):
    dt = 0.001
    v = 0
    t = 0
    while h > 0:
        v = v + g * dt
        h = h - v * dt
        t = t + dt
    return t

print('Terre :', chute(2, 9.81))
print('Lune  :', chute(2, 1.62))
`, e: [['chute(2, 9.81)', '0.6386', .004], ['chute(2, 1.62)', '1.5713', .004], ['chute(100, 1.62)', '11.111', .004]] },
  /* ---------- 3. Apprendre ---------- */
  { t: 'La descente de gradient', ph: 20, l: `<p>Tu cherches le fond de la vallée <code>f(x) = (x - 3)² + 1</code>. Sa pente en <em>x</em> est <code>2 * (x - 3)</code>. À chaque pas, on avance dans le sens opposé à la pente : <code>x = x - lr * pente</code>.</p><p>Écris <code>descend(x, lr, n)</code>, qui fait <code>n</code> pas et rend la position finale. Tu as vu ce mécanisme au chapitre 2.</p>`, c: `def pente(x):
    return 2 * (x - 3)

def descend(x, lr, n):
    for i in range(n):
        pass
    return x

print(descend(10, 0.1, 50))   # doit approcher 3
print(descend(10, 1.1, 20))   # et là ? pourquoi ?
`, h: ['Une seule ligne remplace <code>pass</code>.'], s: `def pente(x):
    return 2 * (x - 3)

def descend(x, lr, n):
    for i in range(n):
        x = x - lr * pente(x)
    return x

print(descend(10, 0.1, 50))
print(descend(10, 1.1, 20))
`, e: [['descend(10, 0.1, 1)', '8.6', 1e-9], ['descend(10, 0.1, 50)', '3.0001', .001], ['descend(3, 0.1, 5)', '3', 1e-9], ['descend(0, 0.5, 1)', '3', 1e-9]] },
  { t: 'La droite de Hubble', ph: 20, l: `<p>Des galaxies sont aux distances <code>d</code> et fuient aux vitesses <code>v</code>. On cherche le nombre <code>H</code> tel que <code>v ≈ H × d</code>, avec la plus petite somme des erreurs au carré.</p><p>Pour une droite qui passe par zéro, la réponse exacte existe : <strong>H = (somme des d×v) / (somme des d²)</strong>. Écris <code>hubble(d, v)</code>. <code>zip(d, v)</code> parcourt deux listes ensemble.</p>`, c: `def hubble(d, v):
    haut = 0
    bas = 0
    for x, y in zip(d, v):
        pass
    return 0

# distances en mégaparsecs, vitesses en km/s
d = [16.5, 58, 99, 150, 210]
v = [1160, 4100, 6925, 10700, 14600]
H = hubble(d, v)
print(H, 'km/s par mégaparsec')
points(d, v)
courbe([0, 220], [0, 220 * H])
`, h: ['Dans la boucle : <code>haut = haut + x * y</code> et <code>bas = bas + x * x</code>.', 'Rends <code>haut / bas</code>.'], s: `def hubble(d, v):
    haut = 0
    bas = 0
    for x, y in zip(d, v):
        haut = haut + x * y
        bas = bas + x * x
    return haut / bas

d = [16.5, 58, 99, 150, 210]
v = [1160, 4100, 6925, 10700, 14600]
H = hubble(d, v)
print(H, 'km/s par mégaparsec')
points(d, v)
courbe([0, 220], [0, 220 * H])
`, e: [['hubble([1, 2, 3], [2, 4, 6])', '2', 1e-9], ['hubble([16.5, 58, 99, 150, 210], [1160, 4100, 6925, 10700, 14600])', '70.136', .001]] },
  { t: 'Apprendre une droite', ph: 20, l: `<p>Cette fois, la machine cherche seule <code>a</code> et <code>b</code> pour que <code>a*x + b</code> colle aux points. L'erreur sur un point est <code>e = a*x + b - y</code>. On veut la moyenne des <code>e²</code> la plus petite possible. Ses deux pentes sont :</p><p><strong>ga = moyenne de 2·e·x</strong> et <strong>gb = moyenne de 2·e</strong>.</p><p>Écris <code>ajuste(X, Y, lr, n)</code> : pars de <code>a = b = 0</code>, fais <code>n</code> pas, rends <code>(a, b)</code>.</p>`, c: `def ajuste(X, Y, lr, n):
    a = 0
    b = 0
    for k in range(n):
        ga = 0
        gb = 0
        for x, y in zip(X, Y):
            e = a * x + b - y
            # accumule les deux pentes
        # puis avance, une seule fois par tour
    return a, b

X = [0, 1, 2, 3, 4]
Y = [1.1, 2.9, 5.2, 7.1, 8.8]
a, b = ajuste(X, Y, 0.05, 2000)
print('y =', a, 'x +', b)
points(X, Y)
courbe([0, 4], [b, 4 * a + b])
`, h: ['<code>ga = ga + 2 * e * x / len(X)</code>, et <code>gb</code> de même sans le <code>x</code>.', 'Après la boucle intérieure : <code>a = a - lr * ga</code> et <code>b = b - lr * gb</code>.'], s: `def ajuste(X, Y, lr, n):
    a = 0
    b = 0
    for k in range(n):
        ga = 0
        gb = 0
        for x, y in zip(X, Y):
            e = a * x + b - y
            ga = ga + 2 * e * x / len(X)
            gb = gb + 2 * e / len(X)
        a = a - lr * ga
        b = b - lr * gb
    return a, b

X = [0, 1, 2, 3, 4]
Y = [1.1, 2.9, 5.2, 7.1, 8.8]
a, b = ajuste(X, Y, 0.05, 2000)
print('y =', a, 'x +', b)
points(X, Y)
courbe([0, 4], [b, 4 * a + b])
`, e: [['ajuste([0, 1, 2, 3, 4], [1.1, 2.9, 5.2, 7.1, 8.8], 0.05, 2000)', '(1.96, 1.1)', .002], ['ajuste([1, 2], [5, 7], 0.1, 3000)', '(2, 3)', .002], ['ajuste([1], [2], 0.1, 1)', '(0.4, 0.4)', 1e-6]] },
  { t: 'Le perceptron', ph: 20, l: `<p>Frank Rosenblatt, 1958 : un neurone qui répond 1 si <code>w1*x1 + w2*x2 + b > 0</code>, et 0 sinon. Quand il se trompe, on corrige chaque poids de <code>erreur * entrée</code>, avec <code>erreur = attendu - réponse</code>, et <code>b</code> de <code>erreur</code>.</p><p>Complète <code>entraine(X, Y, n)</code>, qui fait <code>n</code> tours sur les exemples et rend <code>(w1, w2, b)</code>. Il doit apprendre la fonction ET.</p>`, c: `def predit(w1, w2, b, x):
    return 1 if w1 * x[0] + w2 * x[1] + b > 0 else 0

def entraine(X, Y, n):
    w1, w2, b = 0, 0, 0
    for k in range(n):
        for x, y in zip(X, Y):
            erreur = y - predit(w1, w2, b, x)
            # corrige w1, w2 et b
    return w1, w2, b

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
w1, w2, b = entraine(X, [0, 0, 0, 1], 10)
for x in X:
    print(x, '->', predit(w1, w2, b, x))
`, h: ['<code>w1 = w1 + erreur * x[0]</code>, et les deux autres sur le même modèle.'], s: `def predit(w1, w2, b, x):
    return 1 if w1 * x[0] + w2 * x[1] + b > 0 else 0

def entraine(X, Y, n):
    w1, w2, b = 0, 0, 0
    for k in range(n):
        for x, y in zip(X, Y):
            erreur = y - predit(w1, w2, b, x)
            w1 = w1 + erreur * x[0]
            w2 = w2 + erreur * x[1]
            b = b + erreur
    return w1, w2, b

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
w1, w2, b = entraine(X, [0, 0, 0, 1], 10)
for x in X:
    print(x, '->', predit(w1, w2, b, x))
`, e: [['[predit(*entraine([[0,0],[0,1],[1,0],[1,1]], [0,0,0,1], 10), x) for x in [[0,0],[0,1],[1,0],[1,1]]]', '[0, 0, 0, 1]', 0, 'il apprend ET'], ['[predit(*entraine([[0,0],[0,1],[1,0],[1,1]], [0,1,1,1], 10), x) for x in [[0,0],[0,1],[1,0],[1,1]]]', '[0, 1, 1, 1]', 0, 'il apprend OU'], ['[predit(*entraine([[2,1],[3,4],[-1,-2],[-3,1]], [1,1,0,0], 20), x) for x in [[2,1],[3,4],[-1,-2],[-3,1]]]', '[1, 1, 0, 0]', 0, 'il sépare quatre points']] },
  { t: 'Dis-moi qui sont tes voisins', ph: 20, l: `<p>L'algorithme le plus simple de l'IA : pour classer un nouvel objet, on regarde ses <em>k</em> plus proches voisins connus et on vote.</p><p>Écris <code>knn(X, Y, p, k)</code> : <code>X</code> est une liste de points <code>[x, y]</code>, <code>Y</code> leurs étiquettes, <code>p</code> le nouveau point. Rends l'étiquette majoritaire parmi les <code>k</code> plus proches. <code>sorted</code> range une liste de couples selon leur premier élément.</p>`, c: `def knn(X, Y, p, k):
    L = []
    for x, y in zip(X, Y):
        d = 0   # distance au carré entre x et p
        L.append((d, y))
    L = sorted(L)
    # compte les étiquettes des k premiers
    return L[0][1]

# couleur et magnitude absolue de quelques étoiles
X = [[0.0, 1], [0.1, 2], [0.2, 2], [1.2, 0], [1.4, -1], [1.5, 0]]
Y = ['blanche', 'blanche', 'blanche', 'géante', 'géante', 'géante']
print(knn(X, Y, [1.1, 0.5], 3))
`, h: ['<code>d = (x[0] - p[0]) ** 2 + (x[1] - p[1]) ** 2</code>', 'Compte avec un dictionnaire : <code>for d, y in L[:k]:</code> puis <code>v[y] = v.get(y, 0) + 1</code>.', 'Pour finir : <code>return max(v, key=lambda y: v[y])</code>'], s: `def knn(X, Y, p, k):
    L = []
    for x, y in zip(X, Y):
        d = (x[0] - p[0]) ** 2 + (x[1] - p[1]) ** 2
        L.append((d, y))
    L = sorted(L)
    v = {}
    for d, y in L[:k]:
        v[y] = v.get(y, 0) + 1
    return max(v, key=lambda y: v[y])

X = [[0.0, 1], [0.1, 2], [0.2, 2], [1.2, 0], [1.4, -1], [1.5, 0]]
Y = ['blanche', 'blanche', 'blanche', 'géante', 'géante', 'géante']
print(knn(X, Y, [1.1, 0.5], 3))
`, e: [["knn([[0,0],[1,0],[5,5],[6,5],[5,6]], ['a','a','b','b','b'], [0.4,0.1], 1)", "'a'"], ["knn([[0,0],[1,0],[5,5],[6,5],[5,6]], ['a','a','b','b','b'], [4.8,5], 3)", "'b'"], ["knn([[0,0],[1,0],[0.9,1],[1.2,1],[9,9]], ['a','b','b','b','a'], [0.1,0], 4)", "'b'", 0, 'le vote l’emporte sur le plus proche']] },
  { t: 'Des scores aux probabilités', ph: 20, l: `<p>La dernière couche d'un réseau donne des scores quelconques. <strong>Softmax</strong> les change en probabilités : on prend l'exponentielle de chacun, puis on divise par la somme.</p><p>Écris <code>softmax(z)</code>, puis <code>perte(z, bon)</code> : moins le logarithme de la probabilité donnée à la bonne réponse, celle de rang <code>bon</code> dans la liste (on compte à partir de 0). Attention, <code>exp(1000)</code> déborde : soustrais d'abord le plus grand score, le résultat ne change pas.</p>`, c: `from math import exp, log

def softmax(z):
    return z

def perte(z, bon):
    return 0

print(softmax([2, 1, 0]))
print(perte([2, 1, 0], 0))
print(softmax([1000, 1001]))
`, h: ['<code>m = max(z)</code>, puis <code>e = [exp(v - m) for v in z]</code>.', '<code>s = sum(e)</code>, puis <code>return [v / s for v in e]</code>.'], s: `from math import exp, log

def softmax(z):
    m = max(z)
    e = [exp(v - m) for v in z]
    s = sum(e)
    return [v / s for v in e]

def perte(z, bon):
    return -log(softmax(z)[bon])

print(softmax([2, 1, 0]))
print(perte([2, 1, 0], 0))
print(softmax([1000, 1001]))
`, e: [['softmax([2, 1, 0])', '[0.66524, 0.24473, 0.09003]', 1e-4], ['softmax([1000, 1001])', '[0.26894, 0.73106]', 1e-4, 'il ne déborde pas'], ['perte([2, 1, 0], 0)', '0.40761', 1e-4], ['perte([0, 0], 1)', '0.69315', 1e-4]] },
  { t: 'Le mur du XOR', ph: 20, l: `<p>XOR vaut 1 quand une seule des deux entrées vaut 1. En 1969, Minsky et Papert ont montré qu'un neurone seul n'y arrivera jamais. Avec trois neurones, c'est possible, et tu vas trouver les poids <strong>à la main</strong>.</p><p>Choisis les poids de <code>xor(a, b)</code> : le premier neurone peut calculer OU, le deuxième ET, et le troisième « OU mais pas ET ».</p>`, c: `def neurone(w1, w2, b, x1, x2):
    return 1 if w1 * x1 + w2 * x2 + b > 0 else 0

def xor(a, b):
    h1 = neurone(0, 0, 0, a, b)      # OU
    h2 = neurone(0, 0, 0, a, b)      # ET
    return neurone(0, 0, 0, h1, h2)  # OU mais pas ET

for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, '->', xor(a, b))
`, h: ['OU : <code>neurone(1, 1, -0.5, a, b)</code>. Il suffit d’un seul 1 pour dépasser 0.', 'ET : <code>neurone(1, 1, -1.5, a, b)</code>. Il faut les deux.', 'Le dernier aime h1 et déteste h2 : essaie des poids 1 et −2, avec un biais de −0.5.'], s: `def neurone(w1, w2, b, x1, x2):
    return 1 if w1 * x1 + w2 * x2 + b > 0 else 0

def xor(a, b):
    h1 = neurone(1, 1, -0.5, a, b)
    h2 = neurone(1, 1, -1.5, a, b)
    return neurone(1, -2, -0.5, h1, h2)

for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, '->', xor(a, b))
`, e: [['xor(0, 0)', '0'], ['xor(0, 1)', '1'], ['xor(1, 0)', '1'], ['xor(1, 1)', '0']], interdit: ['!=', '^', ' if a', 'a =='], },
  /* ---------- 4. La langue ---------- */
  { t: 'Découper en mots', ph: 20, l: `<p>Avant d'apprendre, il faut nettoyer. <code>texte.lower()</code> met en minuscules, <code>texte.replace(a, b)</code> remplace, <code>texte.split()</code> coupe aux espaces.</p><p>Écris <code>mots(texte)</code> : en minuscules, sans les signes <code>. , ; : ! ?</code>, et avec l'apostrophe remplacée par une espace.</p>`, c: `def mots(texte):
    return texte.split()

print(mots("Regarde : l'étoile du Nord, elle ne bouge pas !"))
`, h: ['Une boucle suffit : <code>for c in ".,;:!?\'":</code> puis <code>texte = texte.replace(c, \' \')</code>.', 'Mets en minuscules avant de couper.'], s: `def mots(texte):
    texte = texte.lower()
    for c in ".,;:!?'":
        texte = texte.replace(c, ' ')
    return texte.split()

print(mots("Regarde : l'étoile du Nord, elle ne bouge pas !"))
`, e: [['mots("Regarde : l\'étoile du Nord, elle ne bouge pas !")', "['regarde', 'l', 'étoile', 'du', 'nord', 'elle', 'ne', 'bouge', 'pas']"], ["mots('Bip. BIP; bip?')", "['bip', 'bip', 'bip']"], ["mots('')", '[]']] },
  { t: 'Deux mots se ressemblent-ils ?', ph: 20, l: `<p>Au chapitre 10, chaque mot est une flèche. Le <strong>cosinus</strong> de l'angle entre deux flèches mesure leur ressemblance : 1 si elles pointent au même endroit, 0 si elles n'ont rien à voir.</p><p>cos = (somme des <code>a[i] * b[i]</code>) / (longueur de a × longueur de b), où la longueur est la racine de la somme des carrés. Écris <code>cosinus(a, b)</code>.</p>`, c: `def cosinus(a, b):
    return 0

roi   = [0.9, 0.1, 0.8]
reine = [0.8, 0.9, 0.7]
pain  = [-0.2, 0.1, -0.9]
print(cosinus(roi, reine))
print(cosinus(roi, pain))
`, h: ['Écris d’abord une petite fonction <code>produit(a, b)</code> avec <code>sum(x * y for x, y in zip(a, b))</code>.', 'La longueur de <code>a</code> est <code>produit(a, a) ** 0.5</code>.'], s: `def produit(a, b):
    return sum(x * y for x, y in zip(a, b))

def cosinus(a, b):
    return produit(a, b) / (produit(a, a) ** 0.5 * produit(b, b) ** 0.5)

roi   = [0.9, 0.1, 0.8]
reine = [0.8, 0.9, 0.7]
pain  = [-0.2, 0.1, -0.9]
print(cosinus(roi, reine))
print(cosinus(roi, pain))
`, e: [['cosinus([1, 0], [2, 0])', '1', 1e-9], ['cosinus([1, 0], [0, 5])', '0', 1e-9], ['cosinus([1, 2], [-1, -2])', '-1', 1e-9], ['cosinus([0.9, 0.1, 0.8], [0.8, 0.9, 0.7])', '0.81404', 1e-3]] },
  { t: 'Une couche, c’est une matrice', ph: 20, l: `<p>Toute une couche de neurones se calcule en une opération : <strong>matrice × vecteur</strong>. Chaque ligne de la matrice contient les poids d'un neurone ; on fait la somme des produits avec l'entrée.</p><p>Écris <code>couche(W, b, x)</code>, qui rend la liste des <code>relu(ligne · x + biais)</code>, où <code>relu(z)</code> vaut <code>z</code> s'il est positif et 0 sinon. Une carte graphique fait des milliers de milliards de ces multiplications par seconde.</p>`, c: `def couche(W, b, x):
    y = []
    for ligne, biais in zip(W, b):
        z = biais
        # ajoute les produits, puis applique relu
        y.append(z)
    return y

W = [[1, 2], [-1, 1], [0, 3]]
print(couche(W, [0, 0, -1], [3, 1]))
`, h: ['Une boucle dans la boucle : <code>for w, v in zip(ligne, x):</code> puis <code>z = z + w * v</code>.', '<code>max(0, z)</code> est exactement relu.'], s: `def couche(W, b, x):
    y = []
    for ligne, biais in zip(W, b):
        z = biais
        for w, v in zip(ligne, x):
            z = z + w * v
        y.append(max(0, z))
    return y

W = [[1, 2], [-1, 1], [0, 3]]
print(couche(W, [0, 0, -1], [3, 1]))
`, e: [['couche([[1, 2], [-1, 1], [0, 3]], [0, 0, -1], [3, 1])', '[5, 0, 2]', 1e-9], ['couche([[0.5]], [1], [4])', '[3]', 1e-9], ['couche([[1, 1, 1]], [-10], [1, 2, 3])', '[0]', 1e-9]] },
  { t: 'Fabriquer des tokens', ph: 20, l: `<p>Les tokens de MiniVerne ont été fabriqués ainsi (chapitre 9) : on part des lettres, on cherche la <strong>paire de voisins la plus fréquente</strong>, on la colle, et on recommence 1 900 fois.</p><p>Écris <code>paire_frequente(T)</code>, qui rend le couple le plus fréquent d'une liste, et <code>fusionne(T, p)</code>, qui colle toutes ses apparitions de gauche à droite.</p>`, c: `def paire_frequente(T):
    n = {}
    for i in range(len(T) - 1):
        p = (T[i], T[i + 1])
        # compte p
    return max(n, key=lambda p: n[p])

def fusionne(T, p):
    r = []
    i = 0
    while i < len(T):
        r.append(T[i])
        i = i + 1
    return r

T = list('abracadabra abracadabra')
for k in range(4):
    p = paire_frequente(T)
    T = fusionne(T, p)
    print(p, T)
`, h: ['<code>n[p] = n.get(p, 0) + 1</code>', 'Dans <code>fusionne</code> : <code>if i < len(T) - 1 and (T[i], T[i + 1]) == p:</code> ajoute <code>T[i] + T[i + 1]</code> et avance de 2. Sinon, avance de 1.'], s: `def paire_frequente(T):
    n = {}
    for i in range(len(T) - 1):
        p = (T[i], T[i + 1])
        n[p] = n.get(p, 0) + 1
    return max(n, key=lambda p: n[p])

def fusionne(T, p):
    r = []
    i = 0
    while i < len(T):
        if i < len(T) - 1 and (T[i], T[i + 1]) == p:
            r.append(T[i] + T[i + 1])
            i = i + 2
        else:
            r.append(T[i])
            i = i + 1
    return r

T = list('abracadabra abracadabra')
for k in range(4):
    p = paire_frequente(T)
    T = fusionne(T, p)
    print(p, T)
`, e: [["paire_frequente(list('xyxyxyz'))", "('x', 'y')"], ["fusionne(list('xyxyxz'), ('x', 'y'))", "['xy', 'xy', 'x', 'z']"], ["fusionne(list('aaaa'), ('a', 'a'))", "['aa', 'aa']", 0, 'il avance bien de deux'], ["fusionne(['ab', 'c'], ('ab', 'c'))", "['abc']"]] },
  { t: 'Ton premier modèle de langage', ph: 20, l: `<p>Le plus petit modèle de langage du monde : pour chaque mot, il retient les mots qui l'ont suivi et combien de fois. Puis il prédit le plus fréquent. MiniVerne a le même but, avec un contexte de 128 tokens au lieu d'un seul mot. Mais il ne compte plus : un réseau de neurones calcule les probabilités.</p><p>Écris <code>apprend(texte)</code>, qui rend un dictionnaire de dictionnaires, et <code>suivant(M, mot)</code>, qui rend le mot le plus probable, ou <code>None</code> si le mot est inconnu.</p>`, c: `def apprend(texte):
    M = {}
    L = texte.split()
    for a, b in zip(L, L[1:]):
        if a not in M:
            M[a] = {}
        # compte b dans M[a]
    return M

def suivant(M, mot):
    return None

M = apprend('la lune tourne autour de la terre et la terre tourne autour du soleil et la terre est ronde')
print(M['la'])
mot = 'la'
for i in range(8):
    print(mot, end=' ')
    mot = suivant(M, mot)
    if mot is None: break
print()
`, h: ['<code>M[a][b] = M[a].get(b, 0) + 1</code>', 'Dans <code>suivant</code> : si <code>mot not in M</code>, rends <code>None</code>. Sinon <code>d = M[mot]</code> et <code>max(d, key=lambda m: d[m])</code>.'], s: `def apprend(texte):
    M = {}
    L = texte.split()
    for a, b in zip(L, L[1:]):
        if a not in M:
            M[a] = {}
        M[a][b] = M[a].get(b, 0) + 1
    return M

def suivant(M, mot):
    if mot not in M:
        return None
    d = M[mot]
    return max(d, key=lambda m: d[m])

M = apprend('la lune tourne autour de la terre et la terre tourne autour du soleil et la terre est ronde')
print(M['la'])
mot = 'la'
for i in range(8):
    print(mot, end=' ')
    mot = suivant(M, mot)
    if mot is None: break
print()
`, e: [["apprend('a b a c a b')", "{'a': {'b': 2, 'c': 1}, 'b': {'a': 1}, 'c': {'a': 1}}"], ["suivant(apprend('a b a c a b'), 'a')", "'b'"], ["suivant(apprend('a b'), 'z')", 'None']] },
  { t: 'L’attention, à la main', ph: 20, l: `<p>Le cœur des transformers (chapitre 11), en quatre lignes. Un mot pose une question <code>q</code>. Chaque mot du passé a une clé <code>K[i]</code> et une valeur <code>V[i]</code>.</p><p>1. Scores : <code>q · K[i] / racine(taille de q)</code>. 2. Softmax des scores. 3. Réponse : la moyenne des <code>V[i]</code>, pondérée par ces probabilités. Écris <code>attention(q, K, V)</code>, qui rend cette moyenne.</p>`, c: `from math import exp

def attention(q, K, V):
    d = len(q) ** 0.5
    scores = []
    for k in K:
        scores.append(0)
    # softmax, puis moyenne pondérée des V
    return V[0]

K = [[1, 0], [0, 1], [1, 1]]
V = [[10, 0], [0, 10], [5, 5]]
print(attention([4, 0], K, V))
`, h: ['Score : <code>sum(a * b for a, b in zip(q, k)) / d</code>.', 'Softmax : <code>e = [exp(s - max(scores)) for s in scores]</code>, puis divise par <code>sum(e)</code>.', 'Moyenne : <code>[sum(p * v[j] for p, v in zip(P, V)) for j in range(len(V[0]))]</code>'], s: `from math import exp

def attention(q, K, V):
    d = len(q) ** 0.5
    scores = []
    for k in K:
        scores.append(sum(a * b for a, b in zip(q, k)) / d)
    m = max(scores)
    e = [exp(s - m) for s in scores]
    t = sum(e)
    P = [x / t for x in e]
    return [sum(p * v[j] for p, v in zip(P, V)) for j in range(len(V[0]))]

K = [[1, 0], [0, 1], [1, 1]]
V = [[10, 0], [0, 10], [5, 5]]
print(attention([4, 0], K, V))
`, e: [['attention([4, 0], [[1, 0], [0, 1], [1, 1]], [[10, 0], [0, 10], [5, 5]])', '[7.28472, 2.71528]', 1e-3], ['attention([0, 0], [[1, 0], [0, 1]], [[2, 4], [4, 8]])', '[3, 6]', 1e-6, 'question vide : simple moyenne'], ['attention([100], [[1], [-1]], [[7], [0]])', '[7]', 1e-6]] },
  /* ---------- 5. Voir et décider ---------- */
  { t: 'La convolution', ph: 20, l: `<p>Neuf nombres glissent sur l'image (chapitre 7). À chaque endroit, on multiplie les neuf pixels par les neuf poids et on additionne.</p><p>Écris <code>convolue(I, F)</code> : <code>I</code> est une image (liste de lignes), <code>F</code> un filtre 3 × 3. Le résultat a deux lignes et deux colonnes de moins. La fonction <code>image(M)</code> dessine une matrice.</p>`, c: `def convolue(I, F):
    h = len(I)
    l = len(I[0])
    R = []
    for y in range(h - 2):
        ligne = []
        for x in range(l - 2):
            s = 0
            # deux petites boucles, de 0 à 2
            ligne.append(s)
        R.append(ligne)
    return R

I = [[0] * 8 + [1] * 8 for i in range(12)]
bord = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]
image(I)
image(convolue(I, bord))
`, h: ['<code>for i in range(3):</code>, dedans <code>for j in range(3):</code>', '<code>s = s + I[y + i][x + j] * F[i][j]</code>'], s: `def convolue(I, F):
    h = len(I)
    l = len(I[0])
    R = []
    for y in range(h - 2):
        ligne = []
        for x in range(l - 2):
            s = 0
            for i in range(3):
                for j in range(3):
                    s = s + I[y + i][x + j] * F[i][j]
            ligne.append(s)
        R.append(ligne)
    return R

I = [[0] * 8 + [1] * 8 for i in range(12)]
bord = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]
image(I)
image(convolue(I, bord))
`, e: [['convolue([[1,2,3],[4,5,6],[7,8,9]], [[1,0,0],[0,1,0],[0,0,1]])', '[[15]]', 1e-9], ['convolue([[0,0,1,1],[0,0,1,1],[0,0,1,1],[0,0,1,1]], [[-1,0,1],[-1,0,1],[-1,0,1]])', '[[3, 3], [3, 3]]', 1e-9], ['convolue([[1]*5]*3, [[-1,0,1]]*3)', '[[0, 0, 0]]', 1e-9, 'image unie : aucun bord']] },
  { t: 'Ranger sans professeur', ph: 20, l: `<p>Personne n'a étiqueté les étoiles, et pourtant on voit des groupes. L'algorithme des <strong>k-moyennes</strong> les trouve seul : chaque point rejoint le centre le plus proche, puis chaque centre se place à la moyenne de ses points. On recommence.</p><p>Écris <code>un_tour(P, C)</code> : <code>P</code> est une liste de nombres, <code>C</code> la liste des centres. Rends les nouveaux centres. Un centre sans point ne bouge pas.</p>`, c: `def un_tour(P, C):
    groupes = [[] for c in C]
    for p in P:
        meilleur = 0
        # trouve le centre le plus proche de p
        groupes[meilleur].append(p)
    return C

# magnitudes absolues : des géantes et des naines
P = [-0.5, 0.1, 0.4, -0.2, 11.2, 12.0, 11.7, 12.4]
C = [0, 1]
for k in range(5):
    print(C)
    C = un_tour(P, C)
`, h: ['<code>for i in range(len(C)):</code> puis <code>if abs(p - C[i]) < abs(p - C[meilleur]): meilleur = i</code>', 'Le nouveau centre : <code>sum(g) / len(g)</code> si <code>g</code> n’est pas vide, sinon l’ancien.'], s: `def un_tour(P, C):
    groupes = [[] for c in C]
    for p in P:
        meilleur = 0
        for i in range(len(C)):
            if abs(p - C[i]) < abs(p - C[meilleur]):
                meilleur = i
        groupes[meilleur].append(p)
    N = []
    for g, c in zip(groupes, C):
        if g:
            N.append(sum(g) / len(g))
        else:
            N.append(c)
    return N

P = [-0.5, 0.1, 0.4, -0.2, 11.2, 12.0, 11.7, 12.4]
C = [0, 1]
for k in range(5):
    print(C)
    C = un_tour(P, C)
`, e: [['un_tour([1, 2, 9, 11], [0, 10])', '[1.5, 10]', 1e-9], ['un_tour([1, 2, 3], [2, 50])', '[2, 50]', 1e-9, 'le centre seul ne bouge pas'], ['un_tour([0, 4, 5, 9], [4, 5])', '[2, 7]', 1e-9]] },
  { t: 'La meilleure question', ph: 20, l: `<p>Un arbre de décision cherche la coupe qui rend les deux côtés les plus purs. L'impureté de <strong>Gini</strong> d'un groupe est <code>1 - somme des p²</code>, où p est la part de chaque étiquette. 0 veut dire : tous pareils.</p><p>Écris <code>gini(E)</code>, puis <code>meilleure_coupe(X, E)</code> : essaie chaque valeur de <code>X</code> comme seuil (à gauche si <code>x &lt; seuil</code>) et rends le seuil dont la moyenne des impuretés, pondérée par la taille des groupes, est la plus petite.</p>`, c: `def gini(E):
    if len(E) == 0:
        return 0
    return 1

def meilleure_coupe(X, E):
    record = 9
    seuil = None
    for s in sorted(X):
        g = [e for x, e in zip(X, E) if x < s]
        d = [e for x, e in zip(X, E) if x >= s]
        note = 0
        if note < record:
            record = note
            seuil = s
    return seuil

print(gini(['naine', 'naine', 'géante', 'géante']))
print(meilleure_coupe([1, 2, 8, 9], ['g', 'g', 'n', 'n']))
`, h: ['Pour gini : <code>for v in set(E):</code>, <code>p = E.count(v) / len(E)</code>, retire <code>p * p</code> de 1.', '<code>note = (len(g) * gini(g) + len(d) * gini(d)) / len(E)</code>'], s: `def gini(E):
    if len(E) == 0:
        return 0
    g = 1
    for v in set(E):
        p = E.count(v) / len(E)
        g = g - p * p
    return g

def meilleure_coupe(X, E):
    record = 9
    seuil = None
    for s in sorted(X):
        g = [e for x, e in zip(X, E) if x < s]
        d = [e for x, e in zip(X, E) if x >= s]
        note = (len(g) * gini(g) + len(d) * gini(d)) / len(E)
        if note < record:
            record = note
            seuil = s
    return seuil

print(gini(['naine', 'naine', 'géante', 'géante']))
print(meilleure_coupe([1, 2, 8, 9], ['g', 'g', 'n', 'n']))
`, e: [["gini(['a', 'a', 'b', 'b'])", '0.5', 1e-9], ["gini(['a', 'a', 'a'])", '0', 1e-9], ["gini(['a', 'b', 'c', 'c'])", '0.625', 1e-9], ["meilleure_coupe([1, 2, 8, 9], ['g', 'g', 'n', 'n'])", '8'], ["meilleure_coupe([5, 1, 4, 2, 3], ['b', 'a', 'b', 'a', 'b'])", '3']] },
  { t: 'Le hasard calcule π', ph: 20, l: `<p>Lance des grains au hasard dans un carré. La part qui tombe dans le quart de cercle vaut π/4. Cette méthode de <strong>Monte-Carlo</strong> sert partout : programmes de go, physique des étoiles, prévisions.</p><p>Écris <code>pi_hasard(n)</code>. <code>random()</code> donne un nombre entre 0 et 1.</p>`, c: `from random import random, seed

def pi_hasard(n):
    dedans = 0
    for i in range(n):
        x = random()
        y = random()
        # le point est-il dans le cercle de rayon 1 ?
    return 0

seed(1)
for n in [100, 1000, 10000]:
    print(n, pi_hasard(n))
`, h: ['Dans le cercle : <code>x * x + y * y <= 1</code>.', 'À la fin : <code>4 * dedans / n</code>.'], s: `from random import random, seed

def pi_hasard(n):
    dedans = 0
    for i in range(n):
        x = random()
        y = random()
        if x * x + y * y <= 1:
            dedans = dedans + 1
    return 4 * dedans / n

seed(1)
for n in [100, 1000, 10000]:
    print(n, pi_hasard(n))
`, e: [['abs(pi_hasard(20000) - 3.14159) < 0.08', 'True', 0, 'proche de π avec 20 000 grains'], ['0 <= pi_hasard(10) <= 4', 'True'], ['pi_hasard(500) != pi_hasard(501)', 'True', 0, 'il tire vraiment au hasard']] },
  { t: 'Juger un détecteur', ph: 20, l: `<p>Un détecteur d'exoplanètes répond toujours « rien ». Il a raison 99 fois sur 100, et il est inutile. Il faut deux mesures. <strong>Précision</strong> : quelle part de ses alertes est vraie ? <strong>Rappel</strong> : quelle part des vraies planètes a-t-il trouvée ? Deux nombres entre 0 et 1.</p><p>Écris <code>juge(vrai, dit)</code>, avec deux listes de 0 et de 1, qui rend <code>(precision, rappel)</code>. Si on doit diviser par zéro, rends 0.</p>`, c: `def juge(vrai, dit):
    vp = 0   # vraies alertes : vrai = 1 et dit = 1
    fp = 0   # fausses alertes
    fn = 0   # planètes manquées
    for v, d in zip(vrai, dit):
        pass
    return 0, 0

print(juge([1, 1, 1, 0, 0, 0, 0], [1, 1, 0, 1, 0, 0, 0]))
print(juge([1, 0, 0, 0], [0, 0, 0, 0]))
`, h: ['Trois <code>if</code> : <code>v == 1 and d == 1</code>, <code>v == 0 and d == 1</code>, <code>v == 1 and d == 0</code>.', 'Précision : <code>vp / (vp + fp)</code>. Rappel : <code>vp / (vp + fn)</code>. Protège les deux divisions.'], s: `def juge(vrai, dit):
    vp = 0
    fp = 0
    fn = 0
    for v, d in zip(vrai, dit):
        if v == 1 and d == 1:
            vp = vp + 1
        if v == 0 and d == 1:
            fp = fp + 1
        if v == 1 and d == 0:
            fn = fn + 1
    precision = vp / (vp + fp) if vp + fp else 0
    rappel = vp / (vp + fn) if vp + fn else 0
    return precision, rappel

print(juge([1, 1, 1, 0, 0, 0, 0], [1, 1, 0, 1, 0, 0, 0]))
print(juge([1, 0, 0, 0], [0, 0, 0, 0]))
`, e: [['juge([1, 1, 1, 0, 0, 0, 0], [1, 1, 0, 1, 0, 0, 0])', '(0.66667, 0.66667)', 1e-4], ['juge([1, 0, 0, 0], [0, 0, 0, 0])', '(0, 0)', 1e-9, 'aucune division par zéro'], ['juge([1, 0, 1, 0], [1, 1, 1, 1])', '(0.5, 1)', 1e-9]] },
  { t: 'Le chemin le plus court', ph: 20, l: `<p>Un robot part en haut à gauche, l'arrivée est en bas à droite, les <code>#</code> sont des rochers. Le <strong>parcours en largeur</strong> explore comme une vague : d'abord les cases à 1 pas, puis à 2 pas…</p><p>Écris <code>chemin(G)</code>, qui rend le nombre de pas minimal, ou <code>-1</code> si c'est impossible. <code>G</code> est une liste de textes.</p>`, c: `def chemin(G):
    h = len(G)
    l = len(G[0])
    dist = {(0, 0): 0}
    file = [(0, 0)]
    while file:
        y, x = file.pop(0)
        for dy, dx in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
            a = y + dy
            b = x + dx
            # si (a, b) est dans la grille, libre et jamais vue :
            # note sa distance et ajoute-la à la file
    return dist.get((h - 1, l - 1), -1)

print(chemin(['..#.',
              '#...',
              '..#.']))
`, h: ['Quatre conditions : <code>0 <= a < h and 0 <= b < l and G[a][b] != \'#\' and (a, b) not in dist</code>.', '<code>dist[(a, b)] = dist[(y, x)] + 1</code>, puis <code>file.append((a, b))</code>.'], s: `def chemin(G):
    h = len(G)
    l = len(G[0])
    dist = {(0, 0): 0}
    file = [(0, 0)]
    while file:
        y, x = file.pop(0)
        for dy, dx in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
            a = y + dy
            b = x + dx
            if 0 <= a < h and 0 <= b < l and G[a][b] != '#' and (a, b) not in dist:
                dist[(a, b)] = dist[(y, x)] + 1
                file.append((a, b))
    return dist.get((h - 1, l - 1), -1)

print(chemin(['..#.',
              '#...',
              '..#.']))
`, e: [["chemin(['..#.', '#...', '..#.'])", '5'], ["chemin(['.#', '#.'])", '-1'], ["chemin(['.....', '####.', '.....', '.####', '.....'])", '16'], ["chemin(['.'])", '0']] },
  /* ---------- 6. Les grands défis ---------- */
  { t: 'Le jeu de la vie', ph: 30, l: `<p>John Conway, 1970. Une cellule vivante survit si elle a 2 ou 3 voisines vivantes parmi 8. Une cellule morte naît si elle en a exactement 3. De ces deux règles sortent des vaisseaux, des usines, et même des ordinateurs.</p><p>Écris <code>etape(G)</code>, avec une grille de 0 et de 1. Hors de la grille, tout est mort.</p>`, c: `def etape(G):
    h = len(G)
    l = len(G[0])
    N = [[0] * l for y in range(h)]
    for y in range(h):
        for x in range(l):
            n = 0   # compte les voisines vivantes
            N[y][x] = G[y][x]
    return N

G = [[0] * 14 for y in range(14)]
for y, x in [(1, 2), (2, 3), (3, 1), (3, 2), (3, 3)]:
    G[y][x] = 1
for t in range(24):
    G = etape(G)
image(G)
`, h: ['Deux boucles sur <code>dy</code> et <code>dx</code> dans <code>(-1, 0, 1)</code>, en sautant le cas où les deux sont nuls.', 'Vérifie <code>0 <= y + dy < h</code> et <code>0 <= x + dx < l</code> avant de lire la grille.', '<code>N[y][x] = 1 if n == 3 or (n == 2 and G[y][x]) else 0</code>'], s: `def etape(G):
    h = len(G)
    l = len(G[0])
    N = [[0] * l for y in range(h)]
    for y in range(h):
        for x in range(l):
            n = 0
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if (dy or dx) and 0 <= y + dy < h and 0 <= x + dx < l:
                        n = n + G[y + dy][x + dx]
            N[y][x] = 1 if n == 3 or (n == 2 and G[y][x]) else 0
    return N

G = [[0] * 14 for y in range(14)]
for y, x in [(1, 2), (2, 3), (3, 1), (3, 2), (3, 3)]:
    G[y][x] = 1
for t in range(24):
    G = etape(G)
image(G)
`, e: [['etape([[0,1,0],[0,1,0],[0,1,0]])', '[[0,0,0],[1,1,1],[0,0,0]]', 0, 'le clignotant'], ['etape([[1,1],[1,1]])', '[[1,1],[1,1]]', 0, 'le bloc est stable'], ['etape([[1,0],[0,0]])', '[[0,0],[0,0]]', 0, 'une cellule seule meurt']] },
  { t: 'Réparer un message', ph: 30, l: `<p>Le code de <strong>Hamming</strong>, 1950 : 4 bits de données, 3 bits de contrôle, et l'on répare une erreur. Les places sont numérotées de 1 à 7. Les places 1, 2 et 4 portent les contrôles. Chacun surveille les places dont le numéro contient sa puissance de deux : 1 surveille 1, 3, 5, 7 ; 2 surveille 2, 3, 6, 7 ; 4 surveille 4, 5, 6, 7. Chaque groupe doit avoir un nombre pair de 1.</p><p>Écris <code>repare(B)</code> : fais la somme des contrôles en défaut (1, 2, 4). Si elle n'est pas nulle, c'est la place du bit faux : inverse-le. Rends la liste réparée.</p>`, c: `def repare(B):
    B = B[:]            # copie, pour ne pas abîmer l'original
    faux = 0
    for c in (1, 2, 4):
        s = 0
        for place in range(1, 8):
            if place & c:       # place surveillée par c
                pass
        # si s est impair, ajoute c à faux
    return B

print(repare([0, 1, 1, 0, 0, 1, 1]))   # intact
print(repare([0, 1, 1, 0, 1, 1, 1]))   # un bit abîmé
`, h: ['<code>s = s + B[place - 1]</code> : les listes commencent à 0.', '<code>if s % 2: faux = faux + c</code>, puis à la fin <code>if faux: B[faux - 1] = 1 - B[faux - 1]</code>.'], s: `def repare(B):
    B = B[:]
    faux = 0
    for c in (1, 2, 4):
        s = 0
        for place in range(1, 8):
            if place & c:
                s = s + B[place - 1]
        if s % 2:
            faux = faux + c
    if faux:
        B[faux - 1] = 1 - B[faux - 1]
    return B

print(repare([0, 1, 1, 0, 0, 1, 1]))
print(repare([0, 1, 1, 0, 1, 1, 1]))
`, e: [['repare([0,1,1,0,0,1,1])', '[0,1,1,0,0,1,1]', 0, 'un message intact ne change pas'], ['repare([0,1,1,0,1,1,1])', '[0,1,1,0,0,1,1]'], ['repare([1,1,1,0,0,1,1])', '[0,1,1,0,0,1,1]'], ['[repare([(1 if i == k else 0) for i in range(7)]) for k in range(7)] == [[0] * 7] * 7', 'True', 0, 'il répare les sept places']] },
  { t: 'La rétropropagation d’un neurone', ph: 30, l: `<p>Un neurone calcule <code>z = w*x + b</code>, puis <code>p = sigmoïde(z)</code>, et son erreur est <code>L = (p - y)²</code>. La règle de la chaîne (chapitre 5) remonte :</p><p><strong>dL/dp = 2(p − y)</strong>, <strong>dp/dz = p(1 − p)</strong>, <strong>dz/dw = x</strong>, <strong>dz/db = 1</strong>.</p><p>Écris <code>gradient(w, b, x, y)</code>, qui rend <code>(dL/dw, dL/db)</code>. Le programme compare avec une mesure directe.</p>`, c: `from math import exp

def sigmoide(z):
    return 1 / (1 + exp(-z))

def erreur(w, b, x, y):
    return (sigmoide(w * x + b) - y) ** 2

def gradient(w, b, x, y):
    p = sigmoide(w * x + b)
    return 0, 0

h = 0.0001
w, b, x, y = 0.5, -0.2, 1.5, 1
print('calculé :', gradient(w, b, x, y))
print('mesuré  :', (erreur(w + h, b, x, y) - erreur(w - h, b, x, y)) / (2 * h),
      (erreur(w, b + h, x, y) - erreur(w, b - h, x, y)) / (2 * h))
`, h: ['<code>d = 2 * (p - y) * p * (1 - p)</code> est commun aux deux.', 'Puis <code>return d * x, d</code>.'], s: `from math import exp

def sigmoide(z):
    return 1 / (1 + exp(-z))

def erreur(w, b, x, y):
    return (sigmoide(w * x + b) - y) ** 2

def gradient(w, b, x, y):
    p = sigmoide(w * x + b)
    d = 2 * (p - y) * p * (1 - p)
    return d * x, d

h = 0.0001
w, b, x, y = 0.5, -0.2, 1.5, 1
print('calculé :', gradient(w, b, x, y))
print('mesuré  :', (erreur(w + h, b, x, y) - erreur(w - h, b, x, y)) / (2 * h),
      (erreur(w, b + h, x, y) - erreur(w, b - h, x, y)) / (2 * h))
`, e: [['gradient(0, 0, 1, 1)', '(-0.25, -0.25)', 1e-6], ['gradient(0.5, -0.2, 1.5, 1)', '(-0.25465, -0.16977)', 1e-3], ['gradient(1, 0, 0, 0)', '(0, 0.25)', 1e-6]] },
  { t: 'Un moteur de gradients', ph: 30, l: `<p>PyTorch, l'outil le plus utilisé par les chercheurs en IA, repose sur cette idée : chaque nombre se souvient de l'opération qui l'a créé, et sait renvoyer sa part de gradient à ses parents.</p><p>Complète la classe <code>Valeur</code>. Pour <code>c = a + b</code>, chaque parent reçoit <code>c.grad</code>. Pour <code>c = a * b</code>, <code>a</code> reçoit <code>b.v * c.grad</code>, et inversement. Utilise toujours <code>+=</code> : une valeur peut servir plusieurs fois.</p>`, c: `class Valeur:
    def __init__(self, v, parents=()):
        self.v = v
        self.grad = 0
        self.parents = parents
        self.recule = lambda: None

    def __add__(self, o):
        c = Valeur(self.v + o.v, (self, o))
        def recule():
            self.grad += c.grad
            o.grad += c.grad
        c.recule = recule
        return c

    def __mul__(self, o):
        c = Valeur(self.v * o.v, (self, o))
        def recule():
            pass   # à toi
        c.recule = recule
        return c

    def retropropage(self):
        ordre, vus = [], set()
        def visite(n):
            if id(n) not in vus:
                vus.add(id(n))
                for p in n.parents:
                    visite(p)
                ordre.append(n)
        visite(self)
        self.grad = 1
        # appelle recule() sur chaque nœud, du dernier au premier

x = Valeur(3)
y = Valeur(4)
z = x * y + x * x
z.retropropage()
print(z.v, x.grad, y.grad)   # 21, puis y + 2x = 10, puis x = 3
`, h: ['Dans la multiplication : <code>self.grad += o.v * c.grad</code> et <code>o.grad += self.v * c.grad</code>.', 'À la fin de <code>retropropage</code> : <code>for n in reversed(ordre): n.recule()</code>.'], s: `class Valeur:
    def __init__(self, v, parents=()):
        self.v = v
        self.grad = 0
        self.parents = parents
        self.recule = lambda: None

    def __add__(self, o):
        c = Valeur(self.v + o.v, (self, o))
        def recule():
            self.grad += c.grad
            o.grad += c.grad
        c.recule = recule
        return c

    def __mul__(self, o):
        c = Valeur(self.v * o.v, (self, o))
        def recule():
            self.grad += o.v * c.grad
            o.grad += self.v * c.grad
        c.recule = recule
        return c

    def retropropage(self):
        ordre, vus = [], set()
        def visite(n):
            if id(n) not in vus:
                vus.add(id(n))
                for p in n.parents:
                    visite(p)
                ordre.append(n)
        visite(self)
        self.grad = 1
        for n in reversed(ordre):
            n.recule()

x = Valeur(3)
y = Valeur(4)
z = x * y + x * x
z.retropropage()
print(z.v, x.grad, y.grad)
`, p: `def _t1():
    x = Valeur(3); y = Valeur(4); z = x * y + x * x; z.retropropage(); return [z.v, x.grad, y.grad]
def _t2():
    a = Valeur(2); b = a * a; c = b * a; c.retropropage(); return [c.v, a.grad]
def _t3():
    a = Valeur(5); b = Valeur(-2); c = (a + b) * (a + b); c.retropropage(); return [c.v, a.grad, b.grad]
`, e: [['_t1()', '[21, 10, 3]', 1e-9, 'z = xy + x²'], ['_t2()', '[8, 12]', 1e-9, 'la pente de x³ en 2 est 12'], ['_t3()', '[9, 6, 6]', 1e-9, 'z = (a + b)²']] },
  { t: 'Un réseau qui apprend XOR', ph: 30, l: `<p>Tout ensemble : un vrai réseau, sans aucune bibliothèque. Deux entrées, quatre neurones cachés (tanh), une sortie (sigmoïde). Le calcul vers l'avant est écrit. Il te manque la remontée du gradient et la correction des poids.</p><p>Avec la sigmoïde et l'entropie croisée, le gradient en sortie est tout simple : <code>d = p - y</code>. Pour le neurone caché <em>j</em> : <code>dj = d * V[j] * (1 - H[j]²)</code>.</p>`, c: `from math import exp, tanh
from random import seed, uniform

def avant(R, x):
    W, B, V, c = R
    H = [tanh(W[j][0] * x[0] + W[j][1] * x[1] + B[j]) for j in range(4)]
    z = sum(V[j] * H[j] for j in range(4)) + c[0]
    return H, 1 / (1 + exp(-z))

def entraine(X, Y, tours, lr):
    seed(3)
    W = [[uniform(-1, 1), uniform(-1, 1)] for j in range(4)]
    B = [uniform(-1, 1) for j in range(4)]
    V = [uniform(-1, 1) for j in range(4)]
    c = [0]
    R = (W, B, V, c)
    for t in range(tours):
        for x, y in zip(X, Y):
            H, p = avant(R, x)
            d = p - y
            for j in range(4):
                dj = 0   # à calculer AVANT de changer V[j]
                # corrige V[j], W[j][0], W[j][1] et B[j]
            c[0] -= lr * d
    return R

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
R = entraine(X, [0, 1, 1, 0], 1500, 0.3)
for x in X:
    print(x, avant(R, x)[1])
`, h: ['<code>dj = d * V[j] * (1 - H[j] ** 2)</code>', 'Chaque poids recule de lr × son gradient : <code>V[j] -= lr * d * H[j]</code>, <code>W[j][0] -= lr * dj * x[0]</code>, <code>B[j] -= lr * dj</code>.'], s: `from math import exp, tanh
from random import seed, uniform

def avant(R, x):
    W, B, V, c = R
    H = [tanh(W[j][0] * x[0] + W[j][1] * x[1] + B[j]) for j in range(4)]
    z = sum(V[j] * H[j] for j in range(4)) + c[0]
    return H, 1 / (1 + exp(-z))

def entraine(X, Y, tours, lr):
    seed(3)
    W = [[uniform(-1, 1), uniform(-1, 1)] for j in range(4)]
    B = [uniform(-1, 1) for j in range(4)]
    V = [uniform(-1, 1) for j in range(4)]
    c = [0]
    R = (W, B, V, c)
    for t in range(tours):
        for x, y in zip(X, Y):
            H, p = avant(R, x)
            d = p - y
            for j in range(4):
                dj = d * V[j] * (1 - H[j] ** 2)
                V[j] -= lr * d * H[j]
                W[j][0] -= lr * dj * x[0]
                W[j][1] -= lr * dj * x[1]
                B[j] -= lr * dj
            c[0] -= lr * d
    return R

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
R = entraine(X, [0, 1, 1, 0], 1500, 0.3)
for x in X:
    print(x, avant(R, x)[1])
`, p: `def _t(Y):
    R = entraine([[0, 0], [0, 1], [1, 0], [1, 1]], Y, 1500, 0.3)
    return [round(avant(R, x)[1]) for x in [[0, 0], [0, 1], [1, 0], [1, 1]]]
`, e: [['_t([0, 1, 1, 0])', '[0, 1, 1, 0]', 0, 'il apprend XOR'], ['_t([1, 0, 0, 1])', '[1, 0, 0, 1]', 0, 'et son contraire'], ['_t([0, 0, 0, 1])', '[0, 0, 0, 1]', 0, 'et ET']] },
  { t: 'Un robot qui apprend seul', ph: 30, l: `<p>Le rover du chapitre 14, en vingt lignes. Un couloir de cinq cases, une étoile au bout, dans la case 4. Deux actions : 0 pour gauche, 1 pour droite. Il ne sait rien. Il tient un tableau <code>Q[case][action]</code> et le corrige à chaque pas :</p><p><strong>Q[s][a] += alpha × (r + gamma × max(Q[s2]) − Q[s][a])</strong></p><p>Complète le choix de l'action (au hasard avec la probabilité <code>eps</code>, sinon la meilleure) et la mise à jour.</p>`, c: `from random import random, randint, seed

def pas(s, a):
    s2 = max(0, s - 1) if a == 0 else s + 1
    return s2, (1 if s2 == 4 else 0)      # nouvelle case, récompense

def apprend(essais, alpha=0.5, gamma=0.9, eps=0.3):
    seed(2)
    Q = [[0, 0] for s in range(5)]
    for k in range(essais):
        s = 0
        while s != 4:
            a = randint(0, 1)   # il ne fait que du hasard : améliore
            s2, r = pas(s, a)
            # mets Q[s][a] à jour
            s = s2
    return Q

for s, q in enumerate(apprend(200)):
    print('case', s, q)
`, h: ['<code>if random() < eps or Q[s][0] == Q[s][1]:</code> au hasard. Sinon <code>a = 0 if Q[s][0] > Q[s][1] else 1</code>.', '<code>Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])</code>', 'Dans la case d’arrivée, Q reste à zéro : il n’y a plus rien à gagner après.'], s: `from random import random, randint, seed

def pas(s, a):
    s2 = max(0, s - 1) if a == 0 else s + 1
    return s2, (1 if s2 == 4 else 0)

def apprend(essais, alpha=0.5, gamma=0.9, eps=0.3):
    seed(2)
    Q = [[0, 0] for s in range(5)]
    for k in range(essais):
        s = 0
        while s != 4:
            if random() < eps or Q[s][0] == Q[s][1]:
                a = randint(0, 1)
            else:
                a = 0 if Q[s][0] > Q[s][1] else 1
            s2, r = pas(s, a)
            Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])
            s = s2
    return Q

for s, q in enumerate(apprend(200)):
    print('case', s, q)
`, e: [['[1 if q[1] > q[0] else 0 for q in apprend(200)[:4]]', '[1, 1, 1, 1]', 0, 'il va toujours à droite'], ['[round(q[1], 2) for q in apprend(400)[:4]]', '[0.73, 0.81, 0.9, 1.0]', .02, 'la valeur recule de 0,9 en 0,9'], ['apprend(400)[4]', '[0, 0]', 1e-9, 'rien à gagner après l’arrivée']] }];
O.PY.forEach((p, i) => { p.n = i + 1; p.g = [6, 11, 18, 24, 30].filter(x => i >= x).length; O.cat.push({ id: 'py-' + (i + 1), dom: 'python', g: 'defi', ph: p.ph, t: p.t, d: '' }); });
