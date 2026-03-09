#!/usr/bin/env node

import { getFlag, showHelp } from "./utils.js";
import { FLAGS } from "./constants.js";
import { add } from "./commands/add.js";
import { list } from "./commands/list.js";
import { update } from "./commands/update.js";
import { remove } from "./commands/delete.js";
import { summary } from "./commands/summary.js";

const args = process.argv.slice(2);

const main = async () => {
    const command = args[0];

    switch (command) {
        case "add": {
            try {
                const description = getFlag(FLAGS.DESCRIPTION);
                const amount = getFlag(FLAGS.AMOUNT);
    
                if (!description || !amount) {
                    throw new Error("Usage: add --description <text> --amount <number>");
                }
                try {
                    await add(description, amount);
                } catch (error) {
                    console.log(error.message);
                }
            } catch (error) {
                console.log(error.message);
            }
            break;
        };
        case "list": {
            try {
                await list();
            } catch (error) {
                console.log(error.message);
            }
            break;
        };
        case "update": {
            try {
                const id = getFlag(FLAGS.ID);
                const description = getFlag(FLAGS.DESCRIPTION);
                const amount = getFlag(FLAGS.AMOUNT);

                if (!id || !description || !amount) {
                    throw new Error("Usage: update --id <number> --description <text> --amount <number>");
                }

                await update(id, description, amount);
            } catch (error) {
                console.log(error.message);
            }
            break;
        };
        case "delete": {
            try {
                const id = getFlag(FLAGS.ID);

                if (!id) {
                    throw new Error("Usage: delete --id <number>");
                }

                await remove(id);
            } catch (error) {
                console.log(error.message);
            }
        };
        case "summary": {
            try {
                const month = getFlag(FLAGS.MONTH);
                await summary(month);
            } catch (error) {
                
            }
        };
        default:
            showHelp();
    }
}

main();
