import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";
import { EmployeeInfo, Role, Status } from "../types/EmployeeTypes";

/**
 * Employee class
 * - @LogClass      : class decorator
 * - @Required      : property decorators on id, name and email
 */
@LogClass
export class Employee {
  @Required
  id!: number;

  @Required
  name!: string;

  @Required
  email!: string;

  salary: number;
  role: Role;
  skills: string[];
  phone?: string; // optional property
  department?: string; // optional property
  status: Status = "active";

  constructor(info: EmployeeInfo) {
    this.id = info.id; // validated by @Required
    this.name = info.name; // validated by @Required
    this.email = info.email; // validated by @Required
    this.salary = info.salary;
    this.role = info.role;
    this.skills = info.skills;
    this.phone = info.phone;
  }

  setSalary(salary: number): void {
    if (salary < 0) {
      throw new Error("Salary cannot be negative.");
    }
    this.salary = salary;
  }

  getDetails(): string {
    const phone = this.phone ?? "N/A";
    const dept = this.department ?? "Unassigned";
    return `#${this.id} | ${this.name} | ${this.role} | ${dept} | Rs.${this.salary} | ${this.email} | Phone: ${phone} | ${this.status}`;
  }
}

// (Employee is also exported as a named export above; no default export here on purpose.)
