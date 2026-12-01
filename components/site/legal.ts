import type { Lang } from "./content";

type LegalDoc = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: { title: string; body: string[] }[];
};

// Full company details (art. 10 LSSI) live only in the legal notice; privacy and terms name the company and link to it.
export const privacy: Record<Lang, LegalDoc> = {
  es: {
    eyebrow: "Gleam Peak AI",
    title: "Política de privacidad",
    intro: "Esta política explica cómo tratamos los datos personales que nos facilitas a través de este sitio web.",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      {
        title: "1. Responsable del tratamiento",
        body: [
          "Gleam Peak AI, S.L., con NIF B05895347. Sus datos completos (domicilio social y datos registrales) figuran en el Aviso legal.",
          "Contacto para cualquier cuestión sobre privacidad: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. Qué datos tratamos",
        body: [
          "Los datos que introduces en el formulario de contacto: nombre, organización, correo profesional, tipo de colaboración y mensaje.",
          "Los mensajes que escribes en el asistente de la web. No los guardamos. Se envían a OpenAI para generar la respuesta, y OpenAI puede conservarlos temporalmente según sus condiciones.",
          "Este sitio no utiliza cookies de analítica ni de publicidad. Para saber qué páginas se visitan usamos Vercel Web Analytics y Cloudflare Web Analytics, que no instalan cookies ni identifican a las personas: solo registran datos agregados como la página vista, el país, el tipo de dispositivo y la web de procedencia. El idioma se elige con la dirección de la página (/en para inglés), sin guardar nada en tu navegador. Más detalle en la Política de cookies.",
        ],
      },
      {
        title: "3. Finalidad y base jurídica",
        body: [
          "Utilizamos tus datos para responder a tu solicitud y, si procede, mantener la conversación sobre la colaboración que propones. Los mensajes del asistente solo se usan para contestarte en ese momento.",
          "La base jurídica es tu consentimiento, que puedes retirar en cualquier momento, y la aplicación de medidas precontractuales a petición tuya.",
        ],
      },
      {
        title: "4. Conservación",
        body: [
          "Conservamos los datos mientras dure la conversación y, después, solo durante el tiempo necesario para atender posibles obligaciones legales.",
        ],
      },
      {
        title: "5. Destinatarios y proveedores",
        body: [
          "No cedemos tus datos a terceros salvo obligación legal.",
          "Para operar el sitio utilizamos proveedores que actúan como encargados del tratamiento: Web3Forms, que recibe el formulario y lo reenvía a nuestro correo; OpenAI, que genera las respuestas del asistente; Vercel, que aloja el sitio y ofrece la analítica sin cookies, y Cloudflare, que protege el sitio frente a tráfico malicioso y ofrece también analítica sin cookies.",
          "Estos cuatro proveedores pueden tratar datos en Estados Unidos, fuera del Espacio Económico Europeo. Esas transferencias internacionales se amparan en las garantías que cada proveedor ofrece conforme al RGPD, como las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
        ],
      },
      {
        title: "6. Tus derechos",
        body: [
          "Puedes solicitar el acceso, la rectificación, la supresión, la limitación o la portabilidad de tus datos, oponerte a su tratamiento y retirar tu consentimiento escribiendo a hello@gleampeak.ai.",
          "Si consideras que no hemos atendido tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
    ],
  },
  en: {
    eyebrow: "Gleam Peak AI",
    title: "Privacy policy",
    intro: "This policy explains how we process the personal data you share with us through this website.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. Data controller",
        body: [
          "Gleam Peak AI, S.L., tax ID (NIF) B05895347. Its full details (registered office and registry data) are in the Legal notice.",
          "Contact for any privacy matter: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. What data we process",
        body: [
          "The data you enter in the contact form: name, organisation, work email, type of collaboration and message.",
          "The messages you write in the website assistant. We do not store them. They are sent to OpenAI to generate the reply, and OpenAI may retain them temporarily under its terms.",
          "This website does not use analytics or advertising cookies. To learn which pages are visited we use Vercel Web Analytics and Cloudflare Web Analytics, which set no cookies and do not identify individuals: they only record aggregated data such as the page viewed, country, device type and referring site. The language is chosen through the page address (/en for English), with nothing stored in your browser. More detail in the Cookie policy.",
        ],
      },
      {
        title: "3. Purpose and legal basis",
        body: [
          "We use your data to respond to your request and, where appropriate, to continue the conversation about the collaboration you propose. Assistant messages are only used to answer you at that moment.",
          "The legal basis is your consent, which you can withdraw at any time, and steps taken at your request prior to entering into a contract.",
        ],
      },
      {
        title: "4. Retention",
        body: [
          "We keep the data for as long as the conversation lasts and, afterwards, only for as long as needed to meet possible legal obligations.",
        ],
      },
      {
        title: "5. Recipients and providers",
        body: [
          "We do not share your data with third parties unless required by law.",
          "To run the website we use providers acting as data processors: Web3Forms, which receives the form and forwards it to our inbox; OpenAI, which generates the assistant's replies; Vercel, which hosts the site and provides the cookieless analytics; and Cloudflare, which protects the site against malicious traffic and also provides cookieless analytics.",
          "These four providers may process data in the United States, outside the European Economic Area. Those international transfers rely on the safeguards each provider offers under the GDPR, such as the standard contractual clauses approved by the European Commission.",
        ],
      },
      {
        title: "6. Your rights",
        body: [
          "You can request access, rectification, erasure, restriction or portability of your data, object to its processing and withdraw your consent by writing to hello@gleampeak.ai.",
          "If you believe we have not respected your rights, you can lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).",
        ],
      },
    ],
  },
};

export const terms: Record<Lang, LegalDoc> = {
  es: {
    eyebrow: "Gleam Peak AI",
    title: "Términos de uso",
    intro: "Estos términos regulan el uso del sitio web de Gleam Peak AI.",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      {
        title: "1. Titular del sitio",
        body: [
          "Este sitio pertenece a Gleam Peak AI, S.L. Sus datos completos figuran en el Aviso legal.",
          "Contacto: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. Uso del sitio",
        body: [
          "Puedes utilizar este sitio con fines informativos y profesionales legítimos. No debes usarlo para actividades ilícitas o que afecten a su funcionamiento.",
        ],
      },
      {
        title: "3. Propiedad intelectual",
        body: [
          "Salvo que se indique lo contrario, los textos, el diseño, la marca y los materiales del sitio pertenecen a Gleam Peak AI o se utilizan con autorización.",
        ],
      },
      {
        title: "4. Carácter informativo",
        body: [
          "Gleam Peak AI y sus dos partes, Gleam Peak Control y Gleam Peak Passport, son un prototipo en desarrollo; todavía no se comercializan. La información del sitio tiene carácter general, no constituye una oferta comercial y no implica que su uso baste para cumplir ninguna normativa.",
        ],
      },
      {
        title: "5. Enlaces externos",
        body: [
          "El sitio puede incluir enlaces a plataformas de terceros. No somos responsables de su contenido ni de sus prácticas.",
        ],
      },
      {
        title: "6. Responsabilidad",
        body: [
          "En la medida permitida por la ley, Gleam Peak AI no será responsable de los daños indirectos derivados del uso del sitio.",
        ],
      },
      {
        title: "7. Cambios y legislación aplicable",
        body: [
          "Podemos actualizar estos términos. La versión vigente es la publicada en esta página. Se rigen por la legislación española.",
        ],
      },
    ],
  },
  en: {
    eyebrow: "Gleam Peak AI",
    title: "Terms of use",
    intro: "These terms govern the use of the Gleam Peak AI website.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. Website owner",
        body: [
          "This website belongs to Gleam Peak AI, S.L. Its full details are in the Legal notice.",
          "Contact: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. Use of the website",
        body: [
          "You may use this website for legitimate informational and professional purposes. You must not use it for unlawful activities or in ways that affect its operation.",
        ],
      },
      {
        title: "3. Intellectual property",
        body: [
          "Unless stated otherwise, the texts, design, brand and materials on this website belong to Gleam Peak AI or are used with permission.",
        ],
      },
      {
        title: "4. Informational nature",
        body: [
          "Gleam Peak AI and its two parts, Gleam Peak Control and Gleam Peak Passport, are a prototype in development; they are not yet on sale. The information on this website is general, is not a commercial offer and does not imply that using them is enough to comply with any regulation.",
        ],
      },
      {
        title: "5. External links",
        body: [
          "The website may include links to third-party platforms. We are not responsible for their content or practices.",
        ],
      },
      {
        title: "6. Liability",
        body: [
          "To the extent permitted by law, Gleam Peak AI is not liable for indirect damages arising from the use of the website.",
        ],
      },
      {
        title: "7. Changes and governing law",
        body: [
          "We may update these terms. The version in force is the one published on this page. They are governed by Spanish law.",
        ],
      },
    ],
  },
};

