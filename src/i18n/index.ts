import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    appTitle: 'Hot Pizza',
    search: 'Search pizzerias',
    noResults: 'No pizzerias found',
    loading: 'Loading...',
    address: 'Address',
    phone: 'Phone',
    viewOnMap: 'View on map',
    pizzerias: 'Pizzerias'
  },
  pt: {
    appTitle: 'Hot Pizza',
    search: 'Buscar pizzarias',
    noResults: 'Nenhuma pizzaria encontrada',
    loading: 'Carregando...',
    address: 'Endereço',
    phone: 'Telefone',
    viewOnMap: 'Ver no mapa',
    pizzerias: 'Pizzarias'
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: 'pt',
  messages
})

export default i18n