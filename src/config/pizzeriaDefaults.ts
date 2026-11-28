import type { Category, PizzeriaSettings, Product, StudioImageOption } from '../types/menu.ts';

export const STUDIO_IMAGE_GALLERY: StudioImageOption[] = [
  {
    label: 'Margherita Napoletana',
    url: '/src/assets/images/pizza_margherita_classica_1795859871248.jpg',
    categoryHint: 'Pizzas Salgadas',
  },
  {
    label: 'Calabresa & Diavola',
    url: '/src/assets/images/pizza_calabresa_picante_1795859871325.jpg',
    categoryHint: 'Pizzas Salgadas',
  },
  {
    label: 'Quattro Formaggi',
    url: '/src/assets/images/pizza_quattro_formaggi_1795859872285.jpg',
    categoryHint: 'Pizzas Salgadas',
  },
  {
    label: 'Chocolate & Pistache',
    url: '/src/assets/images/pizza_doce_pistacchio_1795859872781.jpg',
    categoryHint: 'Pizzas Doces',
  },
  {
    label: 'Soda Italiana Artesanal',
    url: '/src/assets/images/bebida_italiana_soda_1795859873759.jpg',
    categoryHint: 'Bebidas',
  },
  {
    label: 'Forno a Lenha (Capa)',
    url: '/src/assets/images/hero_forno_lenha_1795859870829.jpg',
    categoryHint: 'Geral',
  },
];

export const HERO_DEFAULT_IMAGE = '/src/assets/images/hero_forno_lenha_1795859870829.jpg';

export const DEFAULT_PIZZERIA_SETTINGS: PizzeriaSettings = {
  name: 'Forno & Farina',
  tagline: 'Cardápio Digital Artesanal',
  heroTitle: 'Massa de longa fermentação, assada na hora em pedra vulcânica.',
  heroDescription:
    'Explore nossos sabores artesanais, conheça os ingredientes e confira todos os tamanhos disponíveis diretamente pelo celular.',
  whatsappNumber: '',
  address: '',
  openingHours: '',
  deliveryNote: '',
};

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Pizzas Salgadas',
    slug: 'pizzas-salgadas',
    description: 'Fermentação natural de 48h e ingredientes selecionados.',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    name: 'Pizzas Doces',
    slug: 'pizzas-doces',
    description: 'Sobremesas assadas na hora com chocolate e frutas frescas.',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 3,
    name: 'Bebidas',
    slug: 'bebidas',
    description: 'Sodas italianas, sucos naturais e refrigerantes bem gelados.',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 4,
    name: 'Acompanhamentos',
    slug: 'acompanhamentos',
    description: 'Entradas quentes do forno para abrir o apetite.',
    sortOrder: 4,
    isActive: true,
  },
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    categoryId: 1,
    name: 'Margherita Classica',
    description:
      'Equilíbrio perfeito entre molho de tomate italiano, mozzarella fresca e manjericão perfumado.',
    ingredients: [
      'Massa de fermentação natural',
      'Tomate San Marzano',
      'Mozzarella fior di latte',
      'Manjericão fresco',
      'Azeite extravirgem',
    ],
    imageUrl: '/src/assets/images/pizza_margherita_classica_1795859871248.jpg',
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
    sizes: [
      { id: 1, productId: 1, name: 'Broto (4 fatias)', priceCents: 4490, sortOrder: 1 },
      { id: 2, productId: 1, name: 'Média (6 fatias)', priceCents: 5890, sortOrder: 2 },
      { id: 3, productId: 1, name: 'Grande (8 fatias)', priceCents: 6990, sortOrder: 3 },
    ],
  },
  {
    id: 2,
    categoryId: 1,
    name: 'Diavola & Calabresa Artesanal',
    description:
      'Fatia generosa de calabresa curada crocante, cebola roxa laminada e toque picante de azeite de pimenta.',
    ingredients: [
      'Molho de tomate da casa',
      'Mozzarella especial',
      'Calabresa artesanal curada',
      'Cebola roxa',
      'Azeite picante Diavola',
    ],
    imageUrl: '/src/assets/images/pizza_calabresa_picante_1795859871325.jpg',
    isActive: true,
    isFeatured: true,
    sortOrder: 2,
    sizes: [
      { id: 4, productId: 2, name: 'Broto (4 fatias)', priceCents: 4890, sortOrder: 1 },
      { id: 5, productId: 2, name: 'Média (6 fatias)', priceCents: 6290, sortOrder: 2 },
      { id: 6, productId: 2, name: 'Grande (8 fatias)', priceCents: 7490, sortOrder: 3 },
    ],
  },
  {
    id: 3,
    categoryId: 1,
    name: 'Quattro Formaggi al Timo',
    description:
      'Base branca cremosa com quatro queijos nobres, lascas de parmesão curado e tomilho fresco.',
    ingredients: [
      'Mozzarella fior di latte',
      'Gorgonzola dolce',
      'Parmigiano Reggiano',
      'Provolone defumado',
      'Pimenta-do-reino e tomilho',
    ],
    imageUrl: '/src/assets/images/pizza_quattro_formaggi_1795859872285.jpg',
    isActive: true,
    isFeatured: false,
    sortOrder: 3,
    sizes: [
      { id: 7, productId: 3, name: 'Broto (4 fatias)', priceCents: 4990, sortOrder: 1 },
      { id: 8, productId: 3, name: 'Média (6 fatias)', priceCents: 6490, sortOrder: 2 },
      { id: 9, productId: 3, name: 'Grande (8 fatias)', priceCents: 7690, sortOrder: 3 },
    ],
  },
  {
    id: 4,
    categoryId: 2,
    name: 'Cioccolato & Pistacchio',
    description:
      'Ganache de chocolate meio amargo assada sobre massa crocante, finalizada com pistache siciliano e morangos.',
    ingredients: [
      'Massa doce leve',
      'Ganache de chocolate meio amargo',
      'Pistache torrado granulado',
      'Morangos frescos',
    ],
    imageUrl: '/src/assets/images/pizza_doce_pistacchio_1795859872781.jpg',
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
    sizes: [
      { id: 10, productId: 4, name: 'Broto (4 fatias)', priceCents: 4690, sortOrder: 1 },
      { id: 11, productId: 4, name: 'Grande (8 fatias)', priceCents: 6890, sortOrder: 2 },
    ],
  },
  {
    id: 5,
    categoryId: 3,
    name: 'Soda Italiana Arancia Rossa',
    description:
      'Bebida gaseificada artesanal de laranja sanguínea italiana servida com gelo e alecrim.',
    ingredients: [
      'Xarope artesanal de laranja sanguínea',
      'Água com gás',
      'Ramo de alecrim fresco',
    ],
    imageUrl: '/src/assets/images/bebida_italiana_soda_1795859873759.jpg',
    isActive: true,
    isFeatured: false,
    sortOrder: 1,
    sizes: [{ id: 12, productId: 5, name: 'Taça 350ml', priceCents: 1890, sortOrder: 1 }],
  },
  {
    id: 6,
    categoryId: 4,
    name: 'Cornicione al Rosmarino',
    description:
      'Tiras de massa assadas no forno a lenha com azeite extravirgem, flor de sal e alecrim.',
    ingredients: [
      'Massa de fermentação natural',
      'Azeite extravirgem',
      'Alecrim fresco',
      'Flor de sal',
    ],
    imageUrl: '',
    isActive: true,
    isFeatured: false,
    sortOrder: 1,
    sizes: [{ id: 13, productId: 6, name: 'Porção Individual', priceCents: 2490, sortOrder: 1 }],
  },
];
