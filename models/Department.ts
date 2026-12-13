import { Employee } from "./Employee";
import type { Manager } from "./Manager";

/** Department class – exported as the DEFAULT export of this module. */
export default class Department {
  name: string;
  location: string;
  manager?: Manager; // optional
  private employees: Employee[] = [];

  constructor(name: string, location: string) {
    this.name = name;
    this.location = location;
  }

  addEmployee(employee: Employee): void {
    this.employees.push(employee);
    employee.department = this.name;
  }

  removeEmployee(employeeId: number): boolean {
    const index = this.employees.findIndex((e) => e.id === employeeId);
    if (index === -1) return false;
    this.employees[index].department = undefined;
    this.employees.splice(index, 1);
    return true;
  }

  setManager(manager: Manager): void {
    this.manager = manager;
  }

  getEmployees(): Employee[] {
    return [...this.employees];
  }

  getEmployeeCount(): number {
    return this.employees.length;
  }
}
