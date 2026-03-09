import { getExpenseObject, validate } from '../utils.js';

export const summary = async (month = 0) => {
    try {
        const expenses = await getExpenseObject();
        let sum = expenses.reduce((acc, curr) => acc + parseInt(curr.amount), 0);

        if (month) {
            validate(month, "Month", "integer", false);

            month = parseInt(month);
            const filteredExpenses = expenses.filter(expense => parseInt(expense.date.split("-")[1]) === month);
            sum = filteredExpenses.reduce((acc, curr) => acc + parseInt(curr.amount), 0);
        }

        console.log(`Total: Rp${sum}`);
    } catch (error) {
        throw new Error(error);
    }
}