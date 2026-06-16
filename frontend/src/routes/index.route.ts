import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { Dashboard } from './_protected/app/index'

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
})
