import { promises as fs } from 'fs';
import { FILENAME } from '../constants.js';
import { getFormattedDate, validate } from '../utils.js';
import { getExpenseObject } from '../utils.js';

export const update = async (id, description, amount) => {
    try {
        validate(description, "Description", "string");
        validate(amount, "Amount", "number");

        const expenses = await getExpenseObject();
        const target = expenses.find(expense => expense.id === id);

        if (!target) {
            throw new Error(`Can't find entry with id: ${id}`);
        }

        target["date"] = getFormattedDate();
        target["description"] = description;
        target["amount"] = amount;

        const newHeader = header.join(", ");
        const newRows = expenses.map(expense => header.map(col => expense[col]).join(", ")).join("\n");

        const newContent = newHeader + "\n" + newRows;
        await fs.writeFile(FILENAME, newContent, "utf-8");
        console.log(`Updated expense: #${id}`);
    } catch (error) {
        throw new Error(error);
    }
}