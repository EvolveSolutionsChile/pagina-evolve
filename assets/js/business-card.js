(() => {
  "use strict";

  const contacts = Object.freeze({
    cesar: {
      name: "César Osses Cárcamo",
      role: "Co-founder & CTO",
      email: "cesar.osses@evolvesolutions.cl",
      phone: "+56950952386",
      whatsapp: "56950952386",
      linkedin: "https://www.linkedin.com/in/cesarossesc/",
      vcard: "/assets/vcards/cesar-osses.vcf"
    },
    luis: {
      name: "Luis Meneses Freitte",
      role: "Co-founder & CEO",
      email: "luis.meneses@evolvesolutions.cl",
      phone: "+56999178457",
      whatsapp: "56999178457",
      linkedin: "https://www.linkedin.com/in/lmenesesf/",
      vcard: "/assets/vcards/luis-meneses.vcf"
    },
    jose: {
      name: "José Ramírez Ibarra",
      role: "Co-Founder & Desarrollador de Software",
      email: "jose.ramirez@evolvesolutions.cl",
      phone: "+56991247792",
      whatsapp: "56991247792",
      linkedin: "https://www.linkedin.com/in/jose-ramirez-ibarra/",
      vcard: "/assets/vcards/jose-ramirez.vcf"
    }
  });

  const cardKey = document.body.dataset.card;
  const contact = contacts[cardKey];
  const root = document.querySelector("#business-card-root");

  if (!contact || !root) return;

  root.innerHTML = `
    <article class="digital-business-card" aria-labelledby="contact-name">
      <div class="card-brand-block">
        <a class="card-brand" href="https://evolvesolutions.cl" aria-label="Visitar Evolve Solutions">
          <img src="/assets/img/logos/logo_sin_slogan.png" alt="Evolve Solutions" width="2172" height="724">
        </a>
        <p class="card-brand-slogan">Soluciones digitales para la <span>evolución</span> de tu organización.</p>
      </div>

      <header class="card-identity">
        <h1 class="card-name" id="contact-name">${contact.name}</h1>
        <p class="card-role">${contact.role}</p>
      </header>

      <div class="card-contact-details" aria-label="Datos de contacto">
        <a class="card-contact-link" href="mailto:${contact.email}">
          <i class="bi bi-envelope" aria-hidden="true"></i><span>${contact.email}</span>
        </a>
        <a class="card-contact-link" href="https://wa.me/${contact.whatsapp}" aria-label="Abrir WhatsApp con ${contact.name}">
          <i class="bi bi-whatsapp" aria-hidden="true"></i><span>${contact.phone}</span>
        </a>
      </div>

      <a class="save-contact-button" href="${contact.vcard}" download>
        <i class="bi bi-person-plus-fill" aria-hidden="true"></i><span>Guardar contacto</span>
      </a>

      <nav class="card-actions" aria-label="Acciones de contacto">
        <a class="card-action" href="https://wa.me/${contact.whatsapp}" aria-label="Contactar a ${contact.name} por WhatsApp">
          <i class="bi bi-whatsapp" aria-hidden="true"></i><span>WhatsApp</span>
        </a>
        <a class="card-action" href="mailto:${contact.email}" aria-label="Enviar correo a ${contact.name}">
          <i class="bi bi-envelope-fill" aria-hidden="true"></i><span>Correo</span>
        </a>
        <a class="card-action" href="${contact.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Ver el LinkedIn de ${contact.name}">
          <i class="bi bi-linkedin" aria-hidden="true"></i><span>LinkedIn</span>
        </a>
        <a class="card-action" href="https://evolvesolutions.cl" aria-label="Visitar el sitio web de Evolve Solutions">
          <i class="bi bi-globe2" aria-hidden="true"></i><span>Web</span>
        </a>
      </nav>

    </article>`;
})();
