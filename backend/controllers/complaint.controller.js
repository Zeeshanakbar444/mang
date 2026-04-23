import {asynHandler} from "../lib/asyncHandler.js"

export const getAllComplaint = asynHandler(async (req, res) => {
    try {
        const complaints = await prisma.complaint.findMany({
            include: {
                user: true,
                house: { include: { street: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.status(201).json({message:"complaints fetched",data:complaints});
    } catch (error) {
         res.status(500).json({ message:  error.message});
    }
})



export const createComplaint = asynHandler(async (req, res) => {
    const { subject, description, houseId, userId } = req.body;
    try {
        const complaint = await prisma.complaint.create({
            data: { subject, description, houseId, userId, status: 'OPEN' },
        });
        res.status(201).json( {message:"complaint created",data: complaint});
    } catch (error) {
 res.status(500).json({ message:  error.message});    }
})

export const updateComplaintStatus =asynHandler(async (req, res) => {
    const { status, adminNote } = req.body;
    try {
        const currentComplaint = await prisma.complaint.findUnique({
            where: { id: req.params.id },
        });

        if (!currentComplaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }

        // To CLOSE, an adminNote is required
        if (status === 'CLOSED' && !adminNote && !currentComplaint.adminNote) {
            return res.status(400).json({ message: 'Closing note is required from Admin before closing a complaint.' });
        }

        const complaint = await prisma.complaint.update({
            where: { id: req.params.id },
            data: {
                status,
                adminNote: adminNote || undefined,
            },
        });
        res.status(201).json({ message:"complaint updated", complaint});
    } catch (error) {
         res.status(500).json({ message:  error.message});
    }
})