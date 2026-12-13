/**
 * PROPERTY DECORATOR
 * Makes a property mandatory: assigning undefined, null, an empty string
 * or NaN throws a ValidationError with a clear message.
 */

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

// Holds the real values, one small Map per object
const valueStore = new WeakMap<object, Map<string, unknown>>();

function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "number") return Number.isNaN(value);
  return false;
}

export function Required(target: Object, propertyKey: string | symbol): void {
  const className = target.constructor.name;
  const name = String(propertyKey);

  console.log(`[Required] Validation registered for ${className}.${name}`);

  Object.defineProperty(target, propertyKey, {
    get(this: object): unknown {
      return valueStore.get(this)?.get(name);
    },
    set(this: object, value: unknown): void {
      if (isEmpty(value)) {
        throw new ValidationError(`Validation failed: "${name}" is required and cannot be empty.`);
      }
      let values = valueStore.get(this);
      if (!values) {
        values = new Map<string, unknown>();
        valueStore.set(this, values);
      }
      values.set(name, value);
    },
    enumerable: true,
    configurable: true,
  });
}

// Default export as well (used to demonstrate default imports)
export default Required;
