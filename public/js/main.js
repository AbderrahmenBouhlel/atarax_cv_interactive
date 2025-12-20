//import HomePage from "./pages/home/home.js";
import routes from "./routes.js";
import MainLayout from "./pages/MainLayout/mainLayout.js";
import Router from "./core/Router/Router.js";
// the main.ts is the enrty point of the application
// any initialization logic should go here
// STEP 1: Register routes before doing anything else
Router.registerRoutes(routes);
const mainLayout = new MainLayout();
const app = document.getElementById('app');
await mainLayout.mount(app);
//# sourceMappingURL=main.js.map