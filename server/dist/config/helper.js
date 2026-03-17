import * as path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";
export const formatError = (error) => {
    const errors = {};
    error.issues?.map((issue) => {
        errors[issue.path?.[0]] = issue.message;
    });
    return errors;
};
export const renderEmailEjs = async (fileName, payload) => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const html = await ejs.renderFile(__dirname + `../../views/emails/${fileName}.ejs`, payload);
    return html;
};
