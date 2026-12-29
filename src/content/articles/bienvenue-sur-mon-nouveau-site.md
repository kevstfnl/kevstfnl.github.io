---
title: Un nouveau site pour mes projets et mes articles
description: Mon portfolio accueille aussi un blog. Je présente les choix techniques du site et l’application que je prépare pour gérer mes publications.
publishedAt: 2026-12-30T00:09:31+01:00
draft: false
tags: [Portfolio, Astro, Développement web]
icon: panels-top-left
---

Bienvenue sur mon nouveau site ! J’y rassemble mon portfolio et mon blog : un espace pour présenter mon parcours, montrer mes projets et partager ce que j’apprends en développant.

Ce premier billet est l’occasion de vous présenter le site, les technologies sur lesquelles il repose et un autre projet que je prépare en parallèle : une application pour gérer mes publications sur le site et les réseaux sociaux.

## Un portfolio et un espace pour écrire

Le portfolio me permet de présenter mon travail et les choix derrière mes projets. Vous pouvez aussi retrouver mon parcours dans ma [biographie](/biographie/).

Avec le blog, je souhaite prendre le temps d’expliquer ce qui se voit moins dans une fiche projet : une difficulté rencontrée, un choix technique ou un outil que j’explore. J’y partagerai des retours d’expérience et des notes sur le développement web, au fil de mes travaux.

## Les technologies derrière le site

Le site est construit avec **Astro**. Les pages sont générées en HTML au moment de la construction, puis hébergées sur **GitHub Pages**. Ce fonctionnement convient à un portfolio et à un blog : les visiteurs peuvent lire le contenu sans attendre qu’une application JavaScript démarre.

J’utilise **TypeScript** pour structurer les données et la logique du site. Les articles sont écrits en **Markdown** et regroupés dans une collection Astro. Chaque fichier contient le texte du billet ainsi que ses informations de publication, comme le titre, la description et la date.

Pour la présentation, j’ai choisi du **CSS natif**, avec des styles partagés pour les couleurs, la typographie et les espacements. Quelques scripts ciblés complètent les interactions, notamment le changement de thème. Les icônes proviennent de **Lucide** et sont intégrées sous forme de SVG.

L’objectif est de garder un site léger et agréable à consulter. Je porte aussi attention à la navigation au clavier, à la lisibilité et aux préférences de réduction des animations. Le contenu essentiel reste accessible sans JavaScript.

Côté développement, **pnpm** gère les dépendances et les commandes du projet. Les vérifications de code, les tests et la construction du site passent par **GitHub Actions** avant le déploiement. **Lighthouse** complète ces contrôles pour suivre les performances et repérer certains problèmes d’accessibilité.

## Une application pour gérer mes publications

En parallèle du site, je prépare une application pour gérer à la fois les articles du blog et les publications sur les réseaux sociaux.

L’idée est de réunir ce travail dans un même outil : préparer un sujet pour le site et les publications qui l’accompagnent sur les réseaux. Le blog permet de développer une explication ; les réseaux offrent un format plus court pour la partager et ouvrir la discussion.

Ce projet est encore en préparation. Je présenterai ici les choix techniques et les fonctionnalités à mesure qu’ils se concrétiseront. Ce sera aussi l’occasion de documenter sa construction, avec les essais et les difficultés rencontrées en chemin.

Pour commencer, ce site me donne un endroit où réunir mes projets et leurs explications. Merci de votre visite, et à bientôt pour la suite !
