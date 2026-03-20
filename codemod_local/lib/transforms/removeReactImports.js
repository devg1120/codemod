export default function removeReactImports(source) {
    const allImports = source.getImportDeclarations();
    for (const node of allImports) {
        if (node.getModuleSpecifier().getLiteralText() === "react")
            node.remove();
    }
}
