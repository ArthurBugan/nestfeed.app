import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function PrivacyFr() {
	return (
		<LegalDocument
			eyebrow="Informations juridiques"
			title="Politique de confidentialité"
			updated="Dernière mise à jour : 28 décembre 2026"
		>
			<TranslationNotice>
				Ce document est une traduction de la version originale en anglais. En
				cas de divergence, la version anglaise prévaut ; elle est disponible en
				passant la langue du site en anglais.
			</TranslationNotice>
			<p>
				La présente Politique de confidentialité décrit Nos politiques et
				procédures relatives à la collecte, à l'utilisation et à la divulgation
				de Vos informations lorsque Vous utilisez le Service, et Vous informe de
				Vos droits en matière de vie privée et de la manière dont la loi Vous
				protège.
			</p>
			<p>
				Nous utilisons Vos Données personnelles pour fournir et améliorer le
				Service. En utilisant le Service, Vous acceptez la collecte et
				l'utilisation d'informations conformément à la présente Politique de
				confidentialité.
			</p>
			<p>
				Vous utilisez l'extension de navigateur NestFeed ? Ses pratiques en
				matière de données sont résumées dans la section{" "}
				<a href="#browser-extension">Extension de navigateur NestFeed</a>{" "}
				ci-dessous.
			</p>
			<h2 id="browser-extension">Extension de navigateur NestFeed</h2>
			<p>
				Cette section s'applique à l'extension de navigateur NestFeed dans
				chacun des navigateurs pour lesquels elle est disponible. Elle décrit
				les données collectées par l'extension, la manière dont elles sont
				traitées, où elles sont stockées et pendant combien de temps, et avec
				qui elles sont partagées. Le reste de la présente Politique de
				confidentialité s'applique également à l'extension.
			</p>
			<h3>Données collectées par l'extension</h3>
			<p>
				L'extension envoie les données suivantes aux serveurs de NestFeed
				(api.nestfeed.app), et uniquement après que Vous Vous êtes connecté :
			</p>
			<ul>
				<li>
					<strong>Données de compte et d'authentification.</strong> Votre
					adresse e-mail et Votre mot de passe lorsque Vous Vous connectez par
					e-mail, ou un jeton de connexion lorsque Vous Vous connectez avec
					Google ou Discord. Après la connexion, l'extension utilise un jeton de
					session émis par Nos serveurs pour effectuer des requêtes en Votre
					nom.
				</li>
				<li>
					<strong>Votre bibliothèque.</strong> Les groupes que Vous créez ainsi
					que les chaînes YouTube et les pages web que Vous y enregistrez :
					leurs noms, les URL de leur avatar ou de leur icône et les URL des
					pages, extraits de la page YouTube ou de la page web que Vous avez
					choisi d'enregistrer.
				</li>
			</ul>
			<p>
				L'extension ne collecte pas Votre historique de navigation, les vidéos
				que Vous regardez, Vos recherches, Votre localisation, le contenu de Vos
				communications, ni d'informations financières ou de santé. Elle ne lit
				pas d'autres pages que YouTube et nestfeed.app, à l'exception de la page
				que Vous choisissez activement d'enregistrer dans un groupe.
			</p>
			<h3>Données conservées sur Votre appareil</h3>
			<p>
				Les données suivantes sont stockées uniquement dans le stockage local de
				l'extension de Votre navigateur et ne sont jamais envoyées ni à Nous ni
				à quiconque : la progression de visionnage et les marqueurs « vu », les
				marqueurs « nouveau depuis votre dernière visite », les filtres et
				préférences du fil, les groupes déployés dans la barre latérale, les
				éléments récents de la palette de commandes, ainsi qu'une copie en cache
				de Vos groupes et des icônes de chaînes afin que la barre latérale se
				charge rapidement. La suppression de l'extension efface ces données.
			</p>
			<h3>Comment Nous traitons ces données</h3>
			<p>
				Nous utilisons les données envoyées par l'extension uniquement pour :
			</p>
			<ul>
				<li>Vous connecter et maintenir Votre connexion ;</li>
				<li>
					afficher, créer, modifier et synchroniser Vos groupes, chaînes et
					pages enregistrées entre l'extension, le site web et Vos autres
					appareils ;
				</li>
				<li>
					assurer la sécurité du Service, par exemple pour détecter une
					utilisation abusive de Votre compte.
				</li>
			</ul>
			<p>
				Pour constituer le fil de vidéos de chaque groupe, l'extension lit les
				flux publics des chaînes YouTube directement depuis youtube.com et
				charge les miniatures depuis les serveurs d'images de YouTube. Les
				icônes des groupes sont chargées depuis le service d'icônes Iconify
				(api.iconify.design). Ces requêtes ne contiennent aucune donnée de Votre
				compte NestFeed. L'extension ne contient ni publicité, ni code d'analyse
				ou de suivi, et elle ne peut pas s'abonner, aimer, commenter ou publier
				sur YouTube en Votre nom.
			</p>
			<h3>
				Comment et où les données sont stockées, et pendant combien de temps
			</h3>
			<ul>
				<li>
					Les données qui Nous sont envoyées sont transmises via HTTPS et
					stockées dans Notre base de données sur des serveurs exploités par
					OVHcloud en France (Union européenne). Les mots de passe ne sont
					stockés que sous forme de hachages salés (Argon2).
				</li>
				<li>
					Votre compte et Votre bibliothèque sont conservés aussi longtemps que
					Votre compte existe. Les sessions de connexion expirent
					automatiquement.
				</li>
				<li>
					Lorsque Vous supprimez Votre compte (nestfeed.app → Paramètres →
					Compte), Nous supprimons immédiatement de Notre base de données Votre
					compte, Vos groupes, chaînes et pages enregistrées, liens de partage,
					enregistrements de forfait d'abonnement et sessions.
				</li>
			</ul>
			<h3>Avec qui Nous partageons ces données</h3>
			<p>
				Nous ne vendons, ne louons ni n'échangeons les données collectées par
				l'extension, et Nous ne les partageons ni avec des annonceurs ni avec
				des courtiers en données. Elles sont partagées uniquement :
			</p>
			<ul>
				<li>
					avec OVHcloud, qui héberge Nos serveurs et Notre base de données et ne
					traite les données que sur Nos instructions ;
				</li>
				<li>
					avec Google ou Discord, uniquement lorsque Vous choisissez de Vous
					connecter avec eux, afin de confirmer Votre identité ;
				</li>
				<li>
					avec d'autres personnes, uniquement lorsque Vous créez un lien de
					partage pour un groupe, auquel cas toute personne disposant du lien
					peut voir le nom et les chaînes de ce groupe ;
				</li>
				<li>
					lorsque la loi l'exige, comme décrit dans la section « Divulgation de
					Vos Données personnelles » ci-dessous.
				</li>
			</ul>
			<h3>Autorisations demandées par l'extension</h3>
			<ul>
				<li>
					<strong>storage :</strong> pour conserver les données sur l'appareil
					énumérées ci-dessus.
				</li>
				<li>
					<strong>activeTab et scripting :</strong> pour lire le titre et l'URL
					de la page en cours lorsque Vous choisissez de l'enregistrer dans un
					groupe.
				</li>
				<li>
					<strong>sidePanel :</strong> pour afficher le panneau latéral
					NestFeed.
				</li>
				<li>
					<strong>Accès à youtube.com et nestfeed.app :</strong> pour afficher
					Vos groupes dans YouTube et communiquer avec les serveurs de NestFeed.
				</li>
			</ul>
			<h3>Utilisation limitée</h3>
			<p>
				L'utilisation des informations reçues par l'intermédiaire de l'extension
				respecte la Chrome Web Store User Data Policy (règlement relatif aux
				données utilisateur du Chrome Web Store), y compris les exigences
				d'utilisation limitée (Limited Use). Nous utilisons ces données
				uniquement pour fournir la finalité unique de l'extension : organiser en
				groupes les chaînes YouTube que Vous suivez. Nous ne les utilisons ni ne
				les transférons à des fins publicitaires, d'évaluation de solvabilité ou
				d'octroi de prêts, ni à aucune fin sans rapport avec cette finalité, et
				aucun être humain ne les lit, sauf avec Votre consentement, pour des
				raisons de sécurité ou pour se conformer à la loi.
			</p>
			<h3>Vos choix</h3>
			<p>
				Vous pouvez à tout moment Vous déconnecter de l'extension, la supprimer
				de Votre navigateur pour effacer ses données stockées sur l'appareil, et
				supprimer Votre compte ainsi que toutes ses données depuis nestfeed.app
				(Paramètres → Compte). Vous pouvez également écrire à{" "}
				<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a> pour accéder
				à Vos données, les rectifier, les exporter ou les supprimer. Nous
				répondons aux demandes dans un délai de 30 jours.
			</p>
			<h2>Interprétation et définitions</h2>
			<h3>Interprétation</h3>
			<p>
				Les mots dont la lettre initiale est en majuscule ont un sens défini
				dans les conditions suivantes. Les définitions suivantes ont la même
				signification, qu'elles apparaissent au singulier ou au pluriel.
			</p>
			<h3>Définitions</h3>
			<p>Aux fins de la présente Politique de confidentialité :</p>
			<ul>
				<li>
					<p>
						<strong>Compte</strong> désigne un compte unique créé pour Vous
						permettre d'accéder à notre Service ou à certaines parties de notre
						Service.
					</p>{" "}
				</li>
				<li>
					<p>
						<strong>Affilié</strong> désigne une entité qui contrôle une partie,
						est contrôlée par elle ou est placée sous un contrôle commun avec
						elle, le terme &quot;contrôle&quot; désignant la détention d'au
						moins 50 % des actions, participations ou autres titres donnant
						droit de vote pour l'élection des administrateurs ou d'une autre
						autorité de direction.
					</p>
				</li>
				<li>
					<p>
						<strong>Société</strong> (désignée par &quot;la Société&quot;,
						&quot;Nous&quot;, &quot;Notre&quot; ou &quot;Nos&quot; dans le
						présent Accord) désigne NestFeed.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies</strong> désigne de petits fichiers placés sur Votre
						ordinateur, appareil mobile ou tout autre appareil par un site web,
						contenant notamment des informations sur Votre historique de
						navigation sur ce site web, parmi leurs nombreuses utilisations.
					</p>
				</li>
				<li>
					<p>
						<strong>Pays</strong> désigne : le Brésil
					</p>
				</li>
				<li>
					<p>
						<strong>Appareil</strong> désigne tout appareil pouvant accéder au
						Service, tel qu'un ordinateur, un téléphone mobile ou une tablette
						numérique.
					</p>
				</li>
				<li>
					<p>
						<strong>Données personnelles</strong> désigne toute information
						relative à une personne physique identifiée ou identifiable.
					</p>
				</li>
				<li>
					<p>
						<strong>Service</strong> désigne le Site web.
					</p>
				</li>
				<li>
					<p>
						<strong>Prestataire de services</strong> désigne toute personne
						physique ou morale qui traite les données pour le compte de la
						Société. Il s'agit de sociétés tierces ou de personnes employées par
						la Société pour faciliter le Service, fournir le Service au nom de
						la Société, réaliser des prestations liées au Service ou aider la
						Société à analyser la manière dont le Service est utilisé.
					</p>
				</li>
				<li>
					<p>
						<strong>Données d'utilisation</strong> désigne les données
						collectées automatiquement, générées soit par l'utilisation du
						Service, soit par l'infrastructure du Service elle-même (par
						exemple, la durée de consultation d'une page).
					</p>
				</li>
				<li>
					<p>
						<strong>Site web</strong> désigne NestFeed, accessible à l'adresse{" "}
						<a
							href="https://nestfeed.app"
							rel="external nofollow noopener"
							target="_blank"
						>
							https://nestfeed.app
						</a>
					</p>
				</li>
				<li>
					<p>
						<strong>Vous</strong> désigne la personne qui accède au Service ou
						l'utilise, ou la société ou toute autre entité juridique pour le
						compte de laquelle cette personne accède au Service ou l'utilise,
						selon le cas.
					</p>
				</li>
			</ul>
			<h2>Collecte et utilisation de Vos Données personnelles</h2>
			<h3>Types de données collectées</h3>
			<h4>Données personnelles</h4>
			<p>
				Lors de l'utilisation de Notre Service, Nous pouvons Vous demander de
				Nous fournir certaines informations personnellement identifiables
				pouvant être utilisées pour Vous contacter ou Vous identifier. Les
				informations personnellement identifiables peuvent inclure, sans s'y
				limiter :
			</p>
			<ul>
				<li>
					<p>Adresse e-mail</p>
				</li>
				<li>
					<p>Données d'utilisation</p>
				</li>
			</ul>
			<h4>Données d'utilisation</h4>
			<p>
				Les Données d'utilisation sont collectées automatiquement lors de
				l'utilisation du Service.
			</p>
			<p>
				Les Données d'utilisation peuvent inclure des informations telles que
				l'adresse de protocole Internet de Votre Appareil (par ex. l'adresse
				IP), le type et la version de navigateur, les pages de notre Service que
				Vous consultez, la date et l'heure de Votre visite, le temps passé sur
				ces pages, des identifiants uniques d'appareil et d'autres données de
				diagnostic.
			</p>
			<p>
				Lorsque Vous accédez au Service depuis ou par l'intermédiaire d'un
				appareil mobile, Nous pouvons collecter automatiquement certaines
				informations, notamment, sans s'y limiter, le type d'appareil mobile que
				Vous utilisez, l'identifiant unique de Votre appareil mobile, l'adresse
				IP de Votre appareil mobile, Votre système d'exploitation mobile, le
				type de navigateur Internet mobile que Vous utilisez, des identifiants
				uniques d'appareil et d'autres données de diagnostic.
			</p>
			<p>
				Nous pouvons également collecter les informations que Votre navigateur
				envoie chaque fois que Vous visitez notre Service ou que Vous accédez au
				Service depuis ou par l'intermédiaire d'un appareil mobile.
			</p>
			<h4>Technologies de suivi et cookies</h4>
			<p>
				Nous utilisons des Cookies et des technologies de suivi similaires pour
				suivre l'activité sur Notre Service et stocker certaines informations.
				Les technologies de suivi utilisées sont des balises, des tags et des
				scripts servant à collecter et suivre des informations ainsi qu'à
				améliorer et analyser Notre Service. Les technologies que Nous utilisons
				peuvent inclure :
			</p>
			<ul>
				<li>
					<strong>Cookies ou cookies de navigateur.</strong> Un cookie est un
					petit fichier placé sur Votre Appareil. Vous pouvez configurer Votre
					navigateur pour qu'il refuse tous les Cookies ou pour qu'il Vous
					signale l'envoi d'un Cookie. Toutefois, si Vous n'acceptez pas les
					Cookies, il se peut que Vous ne puissiez pas utiliser certaines
					parties de notre Service. À moins que Vous n'ayez configuré Votre
					navigateur pour qu'il refuse les Cookies, notre Service peut utiliser
					des Cookies.
				</li>
				<li>
					<strong>Balises web.</strong> Certaines sections de notre Service et
					nos e-mails peuvent contenir de petits fichiers électroniques appelés
					balises web (également appelés GIF transparents, pixels espions et GIF
					à pixel unique) qui permettent à la Société, par exemple, de compter
					les utilisateurs ayant visité ces pages ou ouvert un e-mail, et
					d'établir d'autres statistiques connexes sur le site web (par exemple,
					mesurer la popularité d'une section donnée et vérifier l'intégrité du
					système et des serveurs).
				</li>
			</ul>
			<p>
				Les Cookies peuvent être des Cookies &quot;persistants&quot; ou &quot;de
				session&quot;. Les Cookies persistants restent sur Votre ordinateur
				personnel ou Votre appareil mobile lorsque Vous Vous déconnectez, tandis
				que les Cookies de session sont supprimés dès que Vous fermez Votre
				navigateur web. Pour en savoir plus sur les cookies, consultez l'article
				du{" "}
				<a
					href="https://www.freeprivacypolicy.com/blog/sample-privacy-policy-template/#Use_Of_Cookies_And_Tracking"
					target="_blank"
					rel="noopener"
				>
					site Free Privacy Policy
				</a>{" "}
				(en anglais).
			</p>
			<p>
				Nous utilisons des Cookies de session et des Cookies persistants aux
				fins décrites ci-dessous :
			</p>
			<ul>
				<li>
					<p>
						<strong>Cookies nécessaires / essentiels</strong>
					</p>
					<p>Type : Cookies de session</p>
					<p>Gérés par : Nous</p>
					<p>
						Finalité : ces Cookies sont indispensables pour Vous fournir les
						services disponibles sur le Site web et Vous permettre d'utiliser
						certaines de ses fonctionnalités. Ils contribuent à authentifier les
						utilisateurs et à empêcher l'utilisation frauduleuse des comptes
						utilisateurs. Sans ces Cookies, les services que Vous avez demandés
						ne peuvent pas être fournis, et Nous n'utilisons ces Cookies que
						pour Vous fournir ces services.
					</p>
				</li>
				<li>
					<p>
						<strong>
							Cookies d'acceptation de la politique / de l'avis relatif aux
							cookies
						</strong>
					</p>
					<p>Type : Cookies persistants</p>
					<p>Gérés par : Nous</p>
					<p>
						Finalité : ces Cookies permettent de savoir si les utilisateurs ont
						accepté l'utilisation de cookies sur le Site web.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies de fonctionnalité</strong>
					</p>
					<p>Type : Cookies persistants</p>
					<p>Gérés par : Nous</p>
					<p>
						Finalité : ces Cookies nous permettent de mémoriser les choix que
						Vous faites lorsque Vous utilisez le Site web, par exemple Vos
						identifiants de connexion ou Votre préférence de langue. Ces Cookies
						ont pour but de Vous offrir une expérience plus personnalisée et de
						Vous éviter d'avoir à saisir de nouveau Vos préférences à chaque
						utilisation du Site web.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies publicitaires</strong>
					</p>
					<p>Type : Cookies persistants</p>
					<p>Gérés par : des annonceurs tiers</p>
					<p>
						Finalité : ces Cookies sont déposés par Google et ses partenaires
						publicitaires pour diffuser des annonces, mesurer leurs performances
						et, lorsque Vous y avez consenti, les personnaliser en fonction de
						Votre navigation sur différents sites web.
					</p>
				</li>
			</ul>
			<p>
				Pour plus d'informations sur les cookies que nous utilisons et sur Vos
				choix en matière de cookies, veuillez consulter notre Politique relative
				aux cookies ou la section Cookies de notre Politique de confidentialité.
			</p>
			<h3>Publicité et prestataires tiers</h3>
			<p>
				Nous faisons appel à des prestataires publicitaires tiers, dont Google,
				pour diffuser des annonces sur notre Site web via Google AdSense. Les
				prestataires tiers, dont Google, utilisent des cookies (tels que le
				cookie DoubleClick DART) pour diffuser des annonces en fonction de Vos
				visites antérieures sur ce Site web ou sur d'autres sites web.
			</p>
			<ul>
				<li>
					<p>
						L'utilisation de cookies publicitaires par Google lui permet, ainsi
						qu'à ses partenaires, de Vous présenter des annonces en fonction de
						Votre visite sur notre Site web et/ou sur d'autres sites Internet.
					</p>
				</li>
				<li>
					<p>
						Vous pouvez refuser la publicité personnalisée en consultant les{" "}
						<a
							href="https://www.google.com/settings/ads"
							target="_blank"
							rel="noopener noreferrer"
						>
							Paramètres des annonces Google
						</a>{" "}
						ou{" "}
						<a
							href="https://www.aboutads.info"
							target="_blank"
							rel="noopener noreferrer"
						>
							www.aboutads.info
						</a>
						.
					</p>
				</li>
				<li>
					<p>
						Lorsque la loi l'exige (notamment dans l'EEE et au Royaume-Uni),
						nous demandons Votre consentement avant d'utiliser des cookies
						publicitaires ou de diffuser des annonces personnalisées. Tant que
						le consentement n'a pas été donné, les annonces sont diffusées de
						manière non personnalisée. Vous pouvez modifier ou retirer Votre
						choix à tout moment via la bannière de cookies affichée sur notre
						Site web.
					</p>
				</li>
			</ul>
			<h3>Utilisation de Vos Données personnelles</h3>
			<p>
				La Société peut utiliser les Données personnelles aux fins suivantes :
			</p>
			<ul>
				<li>
					<p>
						<strong>Pour fournir et maintenir notre Service</strong>, y compris
						pour surveiller l'utilisation de notre Service.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour gérer Votre Compte :</strong> pour gérer Votre
						inscription en tant qu'utilisateur du Service. Les Données
						personnelles que Vous fournissez peuvent Vous donner accès à
						différentes fonctionnalités du Service qui Vous sont proposées en
						tant qu'utilisateur inscrit.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour l'exécution d'un contrat :</strong> l'élaboration, le
						respect et l'exécution du contrat d'achat des produits, articles ou
						services que Vous avez achetés, ou de tout autre contrat conclu avec
						Nous par l'intermédiaire du Service.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour Vous contacter :</strong> pour Vous contacter par
						e-mail, appel téléphonique, SMS ou tout autre moyen de communication
						électronique équivalent, comme les notifications push d'une
						application mobile, au sujet des mises à jour ou des communications
						informatives relatives aux fonctionnalités, produits ou services
						souscrits, y compris les mises à jour de sécurité, lorsque cela est
						nécessaire ou raisonnable pour leur mise en œuvre.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour Vous fournir</strong> des actualités, des offres
						spéciales et des informations générales sur d'autres biens, services
						et événements que nous proposons et qui sont similaires à ceux que
						vous avez déjà achetés ou sur lesquels vous vous êtes renseigné, à
						moins que Vous n'ayez choisi de ne pas recevoir ces informations.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour gérer Vos demandes :</strong> pour traiter et gérer les
						demandes que Vous Nous adressez.
					</p>
				</li>
				<li>
					<p>
						<strong>Pour les transferts d'entreprise :</strong> Nous pouvons
						utiliser Vos informations pour évaluer ou réaliser une fusion, une
						cession, une restructuration, une réorganisation, une dissolution ou
						toute autre vente ou transfert de tout ou partie de Nos actifs, que
						ce soit dans le cadre de la poursuite de l'activité ou d'une
						faillite, d'une liquidation ou d'une procédure similaire, dans
						laquelle les Données personnelles que Nous détenons sur les
						utilisateurs de notre Service font partie des actifs transférés.
					</p>
				</li>
				<li>
					<p>
						<strong>À d'autres fins</strong> : Nous pouvons utiliser Vos
						informations à d'autres fins, telles que l'analyse de données,
						l'identification des tendances d'utilisation, la mesure de
						l'efficacité de nos campagnes promotionnelles, ainsi que
						l'évaluation et l'amélioration de notre Service, de nos produits, de
						nos services, de notre marketing et de votre expérience.
					</p>
				</li>
			</ul>
			<p>
				Nous pouvons partager Vos informations personnelles dans les situations
				suivantes :
			</p>
			<ul>
				<li>
					<strong>Avec des Prestataires de services :</strong> Nous pouvons
					partager Vos informations personnelles avec des Prestataires de
					services afin de surveiller et d'analyser l'utilisation de notre
					Service, et pour Vous contacter.
				</li>
				<li>
					<strong>Pour les transferts d'entreprise :</strong> Nous pouvons
					partager ou transférer Vos informations personnelles dans le cadre ou
					au cours des négociations de toute fusion, vente d'actifs de la
					Société, financement ou acquisition de tout ou partie de Nos activités
					par une autre société.
				</li>
				<li>
					<strong>Avec des Affiliés :</strong> Nous pouvons partager Vos
					informations avec Nos affiliés, auquel cas nous exigerons de ces
					affiliés qu'ils respectent la présente Politique de confidentialité.
					Les affiliés comprennent Notre société mère et toute autre filiale,
					tout partenaire de coentreprise ou toute autre société que Nous
					contrôlons ou qui est placée sous un contrôle commun avec Nous.
				</li>
				<li>
					<strong>Avec des partenaires commerciaux :</strong> Nous pouvons
					partager Vos informations avec Nos partenaires commerciaux afin de
					Vous proposer certains produits, services ou promotions.
				</li>
				<li>
					<strong>Avec d'autres utilisateurs :</strong> lorsque Vous partagez
					des informations personnelles ou interagissez de toute autre manière
					dans les espaces publics avec d'autres utilisateurs, ces informations
					peuvent être vues par tous les utilisateurs et diffusées publiquement
					à l'extérieur.
				</li>
				<li>
					<strong>Avec Votre consentement</strong> : Nous pouvons divulguer Vos
					informations personnelles à toute autre fin avec Votre consentement.
				</li>
			</ul>
			<h3>Conservation de Vos Données personnelles</h3>
			<p>
				La Société ne conservera Vos Données personnelles que pendant la durée
				nécessaire aux fins énoncées dans la présente Politique de
				confidentialité. Nous conserverons et utiliserons Vos Données
				personnelles dans la mesure nécessaire pour respecter nos obligations
				légales (par exemple, si nous sommes tenus de conserver vos données pour
				nous conformer aux lois applicables), résoudre des litiges et faire
				appliquer nos accords et politiques juridiques.
			</p>
			<p>
				La Société conservera également les Données d'utilisation à des fins
				d'analyse interne. Les Données d'utilisation sont généralement
				conservées pendant une durée plus courte, sauf lorsque ces données sont
				utilisées pour renforcer la sécurité ou améliorer les fonctionnalités de
				Notre Service, ou lorsque Nous sommes légalement tenus de les conserver
				plus longtemps.
			</p>
			<h3>Transfert de Vos Données personnelles</h3>
			<p>
				Vos informations, y compris les Données personnelles, sont traitées dans
				les bureaux d'exploitation de la Société et en tout autre lieu où se
				trouvent les parties impliquées dans le traitement. Cela signifie que
				ces informations peuvent être transférées vers — et conservées sur — des
				ordinateurs situés en dehors de Votre État, province, pays ou autre
				juridiction gouvernementale, où les lois sur la protection des données
				peuvent différer de celles de Votre juridiction.
			</p>
			<p>
				Votre consentement à la présente Politique de confidentialité, suivi de
				la transmission de ces informations, vaut acceptation de ce transfert.
			</p>
			<p>
				La Société prendra toutes les mesures raisonnablement nécessaires pour
				garantir que Vos données sont traitées de manière sécurisée et
				conformément à la présente Politique de confidentialité, et aucun
				transfert de Vos Données personnelles n'aura lieu vers une organisation
				ou un pays sans que des contrôles adéquats soient en place, notamment en
				ce qui concerne la sécurité de Vos données et autres informations
				personnelles.
			</p>
			<h3>Suppression de Vos Données personnelles</h3>
			<p>
				Vous avez le droit de supprimer les Données personnelles que Nous avons
				collectées à Votre sujet, ou de demander que Nous Vous aidions à les
				supprimer.
			</p>
			<p>
				Notre Service peut Vous permettre de supprimer certaines informations
				Vous concernant directement depuis le Service.
			</p>
			<p>
				Vous pouvez à tout moment mettre à jour, modifier ou supprimer Vos
				informations en Vous connectant à Votre Compte, si vous en avez un, et
				en consultant la section des paramètres du compte qui vous permet de
				gérer Vos informations personnelles. Vous pouvez également Nous
				contacter pour demander l'accès à toute information personnelle que Vous
				Nous avez fournie, sa rectification ou sa suppression.
			</p>
			<p>
				Veuillez toutefois noter que Nous pouvons être amenés à conserver
				certaines informations lorsque nous avons une obligation légale ou une
				base légale pour le faire.
			</p>
			<h3>Divulgation de Vos Données personnelles</h3>
			<h4>Transactions commerciales</h4>
			<p>
				Si la Société est impliquée dans une fusion, une acquisition ou une
				cession d'actifs, Vos Données personnelles peuvent être transférées.
				Nous Vous en informerons avant que Vos Données personnelles ne soient
				transférées et ne soient soumises à une autre Politique de
				confidentialité.
			</p>
			<h4>Application de la loi</h4>
			<p>
				Dans certaines circonstances, la Société peut être tenue de divulguer
				Vos Données personnelles si la loi l'exige ou en réponse à des demandes
				valables des autorités publiques (par ex. un tribunal ou une agence
				gouvernementale).
			</p>
			<h4>Autres obligations légales</h4>
			<p>
				La Société peut divulguer Vos Données personnelles si elle estime de
				bonne foi qu'une telle mesure est nécessaire pour :
			</p>
			<ul>
				<li>Respecter une obligation légale</li>
				<li>Protéger et défendre les droits ou les biens de la Société</li>
				<li>
					Prévenir ou enquêter sur d'éventuels actes répréhensibles en lien avec
					le Service
				</li>
				<li>
					Protéger la sécurité personnelle des Utilisateurs du Service ou du
					public
				</li>
				<li>Se prémunir contre toute responsabilité juridique</li>
			</ul>
			<h3>Sécurité de Vos Données personnelles</h3>
			<p>
				La sécurité de Vos Données personnelles est importante pour Nous, mais
				gardez à l'esprit qu'aucune méthode de transmission sur Internet ni
				aucune méthode de stockage électronique n'est sûre à 100 %. Bien que
				Nous nous efforcions d'utiliser des moyens commercialement acceptables
				pour protéger Vos Données personnelles, Nous ne pouvons garantir leur
				sécurité absolue.
			</p>
			<h2>Protection de la vie privée des enfants</h2>
			<p>
				Notre Service ne s'adresse pas aux personnes de moins de 13 ans. Nous ne
				collectons pas sciemment d'informations personnellement identifiables
				auprès de personnes de moins de 13 ans. Si Vous êtes un parent ou un
				tuteur et que Vous savez que Votre enfant Nous a fourni des Données
				personnelles, veuillez Nous contacter. Si Nous apprenons que Nous avons
				collecté des Données personnelles auprès d'une personne de moins de 13
				ans sans vérification du consentement parental, Nous prenons des mesures
				pour supprimer ces informations de Nos serveurs.
			</p>
			<p>
				Si Nous devons nous appuyer sur le consentement comme base légale pour
				traiter Vos informations et que Votre pays exige le consentement d'un
				parent, Nous pouvons exiger le consentement de Votre parent avant de
				collecter et d'utiliser ces informations.
			</p>
			<h2>Liens vers d'autres sites web</h2>
			<p>
				Notre Service peut contenir des liens vers d'autres sites web qui ne
				sont pas exploités par Nous. Si Vous cliquez sur un lien tiers, Vous
				serez redirigé vers le site de ce tiers. Nous Vous recommandons vivement
				de consulter la Politique de confidentialité de chaque site que Vous
				visitez.
			</p>
			<p>
				Nous n'avons aucun contrôle sur le contenu, les politiques de
				confidentialité ou les pratiques des sites ou services tiers et
				déclinons toute responsabilité à cet égard.
			</p>
			<h2>Modifications de la présente Politique de confidentialité</h2>
			<p>
				Nous pouvons mettre à jour Notre Politique de confidentialité de temps à
				autre. Nous Vous informerons de toute modification en publiant la
				nouvelle Politique de confidentialité sur cette page.
			</p>
			<p>
				Nous Vous en informerons par e-mail et/ou par un avis bien visible sur
				Notre Service avant l'entrée en vigueur de la modification, et nous
				mettrons à jour la date de &quot;Dernière mise à jour&quot; figurant en
				haut de la présente Politique de confidentialité.
			</p>
			<p>
				Nous Vous conseillons de consulter régulièrement la présente Politique
				de confidentialité afin de prendre connaissance de toute modification.
				Les modifications de la présente Politique de confidentialité prennent
				effet dès leur publication sur cette page.
			</p>
			<h2>Nous contacter</h2>
			<p>
				Pour toute question concernant la présente Politique de confidentialité,
				Vous pouvez nous contacter :
			</p>
			<ul>
				<li>
					Par e-mail :{" "}
					<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
				<li>
					Via notre page de contact :{" "}
					<a href="https://nestfeed.app/contact">nestfeed.app/contact</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
