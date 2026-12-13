"use strict";
/**
 * PROPERTY DECORATOR
 * Makes a property mandatory: assigning undefined, null, an empty string
 * or NaN throws a ValidationError with a clear message.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationError = void 0;
exports.Required = Required;
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
exports.ValidationError = ValidationError;
// Holds the real values, one small Map per object
const valueStore = new WeakMap();
function isEmpty(value) {
    if (value === undefined || value === null)
        return true;
    if (typeof value === "string")
        return value.trim() === "";
    if (typeof value === "number")
        return Number.isNaN(value);
    return false;
}
function Required(target, propertyKey) {
    const className = target.constructor.name;
    const name = String(propertyKey);
    console.log(`[Required] Validation registered for ${className}.${name}`);
    Object.defineProperty(target, propertyKey, {
        get() {
            return valueStore.get(this)?.get(name);
        },
        set(value) {
            if (isEmpty(value)) {
                throw new ValidationError(`Validation failed: "${name}" is required and cannot be empty.`);
            }
            let values = valueStore.get(this);
            if (!values) {
                values = new Map();
                valueStore.set(this, values);
            }
            values.set(name, value);
        },
        enumerable: true,
        configurable: true,
    });
}
// Default export as well (used to demonstrate default imports)
exports.default = Required;
