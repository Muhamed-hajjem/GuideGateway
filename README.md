# Guide LoRaWAN RHF0M301 — Raspberry Pi (Static Site)

Ce dépôt contient un site statique (HTML/CSS/JS) prêt à être publié sur **GitLab Pages**.

## Structure
```
.
├── index.html
├── styles.css
├── script.js
└── .gitlab-ci.yml
```

## Déploiement sur GitLab Pages

1. **Créez** un nouveau projet sur GitLab et **poussez** ces fichiers à la racine du dépôt.
2. Assurez-vous que votre branche par défaut s’appelle `main` (ou adaptez la CI).
3. GitLab exécutera automatiquement le job **Pages** (voir `.gitlab-ci.yml`).  
   Votre site sera disponible à l’URL :  
   `https://<votre_groupe_ou_utilisateur>.gitlab.io/<nom_du_projet>/`

## Développement local
Ouvrez `index.html` dans votre navigateur. Aucun serveur n’est nécessaire.

## Licence
CC BY‑SA 4.0 — N’hésitez pas à adapter pour vos besoins pédagogiques.
