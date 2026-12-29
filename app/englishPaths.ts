// no imports: also read by routes.ts when the routes are built

// German addresses that have their own English one; every other page keeps its
// address and only gets /en in front. Also used for the English routes.
export const englishPaths: Record<string, string> = {
  "/ueber-mich": "/about",
  "/hobbyprojekte": "/side-projects",
  "/kontakt": "/contact",
  "/leistungen": "/services",
  "/leistungen/system-check": "/services/system-check",
  "/leistungen/systemintegration": "/services/system-integration",
  "/leistungen/aws-migration": "/services/aws-migration",
  "/leistungen/betrieb": "/services/operations",
  "/leistungen/praxis/geraetebestand":
    "/services/case-studies/device-inventory",
};
