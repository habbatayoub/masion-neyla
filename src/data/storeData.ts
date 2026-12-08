import { CategoryId, Language, SizeOption, StoreProduct } from '../types/store';

export const BRAND_LOGO_SRC =
  '/assets/aistudio/938498527_17968798518208454_6344831383789430710_n_124a9a81.jpg';

export const HERO_LOOKS = [
  {
    id: 'hero-chocolate',
    src: '/assets/cutouts/coat_chocolate_front.png',
    isGenerated: false,
    swatchHex: '#3B2319',
    label: {
      fr: 'Marron Chocolat',
      en: 'Chocolate Brown',
    },
    caption: {
      fr: 'The Perfect Winter Piece · Chocolat',
      en: 'The Perfect Winter Piece · Chocolate',
    },
    alt: {
      fr: 'Manteau d’hiver à écharpe intégrée Marron Chocolat Maison Nélya',
      en: 'Maison Nélya Chocolate Brown scarf-collar winter coat',
    },
    productId: 'winter-piece-chocolate',
  },
  {
    id: 'hero-taupe',
    src: '/assets/cutouts/coat_taupe_front.png',
    isGenerated: false,
    swatchHex: '#B6A596',
    label: {
      fr: 'Taupe Doux',
      en: 'Warm Taupe',
    },
    caption: {
      fr: 'The Perfect Winter Piece · Taupe Doux',
      en: 'The Perfect Winter Piece · Warm Taupe',
    },
    alt: {
      fr: 'Manteau d’hiver à écharpe intégrée Taupe Doux Maison Nélya',
      en: 'Maison Nélya Warm Taupe scarf-collar winter coat',
    },
    productId: 'winter-piece-taupe',
  },
  {
    id: 'hero-chocolate-back',
    src: '/assets/cutouts/coat_chocolate_back.png',
    isGenerated: false,
    swatchHex: '#3B2319',
    label: {
      fr: 'Chocolat · Drapé Dos',
      en: 'Chocolate · Back Drape',
    },
    caption: {
      fr: 'The Perfect Winter Piece · Vue Dos',
      en: 'The Perfect Winter Piece · Back View',
    },
    alt: {
      fr: 'Manteau d’hiver à écharpe intégrée Marron Chocolat vue de dos Maison Nélya',
      en: 'Maison Nélya Chocolate Brown scarf-collar winter coat back view',
    },
    productId: 'winter-piece-chocolate',
  },
];

export const SHIPPING_FEE_MAD = 0;

