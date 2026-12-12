export interface Pizzeria {
  id: string
  name: string
  address: string
  phone: string
  latitude: number
  longitude: number
  imageUrl: string
  description: string
  city: string
  state: string
}

export const pizzerias: Pizzeria[] = [
  {
    id: '1',
    name: 'Rio Verde Pizza',
    address: 'Rua do Catete, 120',
    phone: '(21) 2222-1234',
    latitude: -22.9068,
    longitude: -43.1729,
    imageUrl: '/pizzas/rio-verde.jpg',
    description: 'Traditional pizzeria with wood-fired pizzas',
    city: 'Rio de Janeiro',
    state: 'RJ'
  },
  {
    id: '2',
    name: 'São Paulo Pizza',
    address: 'Av. Paulista, 1500',
    phone: '(11) 3333-4567',
    latitude: -23.5587,
    longitude: -46.6253,
    imageUrl: '/pizzas/sp-pizza.jpg',
    description: 'Modern pizzeria with diverse menu',
    city: 'São Paulo',
    state: 'SP'
  },
  {
    id: '3',
    name: 'NY Classic Pizza',
    address: '123 Manhattan Avenue',
    phone: '(212) 555-7890',
    latitude: 40.7128,
    longitude: -74.0060,
    imageUrl: '/pizzas/ny-classic.jpg',
    description: 'Classic New York style pizza',
    city: 'New York',
    state: 'NY'
  },
  {
    id: '4',
    name: 'Brooklyn Pizza',
    address: '456 Brooklyn Street',
    phone: '(212) 555-1234',
    latitude: 40.6782,
    longitude: -73.9442,
    imageUrl: '/pizzas/brooklyn.jpg',
    description: 'Best pizza in Brooklyn',
    city: 'Brooklyn',
    state: 'NY'
  }
]