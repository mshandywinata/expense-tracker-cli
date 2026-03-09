import path from 'path';

export const FLAGS = {
    ID: ["-i", "--id"],
    DESCRIPTION: ["-d", "--description"],
    AMOUNT: ["-a", "--amount"],
    MONTH: ["-m", "--month"],
};

export const COMMANDS = ["add", "update", "delete", "list", "summary"];
export const FILENAME = path.join(process.cwd(), "expense.csv");