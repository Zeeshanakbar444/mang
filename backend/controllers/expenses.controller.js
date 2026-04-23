import {asynHandler} from "../lib/asyncHandler.js"



export const getAllExpenses= asynHandler(async (req, res) => {
    try {
        const expenses = await prisma.expense.findMany();
        res.status(201).json({ message:"all expenses fetched",data: expenses});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})


export const createExpenses = asynHandler(async (req, res) => {
    const { title, amount, category, date, description } = req.body;
    try {
        const expense = await prisma.expense.create({
            data: {
                title,
                amount,
                category,
                date: date ? new Date(date) : undefined,
                description,
            },
        });
        res.status(201).json({ message:"expense created", expense});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})