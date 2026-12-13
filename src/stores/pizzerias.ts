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
  // Rio de Janeiro - 50 pizzarias com imagens locais
  ...Array.from({ length: 50 }, (_, i) => ({
    id: (i + 1).toString(),
    name: `Pizza ${['Verde', 'Guanabara', 'Leme', 'Copacabana', 'Ipanema', 'São Conrado', 'Barra', 'Tijuca', 'Flamengo', 'Botafogo'][i % 10]} ${i + 1}`,
    address: `${i + 10}, Rua ${['do Catete', 'Paulista', 'das Virtudes', ' do Livramento', ' do Ouvidor', ' das Flores', ' do Acre', ' das Mercês', ' douminense', ' da Se'][i % 10]}`,
    phone: `(21) 2222-${(1000 + i).toString().padStart(4, '0')}`,
    latitude: -22.9068 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
    longitude: -43.1729 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
    imageUrl: `/pizzas/rio-${i + 1}.jpg`,
    description: `Traditional pizzeria ${i + 1} with wood-fired pizzas`,
    city: 'Rio de Janeiro',
    state: 'RJ'
  })),
  
  // São Paulo - 50 pizzarias com imagens locais
  ...Array.from({ length: 50 }, (_, i) => {
    const baseIndex = 50 + i
    return {
      id: baseIndex.toString(),
      name: `Pizza ${['Paulista', 'Vila Madalena', 'Pinheiros', 'Jardins', 'Consolação', 'Bela Vista', 'Cerqueira César', 'Liberdade', 'Santana', 'Brooklin'][i % 10]} ${i + 1}`,
      address: `${i + 20}, Av. ${['Paulista', 'Marginal', 'Faria Lima', 'Vila Mariana', 'Sumaré', 'Dr. Celso', 'Augusta', 'Pedro de Toledano', 'Capitão Carlos'][i % 10]}`,
      phone: `(11) 3333-${(1000 + i).toString().padStart(4, '0')}`,
      latitude: -23.5587 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
      longitude: -46.6253 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
      imageUrl: `/pizzas/sp-${i + 1}.jpg`,
      description: `Modern pizzeria ${i + 1} with diverse menu`,
      city: 'São Paulo',
      state: 'SP'
    }
  }),
  
  // New York City - 50 pizzarias com imagens locais
  ...Array.from({ length: 50 }, (_, i) => {
    const baseIndex = 100 + i
    return {
      id: baseIndex.toString(),
      name: `Pizza ${['Classic', 'Brooklyn', 'Manhattan', 'Queens', 'Bronx', 'Staten Island', 'Little Italy', 'West Village', 'East Village', 'SoHo'][i % 10]} ${i + 1}`,
      address: `${i + 100}, ${['1st Avenue', '2nd Avenue', '3rd Avenue', 'Broadway', '5th Avenue', '6th Avenue', '7th Avenue', '8th Avenue', '9th Avenue', '10th Street'][i % 10]}`,
      phone: `(212) 555-${(1000 + i).toString().padStart(4, '0')}`,
      latitude: 40.7128 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
      longitude: -74.0060 + (i % 10) * 0.01 + Math.floor(i / 10) * 0.1,
      imageUrl: `/pizzas/ny-${i + 1}.jpg`,
      description: `Classic NYC style pizza ${i + 1}`,
      city: 'New York',
      state: 'NY'
    }
  })
]