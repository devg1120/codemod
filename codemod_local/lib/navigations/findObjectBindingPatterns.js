import { ts } from "ts-morph";
export default function findObjectBindingPatterns(source) {
    return source.getDescendantsOfKind(ts.SyntaxKind.ObjectBindingPattern);
}
