import { promises as fs } from "fs";
import { FILENAME } from "../constants.js";

export const list = async () => {
    try {
        try {
            await fs.access(FILENAME);
        } catch {
            throw Error("There is no entry yet");
        }

        const content = await fs.readFile(FILENAME, "utf-8");
        const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

        if (lines.length <= 1) {
            throw Error("No expenses to show");
        }

        const header = lines[0].split(", ").map(h => h.trim());
        const rows = lines.slice(1).map(line => line.split(",").map(c => (c ?? "").trim()));

        // compute column widths (keep small and simple)
        const widths = header.map((h, i) => {
            const maxCell = rows.reduce((max, r) => Math.max(max, String(r[i] ?? "").length), 0);
            return Math.max(String(h).length, maxCell);
        });

        const amountCol = header.findIndex(h => h.toLowerCase() === "amount");

        // helper formatters
        const pad = (s, w, right = false) => right ? String(s).padStart(w) : String(s).padEnd(w);
        const fmtAmount = (cell) => {
            const n = Number(cell);
            if (Number.isFinite(n)) return Number.isInteger(n) ? `Rp${n}` : `$${n.toFixed(2)}`;
            return cell;
        };

        // print header with "# " prefix
        const headerLine = "# " + header.map((h, i) => pad(h, widths[i], false)).join("  ");
        console.log(headerLine);

        // print rows
        for (const r of rows) {
            const line = "# " + r.map((cell, i) => {
                if (i === amountCol) return pad(fmtAmount(cell), widths[i], true);
                return pad(cell, widths[i], false);
            }).join("  ");
            console.log(line);
        }
    } catch (error) {
        throw new Error(error);
    }
}