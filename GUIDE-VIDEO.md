# Faire et mettre la vidéo de présentation NGOCK

Objectif : une vidéo de 30 à 60 secondes qui s'ouvre avec le bouton « Voir la vidéo » de l'accueil.

## 1. Préparer (10 minutes)

Écrivez 5 à 6 plans à filmer. Exemple de scénario :

1. La pierre brute à Pouma (tas, carrière) : 5 s
2. La découpe des pierres : 5 s
3. Les carreaux empilés, gros plan sur les couleurs : 5 s
4. Un mur en cours de pose : 8 s
5. Un mur terminé, façade ou salon : 8 s
6. Le logo NGOCK + le numéro WhatsApp : 4 s

## 2. Filmer

- Téléphone **à l'horizontale** (paysage), en 1080p (1920 × 1080).
- Lumière du jour, de préférence le matin ou en fin d'après-midi. Évitez le plein soleil de midi.
- Essuyez l'objectif. Tenez le téléphone à deux mains, ou posez-le.
- Plans de **5 à 10 secondes**, sans bouger vite. Filmez large, puis de près.
- Pas de texte ni de logo d'une autre marque dans l'image.

## 3. Monter (gratuit)

Sur téléphone : **CapCut**. Sur ordinateur : **DaVinci Resolve** ou **Shotcut**.

1. Importez les plans et mettez-les dans l'ordre du scénario.
2. Coupez le début et la fin de chaque plan.
3. Ajoutez une musique **libre de droits** (bibliothèque de CapCut, YouTube Audio Library). N'utilisez jamais une chanson du commerce.
4. Ajoutez 2 ou 3 phrases courtes à l'écran, par exemple « Pierre naturelle de Pouma » puis « Estimation gratuite en ligne ».
5. Terminez sur le logo (`public/images/logo.png`) et le numéro WhatsApp : 672 40 67 13.
6. Exportez en **1080p, MP4 (H.264)**.

## 4. Alléger la vidéo (indispensable)

Une vidéo de téléphone pèse souvent 100 Mo : trop lourd pour le site. Visez **moins de 8 Mo**.

Avec **HandBrake** (gratuit, handbrake.fr) :

1. Ouvrez votre vidéo.
2. Préréglage : **Fast 720p30**.
3. Format : **MP4**. Cochez « Web optimized ».
4. Qualité (RF) : **26**. Si le fichier fait plus de 8 Mo, montez à 28.
5. Cliquez sur **Start Encode**.

Ou en une ligne, si ffmpeg est installé :

```
ffmpeg -i ma-video.mov -vf scale=-2:720 -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 96k -movflags +faststart presentation.mp4
```

## 5. Mettre la vidéo sur le site

1. Renommez le fichier **exactement** `presentation.mp4` (minuscules, sans accent).
2. Copiez-le dans `ngock/public/videos/` (remplacez l'ancien s'il existe).
3. Vérifiez en local : `npm run dev`, ouvrez le site, cliquez sur « Voir la vidéo ».
4. Mettez le site en ligne (déploiement habituel).

Pour utiliser un autre nom : changez `heroVideo` dans `src/data/site.js` (par exemple `'videos/nouveau-nom.mp4'`).

## 6. Si ça ne marche pas

| Problème | Cause probable | Solution |
|---|---|---|
| « La vidéo n'est pas encore disponible » | Mauvais nom ou mauvais dossier | Le fichier doit être `public/videos/presentation.mp4` |
| La vidéo ne démarre pas sur iPhone | Mauvais codec | Réexportez en H.264 / AAC (étape 4) |
| La vidéo se charge lentement | Fichier trop lourd | Recompressez (RF 28, 720p) |
| Le bouton a disparu | `heroVideo` est vide dans `site.js` | Remettez `'videos/presentation.mp4'` |

## Pour retirer le bouton

Mettez `heroVideo: ''` dans `src/data/site.js` : le bouton disparaît.
