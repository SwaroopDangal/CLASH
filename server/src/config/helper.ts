import { ZodError } from "zod";
import * as path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";

export const formatError = (error: ZodError): any => {
  const errors: any = {};

  error.issues?.map((issue) => {
    errors[issue.path?.[0]] = issue.message;
  });

  return errors;
};

export const renderEmailEjs = async (fileName: string, payload: any) => {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const html = await ejs.renderFile(
    __dirname + `../../views/emails/${fileName}.ejs`,
    payload,
  );
  return html;
};