export const legalNotice: Record<Lang, LegalDoc> = {
  es: {
    eyebrow: "Gleam Peak AI",
    title: "Aviso legal",
    intro: "Datos del titular de este sitio web, conforme al artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI).",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      {
        title: "1. Titular del sitio",
        body: [
          "Denominación social: Gleam Peak AI, S.L.",
          "NIF: B05895347.",
          "Domicilio social: calle Escocia 67, 08016 Barcelona (España).",
          "Datos registrales: inscrita en el Registro Mercantil de Barcelona, hoja B-667405, folio 1, inscripción 1.ª, I.R.U.S. 1000482290882.",
          "Correo electrónico: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. Condiciones y privacidad",
        body: [
          "El uso de este sitio se rige por los Términos de uso. El tratamiento de los datos personales se explica en la Política de privacidad.",
        ],
      },
    ],
  },
  en: {
    eyebrow: "Gleam Peak AI",
    title: "Legal notice",
    intro: "Details of the owner of this website, as required by article 10 of Spanish Law 34/2002 on information society services and electronic commerce (LSSI).",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. Website owner",
        body: [
          "Company name: Gleam Peak AI, S.L.",
          "Tax ID (NIF): B05895347.",
          "Registered office: calle Escocia 67, 08016 Barcelona (Spain).",
          "Registry details: registered in the Barcelona Commercial Register (Registro Mercantil de Barcelona), sheet B-667405, folio 1, entry 1, I.R.U.S. 1000482290882.",
          "Email: hello@gleampeak.ai.",
        ],
      },
      {
        title: "2. Terms and privacy",
        body: [
          "Use of this website is governed by the Terms of use. How personal data is processed is explained in the Privacy policy.",
        ],
      },
    ],
  },
};

