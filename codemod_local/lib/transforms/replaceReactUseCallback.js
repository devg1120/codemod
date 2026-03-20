import addReplacePattern from "../utils/addReplacePattern.js";
import getParentExpr from "../utils/getParentExpr.js";
import { ts } from "ts-morph";
const magicKey = `__REMOVE__${Date.now()}`;
export default function replaceReactUseCallback(node) {
    const expr = getParentExpr(node);
    const call = expr.getParentIfKind(ts.SyntaxKind.CallExpression);
    if (call) {
        const args = call.getArguments();
        for (let i = 1; i < args.length; ++i)
            call.removeArgument(1);
        addReplacePattern(node.getSourceFile(), magicKey, "");
        expr.replaceWithText(magicKey);
    }
}
