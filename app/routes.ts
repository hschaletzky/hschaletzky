import { route, type RouteConfig } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";
import { englishPaths } from "./englishPaths";

// same file-based routes as with Remix (app/routes/*); the pages with an
// English address of their own (see englishPaths) are mounted a second time
// there, the German file names give their German address
const germanFiles: Record<string, string> = {
  "/ueber-mich": "routes/ueber-mich.tsx",
  "/hobbyprojekte": "routes/hobbyprojekte.tsx",
  "/kontakt": "routes/kontakt.tsx",
  "/leistungen": "routes/leistungen.tsx",
  "/leistungen/system-check": "routes/leistungen_.system-check.tsx",
  "/leistungen/systemintegration": "routes/leistungen_.systemintegration.tsx",
  "/leistungen/aws-migration": "routes/leistungen_.aws-migration.tsx",
  "/leistungen/betrieb": "routes/leistungen_.betrieb.tsx",
  "/leistungen/praxis/geraetebestand":
    "routes/leistungen_.praxis.geraetebestand.tsx",
};

export default [
  ...(await flatRoutes({ ignoredRouteFiles: ["**/.*"] })),
  ...Object.entries(englishPaths).map(([german, english]) =>
    route(`en${english}`, germanFiles[german], { id: `en${english}` }),
  ),
] satisfies RouteConfig;
