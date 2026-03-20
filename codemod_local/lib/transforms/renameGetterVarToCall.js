import renameIdentifiers from "../utils/renameIdentifiers.js";
export default function renameGetterVarToCall(identifier, excludeSelf = false) {
    const text = identifier.getText();
    renameIdentifiers(identifier, `${text}()`);
    if (excludeSelf)
        identifier.replaceWithText(text);
}
