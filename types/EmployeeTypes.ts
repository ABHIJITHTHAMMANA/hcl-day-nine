/**
 * Shared TypeScript types used across the application.
 * Demonstrates: type aliases, union types, interfaces, optional properties, arrays.
 */

// Type alias with a union of string literals
export type Role = "Developer" | "Tester" | "Designer" | "HR" | "Manager";
export type Status = "active" | "on-leave" | "resigned";

// Union type: a salary can be typed as a number or as a string (e.g. from a form)
export type SalaryInput = number | string;

// Interface with optional property (phone?) and an array property (skills)
export interface EmployeeInfo {
  id: number;
  name: string;
  email: string;
  salary: number;
  role: Role;
  phone?: string; // optional
  skills: string[]; // array
}

// Interface for the payroll report
export interface SalaryReport {
  totalEmployees: number;
  totalPayroll: number;
  averageSalary: number;
  highestPaid: string;
}
