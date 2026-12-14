# Le bois des Fernandez

Application cartographique mobile (PWA) permettant de visualiser sur le terrain les limites cadastrales des parcelles forestières familiales dans le Tarn, avec suivi GPS en temps réel et **fonctionnement hors-ligne** en zone blanche.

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

## Fonctionnalités

* **Fonds de carte IGN (Géoplateforme) :** bascule en un clic entre la photo aérienne, le Plan IGN et la surcouche du parcellaire cadastral.
* **Suivi GPS temps réel :** position en direct, cône d'orientation (boussole), cercle de précision (`GPS ± m`) et maintien de l'écran allumé pendant la marche.
* **Détection des limites :** bandeau d'état indiquant si l'utilisateur se trouve à l'intérieur d'un bois (vert) ou hors limites (orange), avec la distance et un trait pointillé vers la bordure la plus proche.
* **Mode hors-ligne (PWA) :** mise en cache de l'application, des contours GeoJSON et des tuiles IGN autour des 3 parcelles en un appui, avec indicateur automatique *« Sans réseau »*. La géolocalisation par satellite reste pleinement opérationnelle sans 4G.
* **Mesures sur la carte :** affichage automatique des longueurs de bordures en mètres et des sommets à fort zoom.
* **Guidage voiture :** lien direct vers Google Maps depuis la fiche de chaque parcelle.

---

## Installation et préparation avant la balade

1. **Installer l'application sur l'écran d'accueil :**
   * **iPhone (Safari) :** ouvrir le lien, appuyer sur *Partager* → *Sur l'écran d'accueil*.
   * **Android (Chrome) :** ouvrir le lien, appuyer sur le menu *⋮* → *Ajouter à l'écran d'accueil* (ou *Installer l'application*).
2. **Télécharger la carte hors-ligne (en Wi-Fi à la maison) :**
   * Ouvrir l'application depuis son icône sur l'écran d'accueil *(important sur iPhone pour partager le bon cache)*.
   * Appuyer une fois sur le bouton **`Hors-ligne`** en haut de la carte et attendre **`Hors-ligne ✓`**.
3. **Sur le terrain :** ouvrir l'icône et appuyer sur **`Me localiser`** (autoriser la localisation au premier lancement).

---

## Structure du dépôt

```text
bois-tarn/
├── index.html                  # Application web mobile autonome (HTML / CSS / Leaflet)
├── parcelles.geojson           # Contours officiels des parcelles (WGS 84 / EPSG:4326)
├── manifest.json               # Manifeste PWA (installation plein écran sur smartphone)
├── sw.js                       # Service Worker (cache applicatif et tuiles IGN hors-ligne)
├── icon.png                    # Icône de l'application sur l'écran d'accueil
├── generer_parcelles.qmd       # Document Quarto d'extraction IGN/Etalab et contrôle qualité
├── generer_parcelles.html      # Rapport de contrôle généré par Quarto
├── .devcontainer/
│   └── devcontainer.json       # Environnement GitHub Codespaces (Quarto + R + sf)
└── README.md
```

---

## Mettre à jour les parcelles

Les géométries sont extraites depuis l'[API Carto de l'IGN](https://apicarto.ign.fr/api/doc/cadastre), avec bascule automatique sur les fichiers GeoJSON officiels d'[Etalab](https://cadastre.data.gouv.fr/).

1. Modifier le tableau `mes_parcelles` dans `generer_parcelles.qmd`.
2. Régénérer `parcelles.geojson` et le rapport Quarto :
   ```bash
   quarto render generer_parcelles.qmd
   ```
3. Publier sur GitHub Pages :
   ```bash
   git add -A && git commit -m "Mise à jour des parcelles" && git push
   ```

---

## Sources et avertissement

* **Données :** IGN Géoplateforme (BD Ortho, Plan IGN v2, Parcellaire Express) et cadastre Etalab.
* **Avertissement :** cette application est un outil d'aide au repérage en forêt. Compte tenu de la précision du plan cadastral et du GPS sous couvert boisé (généralement de 5 à 15 mètres), seul un bornage réalisé par un géomètre-expert fait foi pour définir une limite de propriété.
