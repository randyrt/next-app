# Next.js dans Docker

Application Next.js avec App Router, TypeScript, Tailwind CSS, MariaDB et phpMyAdmin. Le serveur, le client MariaDB et la base de données s'exécutent dans Docker ; Node.js n'est pas requis sur la machine hôte.

## Démarrer

Depuis ce dossier :

```bash
cp .env.example .env
docker compose up -d
```

Pour reconstruire l'image après une modification des dépendances ou de la configuration Docker :

```bash
docker compose up -d --build
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour l'application et [http://localhost:8080](http://localhost:8080) pour phpMyAdmin. Les fichiers du projet sont synchronisés avec le conteneur et les changements dans `src/app/` sont rechargés automatiquement.

Dans phpMyAdmin, le serveur est préconfiguré (`mariadb`). Connectez-vous avec les valeurs `MARIADB_USER` et `MARIADB_PASSWORD` de votre fichier `.env` ; la base sélectionnée par défaut est `MARIADB_DATABASE`. La base est également accessible depuis la machine hôte sur `127.0.0.1:3306`.

## Commandes utiles

```bash
# Arrêter le service (les volumes de dépendances et de cache sont conservés)
docker compose down

# Voir l'état du service
docker compose ps

# Suivre les logs
docker compose logs -f nextjs

# Logs de MariaDB
docker compose logs -f mariadb

# Ouvrir un shell dans le conteneur
docker compose exec nextjs sh
```

## Configuration

`docker-compose.yml` utilise les ports `3000`, `3306` et `8080`, monte le code source dans `/app` et conserve `node_modules`, le cache `.next` et les données MariaDB dans des volumes Docker dédiés. Changez les identifiants d'exemple dans `.env` pour vos propres valeurs ; `.env` est exclu de Git. Les identifiants fournis dans `.env.example` sont destinés uniquement au développement local.

La connexion MariaDB côté serveur est centralisée dans `lib/db.ts`. La route `GET /api/db/health` vérifie la connexion. L'accueil est disponible sur `/`, et la page « À propos » sur `/about` (également accessible via `/àpropos`). Leurs fichiers se trouvent dans `src/app/`.
# next-app
