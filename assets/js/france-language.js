(() => {
    'use strict';
    const entries = [
        ["NeoDat Consultores","NeoDat Consultores","NeoDat Consultores"],
        ["propietario@correo.com","proprietaire@exemple.fr","owner@example.com"],
        ["Urbanex - Mapa de negocios Urbanex","Urbanex – Carte des commerces","Urbanex – Business map"],
        ["Mapa de negocios","Carte des commerces","Business map"],
        ["Encuentre negocios y obtenga indicaciones para llegar.","Trouvez des commerces et obtenez un itinéraire.","Find local businesses and get directions."],
        ["Negocio o dirección","Commerce ou adresse","Business or address"],
        ["Mostrar mi ubicación","Afficher ma position","Show my location"],
        ["negocios en el mapa","commerces sur la carte","businesses on the map"],
        ["No se pudieron cargar los negocios.","Impossible de charger les commerces.","Could not load the businesses."],
        ["Revise la conexión e intente nuevamente.","Vérifiez votre connexion et réessayez.","Check your connection and try again."],
        ["Zoom in","Zoom avant","Zoom in"],
        ["Zoom out","Zoom arrière","Zoom out"],
        ["¿Dónde desea buscar?","Où souhaitez-vous chercher ?","Where would you like to search?"],
        ["Ciudad / cantón","Commune","Municipality"],
        ["Buscar aquí","Rechercher ici","Search here"],
        ["Seleccionar departamento","Sélectionner un département","Select a department"],
        ["Seleccionar comuna","Sélectionner une commune","Select a municipality"],
        ["Cerca","À proximité","Nearby"],
        ["No hay negocios destacados en esta ubicación.","Aucun établissement à la une dans cette zone.","No featured businesses in this area."],
        ["Entrar","Entrer","Enter"],
        ["Publicidad","Publicité","Advertising"],
        ["Tienda en Urbanex","Boutique sur Urbanex","Shop on Urbanex"],
        ["Gestión Urbanex","Gestion Urbanex","Urbanex management"],
        ["Resumen ejecutivo","Synthèse","Executive summary"],
        ["Ver detalle →","Voir les détails →","View details →"],
        ["Indicadores comerciales, rendimiento de negocios y alertas operativas en un solo lugar.","Indicateurs commerciaux, performances des établissements et alertes opérationnelles au même endroit.","Commercial metrics, business performance and operational alerts in one place."],
        ["Descubra negocios, productos y servicios cerca de usted","Découvrez les commerces, produits et services près de chez vous","Discover businesses, products and services near you"],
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
    const generatedPatterns = [];
    const assetBase = new URL('.', document.currentScript.src);
    const placeholder = /\s*ZZXVAR(\d+)QXZ\s*/g;
    const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const cssOriginals = new WeakMap();

    function registerTranslations(rows) {
        for (const [es, fr, en] of rows) {
            const key = normalize(es);
            if (translations.has(key)) continue;
            const fragments = es.split(placeholder);
            if (fragments.length === 1) {
                translations.set(key, [es, fr, en]);
                continue;
            }
            const markers = [];
            const pattern = fragments.map((fragment, index) => {
                if (index % 2 === 0) return escapePattern(fragment);
                markers.push(Number(fragment));
                return '\\s*(.+?)\\s*';
            }).join('');
            if (!fragments.some((fragment, index) => index % 2 === 0 && /[a-záéíóúñ]{3}/i.test(fragment))) continue;
            generatedPatterns.push([new RegExp('^' + pattern + '$', 'iu'), markers, [es, fr, en]]);
        }
    }

    function translateStyles(rules) {
        for (const rule of rules) {
            if (rule.cssRules) translateStyles(rule.cssRules);
            const style = rule.style;
            const value = style?.getPropertyValue('content');
            if (!value || !/^["'].*["']$/.test(value)) continue;
            const original = cssOriginals.get(style) || value;
            const text = original.slice(1, -1);
            const translated = translate(text);
            cssOriginals.set(style, original);
            if (translated !== value.slice(1, -1)) style.setProperty('content', JSON.stringify(translated), style.getPropertyPriority('content'));
        }
    }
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
        if (language === 'es' && normalize(value) === 'zoom in') return 'Acercar';
        if (language === 'es' && normalize(value) === 'zoom out') return 'Alejar';
        if (normalize(value) === 'ciudad / cantón' && language === 'es') return value.replace(value.trim(), 'Comuna');
        const row = translations.get(normalize(value));
        if (row) return value.replace(value.trim(), () => row[languages[language]]);
        if (language === 'es') return value;
        const index = languages[language];
        const title = value.match(/^(Urbanex - )(.+)$/);
        if (title) return title[1] + translate(title[2]);
        const patterns = [
            [/^No hay negocios con ubicación registrada para (.+)\.$/, 'Aucun établissement avec une adresse renseignée pour $1.', 'No businesses with a listed address for $1.'],
            [/^No fue posible obtener su ubicación precisa\. Se muestran negocios con ubicación registrada para (.+)\.$/, 'Position précise indisponible. Les établissements renseignés pour $1 sont affichés.', 'Precise location unavailable. Showing listed businesses for $1.'],
            [/^(\d+) comercios disponibles(.*)$/, '$1 établissements disponibles$2', '$1 businesses available$2'],
            [/^(\d+) locales?$/, '$1 établissements', '$1 businesses'],
            [/^(\d+) ofertas?$/, '$1 offres', '$1 offers'],
            [/^(\d+) resultados?$/, '$1 résultats', '$1 results'],
            [/^(.*Urbanex\. )Desarrollado por(\s*)$/, '$1Développé par$2', '$1Developed by$2']
        ];
        for (const [pattern, fr, en] of patterns) {
            if (pattern.test(value)) return value.replace(pattern, index === 1 ? fr : en);
        }
        const plain = value.trim().replace(/\s+/g, ' ');
        for (const [pattern, markers, translations] of generatedPatterns) {
            const match = pattern.exec(plain);
            if (!match) continue;
            const translated = translations[index].replace(/ZZXVAR(\d+)QXZ/g, (_, position) => {
                return match[markers.indexOf(Number(position)) + 1] || '';
            });
            return value.replace(value.trim(), () => translated);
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
                translateValue(node, 'text', node.nodeValue, value => {
                    const option = node.parentElement;
                    if (option?.tagName === 'OPTION' && !option.hasAttribute('value')) option.value = option.text;
                    node.nodeValue = value;
                });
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
    const locationTools = document.querySelector('.header-top .user-tools');
    const backLink = document.querySelector('.header-top > .back-link');
    const footerText = document.querySelector('footer p');
    if (locationTools) {
        picker.classList.add('urbanex-language-inline');
        if (footerText) {
            const compactHeader = matchMedia('(max-width: 640px)');
            const placePicker = () => {
                picker.classList.toggle('urbanex-language-footer', compactHeader.matches);
                (compactHeader.matches ? footerText : locationTools).append(picker);
            };
            placePicker();
            compactHeader.addEventListener('change', placePicker);
        } else {
            locationTools.append(picker);
        }
    } else if (backLink) {
        picker.classList.add('urbanex-language-inline');
        const actions = document.createElement('div');
        actions.className = 'urbanex-page-actions';
        backLink.before(actions);
        actions.append(picker, backLink);
    } else if (footerText) {
        picker.classList.add('urbanex-language-inline', 'urbanex-language-footer');
        footerText.append(' ', picker);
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
        for (const sheet of document.styleSheets) {
            try { translateStyles(sheet.cssRules); } catch {}
        }
    }
    select.addEventListener('change', () => {
        language = select.value;
        try { localStorage.setItem(storageKey, language); } catch {}
        apply();
        window.dispatchEvent(new CustomEvent('urbanex:language-change', {detail:{language}}));
    });
    const css = document.createElement('style');
    css.textContent = `
        #urbanex-france-language {
            --language-ink: #17364a;
            --language-accent: #8a641c;
            --language-surface: rgba(255, 253, 247, .96);
            --language-border: rgba(146, 111, 43, .24);
            position: fixed;
            inset-inline-end: 12px;
            bottom: calc(12px + env(safe-area-inset-bottom));
            z-index: 1000;
            display: inline-flex;
            align-items: center;
            flex: 0 0 auto;
            min-height: 44px;
            color: var(--language-ink);
            background: var(--language-surface);
            border: 1px solid var(--language-border);
            border-radius: 9px;
        }
        #urbanex-france-language.urbanex-language-inline {
            position: relative;
            inset: auto;
            z-index: auto;
            background: transparent;
            border-color: transparent;
        }
        .urbanex-language-footer#urbanex-france-language {
            --language-ink: currentColor;
            --language-accent: #e5c158;
            --language-surface: #17364a;
            --language-border: rgba(229, 193, 88, .42);
            border-inline-start-color: var(--language-border);
            min-height: 24px;
            margin-inline-start: 6px;
            vertical-align: middle;
            border-radius: 0;
        }
        #urbanex-france-language span {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
        }
        #urbanex-france-language::after {
            content: '';
            position: absolute;
            inset-inline-end: 11px;
            top: calc(50% - 4px);
            width: 5px;
            height: 5px;
            border-inline-end: 1.5px solid var(--language-accent);
            border-block-end: 1.5px solid var(--language-accent);
            transform: rotate(45deg);
            pointer-events: none;
        }
        #urbanex-france-language select {
            appearance: none;
            min-height: 44px;
            max-width: 100%;
            padding: 0 25px 0 9px;
            color: inherit;
            border: 0;
            border-radius: 7px;
            background: transparent;
            font-family: inherit;
            font-size: 13px;
            font-weight: 600;
            line-height: 1.2;
            cursor: pointer;
        }
        #urbanex-france-language select:focus-visible {
            outline: 2px solid var(--language-accent);
            outline-offset: -3px;
        }
        #urbanex-france-language option {
            background: var(--language-surface);
            color: var(--language-ink);
        }
        #urbanex-france-language.urbanex-language-footer select {
            min-height: 24px;
            font-size: inherit;
        }
        #urbanex-france-language.urbanex-language-footer option { color: white; }
        .user-tools:has(> #urbanex-france-language) { gap: 4px; }
        .urbanex-page-actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex-wrap: wrap;
            gap: 4px 8px;
            min-width: 0;
        }
        .urbanex-page-actions #urbanex-france-language {
            color: var(--language-link-color, #173a54);
            border: 1px solid var(--language-link-border, rgba(188, 143, 34, .42));
            border-radius: var(--language-link-radius, 999px);
            background: var(--language-link-background, rgba(255, 255, 255, .84));
            min-height: 0;
            box-shadow: var(--language-link-shadow, none);
        }
        .urbanex-page-actions #urbanex-france-language select {
            min-height: 0;
            padding-block: var(--language-link-padding, 7px);
            padding-inline-start: 12px;
            padding-inline-end: 25px;
            font-size: var(--language-link-size, 13px);
            font-weight: var(--language-link-weight, 700);
            line-height: var(--language-link-line, 1.2);
        }
        @media (max-width: 390px) {
            #urbanex-france-language select {
                padding-inline-start: 5px;
                padding-inline-end: 20px;
                font-size: 11px;
            }
            #urbanex-france-language::after { inset-inline-end: 7px; }
        }
    `;
    document.head.append(css);
    if (backLink && picker.parentElement.classList.contains('urbanex-page-actions')) {
        const matchLink = () => {
            const link = getComputedStyle(backLink);
            const properties = {
                color: link.color,
                border: link.borderColor,
                radius: link.borderRadius,
                background: link.backgroundColor,
                shadow: link.boxShadow,
                padding: link.paddingBlockStart,
                size: link.fontSize,
                weight: link.fontWeight,
                line: link.lineHeight
            };
            for (const [name, value] of Object.entries(properties)) picker.style.setProperty('--language-link-' + name, value);
        };
        matchLink();
        new ResizeObserver(matchLink).observe(backLink);
    }
    window.urbanexLocale = {get language(){return language;}, translate};
    apply();
    fetch(new URL('france-extra-translations.json?v=locale-6', assetBase))
        .then(response => {
            if (!response.ok) throw new Error('Translation catalogue unavailable');
            return response.json();
        })
        .then(rows => { registerTranslations(rows); apply(); })
        .catch(() => {});
    new MutationObserver(records => {
        for (const record of records) {
            if (record.type === 'childList') {
                for (const node of record.addedNodes) update(node);
            } else {
                update(record.target);
            }
        }
    }).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:attributes});
})();
