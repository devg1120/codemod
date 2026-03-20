import { ts } from "ts-morph";
export default function hasAncestorJSX(node) {
    return !!node.getFirstAncestorByKind(ts.SyntaxKind.JsxElement);
}
