import { NodeScope } from "../utils/checkNodeScope.js";
import { ObjectBindingPattern } from "ts-morph";
export type ReplaceObjectBindingOptions = {
    scopes?: NodeScope[];
};
declare function replaceObjectBinding(node: ObjectBindingPattern, options?: ReplaceObjectBindingOptions): void;
export default replaceObjectBinding;
//# sourceMappingURL=replaceObjectBinding.d.ts.map