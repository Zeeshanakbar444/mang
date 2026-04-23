import {asynHandler} from "../lib/asyncHandler.js"

export const getAllHouse = asynHandler(async (req, res) => {
    try {
        const houses = await prisma.house.findMany({
            include: { street: true, residents: true },
        });
        res.status(201).json({message:"houses fetched ",data: houses});
    } catch (error) {
         res.status(500).json({ message:  error.message});
    }
})


export const createHouse = asynHandler(async (req, res) => {
    const { houseNumber, streetId } = req.body;
    try {
        const house = await prisma.house.create({
            data: { houseNumber, streetId },
            include: { street: true },
        });
        res.status(201).json({ message:"house created", house});
    } catch (error) {
    res.status(500).json({ message:  error.message});
    }
})


export const updateHouse = asynHandler(async (req, res) => {
    const { houseNumber, streetId } = req.body;
    try {
        const house = await prisma.house.update({
            where: { id: req.params.id },
            data: {
                ...(houseNumber !== undefined && { houseNumber }),
                ...(streetId !== undefined && { streetId }),
            },
            include: { street: true },
        });
        res.status(201).json({message:"house updated",house});
    } catch (error) {
         res.status(500).json({ message:  error.message});
    }
})


export const deleteHouse = asynHandler(async (req, res) => {
    try {
        await prisma.house.delete({ where: { id: req.params.id } });
        res.status(201).json({message:"house deleted"});
    } catch (error) {
       res.status(500).json({ message:  error.message});
    }
})