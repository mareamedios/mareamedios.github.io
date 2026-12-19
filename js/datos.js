/* =========================================================
   DATOS DE LA PÁGINA: lo que más se cambia vive aquí.
   - Video nuevo: copiar el mp4 a videos/ y su portada a img/, y agregar una línea en VIDEOS.
   - Instagram: escribir el enlace en ENLACES.instagram (vacío = el botón no se muestra).
   ========================================================= */

var ENLACES = {
  correo: "daanielkey@gmail.com",
  instagram: "https://www.instagram.com/daaniel_key/",
  telefono: "+506 8680 8421",          // WhatsApp Business (agregado 2026-12-18)
  whatsapp: "50686808421",
  cuestionario: "https://docs.google.com/forms/d/e/1FAIpQLSc3ROWXifrp7G2cVbpTJwM1fIvwa1xt_pqUDnqtWhsR0BaJ2w/viewform"
};

// tipo: "muestra" (marca creada para mostrar el estilo) o "cliente" (trabajo real, solo con permiso escrito del cliente)
var VIDEOS = [
  { id: "brujula", nombre: "Brújula Viajes", rubro: { es: "Agencia de viajes", en: "Travel agency" }, dur: "0:40", tipo: "muestra" },
  { id: "dulcehora", nombre: "Dulce Hora", rubro: { es: "Cafetería y repostería", en: "Café & bakery" }, dur: "0:20", tipo: "muestra" },
  { id: "kailo", nombre: "Kailo", rubro: { es: "Agencia de viajes", en: "Travel agency" }, dur: "0:25", tipo: "muestra" },
  { id: "hierro24", nombre: "Hierro 24", rubro: { es: "Gimnasio", en: "Gym" }, dur: "0:25", tipo: "muestra" },
  { id: "velaria", nombre: "Velaria", rubro: { es: "Restaurante", en: "Restaurant" }, dur: "0:25", tipo: "muestra" },
  { id: "nacar", nombre: "Nácar", rubro: { es: "Salón de belleza", en: "Beauty salon" }, dur: "0:25", tipo: "muestra" }
];

// Precios: [cantidad, dólares, colones] (colones a ₡480 por dólar, redondeado a ₡500; elegidos por el usuario el 2026-12-18)
var PRECIOS_REELS = [[1, 25, 12000], [2, 49, 23500], [3, 72, 34500], [5, 118, 56500], [10, 230, 110500], [20, 450, 216000], [30, 660, 317000]];
var PRECIOS_ADS = [[5, 650, 312000], [10, 1000, 480000], [20, 1600, 768000], [30, 2200, 1056000]];

var CINTA = {
  es: ["EDICIÓN", "MOTION GRAPHICS", "REELS", "ANUNCIOS", "META ADS", "CUADRO POR CUADRO"],
  en: ["EDITING", "MOTION GRAPHICS", "REELS", "ADS", "META ADS", "FRAME BY FRAME"]
};

