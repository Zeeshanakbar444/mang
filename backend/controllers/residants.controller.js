import { asynHandler } from "../lib/asyncHandler.js";
import admin from 'firebase-admin';
export const getAll = asynHandler(async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: { house: { include: { street: true } } },
        });
        res.status(201).json({message:"users fetched ",data:users});
    } catch (error) {
       res.status(500).json({ message:  error.message});
    }
})


export const createResidant = asynHandler(async (req, res) => {
    const { id, fullName, phoneNumber, email, residentType, houseId } = req.body;
    try {
        let dataObj = { fullName, phoneNumber, email, residentType, houseId}
        const userCount = await prisma.user.count();
        const role = userCount === 0 ? 'ADMIN' : (req.body.role || 'MEMBER');

        const user = await prisma.user.upsert({
            where: { id },
            update: {
               ...dataObj
            },
            create: {
                id,
                role,
                ...dataObj
            },
        });
        res.status(201).json({message:"user created",user});
    } catch (error) {
 res.status(500).json({ message:  error.message});
    }
})

export const getSingleUser  = asynHandler( async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id },
            include: {
                house: { include: { street: true } },
                complaints: true
            },
        });
        if (!user) return res.status(400).json({ message: 'User not found' });
        res.status(201).json({message:"user fetched",data:user});
    } catch (error) {
        res.status(500).json({ message:  error.message});
    }
})



export const updateUser = asynHandler(async (req, res) => {
    const { fullName, phoneNumber, email, residentType, houseId, role } = req.body;
    try {
        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: {
                ...(fullName !== undefined && { fullName }),
                ...(phoneNumber !== undefined && { phoneNumber }),
                ...(email !== undefined && { email }),
                ...(residentType !== undefined && { residentType }),
                ...(houseId !== undefined && { houseId }),
                ...(role !== undefined && { role }),
            },
            include: { house: { include: { street: true } } },
        });
        res.status(201).json({message:"user updated",user});
    } catch (error) {
         res.status(500).json({ message:  error.message});
    }
})


export const deleteUser = asynHandler(async (req, res) => {
    const { id } = req.params;
    try {
        // 1. Delete from Firebase Authentication (ignore if user doesn't exist there)
        try {
            await admin.auth().deleteUser(id);
        } catch (firebaseErr) {
            // user-not-found is acceptable (e.g. seeded users without Firebase account)
            if (firebaseErr.code !== 'auth/user-not-found') {
                return res.status(500).json({ message: `Firebase deletion failed: ${firebaseErr.message}` });
            }
        }

        // 2. Delete from Prisma database
        await prisma.user.delete({ where: { id } });

        res.status(201).json({message:"user deleted"});
    } catch (error) {
 res.status(500).json({ message:  error.message});
    }
})