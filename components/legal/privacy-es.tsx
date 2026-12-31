import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function PrivacyEs() {
	return (
		<LegalDocument
			eyebrow="Legal"
			title="Política de Privacidad"
			updated="Última actualización: 28 de diciembre de 2026"
		>
			<TranslationNotice>
				Esta es una traducción del original en inglés. En caso de discrepancia,
				prevalece la versión en inglés, que puede consultar cambiando el idioma
				del sitio a inglés.
			</TranslationNotice>
			<p>
				Esta Política de Privacidad describe Nuestras políticas y procedimientos
				sobre la recopilación, el uso y la divulgación de Su información cuando
				Usted utiliza el Servicio, y le informa sobre Sus derechos de privacidad
				y sobre cómo la ley lo protege.
			</p>
			<p>
				Utilizamos Sus Datos Personales para prestar y mejorar el Servicio. Al
				utilizar el Servicio, Usted acepta la recopilación y el uso de
				información de conformidad con esta Política de Privacidad.
			</p>
			<p>
				¿Usa la extensión de navegador de NestFeed? Sus prácticas de datos se
				resumen más abajo, en{" "}
				<a href="#browser-extension">Extensión de navegador de NestFeed</a>.
			</p>
			<h2 id="browser-extension">Extensión de navegador de NestFeed</h2>
			<p>
				Esta sección se aplica a la extensión de navegador de NestFeed en todos
				los navegadores en los que está disponible. Describe qué datos recopila
				la extensión, cómo se tratan, dónde se almacenan y durante cuánto
				tiempo, y con quién se comparten. El resto de esta Política de
				Privacidad también se aplica a la extensión.
			</p>
			<h3>Datos que recopila la extensión</h3>
			<p>
				La extensión envía los siguientes datos a los servidores de NestFeed
				(api.nestfeed.app), y solo después de que Usted inicie sesión:
			</p>
			<ul>
				<li>
					<strong>Datos de cuenta y de autenticación.</strong> Su dirección de
					correo electrónico y su contraseña cuando Usted inicia sesión con
					correo electrónico, o un token de inicio de sesión cuando inicia
					sesión con Google o Discord. Después de iniciar sesión, la extensión
					utiliza un token de sesión emitido por Nuestros servidores para
					realizar solicitudes en Su nombre.
				</li>
				<li>
					<strong>Su biblioteca.</strong> Los grupos que Usted crea y los
					canales de YouTube y las páginas web que guarda en ellos: sus nombres,
					las URL de sus avatares o íconos y las URL de las páginas, obtenidos
					de la página de YouTube o de la página web que Usted eligió guardar.
				</li>
			</ul>
			<p>
				La extensión no recopila Su historial de navegación, los videos que
				mira, Sus búsquedas, Su ubicación, el contenido de Sus comunicaciones ni
				información financiera o de salud. No lee páginas distintas de YouTube y
				nestfeed.app, salvo la página que Usted elige activamente guardar en un
				grupo.
			</p>
			<h3>Datos que permanecen en Su dispositivo</h3>
			<p>
				Los siguientes datos se almacenan únicamente en el almacenamiento local
				de extensiones de Su navegador y nunca se envían a Nosotros ni a nadie
				más: el progreso de reproducción y las marcas de "visto", las marcas de
				"nuevo desde su última visita", los filtros y preferencias del feed, qué
				grupos están desplegados en la barra lateral, los elementos recientes de
				la paleta de comandos y una copia en caché de Sus grupos y de los íconos
				de los canales para que la barra lateral cargue rápidamente. Al eliminar
				la extensión se borran estos datos.
			</p>
			<h3>Cómo tratamos estos datos</h3>
			<p>Utilizamos los datos que envía la extensión únicamente para:</p>
			<ul>
				<li>iniciar Su sesión y mantenerla iniciada;</li>
				<li>
					mostrar, crear, editar y sincronizar Sus grupos, canales y páginas
					guardadas entre la extensión, el sitio web y Sus otros dispositivos;
				</li>
				<li>
					mantener la seguridad del Servicio, por ejemplo, para detectar el uso
					indebido de Su cuenta.
				</li>
			</ul>
			<p>
				Para crear el feed de videos de cada grupo, la extensión lee los feeds
				públicos de los canales de YouTube directamente desde youtube.com y
				carga las miniaturas desde los servidores de imágenes de YouTube. Los
				íconos de los grupos se cargan desde el servicio de íconos Iconify
				(api.iconify.design). Estas solicitudes no incluyen los datos de Su
				cuenta de NestFeed. La extensión no contiene anuncios ni código de
				analítica o de seguimiento, y no puede suscribirse, dar "me gusta",
				comentar ni publicar en YouTube en Su nombre.
			</p>
			<h3>Cómo y dónde se almacenan los datos, y durante cuánto tiempo</h3>
			<ul>
				<li>
					Los datos que se nos envían se transmiten mediante HTTPS y se
					almacenan en Nuestra base de datos, en servidores operados por
					OVHcloud en Francia (Unión Europea). Las contraseñas se almacenan
					únicamente como hashes con sal (Argon2).
				</li>
				<li>
					Su cuenta y su biblioteca se conservan mientras exista Su cuenta. Las
					sesiones iniciadas caducan automáticamente.
				</li>
				<li>
					Cuando Usted elimina Su cuenta (nestfeed.app → Configuración →
					Cuenta), eliminamos de inmediato de Nuestra base de datos Su cuenta,
					Sus grupos, los canales y páginas guardados, los enlaces para
					compartir, los registros de Su plan de suscripción y Sus sesiones.
				</li>
			</ul>
			<h3>Con quién compartimos estos datos</h3>
			<p>
				No vendemos, alquilamos ni intercambiamos los datos que recopila la
				extensión, y no los compartimos con anunciantes ni con intermediarios de
				datos (data brokers). Solo se comparten:
			</p>
			<ul>
				<li>
					con OVHcloud, que aloja Nuestros servidores y Nuestra base de datos y
					trata los datos únicamente según Nuestras instrucciones;
				</li>
				<li>
					con Google o Discord, solo cuando Usted elige iniciar sesión con
					ellos, para confirmar Su identidad;
				</li>
				<li>
					con otras personas, solo cuando Usted crea un enlace para compartir un
					grupo, en cuyo caso cualquier persona que tenga el enlace puede ver el
					nombre y los canales de ese grupo;
				</li>
				<li>
					cuando lo exija la ley, según se describe más abajo en "Divulgación de
					Sus Datos Personales".
				</li>
			</ul>
			<h3>Permisos que solicita la extensión</h3>
			<ul>
				<li>
					<strong>storage:</strong> para conservar los datos en el dispositivo
					indicados más arriba.
				</li>
				<li>
					<strong>activeTab y scripting:</strong> para leer el título y la URL
					de la página actual cuando Usted elige guardarla en un grupo.
				</li>
				<li>
					<strong>sidePanel:</strong> para mostrar el panel lateral de NestFeed.
				</li>
				<li>
					<strong>Acceso a youtube.com y nestfeed.app:</strong> para mostrar Sus
					grupos dentro de YouTube y comunicarse con los servidores de NestFeed.
				</li>
			</ul>
			<h3>Uso limitado (Limited Use)</h3>
			<p>
				El uso de la información recibida a través de la extensión cumple con la
				Política de Datos del Usuario de Chrome Web Store (Chrome Web Store User
				Data Policy), incluidos los requisitos de Uso limitado (Limited Use).
				Utilizamos estos datos únicamente para prestar el propósito único de la
				extensión: organizar en grupos los canales de YouTube que Usted sigue.
				No los usamos ni los transferimos con fines publicitarios, para evaluar
				la solvencia crediticia o para otorgar préstamos, ni para ningún fin
				ajeno a ese propósito, y ninguna persona los lee, salvo con Su
				consentimiento, por motivos de seguridad o para cumplir con la ley.
			</p>
			<h3>Sus opciones</h3>
			<p>
				Usted puede cerrar sesión en la extensión en cualquier momento,
				eliminarla de Su navegador para borrar sus datos en el dispositivo y
				eliminar Su cuenta y todos sus datos desde nestfeed.app (Configuración →
				Cuenta). También puede escribir a{" "}
				<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a> para acceder
				a Sus datos, corregirlos, exportarlos o eliminarlos. Respondemos a las
				solicitudes en un plazo de 30 días.
			</p>
			<h2>Interpretación y definiciones</h2>
			<h3>Interpretación</h3>
			<p>
				Las palabras cuya letra inicial está en mayúscula tienen los
				significados definidos en las siguientes condiciones. Las siguientes
				definiciones tendrán el mismo significado independientemente de que
				aparezcan en singular o en plural.
			</p>
			<h3>Definiciones</h3>
			<p>A los efectos de esta Política de Privacidad:</p>
			<ul>
				<li>
					<p>
						<strong>Cuenta</strong> significa una cuenta única creada para que
						Usted acceda a nuestro Servicio o a partes de nuestro Servicio.
					</p>{" "}
				</li>
				<li>
					<p>
						<strong>Afiliada</strong> significa una entidad que controla a una
						parte, es controlada por ella o está bajo control común con ella,
						donde &quot;control&quot; significa la titularidad del 50 % o más de
						las acciones, participaciones en el capital u otros valores con
						derecho a voto para la elección de directores u otra autoridad de
						administración.
					</p>
				</li>
				<li>
					<p>
						<strong>Empresa</strong> (denominada &quot;la Empresa&quot;,
						&quot;Nosotros&quot;, &quot;Nos&quot; o &quot;Nuestro&quot; en este
						Acuerdo) se refiere a NestFeed.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies</strong> son pequeños archivos que un sitio web
						coloca en Su computadora, dispositivo móvil o cualquier otro
						dispositivo, y que contienen, entre sus muchos usos, los detalles de
						Su historial de navegación en ese sitio web.
					</p>
				</li>
				<li>
					<p>
						<strong>País</strong> se refiere a: Brasil
					</p>
				</li>
				<li>
					<p>
						<strong>Dispositivo</strong> significa cualquier dispositivo que
						pueda acceder al Servicio, como una computadora, un teléfono celular
						o una tableta digital.
					</p>
				</li>
				<li>
					<p>
						<strong>Datos Personales</strong> es cualquier información
						relacionada con una persona física identificada o identificable.
					</p>
				</li>
				<li>
					<p>
						<strong>Servicio</strong> se refiere al Sitio Web.
					</p>
				</li>
				<li>
					<p>
						<strong>Proveedor de Servicios</strong> significa cualquier persona
						física o jurídica que trata los datos en nombre de la Empresa. Se
						refiere a empresas o personas de terceros contratadas por la Empresa
						para facilitar el Servicio, prestar el Servicio en nombre de la
						Empresa, realizar servicios relacionados con el Servicio o ayudar a
						la Empresa a analizar cómo se utiliza el Servicio.
					</p>
				</li>
				<li>
					<p>
						<strong>Datos de Uso</strong> se refiere a los datos recopilados
						automáticamente, ya sea generados por el uso del Servicio o por la
						propia infraestructura del Servicio (por ejemplo, la duración de una
						visita a una página).
					</p>
				</li>
				<li>
					<p>
						<strong>Sitio Web</strong> se refiere a NestFeed, accesible desde{" "}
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
						<strong>Usted</strong> significa la persona que accede al Servicio o
						lo utiliza, o la empresa u otra entidad jurídica en cuyo nombre
						dicha persona accede al Servicio o lo utiliza, según corresponda.
					</p>
				</li>
			</ul>
			<h2>Recopilación y uso de Sus Datos Personales</h2>
			<h3>Tipos de datos recopilados</h3>
			<h4>Datos Personales</h4>
			<p>
				Mientras utiliza Nuestro Servicio, podemos pedirle que nos proporcione
				cierta información de identificación personal que puede utilizarse para
				contactarlo o identificarlo. La información de identificación personal
				puede incluir, entre otros:
			</p>
			<ul>
				<li>
					<p>Dirección de correo electrónico</p>
				</li>
				<li>
					<p>Datos de Uso</p>
				</li>
			</ul>
			<h4>Datos de Uso</h4>
			<p>
				Los Datos de Uso se recopilan automáticamente al utilizar el Servicio.
			</p>
			<p>
				Los Datos de Uso pueden incluir información como la dirección de
				Protocolo de Internet de Su Dispositivo (por ejemplo, la dirección IP),
				el tipo de navegador, la versión del navegador, las páginas de nuestro
				Servicio que Usted visita, la hora y la fecha de Su visita, el tiempo
				que pasa en esas páginas, identificadores únicos de dispositivo y otros
				datos de diagnóstico.
			</p>
			<p>
				Cuando Usted accede al Servicio mediante un dispositivo móvil o a través
				de él, podemos recopilar cierta información automáticamente, incluidos,
				entre otros, el tipo de dispositivo móvil que utiliza, el identificador
				único de Su dispositivo móvil, la dirección IP de Su dispositivo móvil,
				Su sistema operativo móvil, el tipo de navegador de Internet móvil que
				utiliza, identificadores únicos de dispositivo y otros datos de
				diagnóstico.
			</p>
			<p>
				También podemos recopilar la información que Su navegador envía cada vez
				que Usted visita nuestro Servicio o cuando accede al Servicio mediante
				un dispositivo móvil o a través de él.
			</p>
			<h4>Tecnologías de seguimiento y cookies</h4>
			<p>
				Utilizamos Cookies y tecnologías de seguimiento similares para hacer un
				seguimiento de la actividad en Nuestro Servicio y almacenar cierta
				información. Las tecnologías de seguimiento utilizadas son balizas,
				etiquetas y scripts para recopilar y rastrear información y para mejorar
				y analizar Nuestro Servicio. Las tecnologías que utilizamos pueden
				incluir:
			</p>
			<ul>
				<li>
					<strong>Cookies o cookies del navegador.</strong> Una cookie es un
					pequeño archivo que se coloca en Su Dispositivo. Usted puede indicar a
					Su navegador que rechace todas las Cookies o que le avise cuando se
					envíe una Cookie. Sin embargo, si no acepta las Cookies, es posible
					que no pueda utilizar algunas partes de nuestro Servicio. A menos que
					haya configurado Su navegador para que rechace las Cookies, nuestro
					Servicio puede utilizar Cookies.
				</li>
				<li>
					<strong>Balizas web.</strong> Algunas secciones de nuestro Servicio y
					nuestros correos electrónicos pueden contener pequeños archivos
					electrónicos conocidos como balizas web (también denominados GIF
					transparentes, etiquetas de píxel y GIF de un solo píxel) que permiten
					a la Empresa, por ejemplo, contar los usuarios que han visitado esas
					páginas o abierto un correo electrónico, y obtener otras estadísticas
					relacionadas del sitio web (por ejemplo, registrar la popularidad de
					una determinada sección y verificar la integridad del sistema y del
					servidor).
				</li>
			</ul>
			<p>
				Las Cookies pueden ser &quot;Persistentes&quot; o &quot;de Sesión&quot;.
				Las Cookies Persistentes permanecen en Su computadora personal o
				dispositivo móvil cuando Usted se desconecta, mientras que las Cookies
				de Sesión se eliminan en cuanto cierra Su navegador web. Obtenga más
				información sobre las cookies en el artículo del sitio web{" "}
				<a
					href="https://www.freeprivacypolicy.com/blog/sample-privacy-policy-template/#Use_Of_Cookies_And_Tracking"
					target="_blank"
					rel="noopener"
				>
					Free Privacy Policy
				</a>
				.
			</p>
			<p>
				Utilizamos Cookies de Sesión y Cookies Persistentes para los fines que
				se indican a continuación:
			</p>
			<ul>
				<li>
					<p>
						<strong>Cookies necesarias / esenciales</strong>
					</p>
					<p>Tipo: Cookies de Sesión</p>
					<p>Administradas por: Nosotros</p>
					<p>
						Finalidad: Estas Cookies son esenciales para prestarle los servicios
						disponibles a través del Sitio Web y para permitirle utilizar
						algunas de sus funciones. Ayudan a autenticar a los usuarios y a
						prevenir el uso fraudulento de las cuentas de usuario. Sin estas
						Cookies, no se pueden prestar los servicios que Usted ha solicitado,
						y solo utilizamos estas Cookies para prestarle dichos servicios.
					</p>
				</li>
				<li>
					<p>
						<strong>
							Cookies de aceptación de la política / aviso de cookies
						</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administradas por: Nosotros</p>
					<p>
						Finalidad: Estas Cookies identifican si los usuarios han aceptado el
						uso de cookies en el Sitio Web.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies de funcionalidad</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administradas por: Nosotros</p>
					<p>
						Finalidad: Estas Cookies nos permiten recordar las elecciones que
						Usted hace cuando utiliza el Sitio Web, como recordar sus datos de
						inicio de sesión o su preferencia de idioma. La finalidad de estas
						Cookies es ofrecerle una experiencia más personalizada y evitar que
						tenga que volver a introducir sus preferencias cada vez que utiliza
						el Sitio Web.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies publicitarias</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administradas por: Anunciantes de terceros</p>
					<p>
						Finalidad: Estas Cookies son establecidas por Google y sus socios
						publicitarios para mostrar anuncios, medir su rendimiento y, cuando
						usted haya dado su consentimiento, personalizarlos según su
						navegación en distintos sitios web.
					</p>
				</li>
			</ul>
			<p>
				Para obtener más información sobre las cookies que utilizamos y sus
				opciones con respecto a las cookies, visite nuestra Política de Cookies
				o la sección de Cookies de nuestra Política de Privacidad.
			</p>
			<h3>Publicidad y proveedores externos</h3>
			<p>
				Utilizamos proveedores de publicidad externos, incluido Google, para
				mostrar anuncios en nuestro Sitio Web mediante Google AdSense. Los
				proveedores externos, incluido Google, utilizan cookies (como la cookie
				DoubleClick DART) para mostrar anuncios basados en Sus visitas
				anteriores a este Sitio Web o a otros sitios web.
			</p>
			<ul>
				<li>
					<p>
						El uso de cookies publicitarias por parte de Google le permite a
						Google y a sus socios mostrarle anuncios basados en Su visita a
						nuestro Sitio Web y/o a otros sitios de Internet.
					</p>
				</li>
				<li>
					<p>
						Usted puede inhabilitar la publicidad personalizada visitando la{" "}
						<a
							href="https://www.google.com/settings/ads"
							target="_blank"
							rel="noopener noreferrer"
						>
							Configuración de anuncios de Google
						</a>{" "}
						o{" "}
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
						Cuando la ley lo exige (incluidos el EEE y el Reino Unido),
						solicitamos su consentimiento antes de utilizar cookies
						publicitarias o de mostrar anuncios personalizados. Hasta que se
						otorgue el consentimiento, los anuncios se muestran de forma no
						personalizada. Puede cambiar o retirar su elección en cualquier
						momento mediante el banner de cookies que se muestra en nuestro
						Sitio Web.
					</p>
				</li>
			</ul>
			<h3>Uso de Sus Datos Personales</h3>
			<p>
				La Empresa puede utilizar los Datos Personales para los siguientes
				fines:
			</p>
			<ul>
				<li>
					<p>
						<strong>Para prestar y mantener nuestro Servicio</strong>, lo que
						incluye supervisar el uso de nuestro Servicio.
					</p>
				</li>
				<li>
					<p>
						<strong>Para gestionar Su Cuenta:</strong> para gestionar Su
						registro como usuario del Servicio. Los Datos Personales que Usted
						proporciona pueden darle acceso a distintas funcionalidades del
						Servicio que están a Su disposición como usuario registrado.
					</p>
				</li>
				<li>
					<p>
						<strong>Para la ejecución de un contrato:</strong> la elaboración,
						el cumplimiento y la celebración del contrato de compra de los
						productos, artículos o servicios que Usted haya adquirido, o de
						cualquier otro contrato con Nosotros a través del Servicio.
					</p>
				</li>
				<li>
					<p>
						<strong>Para contactarlo:</strong> para contactarlo por correo
						electrónico, llamadas telefónicas, SMS u otras formas equivalentes
						de comunicación electrónica, como las notificaciones push de una
						aplicación móvil, en relación con actualizaciones o comunicaciones
						informativas relacionadas con las funcionalidades, los productos o
						los servicios contratados, incluidas las actualizaciones de
						seguridad, cuando sea necesario o razonable para su implementación.
					</p>
				</li>
				<li>
					<p>
						<strong>Para proporcionarle</strong> noticias, ofertas especiales e
						información general sobre otros bienes, servicios y eventos que
						ofrecemos, similares a los que usted ya ha comprado o sobre los que
						ha consultado, a menos que Usted haya optado por no recibir dicha
						información.
					</p>
				</li>
				<li>
					<p>
						<strong>Para gestionar Sus solicitudes:</strong> para atender y
						gestionar las solicitudes que Usted nos haga.
					</p>
				</li>
				<li>
					<p>
						<strong>Para transferencias de negocios:</strong> podemos utilizar
						Su información para evaluar o llevar a cabo una fusión, escisión,
						reestructuración, reorganización, disolución u otra venta o
						transferencia de todos o parte de Nuestros activos, ya sea como
						empresa en funcionamiento o como parte de un procedimiento de
						quiebra, liquidación o similar, en el que los Datos Personales que
						tenemos sobre los usuarios de nuestro Servicio se encuentren entre
						los activos transferidos.
					</p>
				</li>
				<li>
					<p>
						<strong>Para otros fines</strong>: podemos utilizar Su información
						para otros fines, como el análisis de datos, la identificación de
						tendencias de uso, la determinación de la eficacia de nuestras
						campañas promocionales y la evaluación y mejora de nuestro Servicio,
						productos, servicios, marketing y su experiencia.
					</p>
				</li>
			</ul>
			<p>
				Podemos compartir Su información personal en las siguientes situaciones:
			</p>
			<ul>
				<li>
					<strong>Con Proveedores de Servicios:</strong> podemos compartir Su
					información personal con Proveedores de Servicios para supervisar y
					analizar el uso de nuestro Servicio y para contactarlo.
				</li>
				<li>
					<strong>Para transferencias de negocios:</strong> podemos compartir o
					transferir Su información personal en relación con cualquier fusión,
					venta de activos de la Empresa, financiamiento o adquisición de la
					totalidad o de una parte de Nuestro negocio por otra empresa, o
					durante las negociaciones correspondientes.
				</li>
				<li>
					<strong>Con Afiliadas:</strong> podemos compartir Su información con
					Nuestras afiliadas, en cuyo caso les exigiremos que respeten esta
					Política de Privacidad. Las afiliadas incluyen a Nuestra sociedad
					matriz y a cualquier otra subsidiaria, socio de empresa conjunta u
					otras empresas que controlemos o que estén bajo control común con
					Nosotros.
				</li>
				<li>
					<strong>Con socios comerciales:</strong> podemos compartir Su
					información con Nuestros socios comerciales para ofrecerle ciertos
					productos, servicios o promociones.
				</li>
				<li>
					<strong>Con otros usuarios:</strong> cuando Usted comparte información
					personal o interactúa de otro modo con otros usuarios en las áreas
					públicas, dicha información puede ser vista por todos los usuarios y
					distribuirse públicamente al exterior.
				</li>
				<li>
					<strong>Con Su consentimiento</strong>: podemos divulgar Su
					información personal para cualquier otro fin con Su consentimiento.
				</li>
			</ul>
			<h3>Conservación de Sus Datos Personales</h3>
			<p>
				La Empresa conservará Sus Datos Personales solo durante el tiempo que
				sea necesario para los fines establecidos en esta Política de
				Privacidad. Conservaremos y utilizaremos Sus Datos Personales en la
				medida necesaria para cumplir nuestras obligaciones legales (por
				ejemplo, si estamos obligados a conservar sus datos para cumplir las
				leyes aplicables), resolver disputas y hacer cumplir nuestros acuerdos y
				políticas legales.
			</p>
			<p>
				La Empresa también conservará los Datos de Uso con fines de análisis
				interno. Por lo general, los Datos de Uso se conservan durante un
				período más corto, excepto cuando se utilizan para reforzar la seguridad
				o mejorar la funcionalidad de Nuestro Servicio, o cuando estamos
				legalmente obligados a conservarlos durante períodos más largos.
			</p>
			<h3>Transferencia de Sus Datos Personales</h3>
			<p>
				Su información, incluidos los Datos Personales, se trata en las oficinas
				operativas de la Empresa y en cualquier otro lugar donde se encuentren
				las partes que intervienen en el tratamiento. Esto significa que esta
				información puede transferirse a computadoras ubicadas fuera de Su
				estado, provincia, país u otra jurisdicción gubernamental, y conservarse
				en ellas, donde las leyes de protección de datos pueden ser diferentes
				de las de Su jurisdicción.
			</p>
			<p>
				Su consentimiento a esta Política de Privacidad, seguido del envío de
				dicha información, representa Su aceptación de esa transferencia.
			</p>
			<p>
				La Empresa tomará todas las medidas razonablemente necesarias para
				garantizar que Sus datos se traten de forma segura y de conformidad con
				esta Política de Privacidad, y no se realizará ninguna transferencia de
				Sus Datos Personales a una organización o a un país a menos que existan
				controles adecuados, incluida la seguridad de Sus datos y de otra
				información personal.
			</p>
			<h3>Eliminación de Sus Datos Personales</h3>
			<p>
				Usted tiene derecho a eliminar los Datos Personales que hemos recopilado
				sobre Usted o a solicitar que lo ayudemos a eliminarlos.
			</p>
			<p>
				Nuestro Servicio puede darle la posibilidad de eliminar cierta
				información sobre Usted desde el propio Servicio.
			</p>
			<p>
				Usted puede actualizar, modificar o eliminar Su información en cualquier
				momento iniciando sesión en Su Cuenta, si tiene una, y visitando la
				sección de configuración de la cuenta que le permite gestionar Su
				información personal. También puede contactarnos para solicitar el
				acceso, la corrección o la eliminación de cualquier información personal
				que nos haya proporcionado.
			</p>
			<p>
				Sin embargo, tenga en cuenta que es posible que necesitemos conservar
				cierta información cuando tengamos una obligación legal o una base
				legítima para hacerlo.
			</p>
			<h3>Divulgación de Sus Datos Personales</h3>
			<h4>Transacciones comerciales</h4>
			<p>
				Si la Empresa participa en una fusión, adquisición o venta de activos,
				Sus Datos Personales pueden ser transferidos. Le avisaremos antes de que
				Sus Datos Personales se transfieran y queden sujetos a una Política de
				Privacidad diferente.
			</p>
			<h4>Cumplimiento de la ley</h4>
			<p>
				En determinadas circunstancias, la Empresa puede estar obligada a
				divulgar Sus Datos Personales si así lo exige la ley o en respuesta a
				solicitudes válidas de autoridades públicas (por ejemplo, un tribunal o
				una agencia gubernamental).
			</p>
			<h4>Otros requisitos legales</h4>
			<p>
				La Empresa puede divulgar Sus Datos Personales si cree de buena fe que
				dicha acción es necesaria para:
			</p>
			<ul>
				<li>Cumplir con una obligación legal</li>
				<li>Proteger y defender los derechos o la propiedad de la Empresa</li>
				<li>
					Prevenir o investigar posibles irregularidades relacionadas con el
					Servicio
				</li>
				<li>
					Proteger la seguridad personal de los Usuarios del Servicio o del
					público
				</li>
				<li>Protegerse frente a responsabilidades legales</li>
			</ul>
			<h3>Seguridad de Sus Datos Personales</h3>
			<p>
				La seguridad de Sus Datos Personales es importante para Nosotros, pero
				recuerde que ningún método de transmisión por Internet ni de
				almacenamiento electrónico es 100 % seguro. Aunque nos esforzamos por
				utilizar medios comercialmente aceptables para proteger Sus Datos
				Personales, no podemos garantizar su seguridad absoluta.
			</p>
			<h2>Privacidad de los menores</h2>
			<p>
				Nuestro Servicio no está dirigido a menores de 13 años. No recopilamos a
				sabiendas información de identificación personal de menores de 13 años.
				Si Usted es padre, madre o tutor y sabe que Su hijo nos ha proporcionado
				Datos Personales, comuníquese con Nosotros. Si tomamos conocimiento de
				que hemos recopilado Datos Personales de un menor de 13 años sin
				verificación del consentimiento de sus padres, tomamos medidas para
				eliminar esa información de Nuestros servidores.
			</p>
			<p>
				Si necesitamos basarnos en el consentimiento como base legal para tratar
				Su información y Su país exige el consentimiento de uno de los padres,
				podemos requerir el consentimiento de Su padre o madre antes de
				recopilar y utilizar esa información.
			</p>
			<h2>Enlaces a otros sitios web</h2>
			<p>
				Nuestro Servicio puede contener enlaces a otros sitios web que no son
				operados por Nosotros. Si Usted hace clic en un enlace de un tercero,
				será dirigido al sitio de ese tercero. Le recomendamos encarecidamente
				que revise la Política de Privacidad de cada sitio que visite.
			</p>
			<p>
				No tenemos control sobre el contenido, las políticas de privacidad ni
				las prácticas de los sitios o servicios de terceros, y no asumimos
				ninguna responsabilidad al respecto.
			</p>
			<h2>Cambios en esta Política de Privacidad</h2>
			<p>
				Podemos actualizar Nuestra Política de Privacidad periódicamente. Le
				notificaremos cualquier cambio publicando la nueva Política de
				Privacidad en esta página.
			</p>
			<p>
				Le informaremos por correo electrónico y/o mediante un aviso destacado
				en Nuestro Servicio antes de que el cambio entre en vigor, y
				actualizaremos la fecha de &quot;Última actualización&quot; que figura
				al principio de esta Política de Privacidad.
			</p>
			<p>
				Le recomendamos revisar periódicamente esta Política de Privacidad para
				conocer cualquier cambio. Los cambios en esta Política de Privacidad
				entran en vigor cuando se publican en esta página.
			</p>
			<h2>Contáctenos</h2>
			<p>
				Si tiene alguna pregunta sobre esta Política de Privacidad, puede
				comunicarse con nosotros:
			</p>
			<ul>
				<li>
					Por correo electrónico:{" "}
					<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
				<li>
					A través de nuestra página de contacto:{" "}
					<a href="https://nestfeed.app/contact">nestfeed.app/contact</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
