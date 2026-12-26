# mon petit cocon ♡

## Lancer le site
Il faut Node.js (version 22 ou plus récente) et Visual Studio Code.

    npm install
    npm run dev

Ouvre ensuite l'adresse affichée (en général http://localhost:5173).
`npm run build` compile le site dans `dist/`.

## État actuel : étape 2
- Les quatre espaces et le profil sont en place, sur ordinateur, tablette et mobile.
- Ajout, modification, suppression et photos fonctionnent, mais les données restent
  **uniquement dans ce navigateur** (provisoire). Supabase arrive à l'étape 3.

## Images provisoires
Les images de `src/assets/` sont découpées dans la maquette, donc un peu floues.
Pour en remplacer une, garde le même nom de fichier.
`salon.webp` contient encore la bulle et les cartes dessinées (les vrais éléments les recouvrent) :
il faudra la remplacer par un salon sans texte, puis ajuster le cadrage dans `style.css`.
