## Chantilly Booking

Application Next.js 14 + TypeScript + Tailwind pour réserver les terrains du **Chantilly Padel Academy** en trois étapes très visuelles.

### Design system

- Palette vitaminée : `brand-blue`, `brand-yellow`, `brand-green`, `brand-lime`, `brand-sky`, `brand-cream`, `brand-navy`.
- Typo : Geist (`next/font`) avec hiérarchie définie dans `src/design-system/theme.ts`.
- Composants : boutons arrondis (`RoundedButton`), cartes de terrain (`CourtCard`), icônes maison (`PadelIcon`, `ClockIcon`, `CourtIcon`).
- Grille mobile-first, larges rayons (`radii`) et ombres douces (`shadows`).

### Pages

| Page | Description |
| --- | --- |
| `/` | Accueil fun, timeline en 3 étapes et aperçu d’un terrain. |
| `/booking` | Étape 1 : sélection d’un terrain via les cartes arrondies. |
| `/booking/[terrainId]` | Étape 2 : détails du terrain choisi + créneaux cliquables. |
| `/confirmation` | Étape 3 : récapitulatif joyeux + CTA pour modifier/réserver à nouveau. |

Les données statiques des terrains et des étapes sont centralisées dans `src/data/courts.ts`.

### Lancer le projet

```bash
npm install
npm run dev
# ensuite http://localhost:3000
```

### Scripts utiles

- `npm run dev` : serveur Next.js en mode développement.
- `npm run build` : build de production.
- `npm run start` : serveur en mode production.
- `npm run lint` : vérification ESLint.

### Prochaines idées

1. Brancher une vraie API de réservation + paiement.
2. Ajouter une authentification famille (partage de portefeuille commun).
3. Ajouter des tests unitaires/visuels pour les composants du design system.
4. Générer un mode sombre pastel pour les sessions nocturnes.
