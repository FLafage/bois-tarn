# Le bois des Fernandez

Application cartographique mobile légère permettant de visualiser sur le terrain les limites cadastrales des parcelles forestières familiales dans le Tarn, avec suivi GPS en temps réel.

**Accès direct :** [https://flafage.github.io/bois-tarn/](https://flafage.github.io/bois-tarn/)

---

## Parcelles couvertes

| Parcelle | Commune (INSEE) | Référence | Contenance cadastrale |
| :--- | :--- | :---: | :---: |
| **Succurlet (ZO 34)** | Peyrole (`81208`) | `ZO 34` | `23,20 a` (`2 320 m²`) |
| **Succurlet (ZO 35)** | Peyrole (`81208`) | `ZO 35` | `1,67 ha` (`16 700 m²`) |
| **Puybegon (C 216)** | Puybegon (`81215`) | `C 216` | `10,72 a` (`1 072 m²`) |
| **Total** | | **3 parcelles** | **2,01 ha (`20 092 m²`)** |

---

## Fonctionnalités de la carte

* **Fonds de carte IGN (Géoplateforme) :** bascule en un clic entre la photo aérienne, le Plan IGN et la surcouche du parcellaire cadastral.
* **Suivi GPS temps réel :** affichage de la position, du cône d'orientation (boussole) et du cercle de précision (`± m`), avec maintien de l'écran allumé pendant la marche.
* **Détection des limites :** bandeau d'état indiquant si l'utilisateur se trouve à l'intérieur d'une parcelle ou hors limites, accompagné de la distance et d'un trait pointillé vers la bordure la plus proche.
* **Mesures des côtés :** affichage automatique des longueurs de bordures en mètres et des sommets à fort zoom.
* **Guidage voiture :** lien direct vers Google Maps depuis la fiche de chaque parcelle.

---

## Structure du dépôt

```text
bois-tarn/
├── index.html                  # Application web mobile autonome (HTML / CSS / Leaflet)
├── parcelles.geojson           # Contours officiels des parcelles (WGS 84 / EPSG:4326)
├── generer_parcelles.qmd       # Document Quarto d'extraction IGN/Etalab et de contrôle qualité
├── generer_parcelles.html      # Rapport de contrôle généré par Quarto
├── .devcontainer/
│   └── devcontainer.json       # Configuration GitHub Codespaces (Quarto + R + sf)
└── README.md
```

---

## Mettre à jour les parcelles

Les géométries sont extraites automatiquement depuis l'[API Carto de l'IGN](https://apicarto.ign.fr/api/doc/cadastre) (avec bascule automatique sur les fichiers GeoJSON [Etalab](https://cadastre.data.gouv.fr/)).

1. Modifier le tableau `mes_parcelles` dans `generer_parcelles.qmd`.
2. Régénérer le fichier GeoJSON et le rapport de contrôle :
   ```bash
   quarto render generer_parcelles.qmd
   ```
3. Publier sur GitHub Pages :
   ```bash
   git add -A && git commit -m "Mise à jour des parcelles" && git push
   ```

---

## Installation sur smartphone

1. Ouvrir [la carte](https://flafage.github.io/bois-tarn/) sur le téléphone et autoriser la géolocalisation.
2. Ajouter en raccourci plein écran :
   * **iPhone (Safari) :** bouton *Partager* → *Sur l'écran d'accueil*.
   * **Android (Chrome) :** menu *⋮* → *Ajouter à l'écran d'accueil*.

---

## Sources et avertissement

* **Données :** IGN Géoplateforme (BD Ortho, Plan IGN v2, Parcellaire Express) et cadastre Etalab.
* **Avertissement :** cette carte est un outil d'aide au repérage sur le terrain. Compte tenu de la précision du plan cadastral et du GPS sous couvert forestier (généralement de 5 à 15 mètres), seul un bornage réalisé par un géomètre-expert fait foi pour définir une limite de propriété.
