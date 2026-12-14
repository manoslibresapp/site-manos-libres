(function () {
  var STORAGE_KEY = "manoslibres-lang";
  var SUPPORTED = { es: true, en: true, pt: true };
  // Fill these in once the app is live in the stores; empty shows "coming soon".
  var APPLE = {"es": "", "en": "", "pt": ""};
  var PLAY = "";
  var TIKTOK = {"es": "https://www.tiktok.com/@manoslibresapp?lang=es", "en": "https://www.tiktok.com/@manoslibresapp?lang=en", "pt": "https://www.tiktok.com/@manoslibresapp?lang=pt-BR"};
  var BADGES = {
    apple: {
      es: "images/badges/apple-es.svg",
      en: "images/badges/apple-en.svg",
      pt: "images/badges/apple-pt.svg"
    },
    play: {
      es: "images/badges/play-es.png",
      en: "images/badges/play-en.png",
      pt: "images/badges/play-pt.png"
    }
  };

  var strings = {
    "es": {
      "meta.terms": "Términos de Uso - Manos Libres",
      "meta.privacy": "Política de Privacidad - Manos Libres",
      "meta.delete": "Eliminar Cuenta - Manos Libres",
      "nav.terms": "Términos",
      "nav.privacy": "Privacidad",
      "nav.contact": "Contacto",
      "nav.open": "Abrir menú",
      "nav.close": "Cerrar menú",
      "lang.label": "Idioma",
      "store.app": "Consíguelo en el App Store",
      "store.play": "Consíguelo en Google Play",
      "footer.privacy": "Privacidad",
      "footer.terms": "Términos",
      "footer.delete": "Eliminar cuenta",
      "footer.contact": "Contacto",
      "footer.copy": "Propiedad y operado por GGGAM Enterprises LLC",
      "delete.h1": "Eliminar Cuenta y Datos",
      "delete.updated": "Última actualización: 8 de diciembre de 2026",
      "delete.h2request": "Solicitud de Eliminación de Cuenta",
      "delete.p1": "Si deseas eliminar tu cuenta de Manos Libres y todos los datos asociados, puedes hacerlo siguiendo estos pasos:",
      "delete.h3steps": "Pasos para Eliminar tu Cuenta:",
      "delete.step1": "<strong>Envía un correo electrónico</strong> a <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> con el asunto \"Solicitud de Eliminación de Cuenta\"",
      "delete.step2": "<strong>Incluye la siguiente información</strong> en tu solicitud:",
      "delete.liEmail": "Tu dirección de correo electrónico asociada a la cuenta",
      "delete.liUser": "Tu nombre de usuario (si aplica)",
      "delete.liConfirm": "Una confirmación de que deseas eliminar permanentemente tu cuenta y todos los datos asociados",
      "delete.step3": "<strong>Espera nuestra confirmación</strong> - Procesaremos tu solicitud dentro de 30 días hábiles",
      "delete.h2removed": "Datos que se Eliminarán",
      "delete.pRemoved": "Al eliminar tu cuenta, se eliminarán permanentemente los siguientes datos:",
      "delete.liProfile": "Información de perfil de usuario (nombre, correo electrónico, nombre de usuario)",
      "delete.liHistory": "Historial de uso de la aplicación",
      "delete.liPrefs": "Preferencias y configuraciones de la cuenta",
      "delete.liContent": "Cualquier contenido generado o guardado dentro de la aplicación",
      "delete.liAuth": "Datos de autenticación y sesiones",
      "delete.h2kept": "Datos que se Pueden Retener",
      "delete.pKept": "Por razones legales y operativas, podemos retener cierta información por períodos específicos:",
      "delete.liTx": "<strong>Información de transacciones:</strong> Se puede retener información relacionada con compras o suscripciones durante el período requerido por ley (generalmente 7 años para fines fiscales y contables)",
      "delete.liSecurity": "<strong>Registros de seguridad:</strong> Podemos mantener registros de actividades sospechosas o fraudulentas para proteger nuestros servicios y otros usuarios",
      "delete.liAnon": "<strong>Datos anonimizados:</strong> Podemos conservar datos agregados y anonimizados que no identifiquen personalmente a ningún usuario",
      "delete.h2period": "Período de Retención",
      "delete.pPeriod": "Después de recibir tu solicitud de eliminación:",
      "delete.li30": "Procesaremos la eliminación de tu cuenta y datos personales dentro de <strong>30 días hábiles</strong>",
      "delete.liLegal": "Los datos que debemos retener por razones legales se conservarán según lo requiera la ley aplicable",
      "delete.liGone": "Una vez eliminados, los datos no se pueden recuperar",
      "delete.h2more": "Información Adicional",
      "delete.pMore": "Si tienes preguntas sobre el proceso de eliminación de cuenta o sobre qué datos se eliminarán o retendrán, puedes contactarnos en:",
      "delete.email": "Email:",
      "delete.address": "Dirección:",
      "delete.warn": "<strong>⚠️ Importante:</strong> La eliminación de tu cuenta es permanente e irreversible. Asegúrate de que realmente deseas eliminar tu cuenta antes de enviar la solicitud.",
      "delete.cta": "Solicitar Eliminación de Cuenta",
      "delete.mailSubject": "Eliminar mi cuenta",
      "store.soon": "Próximamente en App Store y Google Play",
      "meta.home": "Manos Libres — Libérate de la adicción",
      "hero.eyebrow": "LIBÉRATE DE LA ADICCIÓN",
      "hero.title": "Recupera el control, un día a la vez",
      "hero.lede": "Manos Libres te ayuda a dejar la pornografía con rachas, retos diarios, meditación y apoyo para los momentos difíciles. Todo en privado.",
      "phone.label": "Funciones de Manos Libres",
      "features.title": "Herramientas para cada día",
      "features.sub": "Cinco funciones reales de la app para avanzar con constancia, sin culpa.",
      "f1": "Tu racha",
      "shot1": "images/app/es-1.jpg",
      "shot1Alt": "Pantalla de inicio de Manos Libres con tu racha de días",
      "shot2": "images/app/es-2.jpg",
      "shot2Alt": "Pantalla del reto diario",
      "shot3": "images/app/es-3.jpg",
      "shot3Alt": "Pantalla del voto activo",
      "shot4": "images/app/es-4.jpg",
      "shot4Alt": "Pantalla del modo impulso",
      "shot5": "images/app/es-5.jpg",
      "shot5Alt": "Pantalla de meditación guiada",
      "f1Body": "Mira cuántos días llevas y celebra cada avance.",
      "f2": "Reto diario",
      "f2Body": "Un reto corto cada día para mantener el foco.",
      "f3": "Tu compromiso",
      "f3Body": "Escribe tu voto personal y tenlo siempre presente.",
      "f4": "Ayuda en el impulso",
      "f4Body": "Pasos rápidos para superar el momento sin recaer.",
      "f5": "Meditación y lecturas",
      "f5Body": "Respira, calma la mente y aprende cómo funcionan los hábitos.",
      "faq.title": "Preguntas frecuentes",
      "faq.sub": "Lo esencial para empezar con confianza.",
      "faq.q1": "¿Para quién es Manos Libres?",
      "faq.a1": "Para quien quiere dejar la pornografía y la masturbación compulsiva y construir hábitos más sanos, a su ritmo.",
      "faq.q2": "¿Cómo funciona la racha?",
      "faq.a2": "La app cuenta los días desde tu último reinicio. Si recaes, puedes reiniciar sin drama y seguir aprendiendo de lo que pasó.",
      "faq.q3": "¿Qué hago en un momento de impulso?",
      "faq.a3": "Abre la sección de impulso: te guía con pasos cortos, respiración y recordatorios de tu compromiso para que el momento pase.",
      "faq.q4": "¿Es privada?",
      "faq.a4": "Sí. Puedes proteger la app con Face ID para que nadie más vea tu progreso.",
      "faq.q5": "¿Reemplaza a un profesional?",
      "faq.a5": "No. Manos Libres es una herramienta de apoyo. Si lo necesitas, busca ayuda profesional. Para dudas sobre la app, escríbenos a <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> o revisa la <a href=\"politica-de-privacidad.html\">política de privacidad</a>.",
      "cta.title": "Da el primer paso hoy",
      "cta.sub": "Descarga Manos Libres en iOS o Android y empieza tu racha.",
      "phone.role": "carrusel",
      "del.updated": "Última actualización: 11 de diciembre de 2026",
      "del.intro": "Puedes eliminar tu cuenta de Manos Libres y todos tus datos en cualquier momento, directamente desde la app.",
      "del.h2app": "Desde la app (inmediato)",
      "del.app1": "Abre Manos Libres y ve a <strong>Perfil</strong>.",
      "del.app2": "Toca <strong>Eliminar cuenta</strong> y confirma.",
      "del.app3": "Listo: tu cuenta se elimina de nuestros servidores y todos tus datos se borran de tu teléfono al instante.",
      "del.h2email": "Si ya no tienes la app",
      "del.email1": "Escríbenos a <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> con el asunto \"Eliminar mi cuenta\". Envíalo desde el correo de tu cuenta de Apple o Google, o indícanos cuál es.",
      "del.email2": "Eliminaremos tu cuenta de nuestros servidores en un plazo máximo de <strong>30 días hábiles</strong> y te confirmaremos por correo.",
      "del.h2removed": "Qué se elimina",
      "del.removedServer": "<strong>De nuestros servidores:</strong> tu cuenta (nombre, correo e identificador de inicio de sesión de Apple o Google), tus sesiones y el permiso para enviarte notificaciones.",
      "del.removedPhone": "<strong>De tu teléfono:</strong> tu progreso, rachas y puntos, tu perfil y foto, tus respuestas de la encuesta, tu compromiso, tus ajustes e idioma, y tus recordatorios.",
      "del.h2kept": "Qué no se elimina",
      "del.keptSub": "<strong>Tu suscripción:</strong> eliminar la cuenta no la cancela. Cancélala en los ajustes de tu cuenta de Apple o de Google Play (ver los <a href=\"terminos-de-uso.html\">Términos de uso</a>).",
      "del.keptStores": "<strong>Registros de compra:</strong> Apple y Google conservan los recibos de tus compras según sus propias políticas.",
      "del.keptLegal": "<strong>Obligaciones legales:</strong> si la ley nos obliga a conservar algún dato, lo guardaremos solo el tiempo que exija.",
      "del.warn": "<strong>⚠️ Importante:</strong> la eliminación es permanente. Tu progreso y tus rachas no se pueden recuperar.",
      "del.cta": "Pedir la eliminación por correo",
      "del.mailSubject": "Eliminar mi cuenta"
    },
    "en": {
      "meta.terms": "Terms of Use - Manos Libres",
      "meta.privacy": "Privacy Policy - Manos Libres",
      "meta.delete": "Delete Account - Manos Libres",
      "nav.terms": "Terms",
      "nav.privacy": "Privacy",
      "nav.contact": "Contact",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",
      "store.app": "Download on the App Store",
      "store.play": "Get it on Google Play",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.delete": "Delete account",
      "footer.contact": "Contact",
      "footer.copy": "Owned and operated by GGGAM Enterprises LLC",
      "delete.h1": "Delete Account and Data",
      "delete.updated": "Last updated: December 8, 2026",
      "delete.h2request": "Account Deletion Request",
      "delete.p1": "If you want to delete your Manos Libres account and all associated data, follow these steps:",
      "delete.h3steps": "How to delete your account:",
      "delete.step1": "<strong>Send an email</strong> to <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> with the subject \"Account Deletion Request\"",
      "delete.step2": "<strong>Include the following</strong> in your request:",
      "delete.liEmail": "The email address linked to the account",
      "delete.liUser": "Your username (if applicable)",
      "delete.liConfirm": "Confirmation that you want to permanently delete your account and all associated data",
      "delete.step3": "<strong>Wait for our confirmation</strong> — we will process your request within 30 business days",
      "delete.h2removed": "Data we will delete",
      "delete.pRemoved": "When you delete your account, the following data is permanently removed:",
      "delete.liProfile": "Profile information (name, email, username)",
      "delete.liHistory": "App usage history",
      "delete.liPrefs": "Account preferences and settings",
      "delete.liContent": "Any content generated or saved in the app",
      "delete.liAuth": "Authentication data and sessions",
      "delete.h2kept": "Data we may retain",
      "delete.pKept": "For legal and operational reasons, we may keep some information for specific periods:",
      "delete.liTx": "<strong>Transaction information:</strong> Purchase or subscription records may be kept for the period required by law (usually 7 years for tax and accounting)",
      "delete.liSecurity": "<strong>Security logs:</strong> We may keep records of suspicious or fraudulent activity to protect our services and other users",
      "delete.liAnon": "<strong>Anonymized data:</strong> We may keep aggregated, anonymized data that does not identify any user",
      "delete.h2period": "Retention period",
      "delete.pPeriod": "After we receive your deletion request:",
      "delete.li30": "We will delete your account and personal data within <strong>30 business days</strong>",
      "delete.liLegal": "Data we must keep for legal reasons will be retained as required by applicable law",
      "delete.liGone": "Once deleted, the data cannot be recovered",
      "delete.h2more": "More information",
      "delete.pMore": "If you have questions about the deletion process or which data is removed or retained, contact us at:",
      "delete.email": "Email:",
      "delete.address": "Address:",
      "delete.warn": "<strong>⚠️ Important:</strong> Account deletion is permanent and irreversible. Make sure you really want to delete your account before you send the request.",
      "delete.cta": "Request account deletion",
      "delete.mailSubject": "Delete my account",
      "store.soon": "Coming soon to the App Store and Google Play",
      "meta.home": "Manos Libres — Break free from addiction",
      "hero.eyebrow": "BREAK FREE FROM ADDICTION",
      "hero.title": "Take back control, one day at a time",
      "hero.lede": "Manos Libres helps you quit porn with streaks, daily challenges, meditation and support for the hard moments. All in private.",
      "phone.label": "Manos Libres features",
      "features.title": "Tools for every day",
      "features.sub": "Five real features from the app to keep going steadily, without guilt.",
      "f1": "Your streak",
      "shot1": "images/app/en-1.jpg",
      "shot1Alt": "Manos Libres home screen with your day streak",
      "shot2": "images/app/en-2.jpg",
      "shot2Alt": "Daily challenge screen",
      "shot3": "images/app/en-3.jpg",
      "shot3Alt": "Active vow screen",
      "shot4": "images/app/en-4.jpg",
      "shot4Alt": "Urge mode screen",
      "shot5": "images/app/en-5.jpg",
      "shot5Alt": "Guided meditation screen",
      "f1Body": "See how many days you've gone and celebrate every step.",
      "f2": "Daily challenge",
      "f2Body": "A short challenge each day to keep you focused.",
      "f3": "Your commitment",
      "f3Body": "Write your personal vow and keep it in sight.",
      "f4": "Urge support",
      "f4Body": "Quick steps to get through the moment without relapsing.",
      "f5": "Meditation and reading",
      "f5Body": "Breathe, calm your mind and learn how habits work.",
      "faq.title": "Frequently asked questions",
      "faq.sub": "The essentials to start with confidence.",
      "faq.q1": "Who is Manos Libres for?",
      "faq.a1": "For anyone who wants to quit porn and compulsive masturbation and build healthier habits, at their own pace.",
      "faq.q2": "How does the streak work?",
      "faq.a2": "The app counts the days since your last reset. If you slip, you can reset without drama and learn from what happened.",
      "faq.q3": "What do I do when an urge hits?",
      "faq.a3": "Open the urge section: it guides you with short steps, breathing and reminders of your commitment so the moment passes.",
      "faq.q4": "Is it private?",
      "faq.a4": "Yes. You can lock the app with Face ID so no one else sees your progress.",
      "faq.q5": "Does it replace a professional?",
      "faq.a5": "No. Manos Libres is a support tool. If you need it, please seek professional help. For questions about the app, email us at <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> or read the <a href=\"politica-de-privacidad.html\">privacy policy</a>.",
      "cta.title": "Take the first step today",
      "cta.sub": "Download Manos Libres on iOS or Android and start your streak.",
      "phone.role": "carousel",
      "del.updated": "Last updated: December 11, 2026",
      "del.intro": "You can delete your Manos Libres account and all your data at any time, right from the app.",
      "del.h2app": "From the app (instant)",
      "del.app1": "Open Manos Libres and go to <strong>Profile</strong>.",
      "del.app2": "Tap <strong>Delete account</strong> and confirm.",
      "del.app3": "Done: your account is deleted from our servers and all your data is erased from your phone right away.",
      "del.h2email": "If you no longer have the app",
      "del.email1": "Email us at <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> with the subject \"Delete my account\". Send it from the email of your Apple or Google account, or tell us which one it is.",
      "del.email2": "We will delete your account from our servers within <strong>30 business days</strong> and confirm by email.",
      "del.h2removed": "What is deleted",
      "del.removedServer": "<strong>From our servers:</strong> your account (name, email and Apple or Google sign-in identifier), your sessions and permission to send you notifications.",
      "del.removedPhone": "<strong>From your phone:</strong> your progress, streaks and points, your profile and photo, your survey answers, your pledge, your settings and language, and your reminders.",
      "del.h2kept": "What is not deleted",
      "del.keptSub": "<strong>Your subscription:</strong> deleting your account does not cancel it. Cancel it in your Apple account or Google Play settings (see the <a href=\"terminos-de-uso.html\">Terms of Use</a>).",
      "del.keptStores": "<strong>Purchase records:</strong> Apple and Google keep the receipts of your purchases under their own policies.",
      "del.keptLegal": "<strong>Legal duties:</strong> if the law requires us to keep any data, we keep it only for as long as required.",
      "del.warn": "<strong>⚠️ Important:</strong> deletion is permanent. Your progress and streaks cannot be recovered.",
      "del.cta": "Request deletion by email",
      "del.mailSubject": "Delete my account"
    },
    "pt": {
      "meta.terms": "Termos de Uso - Manos Libres",
      "meta.privacy": "Política de Privacidade - Manos Libres",
      "meta.delete": "Excluir Conta - Manos Libres",
      "nav.terms": "Termos",
      "nav.privacy": "Privacidade",
      "nav.contact": "Contato",
      "nav.open": "Abrir menu",
      "nav.close": "Fechar menu",
      "lang.label": "Idioma",
      "store.app": "Baixar na App Store",
      "store.play": "Disponível no Google Play",
      "footer.privacy": "Privacidade",
      "footer.terms": "Termos",
      "footer.delete": "Excluir conta",
      "footer.contact": "Contato",
      "footer.copy": "Propriedade e operação de GGGAM Enterprises LLC",
      "delete.h1": "Excluir Conta e Dados",
      "delete.updated": "Última atualização: 8 de dezembro de 2026",
      "delete.h2request": "Pedido de exclusão de conta",
      "delete.p1": "Se quiser excluir sua conta do Manos Libres e todos os dados associados, siga estes passos:",
      "delete.h3steps": "Como excluir sua conta:",
      "delete.step1": "<strong>Envie um e-mail</strong> para <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> com o assunto \"Pedido de exclusão de conta\"",
      "delete.step2": "<strong>Inclua as seguintes informações</strong> no pedido:",
      "delete.liEmail": "O e-mail associado à conta",
      "delete.liUser": "Seu nome de usuário (se houver)",
      "delete.liConfirm": "Uma confirmação de que você deseja excluir permanentemente a conta e todos os dados associados",
      "delete.step3": "<strong>Aguarde nossa confirmação</strong> — processaremos o pedido em até 30 dias úteis",
      "delete.h2removed": "Dados que serão excluídos",
      "delete.pRemoved": "Ao excluir a conta, os seguintes dados são removidos de forma permanente:",
      "delete.liProfile": "Informações de perfil (nome, e-mail, nome de usuário)",
      "delete.liHistory": "Histórico de uso do aplicativo",
      "delete.liPrefs": "Preferências e configurações da conta",
      "delete.liContent": "Qualquer conteúdo gerado ou salvo no aplicativo",
      "delete.liAuth": "Dados de autenticação e sessões",
      "delete.h2kept": "Dados que podem ser retidos",
      "delete.pKept": "Por razões legais e operacionais, podemos manter certas informações por períodos específicos:",
      "delete.liTx": "<strong>Informações de transação:</strong> Dados de compras ou assinaturas podem ser retidos pelo período exigido por lei (geralmente 7 anos para fins fiscais e contábeis)",
      "delete.liSecurity": "<strong>Registros de segurança:</strong> Podemos manter registros de atividades suspeitas ou fraudulentas para proteger nossos serviços e outros usuários",
      "delete.liAnon": "<strong>Dados anonimizados:</strong> Podemos conservar dados agregados e anonimizados que não identifiquem nenhum usuário",
      "delete.h2period": "Período de retenção",
      "delete.pPeriod": "Depois de recebermos o pedido de exclusão:",
      "delete.li30": "Excluiremos sua conta e dados pessoais em até <strong>30 dias úteis</strong>",
      "delete.liLegal": "Os dados que precisamos reter por razões legais serão conservados conforme a lei aplicável",
      "delete.liGone": "Depois de excluídos, os dados não podem ser recuperados",
      "delete.h2more": "Informações adicionais",
      "delete.pMore": "Se tiver dúvidas sobre o processo de exclusão ou sobre quais dados serão removidos ou retidos, fale conosco em:",
      "delete.email": "E-mail:",
      "delete.address": "Endereço:",
      "delete.warn": "<strong>⚠️ Importante:</strong> A exclusão da conta é permanente e irreversível. Tenha certeza de que realmente deseja excluir a conta antes de enviar o pedido.",
      "delete.cta": "Solicitar exclusão da conta",
      "delete.mailSubject": "Excluir minha conta",
      "store.soon": "Em breve na App Store e no Google Play",
      "meta.home": "Manos Libres — Liberte-se do vício",
      "hero.eyebrow": "LIBERTE-SE DO VÍCIO",
      "hero.title": "Retome o controle, um dia de cada vez",
      "hero.lede": "O Manos Libres ajuda você a largar a pornografia com sequências, desafios diários, meditação e apoio para os momentos difíceis. Tudo em privado.",
      "phone.label": "Recursos do Manos Libres",
      "features.title": "Ferramentas para todos os dias",
      "features.sub": "Cinco recursos reais do app para avançar com constância, sem culpa.",
      "f1": "Sua sequência",
      "shot1": "images/app/pt-1.jpg",
      "shot1Alt": "Tela inicial do Manos Libres com sua sequência de dias",
      "shot2": "images/app/pt-2.jpg",
      "shot2Alt": "Tela do desafio diário",
      "shot3": "images/app/pt-3.jpg",
      "shot3Alt": "Tela do voto ativo",
      "shot4": "images/app/pt-4.jpg",
      "shot4Alt": "Tela do modo impulso",
      "shot5": "images/app/pt-5.jpg",
      "shot5Alt": "Tela de meditação guiada",
      "f1Body": "Veja quantos dias você já conquistou e comemore cada avanço.",
      "f2": "Desafio diário",
      "f2Body": "Um desafio curto por dia para manter o foco.",
      "f3": "Seu compromisso",
      "f3Body": "Escreva seu voto pessoal e mantenha-o sempre à vista.",
      "f4": "Ajuda no impulso",
      "f4Body": "Passos rápidos para passar pelo momento sem recair.",
      "f5": "Meditação e leituras",
      "f5Body": "Respire, acalme a mente e entenda como funcionam os hábitos.",
      "faq.title": "Perguntas frequentes",
      "faq.sub": "O essencial para começar com confiança.",
      "faq.q1": "Para quem é o Manos Libres?",
      "faq.a1": "Para quem quer largar a pornografia e a masturbação compulsiva e criar hábitos mais saudáveis, no seu ritmo.",
      "faq.q2": "Como funciona a sequência?",
      "faq.a2": "O app conta os dias desde o seu último reinício. Se você recair, pode reiniciar sem drama e aprender com o que aconteceu.",
      "faq.q3": "O que faço num momento de impulso?",
      "faq.a3": "Abra a seção de impulso: ela guia você com passos curtos, respiração e lembretes do seu compromisso para o momento passar.",
      "faq.q4": "É privado?",
      "faq.a4": "Sim. Você pode proteger o app com Face ID para que ninguém mais veja seu progresso.",
      "faq.q5": "Substitui um profissional?",
      "faq.a5": "Não. O Manos Libres é uma ferramenta de apoio. Se precisar, procure ajuda profissional. Para dúvidas sobre o app, escreva para <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> ou leia a <a href=\"politica-de-privacidad.html\">política de privacidade</a>.",
      "cta.title": "Dê o primeiro passo hoje",
      "cta.sub": "Baixe o Manos Libres no iOS ou Android e comece sua sequência.",
      "phone.role": "carrossel",
      "del.updated": "Última atualização: 11 de dezembro de 2026",
      "del.intro": "Você pode excluir a sua conta do Manos Libres e todos os seus dados a qualquer momento, direto no app.",
      "del.h2app": "Pelo app (imediato)",
      "del.app1": "Abra o Manos Libres e vá em <strong>Perfil</strong>.",
      "del.app2": "Toque em <strong>Excluir conta</strong> e confirme.",
      "del.app3": "Pronto: a sua conta é excluída dos nossos servidores e todos os seus dados são apagados do seu celular na hora.",
      "del.h2email": "Se você não tem mais o app",
      "del.email1": "Escreva para <a href=\"mailto:manoslibresapp@proton.me\">manoslibresapp@proton.me</a> com o assunto \"Excluir minha conta\". Envie a partir do e-mail da sua conta Apple ou Google, ou nos diga qual é.",
      "del.email2": "Excluiremos a sua conta dos nossos servidores em até <strong>30 dias úteis</strong> e confirmaremos por e-mail.",
      "del.h2removed": "O que é excluído",
      "del.removedServer": "<strong>Dos nossos servidores:</strong> a sua conta (nome, e-mail e identificador de login da Apple ou do Google), as suas sessões e a permissão para enviar notificações.",
      "del.removedPhone": "<strong>Do seu celular:</strong> o seu progresso, sequências e pontos, o seu perfil e foto, as suas respostas da pesquisa, o seu compromisso, as suas configurações e idioma, e os seus lembretes.",
      "del.h2kept": "O que não é excluído",
      "del.keptSub": "<strong>A sua assinatura:</strong> excluir a conta não a cancela. Cancele nos ajustes da sua conta Apple ou do Google Play (veja os <a href=\"terminos-de-uso.html\">Termos de uso</a>).",
      "del.keptStores": "<strong>Registros de compra:</strong> a Apple e o Google guardam os recibos das suas compras de acordo com as próprias políticas.",
      "del.keptLegal": "<strong>Obrigações legais:</strong> se a lei nos obrigar a guardar algum dado, ele será mantido apenas pelo tempo exigido.",
      "del.warn": "<strong>⚠️ Importante:</strong> a exclusão é permanente. O seu progresso e as suas sequências não podem ser recuperados.",
      "del.cta": "Pedir a exclusão por e-mail",
      "del.mailSubject": "Excluir minha conta"
    }
  };
  function normalize(code) {
    var value = (code || "").toLowerCase();
    if (value.indexOf("pt") === 0) return "pt";
    if (value.indexOf("es") === 0) return "es";
    if (value.indexOf("en") === 0) return "en";
    return "";
  }

  function detect() {
    var booted = normalize(document.documentElement.getAttribute("data-lang"));
    if (SUPPORTED[booted]) return booted;

    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalize(params.get("lang"));
      if (SUPPORTED[fromQuery]) return fromQuery;
    } catch (e) {}

    try {
      var stored = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (SUPPORTED[stored]) return stored;
    } catch (e2) {}

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage];
    for (var i = 0; i < list.length; i++) {
      var match = normalize(list[i]);
      if (SUPPORTED[match]) return match;
    }
    return "es";
  }

  function t(lang, key) {
    return (strings[lang] && strings[lang][key]) || strings.es[key] || "";
  }

  function setText(el, value) {
    el.textContent = value;
  }

  function applyAttributes(el, lang) {
    var spec = el.getAttribute("data-i18n-attr");
    if (!spec) return;
    spec.split(",").forEach(function (part) {
      var bits = part.split(":");
      if (bits.length < 2) return;
      el.setAttribute(bits[0].trim(), t(lang, bits[1].trim()));
    });
  }

  function apply(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.documentElement.setAttribute("data-lang", lang);

    var page = document.documentElement.getAttribute("data-page") || "home";
    document.title = t(lang, "meta." + page);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      setText(el, t(lang, el.getAttribute("data-i18n")));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      applyAttributes(el, lang);
    });
    document.querySelectorAll("[data-store]").forEach(function (el) {
      var kind = el.getAttribute("data-store");
      var url = kind === "apple" ? (APPLE[lang] || APPLE.es) : PLAY;
      if (url) {
        el.href = url;
        el.classList.remove("is-soon");
        el.removeAttribute("aria-disabled");
      } else {
        el.removeAttribute("href");
        el.classList.add("is-soon");
        el.setAttribute("aria-disabled", "true");
      }
    });
    document.querySelectorAll("[data-store-soon]").forEach(function (el) {
      el.hidden = Boolean(APPLE.es && PLAY);
    });
    document.querySelectorAll("[data-badge]").forEach(function (img) {
      var kind = img.getAttribute("data-badge");
      if (BADGES[kind] && BADGES[kind][lang]) img.src = BADGES[kind][lang];
    });
    document.querySelectorAll("[data-social='tiktok']").forEach(function (el) {
      el.href = TIKTOK[lang] || TIKTOK.es;
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var mailCta = document.querySelector("[data-delete-mail]");
    if (mailCta) {
      mailCta.href = "mailto:manoslibresapp@proton.me?subject=" + encodeURIComponent(t(lang, "delete.mailSubject"));
    }

    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (header && toggle) {
      var open = header.classList.contains("is-open");
      toggle.setAttribute("aria-label", t(lang, open ? "nav.close" : "nav.open"));
    }

  }

  function setLang(lang) {
    if (!SUPPORTED[lang]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    } catch (e2) {}
    apply(lang);
  }

  var current = detect();
  try {
    window.localStorage.setItem(STORAGE_KEY, current);
  } catch (e3) {}

  window.SiteI18n = {
    lang: function () {
      return current;
    },
    t: function (key) {
      return t(current, key);
    },
    setLang: function (lang) {
      current = lang;
      setLang(lang);
    }
  };

  apply(current);

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.SiteI18n.setLang(btn.getAttribute("data-set-lang"));
    });
  });
})();
