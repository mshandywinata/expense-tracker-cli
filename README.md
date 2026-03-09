# Expense Tracker CLI

A command-line interface (CLI) tool to manage your expenses efficiently. Track, update, and summarize your spending with ease — all from your terminal.

> Built as a solution for [roadmap.sh - Expense Tracker](https://roadmap.sh/projects/expense-tracker) project.

## Features

- Add new expenses with description and amount
- List all recorded expenses in CSV format
- Update existing expense details
- Delete expenses from your records
- View total expenses with optional monthly filtering
- Robust error handling for file operations and invalid input
- Built-in help with `help` command

## Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher

## Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/expense-tracker-cli.git
cd expense-tracker-cli

# Install dependencies
npm install
```

### Run without installing globally

```bash
node src/index.js <command> [options]
```

## Usage

```bash
node src/index.js <command> [options]
```

### Commands

| Command | Description |
| ------- | ----------- |
| `add` | Add a new expense |
| `list` | List all expenses |
| `summary` | Show total expenses |
| `update` | Update an existing expense |
| `delete` | Delete an expense |
| `help` | Show help message |

### Options

| Flag | Description | Used With |
| ---- | ----------- | --------- |
| `--description <text>` | Description of the expense | `add`, `update` |
| `--amount <number>` | Amount in Rupiah | `add`, `update` |
| `--id <number>` | Expense ID | `update`, `delete` |
| `--month <number>` | Month filter (1-12) | `summary` |

### Examples

```bash
# Add a new expense
node src/index.js add --description "Lunch" --amount 50000

# List all expenses
node src/index.js list

# Show total expenses
node src/index.js summary

# Show expenses for March (month 3)
node src/index.js summary --month 3

# Update an expense
node src/index.js update --id 1 --description "Dinner" --amount 75000

# Delete an expense
node src/index.js delete --id 1

# Show help
node src/index.js help
```

### Sample Output

```text
List Output:
id, date, description, amount
1, 2026-03-09, Lunch, 50000
2, 2026-03-09, Dinner, 75000

Summary Output:
Total: Rp125000
```

## Project Structure

```text
expense-tracker-cli/
├── package.json
├── README.md
└── src/
    ├── index.js              # CLI entry point & command routing
    ├── constants.js          # Configuration constants
    ├── utils.js              # Utility functions
    ├── expense.csv           # Expense data storage
    └── commands/
        ├── add.js            # Add expense command
        ├── list.js           # List expenses command
        ├── update.js         # Update expense command
        ├── delete.js         # Delete expense command
        └── summary.js        # Summary command
```

## How It Works

1. **Command Parsing** — `src/index.js` parses CLI arguments and routes to appropriate commands with validation.
2. **CSV Storage** — `src/expense.csv` stores all expenses in comma-separated format with columns: id, date, description, amount.
3. **Expense Management** — Command files in `src/commands/` handle adding, listing, updating, deleting, and summarizing expenses.
4. **Utility Functions** — `src/utils.js` provides helper functions for file I/O, date formatting, and data parsing.

## Error Handling

The tool handles the following scenarios gracefully:

| Scenario | Behavior |
| -------- | -------- |
| Missing required flags | Shows usage error with required flags |
| Invalid expense ID | Displays "Can't find entry with id" message |
| File not found | Creates expense.csv automatically |
| Invalid month number | Shows error for invalid month filter |
| Invalid amount format | Shows error for non-numeric amounts |

## Data Format

Expenses are stored in CSV format (`src/expense.csv`):

```csv
id, date, description, amount
1, 2026-03-09, Lunch, 50000
2, 2026-03-09, Dinner, 75000
```

**Columns:**
- `id` — Unique identifier (auto-incremented)
- `date` — Transaction date (YYYY-MM-DD format)
- `description` — Expense description
- `amount` — Amount in Rupiah (numeric)

## License

MIT
