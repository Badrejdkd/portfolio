# Portfolio — Badre Elmouden

Portfolio personnel d'ingénieur **Data & IA**, construit avec **Next.js 14 (App Router)**,
**TypeScript** et **Tailwind CSS**. Prêt à déployer sur **Vercel**.

---

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000

Build de production :

```bash
npm run build
npm run start
```

---

## ✏️ Personnalisation

**Tout le contenu se modifie dans un seul fichier :**

```
src/data/portfolio.ts
```

Vous y trouverez : profil, expériences, projets, compétences, formation,
certifications, liens sociaux.

### Remplacer les images

Les images sont dans `public/images/` :

```
public/images/
├── profile/badre.png            → votre photo
├── companies/labelvie.png       → logos des entreprises (stages)
├── companies/cnss.png
├── companies/emsi.png
├── companies/cimr.png
└── projects/*.png               → visuels / captures de vos projets
```

👉 Remplacez simplement les fichiers `.png` **en gardant les mêmes noms**,
ou changez les chemins dans `src/data/portfolio.ts`.

Formats conseillés :
- Photo de profil : carrée (ex. 900×900)
- Logos entreprises : ~640×320 (fond transparent PNG idéalement)
- Projets : 1200×800 (ratio 3:2)

### Couleurs & typographies

- Palette et polices : `tailwind.config.ts` et `src/app/globals.css`
- Polices via `next/font/google` dans `src/app/layout.tsx`
  (Space Grotesk, Inter, JetBrains Mono)

---

## ☁️ Déploiement sur Vercel

1. Poussez le projet sur un dépôt GitHub :

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Badrejdkd/portfolio.git
   git push -u origin main
   ```

2. Allez sur https://vercel.com → **Add New Project** → importez le dépôt.
3. Vercel détecte Next.js automatiquement. Cliquez sur **Deploy**.
4. C'est en ligne 🎉

> Pensez à mettre à jour l'URL dans `metadataBase` (`src/app/layout.tsx`)
> et le lien LinkedIn dans `src/data/portfolio.ts`.

---

## 🧱 Structure

```
src/
├── app/
│   ├── layout.tsx        # polices + metadata
│   ├── page.tsx          # assemblage des sections
│   ├── globals.css       # styles + tokens
│   └── icon.svg          # favicon
├── components/           # Navbar, Hero, About, Experience, Projects...
└── data/
    └── portfolio.ts      # ⭐ tout votre contenu
```
