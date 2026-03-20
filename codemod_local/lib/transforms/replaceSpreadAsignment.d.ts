import { NodeScope } from "../utils/checkNodeScope.js";
import { ObjectLiteralExpression } from "ts-morph";
export type ReplaceSpreadAsignmentOptions = {
    scopes?: NodeScope[];
};
declare function replaceSpreadAsignment(node: ObjectLiteralExpression, options?: ReplaceSpreadAsignmentOptions): void;
export default replaceSpreadAsignment;
//# sourceMappingURL=replaceSpreadAsignment.d.ts.map