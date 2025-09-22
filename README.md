# Finalfantsay UI Kit (Next.js + Tailwind)

Ce kit ajoute :
- Police **ITC Garamond Std Book Italic** pour les titres
- Animation **Blur Text** à l'apparition au scroll
- Effet **Gradual Blur** en haut de page pendant le scroll
- Fond **Gradient Blinds** global

## Utilisation rapide

```bash
pnpm i # ou npm i / yarn
pnpm dev # http://localhost:3000
```

Intégrez ces fichiers dans votre projet existant ou démarrez avec ce squelette.
- Placez votre police en `public/fonts/` (déjà référencée).
- Remplacez vos `<h1>`/`<h2>` par le composant `<BlurText />` pour l'animation.
- L'effet GradualBlur est inclus dans `app/layout.tsx`.

Prêt pour Vercel.
