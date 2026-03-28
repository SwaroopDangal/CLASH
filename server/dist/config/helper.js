import * as path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";
import moment from "moment";
import { supportedMimes } from "./fileSystem.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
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
export const checkDateHoursDiff = (date) => {
    const now = moment();
    const tokenSendAt = moment(date);
    const difference = moment.duration(now.diff(tokenSendAt));
    return difference.asHours();
};
export const bytesToMb = (bytes) => {
    return bytes / 1024 / 1024;
};
export const imageValidator = (size, mime) => {
    if (bytesToMb(size) > 2) {
        return "Image size must be less than 2 MB";
    }
    else if (!supportedMimes.includes(mime)) {
        return "Image must be type of png,jpg,jpeg,svg,webp,gif..";
    }
    return null;
};
export const uploadFile = async (image) => {
    const imageExt = image?.name.split(".");
    const imageName = uuidv4() + "." + imageExt[1];
    const uploadPath = process.cwd() + "/public/images/" + imageName;
    image.mv(uploadPath, (err) => {
        if (err)
            throw err;
    });
    return imageName;
};
export const removeImage = (imageName) => {
    const path = process.cwd() + "/public/images/" + imageName;
    if (fs.existsSync(path)) {
        fs.unlinkSync(path);
    }
};