var TEXTOS = {
  es: {
    nav_videos: "Videos", nav_servicios: "Servicios", nav_precios: "Precios", nav_proceso: "Cómo trabajo",
    nav_sobre: "Sobre mí", nav_contacto: "Contacto",
    hero_etiqueta: "Edición · Motion graphics · Meta Ads",
    hero_frase: "Edito videos que se sienten de cine.",
    hero_ver: "Ver videos", hero_quiero: "Quiero mi video",
    videos_titulo: "Videos",
    videos_sub: "Anuncios y reels que edité de principio a fin: ritmo, textos, animación, color, música y sonido. Toca uno para verlo con sonido.",
    videos_nota: "Las piezas marcadas como \"Muestra\" son marcas creadas para mostrar el estilo, hechas con tomas de banco con licencia.",
    muestra: "Muestra", cliente: "Cliente",
    tu_video: "Tu video aquí", tu_video_sub: "El próximo puede ser el tuyo",
    serv_titulo: "Servicios",
    serv1_t: "Edición con animaciones",
    serv1_p: "Reels, TikToks y anuncios cortos. Cortes al ritmo de la música, subtítulos con estilo, textos que se mueven, color de cine y efectos de sonido.",
    serv2_t: "Motion graphics",
    serv2_p: "Celulares que se animan, datos que suben, líneas que se dibujan solas, logos en movimiento. Para vender sin que parezca anuncio.",
    serv4_t: "Publicidad en Meta",
    serv4_p: "Campañas en Instagram y Facebook con tus videos, para que te escriban por mensaje directo. Precio cerrado, sin sorpresas.",
    precios_titulo: "Precios", precios_sub: "En dólares y colones. Se puede empezar con un solo reel.",
    precios_reels: "Reels editados", precios_ads: "Reels + campaña en Meta",
    precios_guion: "Guion escrito por mí: +$5 / +₡2.500 por video.",
    precios_ads_nota: "Incluye los reels, la campaña armada y su seguimiento.",
    reel_1: "1 reel", reel_n: "{n} reels", por_video: "${p} c/u",
    cond1: "Pago completo antes de empezar: Wise, o SINPE Móvil y transferencia en Costa Rica.", cond2: "2 rondas de cambios por video (3 en paquetes de 10 o más y con Meta Ads). Ronda extra: $5 / ₡2.500. Una ronda es una sola lista con todos los cambios.",
    cond3: "Todo a distancia: tú grabas con mi guía, yo edito.", cond4: "Sin reembolsos una vez empezado el trabajo.",
    proc_titulo: "Cómo trabajo",
    paso1_t: "Llenas el cuestionario",
    paso1_p: "7 minutos. Me cuentas tu negocio, tus colores, el estilo que te gusta y lo que quieres lograr.",
    paso2_t: "Te mando ideas y la guía de grabación",
    paso2_p: "2 o 3 ideas para el inicio y el final, y una lista clara de qué grabar con tu celular.",
    paso3_t: "Pagas y edito tu video",
    paso3_p: "Con el pago completo (Wise, o SINPE Móvil y transferencia en Costa Rica) empiezo: ritmo, textos, animaciones, color, música y efectos. Tienes 2 rondas de cambios (3 en paquetes de 10 o más y con Meta Ads).",
    wise_t: "El pago se hace por Wise.", wise_p: "Pagas desde cualquier país con tu tarjeta o tu banco, en tu moneda. Te mando el enlace de pago cuando definimos tu pedido.",
    cr_t: "¿Estás en Costa Rica?", cr_p: "También puedes pagar por SINPE Móvil o transferencia bancaria.",
    paso4_t: "Te lo entrego listo para publicar",
    paso4_p: "Por SwissTransfer, en calidad completa, con título, descripción y hashtags.",
    proc_btn: "Llenar el cuestionario",
    sobre_titulo: "Sobre mí",
    sobre_p1: "Soy Daniel: actor de teatro y de cine, guionista, he dirigido teatro y también soy fotógrafo.",
    sobre_p2: "Todo eso entra en cada edición. Pienso tu video como una escena: un inicio que atrapa, un ritmo que respira y un final que se queda. Tú me mandas tus tomas; yo las convierto en reels y anuncios con animación, sonido y color de cine, y si quieres, los ponemos a trabajar con Meta Ads.",
    sobre_p3: "Trabajo a distancia con gente de cualquier país, y me encanta conocer a quien está detrás de cada negocio.",
    claq_prod: "Producción", claq_esc: "Escena", claq_toma: "Toma", claq_dir: "Dirige y edita", claq_fecha: "Rol", claq_rol: "EDITOR",
    cred1_t: "Escenario", cred1_d: "Teatro · actuación de cine · dirección teatral",
    cred2_t: "Escritura", cred2_d: "Guion",
    cred3_t: "Lente", cred3_d: "Fotografía",
    cred4_t: "Publicidad", cred4_d: "Meta Ads",
    cred5_t: "Banda sonora", cred5_d: "Rock · metal · Michael Jackson · Lady Gaga",
    cred6_t: "Brújula", cred6_d: "Japón · Corea · China · Tailandia",
    cred7_t: "Estética", cred7_d: "Gótico · Harajuku · moda alternativa china",
    cred8_t: "Fuera de cámara", cred8_d: "Viajar · leer · escribir · hacer amigos",
    cont_t1: "¿HACEMOS", cont_t2: "TU VIDEO?",
    cont_sub: "Escríbeme o llena el cuestionario y en menos de 48 horas te mando ideas.",
    cont_form: "Llenar el cuestionario", cont_correo: "Escríbeme por correo", cont_whatsapp: "Escríbeme por WhatsApp",
    pie: "Hecho a mano, cuadro por cuadro.",
    cc_titulo: "Escríbeme", cc_gmail: "Abrir en Gmail", cc_outlook: "Abrir en Outlook", cc_app: "Mi app de correo",
    cc_copiar: "Copiar correo", cc_copiado: "¡Copiado!", cc_asunto: "Quiero mi video",
    cerrar: "Cerrar", anterior: "Anterior", siguiente: "Siguiente", abrir_menu: "Abrir menú"
  },
  en: {
    nav_videos: "Work", nav_servicios: "Services", nav_precios: "Pricing", nav_proceso: "How I work",
    nav_sobre: "About", nav_contacto: "Contact",
    hero_etiqueta: "Editing · Motion graphics · Meta Ads",
    hero_frase: "I edit videos that feel like cinema.",
    hero_ver: "See the work", hero_quiero: "I want my video",
    videos_titulo: "Work",
    videos_sub: "Ads and reels I edited from start to finish: pacing, text, animation, color, music and sound. Tap one to watch it with sound.",
    videos_nota: "Pieces tagged \"Sample\" are brands created to show the style, made with licensed stock footage.",
    muestra: "Sample", cliente: "Client",
    tu_video: "Your video here", tu_video_sub: "The next one could be yours",
    serv_titulo: "Services",
    serv1_t: "Editing with animation",
    serv1_p: "Reels, TikToks and short ads. Cuts on the beat, styled captions, moving text, cinematic color and sound design.",
    serv2_t: "Motion graphics",
    serv2_p: "Animated phones, counting numbers, lines that draw themselves, logos in motion. Sell without looking like an ad.",
    serv4_t: "Meta ads",
    serv4_p: "Instagram and Facebook campaigns with your videos, built to bring you direct messages. Fixed price, no surprises.",
    precios_titulo: "Pricing", precios_sub: "In US dollars and Costa Rican colones. You can start with a single reel.",
    precios_reels: "Edited reels", precios_ads: "Reels + Meta campaign",
    precios_guion: "Script written by me: +$5 / +₡2,500 per video.",
    precios_ads_nota: "Includes the reels, the campaign setup and its follow-up.",
    reel_1: "1 reel", reel_n: "{n} reels", por_video: "${p} each",
    cond1: "Full payment before starting: Wise, or SINPE Móvil and bank transfer in Costa Rica.", cond2: "2 rounds of changes per video (3 on packs of 10+ and with Meta Ads). Extra round: $5 / ₡2,500. One round is a single list with all your changes.",
    cond3: "100% remote: you film with my guide, I edit.", cond4: "No refunds once the work has started.",
    proc_titulo: "How I work",
    paso1_t: "You fill out the questionnaire",
    paso1_p: "7 minutes. Tell me about your business, your colors, the style you like and what you want to achieve.",
    paso2_t: "I send you ideas and a filming guide",
    paso2_p: "2 or 3 ideas for the opening and the ending, plus a clear list of what to film with your phone.",
    paso3_t: "You pay and I edit your video",
    paso3_p: "Once the full payment arrives (Wise, or SINPE Móvil and bank transfer in Costa Rica), I start: pacing, text, animation, color, music and sound effects. You get 2 rounds of changes (3 on packs of 10+ and with Meta Ads).",
    wise_t: "Payment is made via Wise.", wise_p: "Pay from any country with your card or bank, in your own currency. I send you the payment link once we define your order.",
    cr_t: "In Costa Rica?", cr_p: "You can also pay via SINPE Móvil or bank transfer.",
    paso4_t: "You get it ready to post",
    paso4_p: "Via SwissTransfer, in full quality, with title, caption and hashtags.",
    proc_btn: "Fill out the questionnaire",
    sobre_titulo: "About",
    sobre_p1: "I'm Daniel: stage and screen actor, screenwriter, theater director and photographer.",
    sobre_p2: "All of that goes into every edit. I treat your video like a scene: an opening that hooks, a pace that breathes and an ending that stays. You send me your footage; I turn it into reels and ads with animation, sound and cinematic color, and if you want, we put them to work with Meta Ads.",
    sobre_p3: "I work remotely with people from anywhere in the world, and I love meeting the person behind every business.",
    claq_prod: "Production", claq_esc: "Scene", claq_toma: "Take", claq_dir: "Directed & edited by", claq_fecha: "Role", claq_rol: "EDITOR",
    cred1_t: "Stage", cred1_d: "Theater · screen acting · stage directing",
    cred2_t: "Writing", cred2_d: "Screenwriting",
    cred3_t: "Lens", cred3_d: "Photography",
    cred4_t: "Advertising", cred4_d: "Meta Ads",
    cred5_t: "Soundtrack", cred5_d: "Rock · metal · Michael Jackson · Lady Gaga",
    cred6_t: "Compass", cred6_d: "Japan · Korea · China · Thailand",
    cred7_t: "Aesthetic", cred7_d: "Goth · Harajuku · Chinese alt fashion",
    cred8_t: "Off camera", cred8_d: "Travel · reading · writing · making friends",
    cont_t1: "SHALL WE MAKE", cont_t2: "YOUR VIDEO?",
    cont_sub: "Email me or fill out the questionnaire and I'll send you ideas within 48 hours.",
    cont_form: "Fill out the questionnaire", cont_correo: "Email me", cont_whatsapp: "Message me on WhatsApp",
    pie: "Handmade, frame by frame.",
    cc_titulo: "Email me", cc_gmail: "Open in Gmail", cc_outlook: "Open in Outlook", cc_app: "My email app",
    cc_copiar: "Copy email", cc_copiado: "Copied!", cc_asunto: "I want my video",
    cerrar: "Close", anterior: "Previous", siguiente: "Next", abrir_menu: "Open menu"
  }
};
