/* Données du menu lunch box (Traiteur Tahraoui). Prix en dinars ; les calculs sont dans order.js. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LunchMenu = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const ON_REQUEST = 'sur commande';

  const item = (id, name, extra) => Object.freeze({ id, name, ...extra });
  const group = (id, title, items) => Object.freeze({ id, title, items: Object.freeze(items) });
  const section = (props) => Object.freeze({ ...props, groups: Object.freeze(props.groups) });
  const variants = (...values) => ({ variants: Object.freeze(values) });

  /* L'identifiant de chaque box est aussi celui de son groupe de plats. */
  const boxes = [
    item('volaille', 'Box Volaille', { price: 1500 }),
    item('viande-rouge', 'Box Viande rouge', { price: 2200 }),
    item('poisson', 'Box Poisson', { price: 2500 }),
    item('traditionnel', 'Box Traditionnel', { price: 1500 }),
    item('sandwich', 'Box Sandwich', { price: 700 }),
  ];

  /* Une seule entrée ou salade est comprise dans le prix de la box. */
  const compris = [
    item('chorba-frik-bourek', 'Chorba frik + bourek'),
    item('soupe-poisson-bourek', 'Soupe de poisson + bourek'),
    item('harira-bourek', 'Harira oranaise + bourek'),
    item('salade-variee', 'Salade variée'),
    item('salade-algerienne', 'Salade algérienne'),
    item('salade-cesar', 'Salade César'),
    item('salade-chou', 'Salade de chou'),
    item('macedoine', 'Macédoine'),
  ];

  /* `includedAs` désigne le choix compris qui contient déjà cet article : il ne peut pas être ajouté une seconde fois. */
  const supplement = (id, name, extra, includedAs) => item(id, name, {
    note: `+${extra} DA`, extra, ...(includedAs ? { includedAs } : {}),
  });

  const supplements = [
    supplement('sup-hmiss', 'Hmiss', 200),
    supplement('sup-bourek', 'Bourek', 100),
    supplement('sup-chorba-frik', 'Chorba frik', 200, 'chorba-frik-bourek'),
    supplement('sup-soupe-poisson', 'Soupe de poisson', 200, 'soupe-poisson-bourek'),
    supplement('sup-harira', 'Harira oranaise', 200, 'harira-bourek'),
    supplement('sup-salade-variee', 'Salade variée', 200, 'salade-variee'),
    supplement('sup-salade-algerienne', 'Salade algérienne', 200, 'salade-algerienne'),
    supplement('sup-salade-cesar', 'Salade César', 200, 'salade-cesar'),
    supplement('sup-salade-chou', 'Salade de chou', 200, 'salade-chou'),
    supplement('sup-macedoine', 'Macédoine', 200, 'macedoine'),
    supplement('sup-salade-traiteur', 'Salade spéciale traiteur', 250),
  ];

  const volaille = [
    item('poulet-roti', 'Poulet rôti'),
    item('poulet-creme', 'Poulet à la crème'),
    item('poulet-farci', 'Poulet farci'),
    item('poulet-pane', 'Poulet pané'),
    item('escalope-grillee', 'Escalope grillée'),
    item('cuisse-desossee', 'Cuisse de poulet désossée'),
    item('cordon-bleu', 'Cordon bleu'),
    item('supreme-poulet', 'Suprême de poulet', { note: ON_REQUEST }),
  ];

  const viandeRouge = [
    item('mchwi-agneau', "M'chwi d'agneau", { note: '3 800 DA', boxPrice: 3800, noMinimum: true }),
    item('steak-hache', 'Steak haché'),
    item('cote-agneau', "Côte d'agneau"),
    item('roti-veau', 'Rôti de veau'),
    item('entrecote-creme', 'Entrecôte grillée à la crème'),
    item('filet-grille', 'Filet grillé'),
    item('kabda', 'Kabda mcharmla'),
    item('mixte-viandes', 'Mixte de viandes'),
  ];

  const poisson = [
    item('seiche-sauce', 'Seiche en sauce'),
    item('poisson-pane', 'Filet de poisson pané'),
    item('dorade', 'Dorade grillée'),
    item('calamar', 'Calamar', variants('En sauce', 'Grillé')),
    item('paella', 'Paella', variants('En sauce', 'Grillée')),
    item('crevettes', 'Crevettes', variants('En sauce', 'Grillées')),
    item('espadon', 'Espadon'),
  ];

  const traditionnel = [
    item('couscous', 'Couscous', variants('Viande', 'Poulet')),
    item('rechta', 'Rechta au poulet'),
    item('djelbana', 'Djelbana aux boulettes de viande hachée'),
    item('chtitha-lham', 'Chtitha lham avec frites'),
    item('chtitha-djadj', 'Chtitha djadj avec frites'),
    item('dolma-crombit', 'Dolma crombit'),
    item('chakhchoukha', 'Chakhchoukha'),
    item('mtewem', 'Mtewem'),
    item('3dja-merguez', '3dja merguez'),
    item('3dja-viande', '3dja viande hachée'),
    item('tadjine-chwa', 'Tadjine chwa'),
  ];

  const sandwich = [
    item('sandwich-viande', 'Sandwich complet viande'),
    item('sandwich-escalope', 'Sandwich complet escalope'),
    item('sandwich-poulet-pane', 'Sandwich poulet pané'),
    item('sandwich-kebda', 'Sandwich kebda'),
    item('sandwich-poulet-marine', 'Sandwich poulet mariné'),
    item('sandwich-tacos', 'Tacos', { note: '900 DA', boxPrice: 900, ...variants('Viande', 'Poulet', 'Poulet gratiné', 'Viande gratinée') }),
    item('sandwich-fajitas', 'Fajitas', { note: '800 DA', boxPrice: 800, ...variants('Viande', 'Poulet', 'Poulet gratiné', 'Viande gratinée') }),
  ];

  /* `name` s'affiche dans le choix, `fullName` dans la commande. */
  const juice = (id, name) => item(`jus-${id}`, name, { fullName: `Jus iFruit ${name.toLowerCase()}` });
  const soda = (format, suffix) => ([id, name]) => item(`${format}-${id}`, name, { fullName: `${name} (${suffix})` });

  const jusIfruit = [
    juice('orange-carotte', 'Orange carotte'),
    juice('orange', 'Orange'),
    juice('cocktail', 'Cocktail'),
    juice('orange-carotte-citron', 'Orange carotte citron'),
    juice('raisin-pomme-mure', 'Raisin pomme mûre'),
    juice('orange-ananas', 'Orange ananas'),
    juice('orange-peche', 'Orange pêche'),
    juice('peche-abricot', 'Pêche abricot'),
    juice('citronnade', 'Citronnade'),
    juice('citronnade-moins-sucree', 'Citronnade moins sucrée'),
    juice('tropical', 'Tropical'),
    juice('pomme-banane-passion-lait', 'Pomme banane fruit de la passion au lait'),
    juice('orange-ananas-lait', 'Orange ananas au lait'),
    juice('mangue-lait', 'Mangue au lait'),
    juice('pomme-fraise-raisin-lait', 'Pomme fraise raisin au lait'),
  ];

  const gazouzBouteille = [
    ['hamoud-la-blanche', 'Hamoud La Blanche'],
    ['selecto', 'Selecto'],
    ['slim-citron', 'Slim citron'],
    ['slim-ananas', 'Slim ananas'],
    ['slim-pomme', 'Slim pomme'],
    ['slim-orange', 'Slim orange'],
    ['slim-fraise', 'Slim fraise'],
    ['slim-litchi', 'Slim litchi'],
    ['hamoud-cola', 'Hamoud Cola'],
  ].map(soda('bouteille', 'petite bouteille'));

  const gazouzCanette = [
    ['hamoud-la-blanche', 'Hamoud La Blanche'],
    ['selecto', 'Selecto'],
    ['slim-pomme', 'Slim pomme'],
    ['slim-citron', 'Slim citron'],
    ['slim-orange', 'Slim orange'],
    ['slim-ananas', 'Slim ananas'],
    ['slim-litchi', 'Slim litchi'],
    ['hamoud-cola', 'Hamoud Cola'],
    ['limon-citron', 'Limon citron'],
    ['limon-orange', 'Limon orange'],
    ['la-blanche-zero', 'La Blanche 0% sucre'],
    ['selecto-zero', 'Selecto 0% sucre'],
    ['hamoud-cola-zero', 'Hamoud Cola 0% sucre'],
  ].map(soda('canette', 'canette'));

  const naturalJuice = (id, name) => supplement(`jus-naturel-${id}`, name, 100);

  const jusNaturels = [
    naturalJuice('orange', "Jus d'orange"),
    naturalJuice('pomme', 'Jus de pomme'),
    naturalJuice('banane', 'Jus de banane'),
  ];

  /* Une catégorie ouvre ses groupes. */
  const drinkCategories = Object.freeze([
    Object.freeze({ id: 'jus', name: 'Jus', groups: Object.freeze(['jus-ifruit']) }),
    Object.freeze({ id: 'gazouz', name: 'Gazouz', groups: Object.freeze(['gazouz-bouteille', 'gazouz-canette']) }),
    Object.freeze({ id: 'jus-naturel', name: 'Jus naturel', groups: Object.freeze(['jus-naturels']) }),
  ]);

  const desserts = [
    item('fruits-saison', 'Fruits de saison'),
    item('salade-fruits', 'Salade de fruits'),
    item('mousse-chocolat', 'Mousse au chocolat'),
    item('flan-caramel', 'Flan caramel'),
    item('tiramisu', 'Tiramisu', { note: ON_REQUEST }),
    item('creme-brulee', 'Crème brûlée', { note: ON_REQUEST }),
  ];

  const single = (id, title, items, extra) => section({
    id, title, hint: 'Un choix, facultatif', groups: [group(`${id}s`, title, items)], ...extra,
  });

  const sections = Object.freeze([
    section({
      id: 'box',
      title: 'Choisissez votre box',
      label: 'Box',
      hint: 'Un choix, obligatoire',
      required: true,
      groups: [group('boxes', 'Box', boxes)],
    }),
    section({
      id: 'plat',
      title: 'Plat principal',
      hint: 'Un choix, obligatoire',
      required: true,
      dependsOn: 'box',
      groups: [
        group('volaille', 'Volaille', volaille),
        group('viande-rouge', 'Viande rouge', viandeRouge),
        group('poisson', 'Poisson', poisson),
        group('traditionnel', 'Traditionnel', traditionnel),
        group('sandwich', 'Sandwich', sandwich),
      ],
    }),
    single('compris', 'Entrée ou salade comprise', compris),
    section({
      id: 'supplement',
      title: 'Suppléments',
      hint: 'Plusieurs choix, facultatif',
      multiple: true,
      excludes: 'compris',
      excludedMessage: 'Votre choix compris ne peut pas être ajouté en supplément.',
      groups: [group('supplements', 'Suppléments', supplements)],
    }),
    section({
      id: 'boisson',
      title: 'Boisson',
      hint: 'Un choix, facultatif',
      included: "Une bouteille d'eau est comprise dans chaque box.",
      categories: drinkCategories,
      groups: [
        group('jus-ifruit', 'Jus iFruit', jusIfruit),
        group('gazouz-bouteille', 'Petite bouteille', gazouzBouteille),
        group('gazouz-canette', 'Canette', gazouzCanette),
        group('jus-naturels', 'Jus naturel', jusNaturels),
      ],
    }),
    single('dessert', 'Dessert', desserts),
  ]);

  return Object.freeze({ sections });
}));
