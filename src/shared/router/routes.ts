import {RouteItem} from "./types";

const guestRoutes = {
  home: '/',
  about: '/about',
  rules: '/rules',
  contacts: '/contacts',
  search: '/search'
}

export const guestRoutesList: RouteItem[] = [
  {id: 1, label: 'Главная', to: guestRoutes.home},
  {id: 2, label: 'О сервисе', to: guestRoutes.about},
  {id: 3, label: 'Правила', to: guestRoutes.rules},
  {id: 4, label: 'Контакты', to: guestRoutes.contacts},
]

export const routes = {
  guest: guestRoutes
}