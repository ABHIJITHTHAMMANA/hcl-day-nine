/**
 * METHOD DECORATOR
 * Wraps the original method so a message is displayed every time it runs.
 */

// Shows primitives as JSON and objects as <ClassName>
function formatArg(arg: unknown): string {
  if (typeof arg === "object" && arg !== null) {
    return `<${arg.constructor.name}>`;
  }
  return JSON.stringify(arg);
}

export function LogMethod(
  target: Object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;
  const className = target.constructor.name;
  const methodName = String(propertyKey);

  console.log(`[LogMethod] Method decorated: ${className}.${methodName}()`);

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[LogMethod] Executing method: ${methodName}(${args.map(formatArg).join(", ")})`);
    const result = originalMethod.apply(this, args);
    console.log(`[LogMethod] Method ${methodName} finished.`);
    return result;
  };

  return descriptor;
}
