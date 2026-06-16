import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { Login } from './login'

export const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
})
