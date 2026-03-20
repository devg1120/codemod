import { ts } from "ts-morph";
export default function findObjectLiteralExpressions(source) {
    return source.getDescendantsOfKind(ts.SyntaxKind.ObjectLiteralExpression);
}
