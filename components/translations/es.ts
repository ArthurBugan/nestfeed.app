// Strings for the public site (landing, blog, auth, legal, shared pages).
// Dashboard-only strings live in es-app.ts and load with the dashboard.
// tests/translations.test.ts checks that the split stays complete.
export const translations = {
	copy: "Copiar",
	channels: "Canales",
	// Navigation
	"nav.features": "Características",
	"nav.pricing": "Precios",
	"nav.dashboard": "Panel",
	"nav.blog": "Blog",
	"nav.signin": "Iniciar Sesión",
	"nav.getstarted": "Comenzar",

	// Footer / About / Contact / Consent
	"footer.tagline":
		"La mejor forma de organizar, gestionar y compartir tus suscripciones de YouTube.",

	"footer.faq": "Preguntas frecuentes",
	"footer.changelog": "Novedades",
	"footer.community": "Comunidad",
	"footer.resources": "Recursos",
	"footer.helpcenter": "Centro de ayuda",
	"footer.contact": "Contacto",
	"footer.about": "Acerca de",
	"footer.privacy": "Política de Privacidad",
	"footer.terms": "Términos del Servicio",
	"about.badge": "Sobre nosotros",
	"about.title":
		"Un desarrollador, construyendo una forma más tranquila de ver YouTube.",
	"about.subtitle":
		"NestFeed es un producto independiente y de código abierto. Empezó como solución para mi propia página de suscripciones desordenada y hoy es una app web, una extensión de navegador y una app móvil.",
	"about.mission.title": "Qué hace hoy",
	"about.mission.text":
		"Conectas tu cuenta de YouTube, ordenas los canales que sigues en grupos anidados, ves los videos más recientes de cada grupo, guardas animes y sitios web en la misma biblioteca y compartes cualquier grupo con un enlace. Funciona en la web, como extensión de Chrome y Firefox y en Android e iOS, en inglés, portugués y español (el sitio web también en francés).",
	"about.story.title": "Por qué existe",
	"about.story.text":
		"NestFeed nació de una necesidad personal: demasiadas suscripciones, montones de “ver más tarde” y ninguna buena forma de pasarle a un amigo una selección de canales. El feed de suscripciones de YouTube es una larga lista ordenada por fecha de subida. Yo quería lo contrario — canales agrupados por el motivo por el que los sigo, para que abrir “Aprendizaje” un domingo muestre solo eso.",
	"about.values.title": "Principios",
	"about.value1.title": "Organización primero",
	"about.value1.desc":
		"Los grupos son el núcleo del producto. Fáciles de crear, de reordenar y siempre en sincronía con tu lista de canales.",
	"about.value2.title": "Compartir integrado",
	"about.value2.desc":
		"Cada grupo puede convertirse en un enlace público, para que tu curaduría llegue a tus amigos sin fricción.",
	"about.value3.title": "Privacidad respetada",
	"about.value3.desc":
		"Elecciones de cookies claras, anuncios no personalizados por defecto hasta que aceptes y formas sencillas de contactarnos sobre tus datos.",
	"about.cta.title": "¿Dudas, ideas o un bug?",
	"about.cta.text":
		"Escribe a admin@nestfeed.app o únete al Discord. Leo todo.",
	"contact.badge": "Contacto",
	"contact.title": "Ponte en contacto",
	"contact.subtitle":
		"¿Preguntas, comentarios o alianzas? Solemos responder en un día hábil.",
	"contact.email.title": "Escríbenos",
	"contact.email.desc":
		"Escribe directamente a nuestro equipo para soporte, facturación o privacidad.",
	"contact.email.button": "Enviar correo",
	"contact.community.title": "Comunidad en Discord",
	"contact.community.desc":
		"Chatea con otros usuarios, reporta errores y sigue las novedades en tiempo real.",
	"contact.community.button": "Unirse a Discord",
	"contact.help.title": "Centro de ayuda",
	"contact.help.desc":
		"Explora guías y respuestas a las preguntas más frecuentes sobre NestFeed.",
	"contact.help.button": "Abrir centro de ayuda",
	"contact.response":
		"Para solicitudes de privacidad (acceso, corrección o eliminación de datos), envíanos un correo y responderemos en un plazo de 30 días conforme a la ley aplicable.",
	"consent.title": "Cookies y anuncios",
	"consent.text":
		"Usamos cookies esenciales y de análisis. Con tu consentimiento también mostramos anuncios personalizados vía Google AdSense; sin él, los anuncios permanecen no personalizados.",
	"consent.accept": "Aceptar todo",
	"consent.reject": "Solo no personalizados",
	"consent.learnMore": "Política de privacidad",
	"login.title": "Iniciar Sesión",
	"login.subtitle": "Ingresa tu email y contraseña para acceder a tu panel",
	"login.email": "Email",
	"login.email.placeholder": "Ingresa tu email",
	"login.password": "Contraseña",
	"login.password.placeholder": "Ingresa tu contraseña",
	"login.forgot": "¿Olvidaste tu contraseña?",
	"login.signin": "Iniciar Sesión",
	"login.signing": "Iniciando sesión...",
	"login.noaccount": "¿No tienes una cuenta?",
	"login.signup": "Regístrate",
	"login.validation.email.invalid":
		"Por favor, ingresa una dirección de email válida",
	"login.validation.password.required": "La contraseña es requerida",
	"login.validation.password.min":
		"La contraseña debe tener al menos 6 caracteres",
	"register.title": "Crear Cuenta",
	"register.description": "Ingresa tus datos para crear tu cuenta",
	"register.name": "Nombre Completo",
	"register.name.placeholder": "Ingresa tu nombre completo",
	"register.email": "Email",
	"register.email.placeholder": "Ingresa tu email",
	"register.password": "Contraseña",
	"register.password.placeholder": "Crea una contraseña",
	"register.confirmpassword": "Confirmar Contraseña",
	"register.confirmpassword.placeholder": "Confirma tu contraseña",
	"register.terms": "Acepto los",
	"register.terms.link": "Términos de Servicio",
	"register.privacy": "y",
	"register.privacy.link": "Política de Privacidad",
	"register.signup": "Crear Cuenta",
	"register.signing": "Creando cuenta...",
	"register.hasaccount": "¿Ya tienes una cuenta?",
	"register.signin": "Iniciar sesión",
	"register.validation.name.required": "El nombre completo es requerido",
	"register.validation.name.min": "El nombre debe tener al menos 2 caracteres",
	"register.validation.email.invalid":
		"Por favor, ingresa una dirección de email válida",
	"register.validation.password.required": "La contraseña es requerida",
	"register.validation.password.min":
		"La contraseña debe tener al menos 6 caracteres",
	"register.validation.confirmpassword.required":
		"Por favor, confirma tu contraseña",
	"register.validation.confirmpassword.match": "Las contraseñas no coinciden",

	// Página de Olvidé mi Contraseña
	"forgot.title": "Restablecer Contraseña",
	"forgot.description":
		"Ingresa tu dirección de correo electrónico y te enviaremos un enlace para restablecer tu contraseña.",
	"forgot.email": "Correo Electrónico",
	"forgot.email.placeholder": "Ingresa tu dirección de correo electrónico",
	"forgot.send": "Enviar Enlace de Restablecimiento",
	"forgot.sending": "Enviando...",
	"forgot.error":
		"No se pudo enviar el correo de restablecimiento. Inténtalo de nuevo.",
	"forgot.backsignin": "Volver al Inicio de Sesión",
	"forgot.success.title": "Revisa tu Correo",
	"forgot.success.description":
		"Te hemos enviado un enlace para restablecer tu contraseña a",
	"forgot.success.next.title": "¿Qué hacer ahora?",
	"forgot.success.next.step1": "1. Revisa tu bandeja de entrada",
	"forgot.success.next.step2":
		"2. Haz clic en el enlace de restablecimiento en el correo",
	"forgot.success.next.step3": "3. Crea una nueva contraseña",
	"forgot.success.noemail.title": "¿No recibiste el correo?",
	"forgot.success.noemail.description":
		"Revisa tu carpeta de spam o intenta reenviar el correo.",
	"forgot.success.resend": "Reenviar Correo",
	"forgot.success.backsignin": "Volver al Inicio de Sesión",
	"landing.hero.subtitle":
		"NestFeed te ayuda a organizar, gestionar y compartir tus suscripciones de YouTube. Crea grupos personalizados, colabora con equipos y nunca pierdas el control de tus canales favoritos.",
	"landing.pricing.free.name": "Gratis",
	"landing.pricing.pro.name": "Basic",
	"landing.pricing.business.name": "Pro",
	"landing.pricing.cta.free": "Comenzar Gratis",
	"landing.pricing.cta.pro": "Empezar con Basic",
	"landing.pricing.cta.business": "Obtener Pro",
	"pricing.free.desc": "Perfeito para começar",
	"pricing.pro.desc": "Para criadores de contenido serios",
	"pricing.business.desc": "Para agências e equipes",
	"footer.product": "Producto",
	"footer.company": "Empresa",

	// Blog
	"blog.title": "Últimas Actualizaciones",
	"blog.brand": "Blog do NestFeed",
	"blog.search": "Buscar...",
	"blog.featured": "Destacado",
	"blog.read": "Leer Artículo",
	"blog.results": "Resultados",
	"blog.allposts": "Todos los Posts",
	"blog.none.title": "No se encontraron posts",
	"blog.none.description": "No hay posts en esta categoría.",
	"blog.prev": "Anterior",
	"blog.next": "Siguiente",
	"blog.category.all": "Todos",
	"blog.category.product": "Producto",
	"blog.category.engineering": "Ingeniería",
	"blog.category.design": "Diseño",
	"blog.category.community": "Comunidad",
	"blog.category.tutorials": "Tutoriales",

	// Not Found
	"notfound.description": "La página que buscas no existe.",
	"notfound.goback": "Volver",
	"notfound.startover": "Empezar de nuevo",

	// Support
	"support.badge": "Centro de Ayuda y Comunidad",
	"support.title1": "¿Cómo podemos",
	"support.title2": "ayudarte",
	"support.title3": "hoy?",
	"support.subtitle":
		"Ya sea que estés solucionando un problema o quieras ayudar a dar forma al futuro de la organización de YouTube, estamos a un clic de distancia.",
	"support.community.title": "Únete a la Comunidad",
	"support.community.desc":
		"Obtén ayuda instantánea de nuestro equipo y otros usuarios de NestFeed. Comparte tu configuración, sugiere nuevas funciones y mantente actualizado.",
	"support.community.button": "Abrir Discord",
	"support.feature1.title": "Solución de Problemas en Tiempo Real",
	"support.feature1.desc":
		"Acceso directo a nuestros desarrolladores para soluciones rápidas.",
	"support.feature2.title": "Soporte Prioritario",
	"support.feature2.desc":
		"Los miembros de Discord reciben tiempos de respuesta más rápidos.",
	"support.feature3.title": "Solicitudes de Funciones",
	"support.feature3.desc": "Vota por las próximas funciones que construiremos.",
	"support.email.title": "Soporte por Correo Electrónico",
	"support.email.desc":
		"¿Necesitas una respuesta formal? Envíanos un correo y nuestro equipo de soporte te responderá en 24 horas.",
	"support.email.address": "admin@nestfeed.app",
	"support.oss.title": "Código Abierto",
	"support.oss.desc":
		"Nuestra extensión principal es de código abierto. Explora el código, reporta errores técnicos o contribuye en GitHub.",
	"support.oss.button": "Ver en GitHub",
	"share.loading.desc": "Obteniendo información del grupo...",
	"share.error.expired": "Enlace Expirado",
	"share.error.title": "Error",
	"share.error.expired.desc":
		"Este enlace de compartir ha expirado y ya no es válido.",
	"share.error.loading.desc": "Error al cargar los datos del grupo",
	"share.alert.expired":
		"Los enlaces de compartir tienen un período de validez limitado. Contacta a la persona que compartió este enlace para obtener uno nuevo.",
	"share.button.dashboard": "Ir al Panel",
	"share.card.collab": "Unirse a la Colaboración",
	"share.card.copy": "Copiar Grupo",
	"share.card.collab.desc": 'Has sido invitado a colaborar en "{name}"',
	"share.card.copy.desc": 'Copiar todos los canales de "{name}" a tu cuenta',
	"share.group.unknown": "Grupo Desconocido",
	"share.desc.none": "No hay descripción disponible",
	"share.channels": "Canales",
	"share.permission.alert": "Te unirás como permiso de {permission}.",
	"share.permission.view": " Solo podrás ver canales y grupos",
	"share.permission.edit":
		" Podrás añadir, eliminar y editar grupos y canales.",
	"share.permission.admin":
		" Tendrás control total sobre el grupo y podrás invitar a otros.",
	"share.copy.alert": "Esto copiará todos los {count} canales a tu cuenta.",
	"share.cancel": "Cancelar",
	"share.joining": "Uniéndose...",
	"share.copying": "Copiando...",
	"share.join": "Unirse al Grupo",
	"share.copy.btn": "Copiar Canales",

	// Subscription Confirm
	"subscription.confirming": "Confirmando tu correo electrónico",
	"subscription.confirming.desc":
		"Por favor espera mientras validamos tu enlace de confirmación...",
	"subscription.failed": "Confirmación fallida",
	"subscription.failed.desc":
		"No pudimos verificar tu dirección de correo electrónico. El enlace puede haber expirado o ser inválido.",
	"subscription.success": "¡Correo confirmado!",
	"subscription.success.desc":
		"Tu correo electrónico ha sido verificado con éxito. Ahora puedes acceder a todas las funciones de tu cuenta.",
	"subscription.dashboard": "Continuar al Panel",
	"subscription.error.default": "Error al confirmar la suscripción",

	// Forgot Password Confirm
	"forgot.confirm.title": "Restablecer tu contraseña",
	"forgot.confirm.desc": "Ingresa tu nueva contraseña para restablecerla.",
	"forgot.confirm.newpassword": "Nueva Contraseña",
	"forgot.confirm.confirmpassword": "Confirmar Contraseña",
	"forgot.confirm.reset": "Restablecer contraseña",
	"forgot.confirm.back": "Volver a iniciar sesión",
	"forgot.confirm.error.match": "Las contraseñas no coinciden",
	"forgot.confirm.success": "Contraseña restablecida con éxito",
	"forgot.confirm.error.default":
		"Error al restablecer la contraseña. Inténtalo de nuevo.",

	// Blog Post
	"blog.post.back": "Volver al Blog",
	"blog.post.author.desc":
		"Autor de artículos de NestFeed. Apasionado por la productividad y organización en YouTube.",
	"blog.post.related": "Guías relacionadas",
	"landing.how.nav": "Cómo funciona",
	"lp.hero.eyebrow": "Para quien sigue demasiados canales",
	"lp.hero.title": "Tus suscripciones de YouTube, por fin en orden.",
	"lp.hero.subtitle":
		"NestFeed ordena los canales que sigues en grupos a tu medida — anidados, compartibles y sincronizados con YouTube. Abre un grupo y ve solo los videos que importan ahora.",
	"lp.hero.cta": "Empezar gratis",
	"lp.hero.demo": "Ver demo de 2 min",
	"lp.hero.note": "Plan gratis para siempre. Sin tarjeta.",
	"lp.preview.groups": "Grupos",
	"lp.preview.latest": "Lo último de este grupo",
	"lp.preview.search": "Buscar canales…",
	"lp.platforms.label": "Úsalo donde ves videos",
	"lp.features.eyebrow": "Lo que obtienes",
	"lp.features.title": "Hecho para cómo realmente ves videos.",
	"lp.features.subtitle":
		"No es otro feed. Es un lugar tranquilo donde cada canal tiene su sitio y nada se pierde.",
	"lp.f.nested.title": "Grupos dentro de grupos",
	"lp.f.nested.desc":
		"Tecnología › Reseñas › Teléfonos. Anida cuanto quieras, arrastra para reordenar y elige un ícono para cada grupo.",
	"lp.f.share.title": "Comparte un grupo con un enlace",
	"lp.f.share.desc":
		"Envía una selección de canales a un amigo o a tu equipo. Pueden verla sin cuenta o copiarla a la suya.",
	"lp.f.extension.title": "Agrega canales sin salir de YouTube",
	"lp.f.extension.desc":
		"La extensión pone un botón “Agregar al grupo” en la página del canal.",
	"lp.f.library.title": "Más que YouTube",
	"lp.f.library.desc":
		"Guarda animes y sitios web en la misma biblioteca, organizados igual.",
	"lp.f.sync.title": "Suscripciones sincronizadas",
	"lp.f.sync.desc":
		"Conecta tu cuenta de Google una vez y tu lista de suscripciones se mantiene al día.",
	"lp.f.shelf.title": "Estante de grupos",
	"lp.f.shelf.desc":
		"Fija tus grupos favoritos en un estante y ve los videos nuevos con un clic.",
	"lp.f.i18n.title": "English, Português, Español, Français",
	"lp.f.i18n.desc":
		"El sitio web en cuatro idiomas; la extensión y las apps móviles en inglés, portugués y español.",
	"lp.how.eyebrow": "Cómo funciona",
	"lp.how.title": "Listo en unos cinco minutos.",
	"lp.how.1.title": "Conecta YouTube",
	"lp.how.1.desc":
		"Inicia sesión con Google e importamos los canales que ya sigues. Solo lectura — nunca publicamos nada.",
	"lp.how.2.title": "Ordena en grupos",
	"lp.how.2.desc":
		"Crea grupos a tu manera: aprendizaje, noticias, cocina, anime de madrugada. Arrastra los canales.",
	"lp.how.3.title": "Mira con intención",
	"lp.how.3.desc":
		"Abre un grupo para ver solo sus videos nuevos, o compártelo para ahorrarle la búsqueda a alguien.",
	"lp.oss.eyebrow": "Código abierto",
	"lp.oss.title": "Cada parte de NestFeed está en GitHub.",
	"lp.oss.subtitle":
		"Lee el código, abre un issue o envía un pull request. Una estrella ayuda a que más gente encuentre el proyecto.",
	"lp.oss.web": "App web",
	"lp.oss.web.desc": "React + TanStack Start",
	"lp.oss.api": "API",
	"lp.oss.api.desc": "Rust + Axum",
	"lp.oss.ext": "Extensión del navegador",
	"lp.oss.ext.desc": "Chrome y Firefox",
	"lp.oss.app": "App móvil",
	"lp.oss.app.desc": "React Native",
	"lp.pricing.eyebrow": "Precios",
	"lp.pricing.title": "Empieza gratis. Mejora cuando tu biblioteca crezca.",
	"lp.pricing.month": "/mes",
	"lp.pricing.forever": "para siempre",
	"lp.pricing.popular": "Más popular",
	"lp.pricing.free.f1": "Hasta 3 grupos",
	"lp.pricing.free.f2": "Hasta 20 canales",
	"lp.pricing.free.f3": "Extensión del navegador",
	"lp.pricing.pro.f1": "Hasta 10 grupos",
	"lp.pricing.pro.f2": "Hasta 1.000 canales",
	"lp.pricing.pro.f3": "Subgrupos anidados",
	"lp.pricing.pro.f4": "Enlaces para compartir",
	"lp.pricing.biz.f1": "Grupos ilimitados",
	"lp.pricing.biz.f2": "Canales ilimitados",
	"lp.pricing.biz.f3": "Colaboración en equipo",
	"lp.pricing.biz.f4": "Acceso a la API",
	"lp.cta.title": "Dale un hogar a cada canal.",
	"lp.cta.subtitle": "Crea tu primer grupo en menos de un minuto. Es gratis.",
	"lp.cta.secondary": "Únete al Discord",
	"pages2.auth.continue.google": "Continuar con Google",
	"pages2.auth.continue.discord": "Continuar con Discord",
	"pages2.auth.or": "o",
	"pages2.auth.showpassword": "Mostrar contraseña",
	"pages2.auth.hidepassword": "Ocultar contraseña",
	"pages2.auth.terms.required": "Debes aceptar los términos",
	"pages2.auth.reset.done.desc":
		"Tu contraseña se ha cambiado. Inicia sesión con tu nueva contraseña.",
	"pages2.blog.categories": "Categorías",
	"pages2.blog.clearsearch": "Borrar búsqueda",
	"pages2.blog.count": "{count} artículos",
	"pages2.blog.noresults": "Sin resultados para “{query}”",
	"pages2.blog.pagination": "Paginación",
	"pages2.blog.linkcopied": "Enlace copiado",
	"pages2.notfound.title": "Página no encontrada",
	"about.who.title": "Quién hace NestFeed",
	"about.who.text":
		"Yo mismo diseño, programo y doy soporte a NestFeed: la app web, la API en Rust, la extensión y la app móvil. No hay inversores ni equipo de growth. Cuando escribes a soporte, quien responde es quien publica la corrección.",
	"about.timeline.title": "Cómo llegó hasta aquí",
	"about.timeline.1.date": "Mayo de 2025",
	"about.timeline.1.text": "Primera versión: canales organizados en grupos.",
	"about.timeline.2.date": "Septiembre de 2025",
	"about.timeline.2.text":
		"Reescritura completa (v2) sobre un stack más rápido, con nueva API.",
	"about.timeline.3.date": "Enero de 2026",
	"about.timeline.3.text": "Enlaces para compartir y el blog de guías.",
	"about.timeline.4.date": "Abril de 2026",
	"about.timeline.4.text":
		"Estante de grupos y herramientas masivas para canales.",
	"about.timeline.5.date": "Mayo de 2026",
	"about.timeline.5.text": "Onboarding, portugués y español, planes de pago.",
	"about.timeline.6.date": "Diciembre de 2026",
	"about.timeline.6.text": "Nuevo nombre — NestFeed — y la app rediseñada.",
	"about.timeline.more": "Changelog completo",
	"about.funding.title": "Cómo se financia NestFeed",
	"about.funding.text":
		"El plan gratuito sigue siendo gratuito. Los servidores se pagan con las suscripciones Basic y Pro y con anuncios servidos por Google AdSense. Los anuncios no son personalizados salvo que lo aceptes en el banner de cookies, y nunca se colocan dentro del contenido de tus grupos compartidos.",
	"about.oss.title": "Hecho en abierto",
	"about.oss.text":
		"Cada parte de NestFeed es pública en GitHub — lee el código, reporta un bug o sugiere una función.",
	"author.arthur.role": "Fundador y desarrollador de NestFeed",
	"author.arthur.bio":
		"Arthur construye NestFeed de principio a fin — app web, API en Rust, extensión y app móvil — y escribe estas guías desde su propia experiencia organizando cientos de suscripciones de YouTube.",
	"author.about": "Sobre el autor",
	"author.writtenby": "Escrito por",
	"author.more": "Más sobre NestFeed",
	"lp.guides.eyebrow": "Guías",
	"lp.guides.title": "Lo último del blog",
	"lp.guides.subtitle":
		"Guías prácticas para organizar, curar y compartir canales de YouTube.",
	"lp.guides.all": "Todas las guías",

	// i18n sweep (2026-12-30)
	"api.error.session": "La sesión expiró. Inicia sesión de nuevo.",
	"api.error.generic": "Ocurrió un error",
	"api.error.network": "Error de red. Revisa tu conexión.",
	"toast.success": "Listo",
	"toast.error": "Error",
	"share.toast.joined.group": "Te uniste al grupo con el permiso {permission}",
	"share.toast.joined.collab":
		"Te uniste a la colaboración con el permiso {permission}",
	"auth.toast.password.updated": "Contraseña actualizada correctamente",
	"auth.toast.password.failed": "No se pudo actualizar la contraseña",
	"auth.toast.subscription.confirmed": "Suscripción confirmada correctamente",
	"auth.toast.subscription.failed": "No se pudo confirmar la suscripción",
	"channels.toast.update.failed":
		"No se pudo actualizar el canal. Inténtalo de nuevo.",
	"channels.toast.updatebatch.failed":
		"No se pudieron actualizar los canales. Inténtalo de nuevo.",
	"pages2.auth.login.failed": "No se pudo iniciar sesión.",
	"pages2.auth.register.failed": "No se pudo crear la cuenta.",
	"header.theme.light": "Cambiar al tema claro",
	"header.theme.dark": "Cambiar al tema oscuro",
	"header.home": "Inicio de NestFeed",
	"header.nav.main": "Principal",
	"header.nav.mobile": "Móvil",
	"header.menu.open": "Abrir menú",
	"header.menu.close": "Cerrar menú",
	"footer.rights": "© {year} NestFeed. Todos los derechos reservados.",
	"language.label": "Idioma",
	"confirm.cancel": "Cancelar",
	"confirm.delete": "Eliminar",
	"share.permission.name.view": "visualización",
	"share.permission.name.edit": "edición",
	"share.permission.name.admin": "administrador",
	"pages2.blog.minutes": "{count} minutos",
	"pages2.blog.share.x": "Compartir en X (Twitter)",
	"pages2.blog.share.linkedin": "Compartir en LinkedIn",
	"pages2.blog.copylink": "Copiar enlace del artículo",
	"lp.preview.tree.learning": "Aprendizaje",
	"lp.preview.tree.math": "Matemáticas y Física",
	"lp.preview.tree.programming": "Programación",
	"lp.preview.tree.cooking": "Cocina",
	"lp.preview.tree.anime": "Anime de madrugada",
	"lp.preview.tree.news": "Noticias",
	"lp.preview.video.1": "Por qué el cielo es azul (no es solo dispersión)",
	"lp.preview.video.2": "Un pequeño ray tracer en un fin de semana",
	"lp.preview.video.3": "La geometría de un rebote perfecto",
	"lp.preview.video.4": "La entropía explicada con una baraja",
	"lp.preview.age.hours": "{count} h",
	"lp.preview.age.days": "{count} d",
	"lp.mock.nested.tech": "Tecnología",
	"lp.mock.nested.reviews": "Reseñas",
	"lp.mock.nested.phones": "Teléfonos",
	"lp.mock.nested.laptops": "Portátiles",
	"lp.mock.nested.tutorials": "Tutoriales",
	"lp.mock.share.copied": "Copiado",
	"lp.mock.ext.subscribers": "{count} suscriptores",
	"lp.mock.ext.add": "Agregar al grupo",
	"lp.mock.ext.added": "Agregado a",
	"lp.platforms.web": "Web",
	"changelog.title": "Qué hay de nuevo",
	"changelog.lead":
		"Todo lo que lanzamos, en un solo lugar. NestFeed está en desarrollo activo: aquí verás qué cambió y cuándo.",
	"changelog.2026-08.title": "Renovación de confianza y cumplimiento del sitio",
	"changelog.2026-08.1": "Nuevas páginas Acerca de y Contacto",
	"changelog.2026-08.2":
		"Banner de consentimiento de cookies con anuncios no personalizados por defecto",
	"changelog.2026-08.3":
		"Limpieza de SEO: URLs canónicas, descripciones por página y sitemap ordenado",
	"changelog.2026-08.4": "Actualización de dependencias en toda la app web",
	"changelog.2026-05.title": "Onboarding, idiomas y facturación",
	"changelog.2026-05.1": "Recorrido guiado de bienvenida para cuentas nuevas",
	"changelog.2026-05.2": "Interfaz traducida al inglés, portugués y español",
	"changelog.2026-05.3": "Selector de idioma en la barra lateral",
	"changelog.2026-05.4":
		"Historial de facturas y ajustes de facturación renovados",
	"changelog.2026-04.title": "Groupshelf y herramientas avanzadas de canales",
	"changelog.2026-04.1":
		"Groupshelf: explora, comparte y copia colecciones de grupos seleccionados",
	"changelog.2026-04.2": "Reordenación de canales arrastrando y soltando",
	"changelog.2026-04.3":
		"Ventana de conexión de YouTube con un estado de cuenta más claro",
	"changelog.2026-04.4":
		"Búsqueda más rápida e inteligente en canales y grupos",
	"changelog.2026-02.title": "Videos siempre actualizados",
	"changelog.2026-02.1":
		"Sincronización automática de videos al abrir un grupo",
	"changelog.2026-02.2": "Lista de videos paginada y filtrable por grupo",
	"changelog.2026-02.3": "Panel rediseñado con datos en tiempo real",
	"changelog.2026-01.title": "Compartir y el nuevo blog",
	"changelog.2026-01.1": "Página de gestión de enlaces para compartir",
	"changelog.2026-01.2":
		"Blog migrado a la API con búsqueda y paginación en el servidor",
	"changelog.2025-12.title": "Controles de la cuenta y analíticas",
	"changelog.2025-12.1":
		"Eliminación de cuenta y cambio de contraseña desde la configuración",
	"changelog.2025-12.2": "Rediseño de los ajustes de facturación",
	"changelog.2025-12.3":
		"Base de analíticas: vistas de página y eventos del producto",
	"changelog.2025-10.title": "Gestión de grupos y canales",
	"changelog.2025-10.1":
		"Creación, edición y eliminación completas de grupos, con paginación y búsqueda",
	"changelog.2025-10.2": "Gestión de canales con desplazamiento infinito",
	"changelog.2025-09.title": "La reescritura v2",
	"changelog.2025-09.1": "Sitio migrado a TanStack Start",
	"changelog.2025-09.2":
		"Inicio de sesión con Discord y flujo de restablecimiento de contraseña",
	"faq.badge": "FAQ",
	"faq.title": "Preguntas frecuentes",
	"faq.lead": "Respuestas breves sobre cómo funciona NestFeed. ¿Falta algo?",
	"faq.lead.link": "Cuéntanos",
	"faq.footer.privacy": "Para preguntas sobre privacidad, consulta nuestra",
	"faq.footer.changelog": "o revisa las",
	"faq.footer.changelog.link": "novedades",
	"faq.footer.end": "para ver lo que lanzamos.",
	"faq.what.q": "¿Qué es NestFeed?",
	"faq.what.a":
		"NestFeed es una app web que te ayuda a organizar canales de YouTube en grupos —por ejemplo anime, noticias, fitness o cocina— para que tus suscripciones dejen de ser un feed interminable. Puedes sincronizar los videos más recientes de cada grupo y compartir colecciones seleccionadas con un solo enlace.",
	"faq.free.q": "¿NestFeed es gratis?",
	"faq.free.a":
		"Puedes crear una cuenta y organizar tus canales gratis. Los planes de pago amplían los límites y suman funciones de gestión para creadores con muchos grupos. Los límites actuales están en la página de facturación dentro del panel.",
	"faq.account.q": "¿Necesito una cuenta de YouTube para usarlo?",
	"faq.account.a":
		"Puedes ver enlaces compartidos sin ninguna cuenta. Para armar tus propios grupos, crea una cuenta de NestFeed; conectar Google nos permite leer tu lista de suscripciones, así que organizar toma un clic en lugar de cargarlas a mano.",
	"faq.plans.q": "¿Qué incluyen los planes Free, Basic y Pro?",
	"faq.plans.a":
		"Free: hasta 3 grupos y 20 canales. Basic (US$ 3,99/mes o US$ 39,90/año): hasta 10 grupos y 1.000 canales, además de subgrupos y enlaces para compartir. Pro (US$ 9,99/mes o US$ 99,90/año): sin límites prácticos de grupos ni canales. Puedes mejorar, bajar de plan o cancelar en Configuración → Facturación en cualquier momento.",
	"faq.youtube.q": "¿Qué puede hacer NestFeed con mi cuenta de YouTube?",
	"faq.youtube.a":
		"Solo leer. Al conectar Google, NestFeed pide el permiso youtube.readonly, que le permite listar tus suscripciones y los videos más recientes de esos canales. No puede suscribirse, desuscribirse, dar me gusta, comentar ni subir nada, y puedes revocar el acceso en cualquier momento desde la configuración de seguridad de tu cuenta de Google.",
	"faq.share.q": "¿Cómo funcionan los enlaces para compartir?",
	"faq.share.a":
		"Cualquier grupo puede publicarse como un enlace público. Quien tenga el enlace ve la lista de canales seleccionados y sus videos más recientes, sin iniciar sesión. Tú eliges si los colaboradores solo pueden ver o también editar.",
	"faq.copy.q": "¿Puedo copiar el grupo de otra persona?",
	"faq.copy.a":
		"Sí. Groupshelf es un catálogo de colecciones públicas compartidas por otros usuarios; abre una, mira la vista previa y cópiala a tu panel en un par de clics. El original no se modifica.",
	"faq.languages.q": "¿Qué idiomas admite la interfaz?",
	"faq.languages.a":
		"Inglés, portugués, español y francés por ahora. Cámbialo cuando quieras desde el selector de idioma de la barra lateral; tu elección se recuerda entre visitas.",
	"faq.affiliated.q": "¿NestFeed está afiliado a YouTube o Google?",
	"faq.affiliated.a":
		"No. NestFeed es una herramienta independiente que usa los datos públicos de YouTube a través de su API para mostrar información de los canales. Todas las marcas pertenecen a sus respectivos dueños.",
	"faq.delete.q": "¿Cómo elimino mis datos?",
	"faq.delete.a":
		"Puedes eliminar tu cuenta desde Configuración → Cuenta, lo que borra tus grupos y tu perfil de nuestros servidores. Para cualquier otra cosa, contáctanos y responderemos en un plazo de 30 días, como se describe en la Política de privacidad.",
	"language.current": "Idioma: {name}",
} as const;
