// French strings for the public site (landing, blog, auth, legal, shared pages).
// Dashboard-only strings live in fr-app.ts and load with the dashboard.
// tests/translations.test.ts checks that the split stays complete.
export const translations = {
	// Navigation
	"nav.features": "Fonctionnalités",
	"nav.pricing": "Tarifs",
	"nav.dashboard": "Tableau de bord",
	"nav.blog": "Blog",
	"nav.signin": "Se connecter",
	"nav.getstarted": "Commencer",

	// Footer / About / Contact / Consent
	"footer.tagline":
		"La meilleure façon d'organiser, de gérer et de partager vos abonnements YouTube.",
	"footer.resources": "Ressources",
	"footer.faq": "FAQ",
	"footer.changelog": "Nouveautés",
	"footer.helpcenter": "Centre d'aide",
	"footer.community": "Communauté",
	"footer.contact": "Contact",
	"footer.about": "À propos",
	"footer.privacy": "Politique de confidentialité",
	"footer.terms": "Conditions d'utilisation",
	"about.badge": "À propos",
	"about.title": "Un développeur, une façon plus sereine de regarder YouTube.",
	"about.subtitle":
		"NestFeed est un produit indépendant et open source. Au départ, c'était une solution pour ma propre page d'abonnements en désordre ; c'est aujourd'hui une application web, une extension de navigateur et une application mobile.",
	"about.mission.title": "Ce qu'il fait aujourd'hui",
	"about.mission.text":
		"Vous connectez votre compte YouTube, vous rangez les chaînes que vous suivez dans des groupes imbriqués, vous voyez les dernières vidéos de chaque groupe, vous gardez vos animes et vos sites web dans la même bibliothèque, et vous partagez n'importe quel groupe avec un simple lien. Il fonctionne sur le web, en extension Chrome et Firefox, et sur Android et iOS, en anglais, portugais et espagnol (le site web aussi en français).",
	"about.story.title": "Pourquoi il existe",
	"about.story.text":
		"NestFeed est né d'un besoin personnel : trop d'abonnements, trop de piles « À regarder plus tard » et aucun bon moyen de transmettre une sélection de chaînes à un ami. Le fil d'abonnements de YouTube est une longue liste triée par date de mise en ligne. Je voulais l'inverse : des chaînes regroupées selon la raison pour laquelle je les suis, pour qu'en ouvrant « Apprendre » un dimanche, je ne voie que ça.",
	"about.values.title": "Principes",
	"about.value1.title": "L'organisation avant tout",
	"about.value1.desc":
		"Les groupes sont au cœur du produit. Simples à créer, faciles à réorganiser et toujours synchronisés avec votre liste de chaînes.",
	"about.value2.title": "Le partage intégré",
	"about.value2.desc":
		"Chaque groupe peut devenir un lien de partage public : votre sélection arrive jusqu'à vos amis et à votre audience sans la moindre friction.",
	"about.value3.title": "La vie privée respectée",
	"about.value3.desc":
		"Des choix de cookies clairs, des publicités non personnalisées par défaut tant que vous n'y avez pas consenti, et des moyens simples de nous contacter au sujet de vos données.",
	"about.cta.title": "Une question, une idée ou un bug ?",
	"about.cta.text":
		"Écrivez à admin@nestfeed.app ou rejoignez le Discord. Je lis tout.",
	"contact.badge": "Contact",
	"contact.title": "Nous contacter",
	"contact.subtitle":
		"Des questions, des retours ou une idée de partenariat ? Nous répondons généralement sous un jour ouvré.",
	"contact.email.title": "Écrivez-nous",
	"contact.email.desc":
		"Écrivez directement à notre équipe pour l'assistance, la facturation ou les demandes liées à la vie privée.",
	"contact.email.button": "Envoyer un e-mail",
	"contact.community.title": "Communauté Discord",
	"contact.community.desc":
		"Échangez avec d'autres utilisateurs, signalez des bugs et suivez les nouveautés du produit en temps réel.",
	"contact.community.button": "Rejoindre Discord",
	"contact.help.title": "Centre d'aide",
	"contact.help.desc":
		"Parcourez les guides et les réponses aux questions les plus fréquentes sur NestFeed.",
	"contact.help.button": "Ouvrir le centre d'aide",
	"contact.response":
		"Pour les demandes liées à la vie privée (accès, rectification ou suppression des données), écrivez-nous : nous vous répondrons sous 30 jours, comme l'exige la loi applicable.",
	"consent.title": "Cookies et publicités",
	"consent.text":
		"Nous utilisons des cookies pour les fonctions essentielles du site et pour la mesure d'audience. Avec votre consentement, nous affichons aussi des publicités personnalisées via Google AdSense ; sans lui, les publicités restent non personnalisées.",
	"consent.accept": "Tout accepter",
	"consent.reject": "Non personnalisées uniquement",
	"consent.learnMore": "Politique de confidentialité",
	"login.title": "Connexion",
	"login.subtitle":
		"Saisissez votre e-mail et votre mot de passe pour accéder à votre tableau de bord",
	"login.email": "E-mail",
	"login.email.placeholder": "Saisissez votre e-mail",
	"login.password": "Mot de passe",
	"login.password.placeholder": "Saisissez votre mot de passe",
	"login.forgot": "Mot de passe oublié ?",
	"login.signin": "Se connecter",
	"login.signing": "Connexion...",
	"login.noaccount": "Vous n'avez pas de compte ?",
	"login.signup": "S'inscrire",
	"login.validation.email.invalid": "Veuillez saisir une adresse e-mail valide",
	"login.validation.password.required": "Le mot de passe est obligatoire",
	"login.validation.password.min":
		"Le mot de passe doit contenir au moins 6 caractères",

	// Forgot Password Page
	"forgot.title": "Réinitialiser le mot de passe",
	"forgot.description":
		"Saisissez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.",
	"forgot.email": "E-mail",
	"forgot.email.placeholder": "Saisissez votre adresse e-mail",
	"forgot.send": "Envoyer le lien de réinitialisation",
	"forgot.sending": "Envoi...",
	"forgot.error":
		"Impossible d'envoyer l'e-mail de réinitialisation. Veuillez réessayer.",
	"forgot.backsignin": "Retour à la connexion",
	"forgot.success.title": "Vérifiez votre boîte mail",
	"forgot.success.description":
		"Nous avons envoyé un lien de réinitialisation du mot de passe à",
	"forgot.success.next.title": "Et maintenant ?",
	"forgot.success.next.step1": "1. Consultez votre boîte de réception",
	"forgot.success.next.step2":
		"2. Cliquez sur le lien de réinitialisation dans l'e-mail",
	"forgot.success.next.step3": "3. Créez un nouveau mot de passe",
	"forgot.success.noemail.title": "Vous n'avez pas reçu l'e-mail ?",
	"forgot.success.noemail.description":
		"Vérifiez votre dossier de spams ou renvoyez l'e-mail.",
	"forgot.success.resend": "Renvoyer l'e-mail",
	"forgot.success.backsignin": "Retour à la connexion",
	"register.title": "Créer un compte",
	"register.description": "Renseignez vos informations pour créer votre compte",
	"register.name": "Nom complet",
	"register.name.placeholder": "Saisissez votre nom complet",
	"register.email": "E-mail",
	"register.email.placeholder": "Saisissez votre e-mail",
	"register.password": "Mot de passe",
	"register.password.placeholder": "Créez un mot de passe",
	"register.confirmpassword": "Confirmer le mot de passe",
	"register.confirmpassword.placeholder": "Confirmez votre mot de passe",
	"register.terms": "J'accepte les",
	"register.terms.link": "Conditions d'utilisation",
	"register.privacy": "et la",
	"register.privacy.link": "Politique de confidentialité",
	"register.signup": "S'inscrire",
	"register.signing": "Création du compte...",
	"register.hasaccount": "Vous avez déjà un compte ?",
	"register.signin": "Se connecter",
	"register.validation.name.required": "Le nom complet est obligatoire",
	"register.validation.name.min": "Le nom doit contenir au moins 2 caractères",
	"register.validation.email.invalid":
		"Veuillez saisir une adresse e-mail valide",
	"register.validation.password.required": "Le mot de passe est obligatoire",
	"register.validation.password.min":
		"Le mot de passe doit contenir au moins 6 caractères",
	"register.validation.confirmpassword.required":
		"Veuillez confirmer votre mot de passe",
	"register.validation.confirmpassword.match":
		"Les mots de passe ne correspondent pas",
	"landing.hero.subtitle":
		"Gérez vos abonnements YouTube avec NestFeed, l'outil intelligent de gestion de chaînes YouTube pour les créateurs de contenu et les équipes. Rangez vos chaînes dans des groupes sur mesure, collaborez, et ne perdez plus jamais une vidéo de vue.",
	"landing.pricing.free.name": "Gratuit",
	"landing.pricing.pro.name": "Basic",
	"landing.pricing.business.name": "Pro",
	"landing.pricing.cta.free": "Commencer gratuitement",
	"landing.pricing.cta.pro": "Commencer avec Basic",
	"landing.pricing.cta.business": "Passer à Pro",
	"pricing.free.desc": "Idéal pour commencer",
	"pricing.pro.desc": "Pour les créateurs de contenu exigeants",
	"pricing.business.desc": "Pour les agences et les équipes",
	channels: "Chaînes",
	copy: "Copier",
	"footer.product": "Produit",
	"footer.company": "Entreprise",

	// Blog
	"blog.title": "Dernières actualités",
	"blog.brand": "Blog NestFeed",
	"blog.search": "Rechercher...",
	"blog.featured": "À la une",
	"blog.read": "Lire l'article",
	"blog.results": "Résultats",
	"blog.allposts": "Tous les articles",
	"blog.none.title": "Aucun article trouvé",
	"blog.none.description": "Aucun article dans cette catégorie.",
	"blog.prev": "Précédent",
	"blog.next": "Suivant",
	"blog.category.all": "Tous",
	"blog.category.product": "Produit",
	"blog.category.engineering": "Technique",
	"blog.category.design": "Design",
	"blog.category.community": "Communauté",
	"blog.category.tutorials": "Tutoriels",

	// Not Found
	"notfound.description": "La page que vous recherchez n'existe pas.",
	"notfound.goback": "Retour",
	"notfound.startover": "Recommencer",

	// Support
	"support.badge": "Centre d'aide et communauté",
	"support.title1": "Comment pouvons-nous",
	"support.title2": "vous aider",
	"support.title3": "aujourd'hui ?",
	"support.subtitle":
		"Que vous cherchiez à résoudre un problème ou que vous vouliez nous aider à façonner l'avenir de l'organisation sur YouTube, nous sommes à un clic.",
	"support.community.title": "Rejoignez la communauté",
	"support.community.desc":
		"Obtenez de l'aide immédiate de notre équipe et des autres utilisateurs de NestFeed. Partagez votre configuration, proposez de nouvelles fonctionnalités et restez informé.",
	"support.community.button": "Ouvrir Discord",
	"support.feature1.title": "Dépannage en temps réel",
	"support.feature1.desc":
		"Un accès direct à nos développeurs pour des corrections rapides.",
	"support.feature2.title": "Assistance prioritaire",
	"support.feature2.desc":
		"Les membres du Discord obtiennent des réponses plus rapides.",
	"support.feature3.title": "Suggestions de fonctionnalités",
	"support.feature3.desc":
		"Votez pour les prochaines fonctionnalités que nous allons développer.",
	"support.email.title": "Assistance par e-mail",
	"support.email.desc":
		"Besoin d'une réponse formelle ? Envoyez-nous un e-mail et notre équipe d'assistance vous répondra sous 24 heures.",
	"support.email.address": "admin@nestfeed.app",
	"support.oss.title": "Open source",
	"support.oss.desc":
		"Notre extension principale est open source. Parcourez le code, signalez des bugs techniques ou contribuez sur GitHub.",
	"support.oss.button": "Voir sur GitHub",
	"share.loading.desc": "Récupération des informations du groupe...",
	"share.error.expired": "Lien expiré",
	"share.error.title": "Erreur",
	"share.error.expired.desc":
		"Ce lien de partage a expiré et n'est plus valide.",
	"share.error.loading.desc": "Impossible de charger les données du groupe",
	"share.alert.expired":
		"Les liens de partage ont une durée de validité limitée. Contactez la personne qui vous a envoyé ce lien pour en obtenir un nouveau.",
	"share.button.dashboard": "Aller au tableau de bord",
	"share.card.collab": "Rejoindre la collaboration",
	"share.card.copy": "Copier le groupe",
	"share.card.collab.desc": "Vous avez été invité à collaborer sur « {name} »",
	"share.card.copy.desc":
		"Copier toutes les chaînes de « {name} » dans votre compte",
	"share.group.unknown": "Groupe inconnu",
	"share.desc.none": "Aucune description disponible",
	"share.channels": "Chaînes",
	"share.permission.alert":
		"Vous rejoindrez le groupe avec la permission {permission}.",
	"share.permission.view":
		" Vous pourrez uniquement consulter les chaînes et les groupes",
	"share.permission.edit":
		" Vous pourrez ajouter, supprimer et modifier des groupes et des chaînes.",
	"share.permission.admin":
		" Vous aurez le contrôle total du groupe et pourrez inviter d'autres personnes.",
	"share.copy.alert": "Les {count} chaînes seront copiées dans votre compte.",
	"share.cancel": "Annuler",
	"share.joining": "Connexion au groupe...",
	"share.copying": "Copie en cours...",
	"share.join": "Rejoindre le groupe",
	"share.copy.btn": "Copier les chaînes",

	// Subscription Confirm
	"subscription.confirming": "Confirmation de votre e-mail",
	"subscription.confirming.desc":
		"Veuillez patienter pendant que nous vérifions votre lien de confirmation...",
	"subscription.failed": "Échec de la confirmation",
	"subscription.failed.desc":
		"Nous n'avons pas pu vérifier votre adresse e-mail. Le lien a peut-être expiré ou n'est pas valide.",
	"subscription.success": "E-mail confirmé !",
	"subscription.success.desc":
		"Votre adresse e-mail a bien été vérifiée. Vous avez désormais accès à toutes les fonctionnalités de votre compte.",
	"subscription.dashboard": "Continuer vers le tableau de bord",
	"subscription.error.default": "Impossible de confirmer l'inscription",

	// Forgot Password Confirm
	"forgot.confirm.title": "Réinitialisez votre mot de passe",
	"forgot.confirm.desc":
		"Saisissez votre nouveau mot de passe pour le réinitialiser.",
	"forgot.confirm.newpassword": "Nouveau mot de passe",
	"forgot.confirm.confirmpassword": "Confirmer le mot de passe",
	"forgot.confirm.reset": "Réinitialiser le mot de passe",
	"forgot.confirm.back": "Retour à la connexion",
	"forgot.confirm.error.match": "Les mots de passe ne correspondent pas",
	"forgot.confirm.success": "Mot de passe réinitialisé avec succès",
	"forgot.confirm.error.default":
		"Impossible de réinitialiser le mot de passe. Veuillez réessayer.",

	// Blog Post
	"blog.post.back": "Retour au blog",
	"blog.post.author.desc":
		"Auteur des articles de NestFeed. Passionné de productivité et d'organisation sur YouTube.",
	"blog.post.related": "Guides associés",
	"landing.how.nav": "Comment ça marche",
	"lp.hero.eyebrow": "Pour ceux qui ont trop d'abonnements",
	"lp.hero.title": "Vos abonnements YouTube, enfin en ordre.",
	"lp.hero.subtitle":
		"NestFeed range les chaînes que vous suivez dans des groupes que vous concevez vous-même : imbriqués, partageables et synchronisés avec YouTube. Ouvrez un groupe et vous ne voyez que les vidéos qui comptent maintenant.",
	"lp.hero.cta": "Commencer gratuitement",
	"lp.hero.demo": "Voir la démo de 2 min",
	"lp.hero.note": "Offre gratuite à vie. Sans carte bancaire.",
	"lp.preview.groups": "Groupes",
	"lp.preview.latest": "Les dernières vidéos de ce groupe",
	"lp.preview.search": "Rechercher des chaînes…",
	"lp.platforms.label": "Utilisez-le là où vous regardez",
	"lp.features.eyebrow": "Ce que vous obtenez",
	"lp.features.title": "Pensé pour votre vraie façon de regarder.",
	"lp.features.subtitle":
		"Pas un fil de plus. Un endroit calme où chaque chaîne a sa place et où rien ne se perd.",
	"lp.f.nested.title": "Des groupes dans des groupes",
	"lp.f.nested.desc":
		"Tech › Tests › Smartphones. Imbriquez autant de niveaux que vous voulez, glissez-déposez pour réorganiser et choisissez une icône pour repérer chaque groupe d'un coup d'œil.",
	"lp.f.share.title": "Partagez un groupe en un lien",
	"lp.f.share.desc":
		"Envoyez une sélection de chaînes à un ami ou à votre équipe. Ils peuvent la parcourir sans compte, ou la copier dans le leur.",
	"lp.f.extension.title": "Ajoutez des chaînes sans quitter YouTube",
	"lp.f.extension.desc":
		"L'extension de navigateur ajoute un bouton « Ajouter au groupe » directement sur la page de la chaîne.",
	"lp.f.library.title": "Bien plus que YouTube",
	"lp.f.library.desc":
		"Gardez vos animes et vos sites web dans la même bibliothèque, organisés de la même façon.",
	"lp.f.sync.title": "Abonnements synchronisés",
	"lp.f.sync.desc":
		"Connectez votre compte Google une fois, et votre liste d'abonnements reste à jour.",
	"lp.f.shelf.title": "Étagère de groupes",
	"lp.f.shelf.desc":
		"Épinglez vos groupes préférés sur une étagère pour accéder à leurs dernières vidéos en un clic.",
	"lp.f.i18n.title": "English, Português, Español, Français",
	"lp.f.i18n.desc":
		"Le site web en quatre langues ; l'extension et les applications mobiles en anglais, portugais et espagnol.",
	"lp.how.eyebrow": "Comment ça marche",
	"lp.how.title": "Prêt en cinq minutes environ.",
	"lp.how.1.title": "Connectez YouTube",
	"lp.how.1.desc":
		"Connectez-vous avec Google et nous importons les chaînes que vous suivez déjà. En lecture seule : nous ne publions jamais rien.",
	"lp.how.2.title": "Rangez-les en groupes",
	"lp.how.2.desc":
		"Créez des groupes selon votre façon de regarder : apprentissage, actualités, cuisine, animes de fin de soirée. Glissez-y vos chaînes.",
	"lp.how.3.title": "Regardez ce que vous avez choisi",
	"lp.how.3.desc":
		"Ouvrez un groupe pour ne voir que ses dernières vidéos, ou partagez-le pour épargner les recherches à quelqu'un d'autre.",
	"lp.oss.eyebrow": "Open source",
	"lp.oss.title": "Tout NestFeed est sur GitHub.",
	"lp.oss.subtitle":
		"Lisez le code, ouvrez une issue ou envoyez une pull request. Une étoile aide davantage de personnes à découvrir le projet.",
	"lp.oss.web": "Application web",
	"lp.oss.web.desc": "React + TanStack Start",
	"lp.oss.api": "API",
	"lp.oss.api.desc": "Rust + Axum",
	"lp.oss.ext": "Extension de navigateur",
	"lp.oss.ext.desc": "Chrome et Firefox",
	"lp.oss.app": "Application mobile",
	"lp.oss.app.desc": "React Native",
	"lp.pricing.eyebrow": "Tarifs",
	"lp.pricing.title":
		"Commencez gratuitement. Passez à la vitesse supérieure quand votre bibliothèque grandit.",
	"lp.pricing.month": "/mois",
	"lp.pricing.forever": "à vie",
	"lp.pricing.popular": "Le plus populaire",
	"lp.pricing.free.f1": "Jusqu'à 3 groupes",
	"lp.pricing.free.f2": "Jusqu'à 20 chaînes",
	"lp.pricing.free.f3": "Extension de navigateur",
	"lp.pricing.pro.f1": "Jusqu'à 10 groupes",
	"lp.pricing.pro.f2": "Jusqu'à 1 000 chaînes",
	"lp.pricing.pro.f3": "Sous-groupes imbriqués",
	"lp.pricing.pro.f4": "Liens de partage",
	"lp.pricing.biz.f1": "Groupes illimités",
	"lp.pricing.biz.f2": "Chaînes illimitées",
	"lp.pricing.biz.f3": "Collaboration en équipe",
	"lp.pricing.biz.f4": "Accès à l'API",
	"lp.cta.title": "Donnez une place à chaque chaîne.",
	"lp.cta.subtitle":
		"Créez votre premier groupe en moins d'une minute. C'est gratuit.",
	"lp.cta.secondary": "Rejoindre le Discord",
	"pages2.auth.continue.google": "Continuer avec Google",
	"pages2.auth.continue.discord": "Continuer avec Discord",
	"pages2.auth.or": "ou",
	"pages2.auth.showpassword": "Afficher le mot de passe",
	"pages2.auth.hidepassword": "Masquer le mot de passe",
	"pages2.auth.terms.required": "Vous devez accepter les conditions",
	"pages2.auth.reset.done.desc":
		"Votre mot de passe a été modifié. Connectez-vous avec votre nouveau mot de passe.",
	"pages2.blog.categories": "Catégories",
	"pages2.blog.clearsearch": "Effacer la recherche",
	"pages2.blog.count": "{count} articles",
	"pages2.blog.noresults": "Aucun résultat pour « {query} »",
	"pages2.blog.pagination": "Pagination",
	"pages2.blog.linkcopied": "Lien copié",
	"pages2.notfound.title": "Page introuvable",
	"about.who.title": "Qui fait NestFeed",
	"about.who.text":
		"Je conçois, développe et assure le support de NestFeed moi-même : l'application web, l'API en Rust, l'extension de navigateur et l'application mobile. Pas d'investisseur, pas d'équipe growth. Quand vous écrivez au support, la personne qui vous répond est celle qui livre la correction.",
	"about.timeline.title": "Le chemin parcouru",
	"about.timeline.1.date": "Mai 2025",
	"about.timeline.1.text":
		"Première version : les chaînes organisées en groupes.",
	"about.timeline.2.date": "Septembre 2025",
	"about.timeline.2.text":
		"Réécriture complète (v2) sur une stack plus rapide, avec une nouvelle API.",
	"about.timeline.3.date": "Janvier 2026",
	"about.timeline.3.text": "Liens de partage et blog de guides.",
	"about.timeline.4.date": "Avril 2026",
	"about.timeline.4.text":
		"Étagère de groupes et outils de gestion des chaînes en masse.",
	"about.timeline.5.date": "Mai 2026",
	"about.timeline.5.text":
		"Parcours d'accueil, portugais et espagnol, offres payantes.",
	"about.timeline.6.date": "Décembre 2026",
	"about.timeline.6.text":
		"Nouveau nom, NestFeed, et une application repensée.",
	"about.timeline.more": "Journal des modifications complet",
	"about.funding.title": "Comment NestFeed se finance",
	"about.funding.text":
		"L'offre gratuite reste gratuite. Les serveurs sont financés par les abonnements Basic et Pro et par des publicités diffusées via Google AdSense. Les publicités ne sont pas personnalisées, sauf si vous l'acceptez dans la bannière cookies, et elles ne sont jamais placées dans le contenu de vos groupes partagés.",
	"about.oss.title": "Développé en toute transparence",
	"about.oss.text":
		"Tout NestFeed est public sur GitHub : lisez le code, signalez un bug ou proposez une fonctionnalité.",
	"author.arthur.role": "Fondateur et développeur de NestFeed",
	"author.arthur.bio":
		"Arthur construit NestFeed de bout en bout (application web, API en Rust, extension de navigateur et application mobile) et rédige ces guides à partir de sa propre expérience : organiser des centaines d'abonnements YouTube.",
	"author.about": "À propos de l'auteur",
	"author.writtenby": "Écrit par",
	"author.more": "En savoir plus sur NestFeed",
	"lp.guides.eyebrow": "Guides",
	"lp.guides.title": "Les derniers articles du blog",
	"lp.guides.subtitle":
		"Des guides pratiques pour organiser, sélectionner et partager des chaînes YouTube.",
	"lp.guides.all": "Tous les guides",

	// i18n sweep (2026-12-30)
	"api.error.session": "Session expirée. Veuillez vous reconnecter.",
	"api.error.generic": "Une erreur est survenue",
	"api.error.network": "Erreur réseau. Veuillez vérifier votre connexion.",
	"toast.success": "Succès",
	"toast.error": "Erreur",
	"share.toast.joined.group":
		"Vous avez rejoint le groupe avec la permission {permission}",
	"share.toast.joined.collab":
		"Vous avez rejoint la collaboration avec la permission {permission}",
	"auth.toast.password.updated": "Mot de passe mis à jour",
	"auth.toast.password.failed": "Échec de la mise à jour du mot de passe",
	"auth.toast.subscription.confirmed": "Abonnement confirmé",
	"auth.toast.subscription.failed": "Échec de la confirmation de l'abonnement",
	"channels.toast.update.failed":
		"Impossible de mettre à jour la chaîne. Veuillez réessayer.",
	"channels.toast.updatebatch.failed":
		"Impossible de mettre à jour les chaînes. Veuillez réessayer.",
	"pages2.auth.login.failed": "Échec de la connexion.",
	"pages2.auth.register.failed": "Échec de la création du compte.",
	"header.theme.light": "Passer au thème clair",
	"header.theme.dark": "Passer au thème sombre",
	"header.home": "Accueil NestFeed",
	"header.nav.main": "Principale",
	"header.nav.mobile": "Mobile",
	"header.menu.open": "Ouvrir le menu",
	"header.menu.close": "Fermer le menu",
	"footer.rights": "© {year} NestFeed. Tous droits réservés.",
	"language.label": "Langue",
	"confirm.cancel": "Annuler",
	"confirm.delete": "Supprimer",
	"share.permission.name.view": "lecture",
	"share.permission.name.edit": "modification",
	"share.permission.name.admin": "administration",
	"pages2.blog.minutes": "{count} minutes",
	"pages2.blog.share.x": "Partager sur X (Twitter)",
	"pages2.blog.share.linkedin": "Partager sur LinkedIn",
	"pages2.blog.copylink": "Copier le lien de l'article",
	"lp.preview.tree.learning": "Apprentissage",
	"lp.preview.tree.math": "Maths et physique",
	"lp.preview.tree.programming": "Programmation",
	"lp.preview.tree.cooking": "Cuisine",
	"lp.preview.tree.anime": "Animes de fin de soirée",
	"lp.preview.tree.news": "Actualités",
	"lp.preview.video.1":
		"Pourquoi le ciel est bleu (ce n'est pas que la diffusion)",
	"lp.preview.video.2": "Un petit ray tracer en un week-end",
	"lp.preview.video.3": "La géométrie d'un rebond parfait",
	"lp.preview.video.4": "L'entropie expliquée avec un jeu de cartes",
	"lp.preview.age.hours": "{count} h",
	"lp.preview.age.days": "{count} j",
	"lp.mock.nested.tech": "Tech",
	"lp.mock.nested.reviews": "Tests",
	"lp.mock.nested.phones": "Smartphones",
	"lp.mock.nested.laptops": "Ordinateurs portables",
	"lp.mock.nested.tutorials": "Tutoriels",
	"lp.mock.share.copied": "Copié",
	"lp.mock.ext.subscribers": "{count} abonnés",
	"lp.mock.ext.add": "Ajouter au groupe",
	"lp.mock.ext.added": "Ajouté à",
	"lp.platforms.web": "Web",
	"changelog.title": "Quoi de neuf",
	"changelog.lead":
		"Tout ce que nous publions, au même endroit. NestFeed est en développement actif : voici ce qui a changé, et quand.",
	"changelog.2026-08.title":
		"Refonte de la confiance et de la conformité du site",
	"changelog.2026-08.1": "Nouvelles pages À propos et Contact",
	"changelog.2026-08.2":
		"Bannière de consentement aux cookies avec publicités non personnalisées par défaut",
	"changelog.2026-08.3":
		"Nettoyage SEO : URL canoniques, descriptions par page et sitemap propre",
	"changelog.2026-08.4":
		"Mise à jour des dépendances dans toute l'application web",
	"changelog.2026-05.title": "Prise en main, langues et facturation",
	"changelog.2026-05.1":
		"Visite guidée de prise en main pour les nouveaux comptes",
	"changelog.2026-05.2": "Interface traduite en anglais, portugais et espagnol",
	"changelog.2026-05.3": "Sélecteur de langue dans la barre latérale",
	"changelog.2026-05.4":
		"Historique des factures et paramètres de facturation repensés",
	"changelog.2026-04.title": "Groupshelf et outils avancés pour les chaînes",
	"changelog.2026-04.1":
		"Groupshelf : parcourez, partagez et copiez des collections de groupes sélectionnés",
	"changelog.2026-04.2": "Réorganisation des chaînes par glisser-déposer",
	"changelog.2026-04.3":
		"Fenêtre de connexion YouTube avec un état du compte plus clair",
	"changelog.2026-04.4":
		"Recherche plus rapide et plus intelligente dans les chaînes et les groupes",
	"changelog.2026-02.title": "Des vidéos toujours à jour",
	"changelog.2026-02.1":
		"Synchronisation automatique des vidéos à l'ouverture d'un groupe",
	"changelog.2026-02.2":
		"Liste de vidéos paginée et filtrable pour chaque groupe",
	"changelog.2026-02.3":
		"Tableau de bord repensé, alimenté par des données en direct",
	"changelog.2026-01.title": "Partage et nouveau blog",
	"changelog.2026-01.1": "Page de gestion des liens de partage",
	"changelog.2026-01.2":
		"Blog migré vers l'API, avec recherche et pagination côté serveur",
	"changelog.2025-12.title": "Gestion du compte et statistiques",
	"changelog.2025-12.1":
		"Suppression du compte et changement de mot de passe depuis les paramètres",
	"changelog.2025-12.2": "Refonte des paramètres de facturation",
	"changelog.2025-12.3":
		"Bases des statistiques : pages vues et événements produit",
	"changelog.2025-10.title": "Gestion des groupes et des chaînes",
	"changelog.2025-10.1":
		"Création, modification et suppression complètes des groupes, avec pagination et recherche",
	"changelog.2025-10.2": "Gestion des chaînes avec défilement infini",
	"changelog.2025-09.title": "La réécriture v2",
	"changelog.2025-09.1": "Site migré vers TanStack Start",
	"changelog.2025-09.2":
		"Connexion avec Discord et réinitialisation du mot de passe",
	"faq.badge": "FAQ",
	"faq.title": "Questions fréquentes",
	"faq.lead":
		"Des réponses courtes sur le fonctionnement de NestFeed. Il manque quelque chose ?",
	"faq.lead.link": "Dites-le-nous",
	"faq.footer.privacy":
		"Pour les questions de confidentialité, consultez notre",
	"faq.footer.changelog": "ou consultez les",
	"faq.footer.changelog.link": "nouveautés",
	"faq.footer.end": "pour voir ce que nous publions.",
	"faq.what.q": "Qu'est-ce que NestFeed ?",
	"faq.what.a":
		"NestFeed est une application web qui vous aide à organiser vos chaînes YouTube en groupes — par exemple animes, actualités, fitness ou cuisine — pour que vos abonnements cessent d'être un fil sans fin. Vous pouvez synchroniser les dernières vidéos de chaque groupe et partager des collections sélectionnées avec un seul lien.",
	"faq.free.q": "NestFeed est-il gratuit ?",
	"faq.free.a":
		"Vous pouvez créer un compte et organiser vos chaînes gratuitement. Les offres payantes relèvent les limites et ajoutent des fonctions de gestion pour les créateurs qui gèrent de nombreux groupes. Les limites actuelles figurent sur la page de facturation du tableau de bord.",
	"faq.account.q": "Faut-il un compte YouTube pour l'utiliser ?",
	"faq.account.a":
		"Vous pouvez consulter les liens partagés sans aucun compte. Pour créer vos propres groupes, créez un compte NestFeed ; connecter Google nous permet de lire votre liste d'abonnements, si bien que l'organisation se fait en un clic plutôt qu'à la main.",
	"faq.plans.q": "Que comprennent les offres Free, Basic et Pro ?",
	"faq.plans.a":
		"Free : jusqu'à 3 groupes et 20 chaînes. Basic (3,99 $/mois ou 39,90 $/an) : jusqu'à 10 groupes et 1 000 chaînes, plus les sous-groupes et les liens de partage. Pro (9,99 $/mois ou 99,90 $/an) : aucune limite pratique de groupes ou de chaînes. Vous pouvez changer d'offre ou résilier à tout moment depuis Paramètres → Facturation.",
	"faq.youtube.q": "Que peut faire NestFeed avec mon compte YouTube ?",
	"faq.youtube.a":
		"Uniquement lire. Lorsque vous connectez Google, NestFeed demande l'autorisation youtube.readonly, qui lui permet de lister vos abonnements et les dernières vidéos de ces chaînes. Il ne peut ni s'abonner, ni se désabonner, ni aimer, ni commenter, ni mettre en ligne quoi que ce soit, et vous pouvez révoquer l'accès à tout moment depuis les paramètres de sécurité de votre compte Google.",
	"faq.share.q": "Comment fonctionnent les liens de partage ?",
	"faq.share.a":
		"Chaque groupe peut être publié sous forme de lien public. Toute personne disposant du lien voit la liste de chaînes sélectionnées et leurs dernières vidéos — sans connexion. Vous choisissez si les collaborateurs peuvent seulement consulter ou aussi modifier.",
	"faq.copy.q": "Puis-je copier le groupe de quelqu'un d'autre ?",
	"faq.copy.a":
		"Oui. Groupshelf est un catalogue de collections publiques partagées par d'autres utilisateurs ; ouvrez-en une, prévisualisez-la et copiez-la dans votre tableau de bord en quelques clics. L'original reste intact.",
	"faq.languages.q": "Quelles langues l'interface prend-elle en charge ?",
	"faq.languages.a":
		"L'anglais, le portugais, l'espagnol et le français pour l'instant. Changez à tout moment avec le sélecteur de langue de la barre latérale ; votre choix est conservé d'une visite à l'autre.",
	"faq.affiliated.q": "NestFeed est-il affilié à YouTube ou à Google ?",
	"faq.affiliated.a":
		"Non. NestFeed est un outil indépendant qui utilise les données publiques de YouTube via son API pour afficher les informations des chaînes. Toutes les marques appartiennent à leurs propriétaires respectifs.",
	"faq.delete.q": "Comment supprimer mes données ?",
	"faq.delete.a":
		"Vous pouvez supprimer votre compte depuis Paramètres → Compte, ce qui efface vos groupes et votre profil de nos serveurs. Pour toute autre demande, contactez-nous : nous répondrons sous 30 jours, comme décrit dans la Politique de confidentialité.",
	"language.current": "Langue : {name}",
} as const;