export const SIZES: SizeOption[] = ['S', 'M', 'L', 'XL'];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'winter-piece-chocolate',
    slug: 'the-perfect-winter-piece-chocolate',
    category: 'outerwear',
    categoryLabel: {
      fr: 'Manteaux',
      en: 'Outerwear',
    },
    name: {
      fr: 'The Perfect Winter Piece — Chocolat',
      en: 'The Perfect Winter Piece — Chocolate',
    },
    colorName: {
      fr: 'Marron Chocolat',
      en: 'Chocolate Brown',
    },
    swatchHex: '#3B2319',
    priceMad: 690,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Manteau d’hiver ample à écharpe intégrée, boutons mats ton sur ton et poches passepoilées. Coupe pensée pour une superposition modeste et fluide.',
      en: 'Loose-cut winter coat with an integrated draped scarf collar, matte tonal buttons, and clean welt pockets. Tailored for effortless modest layering.',
    },
    fitNote: {
      fr: 'Coupe oversize couvrante, emmanchures descendues et longueur mi-cuisse adaptée au hijab.',
      en: 'Relaxed, covering silhouette with dropped shoulders and generous drape ideal with hijab.',
    },
    fabricNote: {
      fr: 'Lainage brossé doux au toucher chaud, doublure fluide et écharpe cousue au col.',
      en: 'Soft brushed wool-blend outer with smooth lining and attached matching scarf collar.',
    },
    images: [
      {
        src: '/assets/cutouts/coat_chocolate_front.png',
        isGenerated: false,
        label: { fr: 'Studio · Face', en: 'Studio · Front' },
        alt: {
          fr: 'The Perfect Winter Piece Marron Chocolat vue de face',
          en: 'The Perfect Winter Piece Chocolate Brown front view',
        },
      },
      {
        src: '/assets/cutouts/coat_chocolate_back.png',
        isGenerated: false,
        label: { fr: 'Studio · Dos', en: 'Studio · Back' },
        alt: {
          fr: 'The Perfect Winter Piece Marron Chocolat vue de dos',
          en: 'The Perfect Winter Piece Chocolate Brown back view',
        },
      },
    ],
  },
  {
    id: 'winter-piece-taupe',
    slug: 'the-perfect-winter-piece-taupe',
    category: 'outerwear',
    categoryLabel: {
      fr: 'Manteaux',
      en: 'Outerwear',
    },
    name: {
      fr: 'The Perfect Winter Piece — Taupe',
      en: 'The Perfect Winter Piece — Warm Taupe',
    },
    shortTag: {
      fr: 'Nouveauté',
      en: 'New Arrival',
    },
    colorName: {
      fr: 'Taupe Doux',
      en: 'Warm Taupe',
    },
    swatchHex: '#B6A596',
    priceMad: 690,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Notre manteau signature à écharpe drapée décliné en beige taupe chiné lumineux, facile à associer aux tenues claires ou sombres.',
      en: 'Our signature scarf-collar winter coat in soft heather oatmeal taupe, crafted to pair effortlessly with neutrals and dark tones.',
    },
    fitNote: {
      fr: 'Coupe droite ample sans cintrage, idéale sur une robe longue, une abaya ou un pantalon large.',
      en: 'Unrestrictive wide silhouette engineered to drape cleanly over knit dresses, abayas, or wide trousers.',
    },
    fabricNote: {
      fr: 'Tissu effet laine chinée haute tenue et boutons contrastants foncés.',
      en: 'Structured melange wool-blend fabric with matte dark horn-style buttons.',
    },
    images: [
      {
        src: '/assets/cutouts/coat_taupe_front.png',
        isGenerated: false,
        label: { fr: 'Studio · Face', en: 'Studio · Front' },
        alt: {
          fr: 'The Perfect Winter Piece Taupe Doux vue de face',
          en: 'The Perfect Winter Piece Warm Taupe front view',
        },
      },
    ],
  },
  {
    id: 'charcoal-belted-trench',
    slug: 'le-trench-lainage-charbon',
    category: 'outerwear',
    categoryLabel: {
      fr: 'Manteaux',
      en: 'Outerwear',
    },
    name: {
      fr: 'Le Trench Lainage Charbon',
      en: 'Charcoal Belted Wool Trench',
    },
    colorName: {
      fr: 'Gris Charbon',
      en: 'Charcoal Gray',
    },
    swatchHex: '#434548',
    priceMad: 790,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Trench long en lainage gris charbon avec manches raglan amples, pattes de serrage aux poignets et ceinture ton sur ton amovible.',
      en: 'Longline charcoal wool-blend trench featuring relaxed raglan sleeves, cuffed tabs, and a removable tonal waist belt.',
    },
    fitNote: {
      fr: 'Longueur couvrante sous le genou avec ampleur modulable selon la façon de nouer la ceinture.',
      en: 'Below-the-knee modest coverage that can be worn open and flowing or softly belted.',
    },
    fabricNote: {
      fr: 'Lainage épais gris anthracite résistant au vent, entièrement doublé.',
      en: 'Dense charcoal wool-blend weave with full satin-twill lining.',
    },
    images: [
      {
        src: '/assets/catalog/charcoal_trench.jpg?v=2',
        isGenerated: true,
        label: { fr: 'Studio · Face', en: 'Studio · Front' },
        alt: {
          fr: 'Le Trench Lainage Charbon Maison Nélya',
          en: 'Maison Nélya Charcoal Belted Wool Trench',
        },
      },
    ],
  },
  {
    id: 'black-longline-abaya-coat',
    slug: 'abaya-coat-longline-noir',
    category: 'outerwear',
    categoryLabel: {
      fr: 'Manteaux',
      en: 'Outerwear',
    },
    name: {
      fr: 'L’Abaya Coat Longline Noir',
      en: 'Jet-Black Longline Abaya Coat',
    },
    colorName: {
      fr: 'Noir Profond',
      en: 'Jet Black',
    },
    swatchHex: '#191919',
    priceMad: 740,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Manteau abaya ouvert à revers minimalistes et grande poche plaquée. Un essentiel noir intemporel pensé pour la ville comme les occasions.',
      en: 'Open-front black longline abaya coat with tailored notched lapels and a deep utility pocket. Minimalist everyday versatility.',
    },
    fitNote: {
      fr: 'Coupe droite fluide et manches larges permettant un porté confortable toute la journée.',
      en: 'Loose straight fall with generous sleeves designed for effortless all-day wear.',
    },
    fabricNote: {
      fr: 'Mélange laine et viscose structuré au tombé lourd et soyeux.',
      en: 'Structured wool-viscose drape with a clean matte finish.',
    },
    images: [
      {
        src: '/assets/catalog/black_abaya_coat.jpg?v=2',
        isGenerated: true,
        label: { fr: 'Studio · Face', en: 'Studio · Front' },
        alt: {
          fr: 'L’Abaya Coat Longline Noir Maison Nélya',
          en: 'Maison Nélya Jet-Black Longline Abaya Coat',
        },
      },
    ],
  },
  {
    id: 'chocolate-ribbed-knit-set',
    slug: 'ensemble-maille-chocolat',
    category: 'sets',
    categoryLabel: {
      fr: 'Ensembles',
      en: 'Knit Sets',
    },
    name: {
      fr: 'L’Ensemble Maille Côtelée Chocolat',
      en: 'Chocolate Ribbed Knit Set',
    },
    shortTag: {
      fr: '2 Pièces',
      en: '2-Piece Set',
    },
    colorName: {
      fr: 'Marron Chocolat',
      en: 'Chocolate Brown',
    },
    swatchHex: '#462C20',
    priceMad: 540,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Ensemble deux pièces en maille côtelée épaisse : pull tunique long à épaules tombantes et pantalon palazzo taille élastique.',
      en: 'Two-piece heavyweight ribbed knit set pairing an elongated tunic sweater with wide-leg elastic-waist trousers.',
    },
    fitNote: {
      fr: 'Coupe décontractée non moulante conçue pour être portée seule ou sous The Perfect Winter Piece.',
      en: 'Modest relaxed cut designed to wear solo or layered underneath The Perfect Winter Piece.',
    },
    fabricNote: {
      fr: 'Maille douce anti-boulochage en coton et viscose d’hiver.',
      en: 'Soft anti-pill winter cotton-viscose rib knit.',
    },
    images: [
      {
        src: '/assets/catalog/chocolate_knit_set.jpg?v=2',
        isGenerated: true,
        label: { fr: 'Studio · Ensemble', en: 'Studio · Set' },
        alt: {
          fr: 'Ensemble Maille Côtelée Chocolat deux pièces',
          en: 'Chocolate Ribbed Knit Two-Piece Set',
        },
      },
    ],
  },
  {
    id: 'signature-modal-hijab-trio',
    slug: 'trio-hijabs-modal-signature',
    category: 'hijabs',
    categoryLabel: {
      fr: 'Hijabs',
      en: 'Hijabs',
    },
    name: {
      fr: 'Trio Hijabs Modal & Jersey Signature',
      en: 'Signature Modal & Jersey Hijab Trio',
    },
    shortTag: {
      fr: 'Coffret de 3',
      en: 'Set of 3',
    },
    colorName: {
      fr: 'Chocolat · Gris · Noir',
      en: 'Chocolate · Gray · Black',
    },
    swatchHex: '#7A7672',
    priceMad: 260,
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      fr: 'Coffret de trois hijabs respirants et opaques dans la palette saisonnière Maison Nélya : marron chocolat, gris chiné doux et noir charbon.',
      en: 'Curated set of three opaque, breathable hijabs in Maison Nélya’s signature palette: chocolate brown, soft heather gray, and charcoal black.',
    },
    fitNote: {
      fr: 'Format généreux (190 × 75 cm) assurant une couvrance complète sans glisser.',
      en: 'Generous dimensions (190 × 75 cm) offering full coverage and effortless drape.',
    },
    fabricNote: {
      fr: 'Modal doux et jersey premium mat à bords roulottés.',
      en: 'Premium matte modal and soft jersey blend with clean stitched hems.',
    },
    images: [
      {
        src: '/assets/catalog/modal_hijab_trio.jpg?v=2',
        isGenerated: true,
        label: { fr: 'Studio · Coffret', en: 'Studio · Trio' },
        alt: {
          fr: 'Trio de hijabs modal et jersey Maison Nélya',
          en: 'Maison Nélya Signature Modal and Jersey Hijab Trio',
        },
      },
    ],
  },
];

