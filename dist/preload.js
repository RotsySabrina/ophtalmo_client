import { contextBridge } from "electron";
// Optionnel : on peut exposer ici des fonctions natives si besoin
contextBridge.exposeInMainWorld("platform", {
    type: "desktop",
});
//# sourceMappingURL=preload.js.map