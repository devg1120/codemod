import { Identifier } from "ts-morph";
export type ReplaceReactUseEffectOptions = {
    removeDependencies?: boolean;
    /**
     * @default "createEffect"
     */
    functionName?: string;
};
export default function replaceReactUseEffect(node: Identifier, options?: ReplaceReactUseEffectOptions): void;
//# sourceMappingURL=replaceReactUseEffect.d.ts.map