export const CATEGORIES: {
  id: CategoryId;
  label: { fr: string; en: string };
}[] = [
  { id: 'all', label: { fr: 'Toute la boutique', en: 'All Pieces' } },
  { id: 'outerwear', label: { fr: 'Manteaux', en: 'Outerwear' } },
  { id: 'sets', label: { fr: 'Ensembles', en: 'Knit Sets' } },
  { id: 'hijabs', label: { fr: 'Hijabs', en: 'Hijabs' } },
];

export const MOROCCAN_CITIES = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Tanger',
  'Fès',
  'Agadir',
  'Meknès',
  'Oujda',
  'Kénitra',
  'Tétouan',
  'Salé',
  'Mohammedia',
  'El Jadida',
  'Béni Mellal',
  'Nador',
  'Settat',
  'Autre ville / Other city',
];

export const SIZE_GUIDE_ROWS = [
  {
    size: 'S',
    chest: '108 cm',
    length: '74–112 cm',
    fitFr: '34 – 36 (coupe ample)',
    fitEn: '34 – 36 (relaxed fit)',
  },
  {
    size: 'M',
    chest: '112 cm',
    length: '76–114 cm',
    fitFr: '38 – 40 (coupe ample)',
    fitEn: '38 – 40 (relaxed fit)',
  },
  {
    size: 'L',
    chest: '118 cm',
    length: '78–116 cm',
    fitFr: '42 – 44 (coupe ample)',
    fitEn: '42 – 44 (relaxed fit)',
  },
  {
    size: 'XL',
    chest: '124 cm',
    length: '80–118 cm',
    fitFr: '46 – 48 (coupe ample)',
    fitEn: '46 – 48 (relaxed fit)',
  },
];

