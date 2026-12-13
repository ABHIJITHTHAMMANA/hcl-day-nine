/**
 * CLASS DECORATOR
 * Runs once, when the decorated class is defined (not when objects are created).
 */
export function LogClass(constructor: Function): void {
  console.log(`[LogClass] Class decorated successfully.`);
  console.log(`[LogClass] Class name: ${constructor.name}`);
}
