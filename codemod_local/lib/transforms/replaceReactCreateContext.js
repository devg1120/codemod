import renameExpr from "./renameExpr.js";
export default function replaceReactCreateContext(node) {
    renameExpr(node, "createContext", {
        moduleSpecifier: "solid-js",
        namedImport: "createContext",
    });
}
