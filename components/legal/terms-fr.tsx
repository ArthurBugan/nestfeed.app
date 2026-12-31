import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function TermsFr() {
	return (
		<LegalDocument
			eyebrow="Informations juridiques"
			title="Conditions d'utilisation"
			updated="Dernière mise à jour : 19 décembre 2026"
		>
			<TranslationNotice>
				Ce document est une traduction de la version originale en anglais. En
				cas de divergence, la version anglaise prévaut ; elle est disponible en
				passant la langue du site en anglais.
			</TranslationNotice>
			<p>Bienvenue sur NestFeed !</p>
			<p>
				Les présentes Conditions d'utilisation (les « Conditions », les «
				Conditions d'utilisation ») régissent votre utilisation de notre site
				web accessible à l'adresse{" "}
				<a href="https://nestfeed.app" target="_blank" rel="noopener">
					https://nestfeed.app
				</a>{" "}
				(ensemble ou individuellement, le « Service ») exploité par NestFeed (la
				« Société », « nous », « notre » ou « nos »).
			</p>
			<p>
				En accédant au Service et en l'utilisant, vous acceptez d'être lié par
				les présentes Conditions. Si vous êtes en désaccord avec une partie
				quelconque des Conditions, vous ne pouvez pas accéder au Service.
			</p>

			<h2>1. Acceptation des Conditions</h2>
			<p>
				En accédant au Service ou en l'utilisant, vous confirmez que vous êtes
				en mesure de conclure un contrat contraignant avec NestFeed et que vous
				acceptez de respecter les présentes Conditions. Si vous utilisez le
				Service pour le compte d'une organisation, vous acceptez les présentes
				Conditions au nom de cette organisation et déclarez être habilité à
				l'engager.
			</p>

			<h2>2. Utilisation du Service</h2>
			<p>
				Vous vous engagez à n'utiliser le Service qu'à des fins licites et
				conformément aux présentes Conditions. Vous ne devez pas :
			</p>
			<ul>
				<li>Enfreindre les lois ou réglementations applicables.</li>
				<li>
					Utiliser le Service pour exploiter ou nuire à autrui, ou tenter de le
					faire.
				</li>
				<li>
					Vous livrer à toute activité qui entrave ou perturbe le Service.
				</li>
				<li>
					Tenter d'accéder sans autorisation à une partie quelconque du Service.
				</li>
			</ul>

			<h2>3. Comptes</h2>
			<p>
				Lorsque vous créez un compte, vous devez fournir des informations
				exactes, complètes et à jour. Vous êtes responsable du maintien de la
				confidentialité de votre compte et de votre mot de passe, ainsi que de
				la restriction de l'accès à votre appareil. Vous acceptez la
				responsabilité de toutes les activités effectuées sous votre compte.
			</p>

			<h2>4. Propriété intellectuelle</h2>
			<p>
				Le Service ainsi que son contenu original, ses fonctionnalités et ses
				caractéristiques sont et resteront la propriété exclusive de NestFeed et
				de ses concédants de licence. Le Service est protégé par le droit
				d'auteur, le droit des marques et d'autres lois.
			</p>

			<h2>5. Contenu des utilisateurs</h2>
			<p>
				Vous conservez la propriété de tout contenu que vous soumettez, publiez
				ou affichez sur le Service ou par son intermédiaire. En soumettant du
				contenu, vous accordez à NestFeed une licence non exclusive, mondiale et
				gratuite d'utilisation, de reproduction, de modification et d'affichage
				de ce contenu dans le cadre du Service.
			</p>

			<h2>6. Résiliation</h2>
			<p>
				Nous pouvons suspendre ou résilier votre compte et votre accès au
				Service immédiatement, sans préavis ni responsabilité, pour quelque
				raison que ce soit, notamment si vous enfreignez les présentes
				Conditions.
			</p>
			<p>
				En cas de résiliation, votre droit d'utiliser le Service cessera
				immédiatement.
			</p>

			<h2>7. Limitation de responsabilité</h2>
			<p>
				Dans toute la mesure permise par la loi, NestFeed ne saurait être tenu
				responsable de tout dommage indirect, accessoire, spécial, consécutif ou
				punitif, y compris, sans limitation, la perte de bénéfices, de données
				ou de clientèle.
			</p>

			<h2>8. Exclusion de garanties</h2>
			<p>
				Vous utilisez le Service à vos seuls risques. Le Service est fourni « EN
				L'ÉTAT » et « SELON DISPONIBILITÉ », sans garantie d'aucune sorte,
				expresse ou implicite.
			</p>

			<h2>9. Droit applicable</h2>
			<p>
				Les présentes Conditions sont régies et interprétées conformément aux
				lois du Brésil, sans égard à ses règles en matière de conflit de lois.
			</p>

			<h2>10. Modifications des présentes Conditions</h2>
			<p>
				Nous nous réservons le droit de modifier ou de remplacer les présentes
				Conditions à tout moment. Si une révision est substantielle, nous vous
				en informerons au moins 7 jours avant l'entrée en vigueur des nouvelles
				conditions. En continuant d'utiliser le Service après l'entrée en
				vigueur des révisions, vous acceptez d'être lié par les conditions
				révisées.
			</p>

			<h2>11. Nous contacter</h2>
			<p>
				Pour toute question concernant les présentes Conditions, vous pouvez
				nous contacter :
			</p>
			<ul>
				<li>
					Par e-mail :{" "}
					<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
