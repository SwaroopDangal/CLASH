import { clashSchema } from "../validation/clashValidation.js";
import { formatError, ZodError } from "zod";
import { imageValidator, removeImage, uploadFile } from "../config/helper.js";
import { prisma } from "../config/db.js";
export const postClashController = async (req, res) => {
    try {
        const payload = clashSchema.parse(req.body);
        // Check for image
        if (req.files && req.files.image) {
            const image = req.files.image;
            const validMsg = imageValidator(image.size, image.mimetype);
            if (validMsg) {
                return res.status(422).json({ errors: { message: validMsg } });
            }
            payload.image = await uploadFile(image);
        }
        else {
            return res.status(422).json({ errors: { message: "Image is required" } });
        }
        await prisma.clash.create({
            data: {
                title: payload.title,
                description: payload.description,
                image: payload.image,
                user_id: req.user?.id,
                expire_at: new Date(payload.expire_at),
            },
        });
        return res.status(201).json({ message: "Clash created successfully" });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const getClashController = async (req, res) => {
    try {
        const clash = await prisma.clash.findMany({
            where: {
                user_id: req.user?.id,
            },
            orderBy: {
                id: "desc",
            },
        });
        return res
            .status(200)
            .json({ message: "Clash Fetched successfully", data: clash });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const getClashByIdController = async (req, res) => {
    try {
        console.log(req.params);
        const id = Number(req.params.id);
        console.log(id);
        const clash = await prisma.clash.findUnique({
            where: {
                id: id,
            },
            include: {
                clashItems: {
                    select: {
                        image: true,
                        id: true,
                        count: true,
                    },
                },
                clashComments: {
                    select: {
                        id: true,
                        comment: true,
                        createdAt: true,
                    },
                    orderBy: {
                        id: "desc",
                    },
                },
            },
        });
        console.log(clash);
        return res
            .status(200)
            .json({ message: "Clash Fetched successfully", data: clash });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const updateClashController = async (req, res) => {
    try {
        const { id } = req.params;
        const payload = clashSchema.parse(req.body);
        // Check for image
        if (req.files && req.files.image) {
            const image = req.files.image;
            const validMsg = imageValidator(image.size, image.mimetype);
            if (validMsg) {
                return res.status(422).json({ errors: { message: validMsg } });
            }
            // Get and delete old image
            const oldImage = await prisma.clash.findUnique({
                where: {
                    id: Number(id),
                },
                select: {
                    image: true,
                    id: true,
                },
            });
            if (oldImage)
                removeImage(oldImage?.image);
            payload.image = await uploadFile(image);
        }
        await prisma.clash.update({
            where: {
                id: Number(id),
            },
            data: {
                title: payload.title,
                description: payload.description,
                image: payload.image,
                expire_at: new Date(payload.expire_at),
            },
        });
        return res.status(201).json({ message: "Clash updated successfully" });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const deleteClashController = async (req, res) => {
    try {
        const { id } = req.params;
        const clash = await prisma.clash.findUnique({
            where: {
                id: Number(id),
            },
        });
        if (!clash)
            return res.status(404).json({ message: "Clash not found" });
        if (clash)
            removeImage(clash?.image);
        await prisma.clash.delete({
            where: {
                id: Number(id),
            },
        });
        return res
            .status(200)
            .json({ message: "Clash deleted successfully", data: clash });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const addClashItemsController = async (req, res) => {
    const { id } = req.body;
    const files = req.files;
    let imgErrors = [];
    const images = files?.["images[]"] || [];
    if (images.length >= 2) {
        images.map((image) => {
            const validMsg = imageValidator(image.size, image.mimetype);
            if (validMsg)
                imgErrors.push(validMsg);
        });
        if (imgErrors.length > 0) {
            return res.status(422).json({ errors: imgErrors });
        }
        let uploadedImages = [];
        images.map((image) => {
            uploadedImages.push(uploadFile(image));
        });
        uploadedImages.map(async (item) => {
            await prisma.clashItem.create({
                data: {
                    image: item,
                    clash_id: Number(id),
                },
            });
        });
        return res.status(201).json({ message: "Clash items added successfully" });
    }
    return res.status(422).json({ errors: ["Please upload both images"] });
};
