(() => {
    'use strict';
    const entries = [
        ["Su marketplace de negocios,","Votre guide des commerces,","Your guide to local businesses,"],
        ["servicios, gastronomía,","services, restaurants,","services, dining,"],
        ["turismo y experiencias.","tourisme et expériences.","tourism and experiences."],
        ["Tu marketplace de negocios, servicios, gastronomía, turismo y","Votre guide des commerces, services, restaurants, tourisme et","Your guide to local businesses, services, dining, tourism and"],
        ["experiencias.","expériences.","experiences."],
  [
    "Toda Francia",
    "Toute la France",
    "All of France"
  ],
  [
    "Francia",
    "France",
    "France"
  ],
  [
    "París",
    "Paris",
    "Paris"
  ],
  [
    "Todos los comercios de Francia en un solo lugar",
    "Tous les commerces de France au même endroit",
    "All French businesses in one place"
  ],
  [
    "Todos los comercios en un solo lugar.",
    "Tous les commerces au même endroit.",
    "All local businesses in one place."
  ],
  [
    "Entrar al Boulevard",
    "Explorer le Boulevard",
    "Explore the Boulevard"
  ],
  [
    "Registre su negocio",
    "Inscrire votre établissement",
    "Register your business"
  ],
  [
    "Registra tu negocio",
    "Inscrivez votre établissement",
    "Register your business"
  ],
  [
    "Registro de negocio",
    "Inscription d’un établissement",
    "Business registration"
  ],
  [
    "¿Qué producto o servicio busca?",
    "Quel produit ou service recherchez-vous ?",
    "What product or service are you looking for?"
  ],
  [
    "¿Qué restaurante, cafetería o plato busca?",
    "Quel restaurant, café ou plat recherchez-vous ?",
    "What restaurant, café or dish are you looking for?"
  ],
  [
    "Todos los negocios",
    "Tous les établissements",
    "All businesses"
  ],
  [
    "Categorías",
    "Catégories",
    "Categories"
  ],
  [
    "Bienvenido",
    "Bienvenue",
    "Welcome"
  ],
  [
    "Destacados",
    "À la une",
    "Featured"
  ],
  [
    "Directorio completo",
    "Annuaire complet",
    "Full directory"
  ],
  [
    "Explorar directorio completo",
    "Explorer l’annuaire",
    "Explore the directory"
  ],
  [
    "Directorio de Negocios",
    "Annuaire des établissements",
    "Business directory"
  ],
  [
    "Cerca de usted",
    "À proximité",
    "Nearby"
  ],
  [
    "Cerca de mí",
    "Autour de moi",
    "Near me"
  ],
  [
    "Abiertos ahora",
    "Ouverts maintenant",
    "Open now"
  ],
  [
    "A domicilio",
    "Livraison",
    "Delivery"
  ],
  [
    "Ofertas",
    "Offres",
    "Offers"
  ],
  [
    "Mapa",
    "Carte",
    "Map"
  ],
  [
    "Parqueaderos",
    "Parkings",
    "Parking"
  ],
  [
    "Ver disponibles",
    "Voir les disponibilités",
    "See availability"
  ],
  [
    "Departamento",
    "Département",
    "Department"
  ],
  [
    "Seleccione un departamento",
    "Sélectionnez un département",
    "Select a department"
  ],
  [
    "Seleccione primero un departamento",
    "Sélectionnez d’abord un département",
    "Select a department first"
  ],
  [
    "Comuna",
    "Commune",
    "Municipality"
  ],
  [
    "Seleccione una comuna",
    "Sélectionnez une commune",
    "Select a municipality"
  ],
  [
    "Ubicación",
    "Localisation",
    "Location"
  ],
  [
    "Dirección",
    "Adresse",
    "Address"
  ],
  [
    "Buscar dirección",
    "Rechercher une adresse",
    "Search for an address"
  ],
  [
    "Buscar",
    "Rechercher",
    "Search"
  ],
  [
    "Aplicar",
    "Appliquer",
    "Apply"
  ],
  [
    "Cancelar",
    "Annuler",
    "Cancel"
  ],
  [
    "Cerrar",
    "Fermer",
    "Close"
  ],
  [
    "Ver ficha",
    "Voir la fiche",
    "View listing"
  ],
  [
    "Abierto",
    "Ouvert",
    "Open"
  ],
  [
    "Cerrado",
    "Fermé",
    "Closed"
  ],
  [
    "Horario",
    "Horaires",
    "Opening hours"
  ],
  [
    "Horarios",
    "Horaires",
    "Opening hours"
  ],
  [
    "Productos",
    "Produits",
    "Products"
  ],
  [
    "Servicios",
    "Services",
    "Services"
  ],
  [
    "Reseñas",
    "Avis",
    "Reviews"
  ],
  [
    "Promociones",
    "Promotions",
    "Promotions"
  ],
  [
    "Teléfono",
    "Téléphone",
    "Phone"
  ],
  [
    "Llamar",
    "Appeler",
    "Call"
  ],
  [
    "Cómo llegar",
    "Itinéraire",
    "Directions"
  ],
  [
    "Sitio web",
    "Site web",
    "Website"
  ],
  [
    "Nombre del negocio",
    "Nom de l’établissement",
    "Business name"
  ],
  [
    "Descripción",
    "Description",
    "Description"
  ],
  [
    "Categoría",
    "Catégorie",
    "Category"
  ],
  [
    "Subcategoría",
    "Sous-catégorie",
    "Subcategory"
  ],
  [
    "Correo electrónico",
    "Adresse e-mail",
    "Email address"
  ],
  [
    "Contraseña",
    "Mot de passe",
    "Password"
  ],
  [
    "Ingresar al Panel",
    "Accéder au tableau de bord",
    "Sign in to dashboard"
  ],
  [
    "Acceso exclusivo para administradores",
    "Accès réservé aux administrateurs",
    "Administrators only"
  ],
  [
    "Mis negocios",
    "Mes établissements",
    "My businesses"
  ],
  [
    "Editar",
    "Modifier",
    "Edit"
  ],
  [
    "Guardar",
    "Enregistrer",
    "Save"
  ],
  [
    "Eliminar",
    "Supprimer",
    "Delete"
  ],
  [
    "Siguiente",
    "Suivant",
    "Next"
  ],
  [
    "Atrás",
    "Retour",
    "Back"
  ],
  [
    "Enviar registro",
    "Envoyer l’inscription",
    "Submit registration"
  ],
  [
    "Gastronomía",
    "Gastronomie",
    "Food and drink"
  ],
  [
    "Turismo",
    "Tourisme",
    "Tourism"
  ],
  [
    "Comercio",
    "Commerce",
    "Retail"
  ],
  [
    "Salud",
    "Santé",
    "Health"
  ],
  [
    "Movilidad",
    "Mobilité",
    "Mobility"
  ],
  [
    "Publicidad destacada",
    "Publicité à la une",
    "Featured advertising"
  ],
  [
    "Recomendados del mes",
    "Sélection du mois",
    "Recommended this month"
  ],
  [
    "Mostrando negocios en",
    "Établissements affichés pour",
    "Showing businesses in"
  ],
  [
    "Seleccione una categoría",
    "Sélectionnez une catégorie",
    "Select a category"
  ],
  [
    "Seleccione una subcategoría",
    "Sélectionnez une sous-catégorie",
    "Select a subcategory"
  ],
  [
    "Comida y Bebida",
    "Restauration et boissons",
    "Food and drink"
  ],
  [
    "Cafeterías",
    "Cafés",
    "Coffee shops"
  ],
  [
    "Instalar Urbanex",
    "Installer Urbanex",
    "Install Urbanex"
  ],
  [
    "Sin conexión",
    "Hors connexion",
    "Offline"
  ],
  [
    "Panel del Negocio",
    "Espace professionnel",
    "Business dashboard"
  ]
];
    const normalize = value => value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');
    const translations = new Map(entries.map(row => [normalize(row[0]), row]));
    const languages = {es:0, fr:1, en:2};
    const labels = {es:'Idioma', fr:'Langue', en:'Language'};
    const storageKey = 'urbanex-france-language';
    let language = 'fr';
    try {
        const chosen = localStorage.getItem(storageKey);
        if (Object.hasOwn(languages, chosen)) language = chosen;
    } catch {}
    const originals = new WeakMap();
    const attributes = ['placeholder','aria-label','title','alt'];
    const translate = value => {
        const row = translations.get(normalize(value));
        return row ? value.replace(value.trim(), row[languages[language]]) : value;
    };
    function translateValue(node, property, current, write) {
        const values = originals.get(node) || {};
        const previous = values[property];
        const original = previous?.shown === current ? previous.original : current;
        const shown = translate(original);
        if (shown !== current) write(shown);
        if (shown !== original || previous) {
            values[property] = {original, shown};
            originals.set(node, values);
        }
    }
    function update(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            if (!node.parentElement?.closest('script, style, textarea, [contenteditable], #urbanex-france-language')) {
                translateValue(node, 'text', node.nodeValue, value => { node.nodeValue = value; });
            }
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE || node.closest('#urbanex-france-language')) return;
        for (const field of attributes) {
            const current = node.getAttribute(field);
            if (current) translateValue(node, field, current, value => node.setAttribute(field, value));
        }
        for (const child of node.childNodes) update(child);
    }
    const picker = document.createElement('label');
    picker.id = 'urbanex-france-language';
    const label = document.createElement('span');
    const select = document.createElement('select');
    for (const [code, name] of [['es','Español'],['fr','Français'],['en','English']]) {
        select.add(new Option(name, code));
    }
    picker.append(label, select);
    document.body.prepend(picker);
    function apply() {
        document.documentElement.lang = language;
        label.textContent = labels[language];
        select.value = language;
        const title = document.querySelector('title');
        if (title) update(title);
        update(document.body);
    }
    select.addEventListener('change', () => {
        language = select.value;
        try { localStorage.setItem(storageKey, language); } catch {}
        apply();
        window.dispatchEvent(new CustomEvent('urbanex:language-change', {detail:{language}}));
    });
    const css = document.createElement('style');
    css.textContent = '#urbanex-france-language{position:fixed;z-index:2147483000;inset-inline-end:.7rem;bottom:calc(.7rem + env(safe-area-inset-bottom));display:flex;align-items:center;gap:.45rem;background:#111;color:#ffe0a1;padding:.35rem .55rem;border:1px solid #8b6c36;border-radius:.45rem;font:500 .8rem system-ui}#urbanex-france-language select{background:#171717;color:#fff;border:0;font:inherit;min-height:2rem}';
    document.head.append(css);
    window.urbanexLocale = {get language(){return language;}, translate};
    apply();
    new MutationObserver(records => {
        for (const record of records) {
            if (record.type === 'childList') {
                for (const node of record.addedNodes) update(node);
            } else {
                update(record.target);
            }
        }
    }).observe(document.body, {childList:true, subtree:true, characterData:true});
})();
