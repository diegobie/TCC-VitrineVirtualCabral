export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  image: { uri: string } | number;
}

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Bolos da Vovó',
    rating: 5,
    image: {
      uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
    },
  },
  {
    id: '2',
    name: 'Restaurante Sabor Caseiro',
    rating: 4,
    image: {
      uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
    },
  },
  {
    id: '3',
    name: 'Depósito ConstruLar',
    rating: 3,
    image: {
      uri: 'https://salto.sp.gov.br/wp-content/uploads/2018/12/Amplia%C3%A7%C3%A3o-da-Lojas-Cem.jpg',
    },
  },
  {
    id: '4',
    name: 'Tech Store',
    rating: 5,
    image: {
      uri: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80',
    },
  },
  {
    id: '5',
    name: 'Dance Studio',
    rating: 2,
    image: {
      uri: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&q=80',
    },
  },
  {
    id: '6',
    name: 'English Plus',
    rating: 5,
    image: {
      uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80',
    },
  },
  {
    id: '7',
    name: 'Café Central',
    rating: 1,
    image: {
      uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
    },
  },
  {
    id: '8',
    name: 'Farmácia Vida',
    rating: 4,
    image: {
      uri: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80',
    },
  },
  {
    id: '9',
    name: 'Academia Fitness',
    rating: 5,
    image: {
      uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
    },
  },
  {
    id: '10',
    name: 'Pet Shop Amigo Fiel',
    rating: 5,
    image: {
      uri: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&q=80',
    },
  },
];