export const COPY: Record<
  Language,
  {
    announcement: string;
    nav: {
      shop: string;
      outerwear: string;
      maison: string;
      order: string;
      bag: string;
    };
    hero: {
      kicker: string;
      headlineLine1: string;
      headlineLine2: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      featuredLabel: string;
      inspectPiece: string;
    };
    catalog: {
      kicker: string;
      title: string;
      subtitle: string;
      sortLabel: string;
      sortFeatured: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      allAvailable: string;
      quickAdd: string;
      viewDetails: string;
      itemsCount: string;
    };
    productModal: {
      close: string;
      deliveryNote: string;
      colorLabel: string;
      sizeLabel: string;
      sizeGuide: string;
      stockLabel: string;
      quantityLabel: string;
      addToBag: string;
      expressOrder: string;
      fitTitle: string;
      fabricTitle: string;
      shippingTitle: string;
      shippingBody: string;
    };
    sizeGuideModal: {
      title: string;
      subtitle: string;
      sizeCol: string;
      chestCol: string;
      lengthCol: string;
      fitCol: string;
      close: string;
    };
    craft: {
      sectionKicker: string;
      sectionTitle: string;
      pillars: {
        index: string;
        title: string;
        body: string;
      }[];
      storyKicker: string;
      storyTitle: string;
      storyBody: string;
      storyMeta: string;
    };
    checkout: {
      kicker: string;
      title: string;
      subtitle: string;
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      city: string;
      address: string;
      addressPlaceholder: string;
      notes: string;
      notesPlaceholder: string;
      paymentTitle: string;
      paymentDesc: string;
      summaryTitle: string;
      subtotal: string;
      delivery: string;
      freeDelivery: string;
      total: string;
      submitBtn: string;
      emptyBagWarning: string;
      browseStoreCta: string;
      validationError: string;
      confirmedTitle: string;
      confirmedSubtitle: string;
      orderRefLabel: string;
      placeAnother: string;
      viewSheetPreview: string;
    };
    cart: {
      title: string;
      emptyTitle: string;
      emptyBody: string;
      browseCta: string;
      sizePrefix: string;
      remove: string;
      subtotal: string;
      deliveryNote: string;
      checkoutCta: string;
    };
    orderLog: {
      title: string;
      subtitle: string;
      empty: string;
      exportCsv: string;
      clearDemo: string;
      close: string;
      columns: {
        orderId: string;
        date: string;
        customer: string;
        city: string;
        items: string;
        total: string;
        status: string;
      };
    };
    footer: {
      tagline: string;
      delivery: string;
      instagram: string;
      ordersPreview: string;
      copyright: string;
    };
    addedToast: string;
  }
