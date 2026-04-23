import { asynHandler } from "../lib/asyncHandler.js";


export const getAllStreet  = asynHandler( async (req, res) => {
    try {
        const streets = await prisma.street.findMany({
            include: { houses: true },
        });
        res.status(201).json({message:"streets fetched",data:streets});
    } catch (error) {
       res.status(500).json({ message:  error.message});
    }
})



export const createStreet = asynHandler(async (req, res) => {
    const { name } = req.body;
    try {
        const street = await prisma.street.create({
            data: { name },
        });
        res.status(201).json({ message:"street created", street});
    } catch (error) {
        res.status(500).json({ message:  error.message});
    }
})