import { Employee } from "../models/Employee";
import Department from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";
import { SalaryInput, SalaryReport } from "../types/EmployeeTypes";

/** EmployeeService – all employee management operations (default export). */
export default class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  // ---------- Employees ----------
  @LogMethod
  addEmployee(employee: Employee): void {
    if (this.findEmployee(employee.id)) {
      console.log(`  Cannot add: employee ID ${employee.id} already exists.`);
      return;
    }
    this.employees.push(employee);
    console.log(`  Added employee: ${employee.name}`);
  }

  @LogMethod
  updateSalary(employeeId: number, newSalary: SalaryInput): boolean {
    const employee = this.findEmployee(employeeId);
    if (!employee) {
      console.log(`  Employee #${employeeId} not found.`);
      return false;
    }
    const amount: number = typeof newSalary === "string" ? parseFloat(newSalary) : newSalary;
    if (Number.isNaN(amount) || amount < 0) {
      console.log(`  Invalid salary value: ${newSalary}`);
      return false;
    }
    const old = employee.salary;
    employee.setSalary(amount);
    console.log(`  ${employee.name}'s salary changed: Rs.${old} -> Rs.${amount}`);
    return true;
  }

  @LogMethod
  removeEmployee(employeeId: number): boolean {
    const index = this.employees.findIndex((e) => e.id === employeeId);
    if (index === -1) {
      console.log(`  Employee #${employeeId} not found.`);
      return false;
    }
    const [removed] = this.employees.splice(index, 1);
    this.departments.forEach((d) => d.removeEmployee(employeeId));
    console.log(`  Removed employee: ${removed.name}`);
    return true;
  }

  findEmployee(employeeId: number): Employee | undefined {
    return this.employees.find((e) => e.id === employeeId);
  }

  getAllEmployees(): Employee[] {
    return [...this.employees];
  }

  // ---------- Departments ----------
  addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`  Department created: ${department.name} (${department.location})`);
  }

  assignToDepartment(employeeId: number, departmentName: string): boolean {
    const employee = this.findEmployee(employeeId);
    const department = this.departments.find((d) => d.name === departmentName);
    if (!employee || !department) {
      console.log(`  Could not assign employee #${employeeId} to "${departmentName}".`);
      return false;
    }
    department.addEmployee(employee);
    console.log(`  ${employee.name} assigned to ${departmentName}`);
    return true;
  }

  getEmployeesByDepartment(departmentName: string): Employee[] {
    const department = this.departments.find((d) => d.name === departmentName);
    return department ? department.getEmployees() : [];
  }

  getDepartments(): Department[] {
    return [...this.departments];
  }

  // ---------- Reports ----------
  calculateTotalPayroll(): number {
    return this.employees.reduce((sum, e) => sum + e.salary, 0);
  }

  generateReport(): SalaryReport {
    const total = this.calculateTotalPayroll();
    const count = this.employees.length;
    const highest = this.employees.reduce<Employee | undefined>(
      (top, e) => (top === undefined || e.salary > top.salary ? e : top),
      undefined
    );
    return {
      totalEmployees: count,
      totalPayroll: total,
      averageSalary: count === 0 ? 0 : Math.round(total / count),
      highestPaid: highest ? highest.name : "N/A",
    };
  }
}
