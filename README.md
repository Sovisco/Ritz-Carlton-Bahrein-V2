# Colette Demay × The Ritz-Carlton, Bahrain

Expérience QR code privée pour les suites du Ritz-Carlton, Bahreïn.

---

## 🚀 Déploiement sur Vercel — 3 méthodes

### Méthode A : Drag & drop sur vercel.com (la plus simple, 2 minutes)

Pas d'installation, pas de ligne de commande. Parfait pour une démo rapide.

1. Va sur **https://vercel.com/signup** — crée un compte gratuit (connexion via GitHub, Google ou email)
2. Une fois connecté, va sur **https://vercel.com/new**
3. Sur la page "Import Git Repository", cherche le lien **"deploy a template"** ou **"browse templates"** — ignore ça
4. Tout en bas de la page, il y a une option **"Deploy from CLI or upload"** → clique dessus
5. Alternativement, utilise directement : **https://vercel.com/new/clone** puis scrolle pour l'option upload
6. **Compresse ce dossier entier en .zip** (clic droit → Compresser)
7. Glisse le .zip dans la zone de dépôt Vercel
8. Vercel détecte automatiquement Vite, installe les dépendances, build le projet
9. Après 1-2 minutes tu reçois une URL du type `https://colette-demay-bahrain-xxx.vercel.app`

### Méthode B : Via Vercel CLI (recommandée — 5 minutes)

Cette méthode te donne plus de contrôle et permet de redéployer facilement après des modifications.

Ouvre un terminal dans ce dossier puis :

```bash
# 1. Installe Vercel CLI globalement (une seule fois)
npm install -g vercel

# 2. Connecte-toi à ton compte Vercel
vercel login

# 3. Déploie
vercel
```

À la première exécution, Vercel te pose quelques questions :
- **Set up and deploy?** → Yes
- **Which scope?** → Ton compte personnel
- **Link to existing project?** → No
- **Project name?** → `colette-demay-bahrain` (ou ce que tu veux)
- **Directory?** → `.` (le dossier actuel)
- **Override settings?** → No

En 1-2 minutes, tu reçois une URL de preview puis une URL de production.

Pour redéployer après une modification :
```bash
vercel --prod
```

### Méthode C : Via GitHub (la plus propre pour le long terme)

Si tu veux versionner le projet et faire des mises à jour propres :

1. Crée un repo privé sur GitHub : `colette-demay-bahrain`
2. Push ce dossier dedans :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TON_USERNAME/colette-demay-bahrain.git
   git push -u origin main
   ```
3. Sur Vercel, clique "Import Project" → sélectionne ton repo GitHub
4. Vercel redéploie automatiquement à chaque `git push`

---

## 🧪 Tester en local avant le déploiement (optionnel)

Si tu veux vérifier que tout fonctionne sur ton Mac avant de l'envoyer au client :

```bash
# Installe les dépendances (une seule fois)
npm install

# Lance le serveur de développement
npm run dev
```

Ouvre **http://localhost:5173** dans ton navigateur.

Pour tester le rendu final (build de production) :
```bash
npm run build
npm run preview
```

---

## 🌐 Domaine personnalisé (après validation par le Ritz-Carlton)

Une fois que le client a validé, tu pourras brancher un domaine propre du type :

- `bahrain.colettedemay.com`
- `colettedemay.com/ritz-carlton-bahrain/`
- `colette-demay.bahrain.ritzcarlton.com` (si l'hôtel accepte un sous-domaine sur leur domaine)

Dans Vercel → Project Settings → Domains → Add domain. Vercel te guide pour configurer le DNS.

---

## 📱 Partage au client

Une fois déployé, tu envoies simplement le lien Vercel par email. Ton client ouvre le lien sur son téléphone et vit l'expérience complète, exactement comme le ferait un invité qui scanne le QR code dans sa suite.

---

## 📐 Structure du projet

```
colette-demay-bahrain/
├── public/              (fichiers statiques publics)
├── src/
│   ├── App.jsx          (l'expérience complète — ~660 KB avec images en base64)
│   ├── main.jsx         (point d'entrée React)
│   └── index.css        (styles Tailwind + base)
├── index.html           (HTML racine avec Google Fonts)
├── package.json         (dépendances : React, Framer Motion, Vite, Tailwind)
├── vite.config.js       (config Vite)
├── tailwind.config.js   (config Tailwind avec polices custom)
└── postcss.config.js    (config PostCSS pour Tailwind)
```

---

## ⚠️ Notes importantes

**Taille de l'app** : Les images produits sont actuellement embarquées en base64 dans `App.jsx` (environ 660 KB). C'est pratique pour une démo portable, mais en production il faudra les extraire et les héberger sur un CDN pour :
- Accélérer le temps de chargement initial
- Permettre le cache navigateur entre les visites
- Réduire le bundle JavaScript

Quand tu seras prêt pour la production, dis-moi et je te refactorise le projet pour charger les images depuis `/public/images/` au lieu de les embarquer.

**Compatibilité mobile** : L'expérience est optimisée pour iPhone/iPad et Android. La police Pinyon Script (pour "Bonsoir") peut mettre 1-2 secondes à charger à la première visite.

---

Besoin d'aide pour le déploiement ? Contacte-moi via Claude.
