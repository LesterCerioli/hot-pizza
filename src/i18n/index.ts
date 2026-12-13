import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    appTitle: 'Hot Pizza',
    tagline: 'Discover the best pizzerias in Rio, São Paulo and New York',
    search: 'Search pizzerias',
    noResults: 'No pizzerias found',
    loading: 'Loading...',
    address: 'Address',
    phone: 'Phone',
    viewOnMap: 'View on map',
    pizzerias: 'Pizzerias',
    filterByCity: 'Filter by city:',
    cityAll: 'All',
    cityRio: 'Rio de Janeiro',
    citySp: 'São Paulo',
    cityNy: 'New York',
    resultsFor: 'pizzerias in',
    prev: 'Prev',
    next: 'Next',
    footer: 'All rights reserved'
  },
  pt: {
    appTitle: 'Hot Pizza',
    tagline: 'Descubra as melhores pizzarias no Rio, São Paulo e Nova York',
    search: 'Buscar pizzarias',
    noResults: 'Nenhuma pizzaria encontrada',
    loading: 'Carregando...',
    address: 'Endereço',
    phone: 'Telefone',
    viewOnMap: 'Ver no mapa',
    pizzerias: 'Pizzarias',
    filterByCity: 'Filtrar por cidade:',
    cityAll: 'Todas',
    cityRio: 'Rio de Janeiro',
    citySp: 'São Paulo',
    cityNy: 'Nova York',
    resultsFor: 'pizzarias em',
    prev: 'Anterior',
    next: 'Próxima',
    footer: 'Todos os direitos reservados'
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: 'pt',
  messages
})

export default i18n