// Cookie policy. The site sets no analytics or advertising cookies, so no consent banner is shown.
// If a tool that sets non-essential cookies (e.g. Google Analytics, embedded videos) is ever added,
// a consent banner with accept / reject / settings must be added before it loads (art. 22.2 LSSI).
export const cookies: Record<Lang, LegalDoc> = {
  es: {
    eyebrow: "Gleam Peak AI",
    title: "Política de cookies",
    intro: "Qué cookies y tecnologías parecidas usa este sitio web de Gleam Peak AI, S.L. y por qué no te mostramos un aviso para aceptarlas.",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      {
        title: "1. Qué es una cookie",
        body: [
          "Una cookie es un pequeño archivo que una web guarda en tu navegador para recordar información, por ejemplo para medir visitas o mostrar publicidad.",
        ],
      },
      {
        title: "2. Cookies que usamos",
        body: [
          "No usamos cookies de analítica, de publicidad ni de redes sociales, y no guardamos nada en tu navegador para seguirte.",
          "Para saber qué páginas se visitan usamos Vercel Web Analytics y Cloudflare Web Analytics. No instalan cookies ni identifican a las personas: solo cuentan datos agregados, como la página vista, el país o el tipo de dispositivo.",
          "Cloudflare, que protege el sitio frente a tráfico malicioso, puede instalar una cookie técnica (por ejemplo, __cf_bm) para distinguir personas de robots. Es necesaria para la seguridad del sitio, dura como máximo 30 minutos y no se usa para seguirte.",
        ],
      },
      {
        title: "3. Por qué no hay aviso de cookies",
        body: [
          "La ley (artículo 22.2 de la LSSI) solo exige pedir tu consentimiento para cookies que no son necesarias. Como este sitio solo puede usar cookies técnicas de seguridad, no te pedimos que aceptes ni rechaces nada.",
          "Si en el futuro añadimos alguna herramienta que use cookies no necesarias, te pediremos permiso antes de activarla y actualizaremos esta política.",
        ],
      },
      {
        title: "4. Cómo borrar o bloquear cookies",
        body: [
          "Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Si bloqueas la cookie técnica de Cloudflare, puede que el sitio te pida una comprobación adicional.",
        ],
      },
      {
        title: "5. Contacto",
        body: [
          "Para cualquier duda, escríbenos a hello@gleampeak.ai. Los datos del titular están en el Aviso legal y el resto del tratamiento de datos, en la Política de privacidad.",
        ],
      },
    ],
  },
  en: {
    eyebrow: "Gleam Peak AI",
    title: "Cookie policy",
    intro: "Which cookies and similar technologies this website of Gleam Peak AI, S.L. uses, and why we do not show you a banner to accept them.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "1. What a cookie is",
        body: [
          "A cookie is a small file that a website stores in your browser to remember information, for example to measure visits or show advertising.",
        ],
      },
      {
        title: "2. Cookies we use",
        body: [
          "We do not use analytics, advertising or social media cookies, and we store nothing in your browser to track you.",
          "To learn which pages are visited we use Vercel Web Analytics and Cloudflare Web Analytics. They set no cookies and do not identify individuals: they only count aggregated data such as the page viewed, country or device type.",
          "Cloudflare, which protects the site against malicious traffic, may set a technical cookie (for example, __cf_bm) to tell people from bots. It is needed for the security of the site, lasts at most 30 minutes and is not used to track you.",
        ],
      },
      {
        title: "3. Why there is no cookie banner",
        body: [
          "Spanish law (article 22.2 LSSI) only requires your consent for cookies that are not necessary. Since this site can only use technical security cookies, we do not ask you to accept or reject anything.",
          "If we ever add a tool that uses non-necessary cookies, we will ask for your permission before turning it on and update this policy.",
        ],
      },
      {
        title: "4. How to delete or block cookies",
        body: [
          "You can delete or block cookies in your browser settings. If you block Cloudflare's technical cookie, the site may ask you for an extra check.",
        ],
      },
      {
        title: "5. Contact",
        body: [
          "For any question, write to hello@gleampeak.ai. The owner's details are in the Legal notice and everything else about personal data is in the Privacy policy.",
        ],
      },
    ],
  },
};
