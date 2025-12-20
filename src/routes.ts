import type { Route } from "./core/Router/Router.js"

import ExperiencePage from "./pages/experience/experience.js"
import HomePage from "./pages/home/home.js"

import ContactPage from "./pages/contact/contact.js"

const routes: Route[] = [
  {
    path: "/",
    component: HomePage,
  },
  {
    path: "/experience",
    component: ExperiencePage,
  },
  {
    path: "/contact",
    component: ContactPage,
  }
];

export default routes;