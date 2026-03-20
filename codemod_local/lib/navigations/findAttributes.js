import { ts } from "ts-morph";
export default function findJSXAttrs(source, names) {
    const attrs = source.getDescendantsOfKind(ts.SyntaxKind.JsxAttribute);
    return names
        ? attrs.filter((attr) => names.includes(attr.getStructure().name.toString()))
        : attrs;
}
