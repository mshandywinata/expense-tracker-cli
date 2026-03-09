import { promises as fs } from 'fs';
import { FILENAME } from './constants.js';

export const validate = (value, fieldName, type, required = true) => {
    if (required && (value === undefined || value === null || value === "")) {
        throw new Error(`${fieldName} is required`);
    }

    if (!required && (value === undefined || value === null || value === "")) {
        return true;
    }

    if (type === 'string') {
        if (typeof value !== 'string') {
            throw new Error(`${fieldName} must be a string`);
        }
        if (value.trim() === "") {
            throw new Error(`${fieldName} cannot be empty`);
        }
    }

    if (type === 'number') {
        const num = Number(value);
        if (isNaN(num)) {
            throw new Error(`${fieldName} must be a valid number`);
        }
        if (num <= 0) {
            throw new Error(`${fieldName} must be a positive number`);
        }
    }

    if (type === 'integer') {
        const num = parseInt(value, 10);
        if (isNaN(num) || num.toString() !== value.toString()) {
            throw new Error(`${fieldName} must be an integer`);
        }
        if (num <= 0) {
            throw new Error(`${fieldName} must be a positive integer`);
        }
    }

    return true;
}

export const getArg = (flag, defaultValue) => {
    const index = args.indexOf(flag);

    if (index === -1) return defaultValue;

    const value = args[index + 1];
    
    if (value === undefined || value.startsWith("--")) {
        throw new Error(`Missing value for ${flag}`);
    }

    return value;
}

export const getFlag = (names, argv = process.argv.slice(2)) => {
    for (const n of names) {
        const i = argv.indexOf(n);
        if (i !== -1) return argv[i + 1];
    }
    return undefined;
}

export const initExpense = async () => {
    try {
        const data = "id, date, description, amount\n";
        await fs.writeFile(FILENAME, data, "utf-8");
    } catch (error) {
        throw new Error(`Failed to initialize expense file: ${error}`);
    }
}

export const getFormattedDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${date}`;
}

export const getId = async () => {
    try {
        const content = await fs.readFile(FILENAME, "utf8").catch(err => {
            if (err.code === "ENOENT") return "";
            throw err;
        });

        const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        if (lines.length === 0) return 1;

        // drop header if present
        const dataRows = lines[0].toLowerCase().includes("id") ? lines.slice(1) : lines;
        if (dataRows.length === 0) return 1;

        const ids = dataRows.map(row => {
            const first = (row.split(",")[0] || "").trim();
            const n = parseInt(first, 10);
            return Number.isNaN(n) ? 0 : n;
        });

        const maxId = ids.length ? Math.max(...ids) : 0;
        return maxId + 1;
    } catch (error) {
        throw new Error(`Failed to generate id: ${error}`);
    }
}

export const getExpenseObject = async () => {
    const content = await fs.readFile(FILENAME, 'utf-8');
    const lines = content.split("\n");
    const header = lines[0].split(",").map(c => c.trim());
    const rows = lines.slice(1).filter(line => line.trim() !== "").map(line => line.split(",").map(c => (c ?? "").trim()));
    
    const expenses = rows.map(row => {
        const expense = {};

        header.forEach((column, index) => {
            expense[column] = row[index];
        });

        return expense;
    });

    return expenses;
}

export const showHelp = () => {
    console.log(`
Expense Tracker CLI - Manage your expenses efficiently

Usage:
  expense <command> [options]

Commands:
  add              Add a new expense
  list             List all expenses
  summary          Show total expenses (optionally filtered by month)
  update           Update an existing expense
  delete           Delete an expense
  help             Show this help message

Options:
  --description    Description of the expense (for add/update)
  --amount         Amount in Rupiah (for add/update)
  --id             Expense ID (for update/delete)
  --month          Month filter in number format (for summary, e.g., 3 for March)

Examples:
  expense add --description "Lunch" --amount 50000
  expense list
  expense summary
  expense summary --month 3
  expense update --id 1 --description "Dinner" --amount 75000
  expense delete --id 1
  expense help
`);
};
