# Mon Portfolio

Ce site présente mon profil, mes projets et mes compétences. Il contient aussi un espace administrateur pour gérer le contenu.

## Technologies utilisées

- **ReactJS & Next.js :** Pour créer les pages du site et le serveur.
- **Node.js & TypeScript :** Pour le code back-end et la sécurité des données.
- **MySQL (XAMPP) :** Pour stocker les informations dans une base de données.

## Ce que fait le site

### Pour les visiteurs (Pages publiques)
- Voir ma présentation et télécharger mon CV en PDF.
- Découvrir mes projets et mes expériences avec leurs images et leurs liens.
- Consulter mes compétences techniques et transversales.
- M'envoyer un message grâce au formulaire de contact.

### Pour moi (Espace Administration)
- Me connecter avec mon email et mon mot de passe.
- Modifier mes informations personnelles et remplacer mon CV.
- Ajouter, modifier ou supprimer mes projets et mes compétences.
- Lire, marquer comme lus ou supprimer les messages reçus.

## Comment lancer le projet

1. **Démarrer la base de données :**
   Ouvrir XAMPP et lancer le module **MySQL**.

2. **Configurer la connexion :**
   Créer un fichier `.env.local` à la racine du projet avec ces lignes :
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portfolio
   JWT_SECRET=ma_cle_secrete


