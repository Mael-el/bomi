# Bômî — site de présentation du prototype

Vitrine responsive en français et démonstration interactive de la coordination de marchandises agricoles au Bénin. Le projet web existant à la racine utilise React, TypeScript et Vite. Aucune application Flutter ou Kotlin ne se trouvait dans ce checkout lors de l’implémentation.

## Démarrer

```sh
npm install
npm run dev
```

Ouvrir l’adresse affichée par Vite. Pour construire et vérifier le site :

```sh
npm run build
npm test
```

Les tests couvrent la navigation mobile, l’ajout et le suivi simulé d’un colis, l’explication USSD, la réinitialisation et une validation du formulaire.

## Contenu et limites

La vitrine présente la solution, le parcours cible, les rôles, la sécurité, la feuille de route et une maquette de contact. La démo fonctionne sans inscription ni backend. Ses colis sont fictifs et conservés temporairement dans `sessionStorage` ; le bouton de réinitialisation restaure les exemples. Ne saisissez aucune donnée personnelle ou financière. Les estimations, tarifs et étapes de suivi sont simulés et non contractuels.

Le site n’appelle ni Supabase ni un opérateur de paiement. Il ne lance aucun appel téléphonique ou paiement. Le parcours USSD envisagé est manuel ; une déclaration n’est pas une preuve de paiement et seul un rapprochement manuel administrateur peut la marquer comme vérifiée. Aucun séquestre ou remboursement automatisé n’est disponible. Le bouton de contact affiche une explication et n’envoie aucun message.

Les illustrations sont réalisées en CSS et SVG dans le projet ; les icônes proviennent de Lucide (licence ISC). Une politique de confidentialité complète et la validation des parcours réels restent nécessaires avant ouverture au public.

## Accessibilité

Le site comprend un lien d’évitement, des repères de focus, un menu refermable avec Échap, un retour du focus et une démo navigable au clavier. Les tests incluent une vérification structurelle avec axe-core sous jsdom ; les contrastes et le rendu réel ne peuvent pas être entièrement vérifiés dans cet environnement et nécessitent un contrôle dans de vrais navigateurs et avec des technologies d’assistance.

## Scénario de mutualisation

La section « Mutualisation » permet de créer un lot fictif Dantokpa → Bohicon, rejoindre deux lots d’exemple, comparer et choisir une offre, ajuster la pondération poids/volume et les frais, puis simuler le suivi et la réception de chaque lot. Les parts entières sont réparties selon les scores avec la méthode des plus forts restes. La simulation est conservée en mémoire uniquement et disparaît au rechargement. Les estimations ne sont pas des devis, les transporteurs ne sont pas vérifiés et aucune isolation réelle des comptes n’existe.
