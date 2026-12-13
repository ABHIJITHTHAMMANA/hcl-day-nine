"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
/**
 * CLASS DECORATOR
 * Runs once, when the decorated class is defined (not when objects are created).
 */
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated successfully.`);
    console.log(`[LogClass] Class name: ${constructor.name}`);
}
