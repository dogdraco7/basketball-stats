# 🏀 Stats Basketball

Application web pour suivre les statistiques de basketball entre amis. Permet de saisir les performances de chaque joueur lors des matchs et de visualiser leur évolution au fil du temps.

## Fonctionnalités

- 📊 **Gestion des joueurs** : Ajoutez des joueurs avec nom et numéro de maillot
- 🏀 **Saisie des matchs** : Enregistrez les statistiques détaillées pour chaque joueur
- 📈 **Statistiques globales** : Consultez les moyennes automatiques par match
- 💾 **Stockage local** : Les données sont sauvegardées dans votre navigateur
- 📱 **Responsive** : Interface adaptée mobile et desktop

## Statistiques suivies

- Points
- Rebonds
- Passes décisives
- Interceptions
- Contres
- Pertes de balle
- Fautes

## Comment utiliser

1. **Ajouter des joueurs** : Commencez par ajouter tous les joueurs de votre équipe
2. **Enregistrer un match** : Après chaque match, saisissez les statistiques de chaque joueur
3. **Visualiser les stats** : Consultez les moyennes et l'évolution de chaque joueur

## Déploiement

### Option 1: GitHub Pages (Recommandé)

1. Clonez ce dépôt :
```bash
git clone https://github.com/votre-username/basketball-stats.git
cd basketball-stats
```

2. Push vers GitHub :
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

3. Activez GitHub Pages :
   - Allez dans les paramètres du dépôt
   - Section "Pages"
   - Source: "Deploy from a branch"
   - Branch: "main" et folder: "/root"
   - Votre site sera disponible à `https://votre-username.github.io/basketball-stats/`

### Option 2: Netlify

1. Glissez-déposez le dossier `basketball-stats` sur [netlify.com](https://netlify.com)
2. Ou utilisez leur CLI :
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=basketball-stats
```

### Option 3: Vercel

```bash
npm install -g vercel
cd basketball-stats
vercel --prod
```

### Option 4: Serveur local

Pour tester localement :
```bash
cd basketball-stats
python -m http.server 8000
# ou
npx serve -s . -l 8000
```

Puis ouvrez `http://localhost:8000`

## Technologies utilisées

- HTML5
- CSS3 avec Flexbox/Grid
- JavaScript vanilla (ES6+)
- LocalStorage pour la persistance des données
- Responsive design

## Structure du projet

```
basketball-stats/
├── index.html      # Page principale
├── styles.css      # Styles et design
├── script.js       # Logique de l'application
└── README.md       # Documentation
```

## Contribution

N'hésitez pas à proposer des améliorations ou signaler des bugs !

## Licence

MIT License
