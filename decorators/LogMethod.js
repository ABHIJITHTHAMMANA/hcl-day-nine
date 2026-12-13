"use strict";
/**
 * METHOD DECORATOR
 * Wraps the original method so a message is displayed every time it runs.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
// Shows primitives as JSON and objects as <ClassName>
function formatArg(arg) {
    if (typeof arg === "object" && arg !== null) {
        return `<${arg.constructor.name}>`;
    }
    return JSON.stringify(arg);
}
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    const className = target.constructor.name;
    const methodName = String(propertyKey);
    console.log(`[LogMethod] Method decorated: ${className}.${methodName}()`);
    descriptor.value = function (...args) {
        console.log(`[LogMethod] Executing method: ${methodName}(${args.map(formatArg).join(", ")})`);
        const result = originalMethod.apply(this, args);
        console.log(`[LogMethod] Method ${methodName} finished.`);
        return result;
    };
    return descriptor;
}
