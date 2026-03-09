import { promises as fs } from 'fs';
import { FILENAME } from '../constants.js';
import { getExpenseObject } from '../utils.js';

// delete is reserved keyword
export const remove = async (id) => {
    try {
        const expenses = await getExpenseObject();
        const target = expenses.find(expense => expense.id === id);

        if (!target) {
            throw new Error(`Can't find entry with id: ${id}`);
        }

        const filteredExpenses = expenses.filter(expense => expense.id !== id);

        const newHeader = header.join(", ");
        const newRows = filteredExpenses.map(expense => header.map(col => expense[col]).join(", ")).join("\n");

        const newContent = newHeader + "\n" + newRows;
        await fs.writeFile(FILENAME, newContent, "utf-8");
        console.log(`Deleted expense: #${id}`);
    } catch (error) {
        throw new Error(error);
    }
}