> = {
  fr: {
    announcement: 'Livraison partout au Maroc · Paiement à la livraison',
    nav: {
      shop: 'Boutique',
      outerwear: 'Manteaux',
      maison: 'La Maison',
      order: 'Commander',
      bag: 'Panier',
    },
    hero: {
      kicker: 'Maison Nélya · Collection Hiver',
      headlineLine1: 'New styles. Chic looks.',
      headlineLine2: 'Everyday wear.',
      subtitle:
        'Une boutique de prêt-à-porter modeste pensée pour le quotidien : manteaux amples à écharpe intégrée, mailles douces et hijabs essentiels.',
      primaryCta: 'Découvrir la boutique',
      secondaryCta: 'Voir The Perfect Winter Piece',
      featuredLabel: 'Look en vedette',
      inspectPiece: 'Voir la pièce',
    },
    catalog: {
      kicker: 'La Boutique',
      title: 'Essentiels Modestes & Hiver',
      subtitle:
        'Toutes les tailles S à XL sont disponibles pour cette démonstration. Cliquez sur une pièce pour choisir la taille ou l’ajouter directement au panier.',
      sortLabel: 'Trier',
      sortFeatured: 'Sélection Maison',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      allAvailable: 'S – XL disponibles',
      quickAdd: 'Ajout rapide',
      viewDetails: 'Voir détails',
      itemsCount: 'pièces',
    },
    productModal: {
      close: 'Fermer',
      deliveryNote: 'Livraison offerte partout au Maroc · Paiement à la réception',
      colorLabel: 'Teinte',
      sizeLabel: 'Taille',
      sizeGuide: 'Guide des tailles',
      stockLabel: 'Disponible',
      quantityLabel: 'Quantité',
      addToBag: 'Ajouter au panier',
      expressOrder: 'Commander directement',
      fitTitle: 'Coupe & Allure',
      fabricTitle: 'Matière & Finitions',
      shippingTitle: 'Livraison Maroc (24h – 72h)',
      shippingBody:
        'Expédition nationale vers Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir et toutes les villes du Maroc. Règlement en espèces à la livraison.',
    },
    sizeGuideModal: {
      title: 'Guide des Tailles',
      subtitle:
        'Coupes volontairement amples et couvrantes. Prenez votre taille habituelle pour un tombé fluide.',
      sizeCol: 'Taille',
      chestCol: 'Poitrine (vêtement)',
      lengthCol: 'Longueur',
      fitCol: 'Correspondance',
      close: 'Fermer',
    },
    craft: {
      sectionKicker: 'L’Esprit Maison Nélya',
      sectionTitle: 'Pensé pour la pudeur, dessiné pour chaque jour',
      pillars: [
        {
          index: '01.',
          title: 'Coupes Amples & Hijab-Friendly',
          body: 'Des proportions couvrantes, des emmanchures descendues et des cols pensés pour accompagner le hijab avec élégance.',
        },
        {
          index: '02.',
          title: 'Palette Hivernale Cohérente',
          body: 'Marron chocolat, taupe doux, gris charbon et noir profond pour composer des tenues sobres du matin au soir.',
        },
        {
          index: '03.',
          title: 'Paiement à la Livraison',
          body: 'Commandez en toute confiance : livraison partout au Maroc et règlement en espèces à la réception.',
        },
      ],
      storyKicker: 'La Maison',
      storyTitle:
        'Une garde-robe minimaliste dédiée aux femmes qui privilégient l’élégance discrète.',
      storyBody:
        'Maison Nélya sélectionne des pièces intemporelles et faciles à superposer — de notre manteau signature à écharpe intégrée jusqu’aux ensembles maille et hijabs assortis.',
      storyMeta: 'Livraison partout au Maroc · @maison_nelya_',
    },
    checkout: {
      kicker: 'Commande Rapide',
      title: 'Finaliser votre commande',
      subtitle:
        'Aucune carte bancaire requise. Renseignez vos coordonnées pour recevoir votre colis partout au Maroc.',
      fullName: 'Nom complet',
      fullNamePlaceholder: 'Ex. Salma El Idrissi',
      phone: 'Téléphone / WhatsApp',
      phonePlaceholder: '+212 6 XX XX XX XX',
      city: 'Ville',
      address: 'Adresse de livraison',
      addressPlaceholder: 'Quartier, rue, résidence, numéro d’appartement',
      notes: 'Note pour la livraison (optionnel)',
      notesPlaceholder: 'Créneau préféré ou précision pour le livreur',
      paymentTitle: 'Paiement à la livraison (Cash on Delivery)',
      paymentDesc:
        'Vous réglez en espèces uniquement au moment de la réception de votre colis.',
      summaryTitle: 'Récapitulatif du panier',
      subtotal: 'Sous-total',
      delivery: 'Livraison Maroc',
      freeDelivery: 'Offerte',
      total: 'Total à payer à la livraison',
      submitBtn: 'Confirmer la commande',
      emptyBagWarning:
        'Votre panier est vide. Ajoutez une ou plusieurs pièces depuis la boutique ci-dessus.',
      browseStoreCta: 'Parcourir la boutique',
      validationError:
        'Veuillez renseigner votre nom, numéro de téléphone, ville et adresse.',
      confirmedTitle: 'Merci, votre commande est enregistrée',
      confirmedSubtitle:
        'Notre équipe confirmera l’expédition par téléphone ou WhatsApp avant le départ du colis.',
      orderRefLabel: 'Référence commande',
      placeAnother: 'Passer une autre commande',
      viewSheetPreview: 'Voir le tableau des commandes (Démo)',
    },
    cart: {
      title: 'Votre Panier',
      emptyTitle: 'Votre panier est vide',
      emptyBody: 'Ajoutez vos pièces favorites depuis la boutique Maison Nélya.',
      browseCta: 'Voir la boutique',
      sizePrefix: 'Taille',
      remove: 'Retirer',
      subtotal: 'Sous-total',
      deliveryNote: 'Livraison offerte partout au Maroc · Paiement à la réception',
      checkoutCta: 'Passer à la commande',
    },
    orderLog: {
      title: 'Journal des Commandes (Aperçu Feuille de Calcul)',
      subtitle:
        'Aperçu de démonstration montrant les colonnes structurées prêtes pour la synchronisation Google Sheets.',
      empty:
        'Aucune commande enregistrée pour le moment. Passez une commande test dans le formulaire.',
      exportCsv: 'Télécharger CSV',
      clearDemo: 'Réinitialiser la démo',
      close: 'Fermer',
      columns: {
        orderId: 'Réf.',
        date: 'Date',
        customer: 'Client(e)',
        city: 'Ville',
        items: 'Articles',
        total: 'Total',
        status: 'Statut',
      },
    },
    footer: {
      tagline: 'New styles. Chic looks. Everyday wear.',
      delivery: 'Livraison partout au Maroc · Paiement à la livraison',
      instagram: 'Instagram @maison_nelya_',
      ordersPreview: 'Aperçu Commandes (Démo)',
      copyright: '© 2026 Maison Nélya. Tous droits réservés.',
    },
    addedToast: 'Ajouté au panier',
  },
  en: {
    announcement: 'Nationwide delivery across Morocco · Cash on Delivery',
    nav: {
      shop: 'Shop',
      outerwear: 'Outerwear',
      maison: 'The Maison',
      order: 'Order',
      bag: 'Bag',
    },
    hero: {
      kicker: 'Maison Nélya · Winter Edit',
      headlineLine1: 'New styles. Chic looks.',
      headlineLine2: 'Everyday wear.',
      subtitle:
        'A minimalist modest fashion boutique crafted for everyday grace—featuring our signature scarf-collar coats, ribbed knit sets, and modal hijabs.',
      primaryCta: 'Shop Collection',
      secondaryCta: 'View The Perfect Winter Piece',
      featuredLabel: 'Featured Look',
      inspectPiece: 'View Piece',
    },
    catalog: {
      kicker: 'The Store',
      title: 'Modest Winter & Everyday Edit',
      subtitle:
        'All sizes S–XL are available in this demo. Click any piece to choose your size and inspect details, or quick-add to bag.',
      sortLabel: 'Sort',
      sortFeatured: 'Maison Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      allAvailable: 'S – XL available',
      quickAdd: 'Quick Add',
      viewDetails: 'Details',
      itemsCount: 'pieces',
    },
    productModal: {
      close: 'Close',
      deliveryNote: 'Free delivery across Morocco · Cash on Delivery',
      colorLabel: 'Shade',
      sizeLabel: 'Size',
      sizeGuide: 'Size guide',
      stockLabel: 'In Stock',
      quantityLabel: 'Quantity',
      addToBag: 'Add to Bag',
      expressOrder: 'Express Order',
      fitTitle: 'Silhouette & Modest Fit',
      fabricTitle: 'Fabric & Finish',
      shippingTitle: 'Morocco Delivery (24h – 72h)',
      shippingBody:
        'Nationwide shipping to Casablanca, Rabat, Marrakech, Tangier, Fez, Agadir, and all Moroccan cities. Pay in cash upon delivery.',
    },
    sizeGuideModal: {
      title: 'Size Guide',
      subtitle:
        'Intentionally cut with a loose, modest drape. Choose your usual size for a relaxed everyday silhouette.',
      sizeCol: 'Size',
      chestCol: 'Garment Chest',
      lengthCol: 'Length',
      fitCol: 'Recommended Fit',
      close: 'Close',
    },
    craft: {
      sectionKicker: 'The Maison Standard',
      sectionTitle: 'Designed for modesty, tailored for every day',
      pillars: [
        {
          index: '01.',
          title: 'Loose, Hijab-Friendly Cuts',
          body: 'Generous, covering proportions with dropped shoulders and clean necklines built for effortless hijab styling.',
        },
        {
          index: '02.',
          title: 'Cohesive Seasonal Palette',
          body: 'Chocolate brown, warm taupe, charcoal, and jet black designed to mix seamlessly from morning to evening.',
        },
        {
          index: '03.',
          title: 'Cash on Delivery',
          body: 'Nationwide delivery across Morocco with simple cash payment directly upon receiving your order.',
        },
      ],
      storyKicker: 'About Maison Nélya',
      storyTitle:
        'A quiet, minimalist wardrobe crafted for understated modest elegance.',
      storyBody:
        'Maison Nélya curates timeless, layerable silhouettes—from our signature scarf-collar winter coat to matching ribbed knit sets and breathable modal hijabs.',
      storyMeta: 'Nationwide Delivery Across Morocco · @maison_nelya_',
    },
    checkout: {
      kicker: 'Direct Checkout',
      title: 'Complete your order',
      subtitle:
        'No card required. Enter your delivery details to receive your pieces anywhere in Morocco.',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Salma El Idrissi',
      phone: 'Phone / WhatsApp',
      phonePlaceholder: '+212 6 XX XX XX XX',
      city: 'City',
      address: 'Delivery Address',
      addressPlaceholder: 'Neighborhood, street, building, apartment number',
      notes: 'Delivery Note (optional)',
      notesPlaceholder: 'Preferred delivery window or courier instructions',
      paymentTitle: 'Cash on Delivery (Paiement à la livraison)',
      paymentDesc:
        'Pay in cash directly to the courier when your parcel arrives.',
      summaryTitle: 'Order Summary',
      subtotal: 'Subtotal',
      delivery: 'Morocco Delivery',
      freeDelivery: 'Free',
      total: 'Total Due on Delivery',
      submitBtn: 'Confirm Order',
      emptyBagWarning:
        'Your bag is empty. Add one or more pieces from the store catalog above.',
      browseStoreCta: 'Browse Store',
      validationError:
        'Please enter your full name, phone number, city, and delivery address.',
      confirmedTitle: 'Thank you, your order is confirmed',
      confirmedSubtitle:
        'Our team will reach out by phone or WhatsApp to confirm dispatch across Morocco.',
      orderRefLabel: 'Order Reference',
      placeAnother: 'Place Another Order',
      viewSheetPreview: 'View Order Table (Demo)',
    },
    cart: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is empty',
      emptyBody: 'Add your favorite modest pieces from the Maison Nélya store.',
      browseCta: 'Browse Store',
      sizePrefix: 'Size',
      remove: 'Remove',
      subtotal: 'Subtotal',
      deliveryNote: 'Free delivery across Morocco · Cash on Delivery',
      checkoutCta: 'Proceed to Order',
    },
    orderLog: {
      title: 'Order Log (Spreadsheet Preview)',
      subtitle:
        'Client demo preview displaying the structured order rows ready for Google Sheets sync.',
      empty:
        'No orders recorded yet. Submit a test order in the checkout section.',
      exportCsv: 'Download CSV',
      clearDemo: 'Reset Demo Orders',
      close: 'Close',
      columns: {
        orderId: 'Ref.',
        date: 'Date',
        customer: 'Customer',
        city: 'City',
        items: 'Items',
        total: 'Total',
        status: 'Status',
      },
    },
    footer: {
      tagline: 'New styles. Chic looks. Everyday wear.',
      delivery: 'Livraison partout au Maroc · Cash on Delivery',
      instagram: 'Instagram @maison_nelya_',
      ordersPreview: 'Demo Order Log',
      copyright: '© 2026 Maison Nélya. All rights reserved.',
    },
    addedToast: 'Added to bag',
  },
};
