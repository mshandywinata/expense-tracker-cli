import { initExpense, getFormattedDate, getId, validate } from "../utils.js"
import { promises as fs } from 'fs';
import { FILENAME } from "../constants.js";

export const add = async (description, amount) => {
    try {
        try {
            await fs.access(FILENAME);
        } catch {
            await initExpense();
        }

        validate(description, "Description", "string");
        validate(amount, "Amount", "number");

        const id = await getId();
        const fullDate = getFormattedDate();
        const entry = `${id}, ${fullDate}, ${description}, ${amount}\n`;

        await fs.appendFile(FILENAME, entry, "utf-8");
        console.log(`Added expense: #${id}`);
    } catch (error) {
        throw new Error(error);
    }
}
