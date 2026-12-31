import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function TermsEs() {
	return (
		<LegalDocument
			eyebrow="Legal"
			title="Términos de Servicio"
			updated="Última actualización: 19 de diciembre de 2026"
		>
			<TranslationNotice>
				Esta es una traducción del original en inglés. En caso de discrepancia,
				prevalece la versión en inglés, que puede consultar cambiando el idioma
				del sitio a inglés.
			</TranslationNotice>
			<p>¡Bienvenido a NestFeed!</p>
			<p>
				Estos Términos de Servicio ("Términos", "Términos de Servicio") rigen su
				uso de nuestro sitio web ubicado en{" "}
				<a href="https://nestfeed.app" target="_blank" rel="noopener">
					https://nestfeed.app
				</a>{" "}
				(en conjunto o individualmente, el "Servicio"), operado por NestFeed
				("la Empresa", "nosotros", "nuestro" o "nos").
			</p>
			<p>
				Al acceder al Servicio y utilizarlo, usted acepta quedar obligado por
				estos Términos. Si no está de acuerdo con alguna parte de los Términos,
				no podrá acceder al Servicio.
			</p>

			<h2>1. Aceptación de los Términos</h2>
			<p>
				Al acceder al Servicio o utilizarlo, usted confirma que tiene capacidad
				para celebrar un contrato vinculante con NestFeed y que acepta cumplir
				estos Términos. Si utiliza el Servicio en nombre de una organización,
				acepta estos Términos en nombre de dicha organización y declara que
				tiene la facultad para obligarla.
			</p>

			<h2>2. Uso del Servicio</h2>
			<p>
				Usted se compromete a utilizar el Servicio únicamente con fines lícitos
				y de conformidad con estos Términos. Usted no debe:
			</p>
			<ul>
				<li>Infringir las leyes o normas aplicables.</li>
				<li>
					Utilizar el Servicio para explotar o perjudicar a otras personas, o
					intentar hacerlo.
				</li>
				<li>
					Realizar cualquier actividad que interfiera con el Servicio o lo
					perturbe.
				</li>
				<li>
					Intentar obtener acceso no autorizado a cualquier parte del Servicio.
				</li>
			</ul>

			<h2>3. Cuentas</h2>
			<p>
				Al crear una cuenta, usted debe proporcionar información exacta,
				completa y actualizada. Usted es responsable de mantener la
				confidencialidad de su cuenta y contraseña y de restringir el acceso a
				su dispositivo. Usted acepta la responsabilidad por todas las
				actividades que se realicen con su cuenta.
			</p>

			<h2>4. Propiedad intelectual</h2>
			<p>
				El Servicio y su contenido original, sus características y sus
				funcionalidades son y seguirán siendo propiedad exclusiva de NestFeed y
				de sus licenciantes. El Servicio está protegido por las leyes de
				derechos de autor, de marcas y otras leyes.
			</p>

			<h2>5. Contenido del usuario</h2>
			<p>
				Usted conserva la titularidad de todo contenido que envíe, publique o
				muestre en el Servicio o a través de él. Al enviar contenido, usted
				otorga a NestFeed una licencia no exclusiva, mundial y libre de regalías
				para usar, reproducir, modificar y mostrar dicho contenido en relación
				con el Servicio.
			</p>

			<h2>6. Terminación</h2>
			<p>
				Podemos suspender o cancelar su cuenta y su acceso al Servicio de
				inmediato, sin previo aviso ni responsabilidad, por cualquier motivo,
				incluido el incumplimiento de estos Términos por su parte.
			</p>
			<p>
				Tras la terminación, su derecho a utilizar el Servicio cesará de
				inmediato.
			</p>

			<h2>7. Limitación de responsabilidad</h2>
			<p>
				En la máxima medida permitida por la ley, NestFeed no será responsable
				de ningún daño indirecto, incidental, especial, consecuente o punitivo,
				incluidos, entre otros, la pérdida de ganancias, de datos o de
				reputación comercial.
			</p>

			<h2>8. Exención de garantías</h2>
			<p>
				El uso del Servicio es bajo su exclusivo riesgo. El Servicio se
				proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD", sin garantías de ningún
				tipo, ya sean expresas o implícitas.
			</p>

			<h2>9. Ley aplicable</h2>
			<p>
				Estos Términos se regirán e interpretarán de conformidad con las leyes
				de Brasil, sin tener en cuenta sus disposiciones sobre conflictos de
				leyes.
			</p>

			<h2>10. Cambios en estos Términos</h2>
			<p>
				Nos reservamos el derecho de modificar o reemplazar estos Términos en
				cualquier momento. Si una revisión es sustancial, avisaremos con al
				menos 7 días de anticipación antes de que los nuevos términos entren en
				vigor. El uso continuado del Servicio después de que las revisiones
				entren en vigor constituye su aceptación de quedar obligado por los
				términos revisados.
			</p>

			<h2>11. Contáctenos</h2>
			<p>
				Si tiene alguna pregunta sobre estos Términos, puede comunicarse con
				nosotros:
			</p>
			<ul>
				<li>
					Por correo electrónico:{" "}
					<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
