(() => {
    'use strict';
    const entries = [
        ["Volver al Boulevard","Retour au Boulevard","Back to the Boulevard"],
        ["Filtro global","Vue du catalogue","Catalogue view"],
        ["Locales cercanos","Établissements à proximité","Nearby businesses"],
        ["Locales cercanos según su ubicación actual. Si el navegador no comparte la ubicación, se utiliza la zona seleccionada en el Boulevard como referencia.","Découvrez les établissements près de votre position. Si votre navigateur ne partage pas votre position, la zone choisie dans le Boulevard sert de référence.","Find businesses near your current location. If your browser cannot share it, the area selected in the Boulevard will be used."],
        ["Buscar resultado...","Rechercher un résultat…","Search results…"],
        ["Todas las categorías","Toutes les catégories","All categories"],
        ["Cargando negocios y comprobando su ubicación...","Chargement des établissements et recherche de votre position…","Loading businesses and checking your location…"],
        ["Usar mi ubicación","Utiliser ma position","Use my location"],
        ["No fue posible cargar los negocios. Puede intentar nuevamente.","Impossible de charger les établissements. Vous pouvez réessayer.","Could not load the businesses. You can try again."],
        ["No se pudo cargar la información. Intente nuevamente.","Impossible de charger les informations. Réessayez.","Could not load the information. Please try again."],
        ["Desde su ubicación","Depuis votre position","From your location"],
        ["Ubicación registrada","Adresse renseignée","Location on file"],
        ["No hay locales registrados dentro de 25 km de su ubicación.","Aucun établissement référencé dans un rayon de 25 km autour de vous.","No listed businesses within 25 km of your location."],
        ["Comprobando su ubicación para ordenar los negocios más cercanos...","Recherche de votre position pour classer les établissements par proximité…","Checking your location to sort businesses by distance…"],
        ["Ubicación actualizada. Se muestran negocios dentro de un radio de 25 km.","Position mise à jour. Les établissements situés dans un rayon de 25 km sont affichés.","Location updated. Showing businesses within 25 km."],
        ["Locales que ofrecen entrega, envío o servicio a domicilio dentro de Urbanex.","Établissements Urbanex proposant la livraison, l’expédition ou un service à domicile.","Urbanex businesses offering delivery, shipping or at-home services."],
        ["No hay locales con servicio a domicilio disponibles en este momento.","Aucun établissement proposant la livraison à domicile pour le moment.","No businesses offering delivery are available right now."],
        ["Buscar local abierto...","Rechercher un établissement ouvert…","Search open businesses…"],
        ["No hay locales abiertos registrados en este momento.","Aucun établissement référencé n’est actuellement ouvert.","No listed businesses are open right now."],
        ["Productos en oferta publicados por negocios aprobados en Urbanex.","Offres publiées par des établissements approuvés sur Urbanex.","Offers posted by approved Urbanex businesses."],
        ["No hay productos en oferta disponibles en este momento.","Aucune offre disponible pour le moment.","No offers are available right now."],
        ["Ubicación seleccionada:","Zone sélectionnée :","Selected area:"],
        ["Buscar parqueadero, ciudad o dirección...","Rechercher un parking, une commune ou une adresse…","Search a car park, town or address…"],
        ["Más disponibilidad","Disponibilité la plus élevée","Most available spaces"],
        ["Menor tarifa","Tarif le plus bas","Lowest rate"],
        ["Nombre","Nom","Name"],
        ["No hay parqueaderos publicados para la ubicación o búsqueda seleccionada.","Aucun parking référencé pour la zone ou la recherche choisie.","No car parks are listed for the selected area or search."],
        ["No se pudo cargar la disponibilidad de parqueaderos. Intente nuevamente.","Impossible de charger les places de parking disponibles. Réessayez.","Could not load parking availability. Please try again."],
        ["Filtrar resultados...","Filtrer les résultats…","Filter results…"],
        ["Cargando...","Chargement…","Loading…"],
        ["Cargando negocios...","Chargement des établissements…","Loading businesses…"],
        ["Mejor calificados","Les mieux notés","Top rated"],
        ["Nombre A-Z","Nom de A à Z","Name A–Z"],
        ["Más cercanos","Les plus proches","Closest first"],
        ["Sin resultados","Aucun résultat","No results"],
        ["No hay negocios disponibles para este filtro en este momento.","Aucun établissement ne correspond à ce filtre pour le moment.","No businesses match this filter right now."],
        ["Activa tu ubicación para ver negocios cercanos","Activez votre géolocalisation pour voir les établissements proches","Enable location to see nearby businesses"],
        ["Locales abiertos","Établissements ouverts","Open businesses"],
        ["Locales con entrega","Établissements proposant la livraison","Businesses with delivery"],
        ["Locales disponibles","Établissements disponibles","Available businesses"],
        ["Buscar comercios","Rechercher des commerces","Find businesses"],
        ["Buscar por nombre...","Rechercher par nom…","Search by name…"],
        ["Buscar negocios...","Rechercher des établissements…","Search businesses…"],
        ["Ver negocio","Voir l’établissement","View business"],
        ["Sin descripción.","Aucune description.","No description."],
        ["Negocio","Établissement","Business"],
        ["Negocios","Établissements","Businesses"],
        ["Negocio no encontrado","Établissement introuvable","Business not found"],
        ["No se pudo cargar el catálogo.","Impossible de charger le catalogue.","Could not load the catalogue."],
        ["No fue posible obtener su ubicación.","Impossible d’obtenir votre position.","Could not get your location."],
        ["Información del negocio","Informations sur l’établissement","Business information"],
        ["Datos del propietario","Informations sur le propriétaire","Owner information"],
        ["Campo obligatorio","Champ obligatoire","Required field"],
        ["Seleccione…","Sélectionner…","Select…"],
        ["Volver al inicio","Retour à l’accueil","Back to home"],
        ["Inicio","Accueil","Home"],
        ["Confirmar","Confirmer","Confirm"],
        ["Continuar","Continuer","Continue"],
        ["Anterior","Précédent","Previous"],
        ["Información","Informations","Information"],
        ["Sin conexión","Hors connexion","Offline"],
        ["Error al cargar","Erreur de chargement","Loading error"],
        ["Reintentar","Réessayer","Retry"],
        ["Oferta Urbanex","Offre Urbanex","Urbanex offer"],
        ["Cargando ofertas...","Chargement des offres…","Loading offers…"],
        ["Cargando disponibilidad...","Chargement des disponibilités…","Loading availability…"],
        ["Precio","Prix","Price"],
        ["Disponibles","Disponibles","Available"],
        ["Ver en el mapa","Voir sur la carte","View on map"],
        ["Ver detalle","Voir les détails","View details"],
        ["Geolocalizarme","Me géolocaliser","Find my location"],
        ["Contacto","Contact","Contact"],
        ["Ver más","Voir plus","See more"],
        ["Horario no registrado","Horaires non renseignés","Opening hours not listed"],
        ["WhatsApp del negocio","WhatsApp de l’établissement","Business WhatsApp"],
        ["Todos los comercios en un solo lugar","Tous les commerces au même endroit","All local businesses in one place"],
        ["Desarrollado por","Développé par","Developed by"],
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
    const attributes = ['placeholder','aria-label','title','alt','data-label'];
    const translate = value => {
        const row = translations.get(normalize(value));
        if (row) return value.replace(value.trim(), row[languages[language]]);
        if (language === 'es') return value;
        const index = languages[language];
        const title = value.match(/^(Urbanex - )(.+)$/);
        if (title) return title[1] + translate(title[2]);
        const patterns = [
            [/^No hay negocios con ubicación registrada para (.+)\.$/, 'Aucun établissement avec une adresse renseignée pour $1.', 'No businesses with a listed address for $1.'],
            [/^No fue posible obtener su ubicación precisa\. Se muestran negocios con ubicación registrada para (.+)\.$/, 'Position précise indisponible. Les établissements renseignés pour $1 sont affichés.', 'Precise location unavailable. Showing listed businesses for $1.'],
            [/^(\d+) comercios disponibles(.*)$/, '$1 établissements disponibles$2', '$1 businesses available$2'],
            [/^(\d+) locales?$/, '$1 établissements', '$1 businesses'],
            [/^(\d+) resultados?$/, '$1 résultats', '$1 results'],
            [/^(.*Urbanex\. )Desarrollado por(\s*)$/, '$1Développé par$2', '$1Developed by$2']
        ];
        for (const [pattern, fr, en] of patterns) {
            if (pattern.test(value)) return value.replace(pattern, index === 1 ? fr : en);
        }
        return value;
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
    const mount = document.querySelector('[data-language-mount], .header-top > .back-link');
    if (mount) {
        picker.classList.add('urbanex-language-inline');
        if (mount.matches('.back-link')) {
            const actions = document.createElement('div');
            actions.className = 'urbanex-page-actions';
            mount.before(actions);
            actions.append(picker, mount);
        } else {
            mount.prepend(picker);
        }
    } else {
        document.body.prepend(picker);
    }
    function apply() {
        document.documentElement.lang = language;
        label.textContent = labels[language];
        select.setAttribute('aria-label', labels[language]);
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
    css.textContent += '#urbanex-france-language.urbanex-language-inline{position:static;flex:0 0 auto;min-height:44px;margin:0;padding:0;border:0;background:transparent}#urbanex-france-language.urbanex-language-inline span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#urbanex-france-language.urbanex-language-inline select{width:auto;max-width:106px;min-height:44px;padding:0 8px;border:1px solid rgba(229,193,88,.82);border-radius:999px;background:rgba(7,15,25,.9);color:#f4dc92;font:600 12px system-ui,sans-serif}@media(max-width:390px){#urbanex-france-language.urbanex-language-inline select{max-width:86px;padding-inline:5px;font-size:11px}}';
    css.textContent += '.urbanex-page-actions{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:6px;min-width:0}';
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
