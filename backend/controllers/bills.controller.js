import { asynHandler } from "../lib/asyncHandler.js"


export const getAllBills = asynHandler(async (req, res) => {
    try {
        const bills = await prisma.bill.findMany({
            include: { house: { include: { street: true } } },
        });
        res.status(201).json( {message:"data fetched ",data: bills});
                // res.json(bills);

    } catch (error) {
        res.status(500).json({ message:  error.message});
    }
})


export const generateBills = asynHandler(async (req, res) => {
    const { amount, dueDate, billingMonth } = req.body;
    try {
        const houses = await prisma.house.findMany();
        if (houses.length === 0) {
            return res.status(400).json({ message: 'No houses found to generate bills for.' });
        }

        const billingDate = new Date(billingMonth);
        billingDate.setDate(1);
        billingDate.setHours(0, 0, 0, 0);

        const due = new Date(dueDate);

        // Check if bills already exist for this month to avoid duplicates
        const existingBills = await prisma.bill.findFirst({
            where: {
                billingMonth: billingDate
            }
        });

        if (existingBills) {
            return res.status(400).json({ message: 'Bills for this month have already been generated.' });
        }

        const billData = houses.map((house) => ({
            amount: amount,
            dueDate: due,
            billingMonth: billingDate,
            houseId: house.id,
            status: 'UNPAID'
        }));

        const result = await prisma.bill.createMany({
            data: billData,
            skipDuplicates: true,
        });

        res.status(201).json({
            message: `Generated ${result.count} bills`,
            count: result.count
        });
    } catch (error) {
        console.error('Billing generation error:', error);
        res.status(500).json({ message: error.message });
    }
})


export const  updateStatus = asynHandler(async (req, res) => {
    const { status, paidAt } = req.body;
    try {
        const bill = await prisma.bill.update({
            where: { id: req.params.id },
            data: {
                status,
                paidAt: status === 'PAID' ? new Date(paidAt || Date.now()) : null,
            },
        });
        res.status(201).json({message:"status updated" ,data: bill});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})