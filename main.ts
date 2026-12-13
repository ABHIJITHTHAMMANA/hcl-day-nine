// ----- Imports -----
// Named imports
import { Employee } from "./models/Employee";
import { Manager } from "./models/Manager";
// Default imports
import Department from "./models/Department";
import EmployeeService from "./services/EmployeeService";
// Default + named import from the same module
import Required, { ValidationError } from "./decorators/Required";
// Types
import { EmployeeInfo, Role, SalaryInput, SalaryReport } from "./types/EmployeeTypes";

function heading(title: string): void {
  console.log(`\n==================== ${title} ====================`);
}

// ---------- 1. TypeScript types demo ----------
function typesDemo(): void {
  heading("1. TypeScript Types");

  // Primitive types
  const companyName: string = "TechNova Solutions";
  const employeeCount: number = 5;
  const isHiring: boolean = true;
  console.log(`Primitives -> ${companyName}, ${employeeCount} employees, hiring: ${isHiring}`);

  // Arrays
  const roles: Role[] = ["Developer", "Tester", "Designer", "HR", "Manager"];
  const salaries: number[] = [45000, 52000, 61000];
  console.log(`Arrays -> roles: [${roles.join(", ")}], salaries: [${salaries.join(", ")}]`);

  // Object (inline type) with an optional property
  const office: { city: string; floors: number; parking?: boolean } = { city: "Hyderabad", floors: 4 };
  console.log(`Object -> ${office.city}, ${office.floors} floors, parking: ${office.parking ?? "unknown"}`);

  // Interface + optional property
  const info: EmployeeInfo = { id: 0, name: "Sample", email: "s@x.com", salary: 1, role: "HR", skills: [] };
  console.log(`Interface -> EmployeeInfo has phone? ${info.phone === undefined ? "no (optional)" : "yes"}`);

  // Union type
  const bonus: SalaryInput = "5000";
  const bonus2: SalaryInput = 7500;
  console.log(`Union -> SalaryInput can be "${bonus}" (string) or ${bonus2} (number)`);

  // Function parameter and return types
  const annualSalary = (monthly: number, months: number = 12): number => monthly * months;
  console.log(`Functions -> annual salary of 30000/month = ${annualSalary(30000)}`);
}

// ---------- Application ----------
typesDemo();

const service = new EmployeeService();

heading("2. Departments");
const engineering = new Department("Engineering", "Hyderabad");
const hr = new Department("Human Resources", "Vijayawada");
service.addDepartment(engineering);
service.addDepartment(hr);

heading("3. Property Decorator @Required – validation");
console.log(`(default import "Required" is a ${typeof Required})`);

const invalidTests: Array<{ label: string; info: EmployeeInfo }> = [
  {
    label: "Empty name",
    info: { id: 101, name: "", email: "x@technova.com", salary: 30000, role: "Developer", skills: [] },
  },
  {
    label: "Empty email",
    info: { id: 102, name: "Kiran", email: "   ", salary: 30000, role: "Tester", skills: [] },
  },
  {
    label: "Missing ID (NaN)",
    info: { id: NaN, name: "Meena", email: "meena@technova.com", salary: 30000, role: "Designer", skills: [] },
  },
];

invalidTests.forEach(({ label, info }) => {
  try {
    new Employee(info);
    console.log(`  [${label}] Employee created (unexpected)`);
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log(`  [${label}] ${error.name}: ${error.message}`);
    } else {
      throw error;
    }
  }
});

heading("4. Creating valid employees and a manager");
const manager = new Manager(
  { id: 1, name: "Ravi Kumar", email: "ravi@technova.com", salary: 95000, role: "Manager", skills: ["Leadership", "Planning"], phone: "9876543210" },
  "Platform Team"
);
const emp1 = new Employee({ id: 2, name: "Abhijith", email: "abhijith@technova.com", salary: 55000, role: "Developer", skills: ["TypeScript", "Node.js"] });
const emp2 = new Employee({ id: 3, name: "Sneha", email: "sneha@technova.com", salary: 48000, role: "Tester", skills: ["Selenium"], phone: "9123456780" });
const emp3 = new Employee({ id: 4, name: "Divya", email: "divya@technova.com", salary: 42000, role: "HR", skills: ["Recruitment"] });
console.log("Valid employees created: " + [manager, emp1, emp2, emp3].map((e) => e.name).join(", "));

heading("5. Method Decorator @LogMethod – addEmployee()");
service.addEmployee(manager);
service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(emp3);
service.addEmployee(emp1); // duplicate ID

heading("6. Assign employees to departments");
service.assignToDepartment(1, "Engineering");
service.assignToDepartment(2, "Engineering");
service.assignToDepartment(3, "Engineering");
service.assignToDepartment(4, "Human Resources");
service.assignToDepartment(99, "Engineering"); // does not exist
engineering.setManager(manager);

heading("7. Manager and team");
manager.addTeamMember(emp1);
manager.addTeamMember(emp2);
manager.displayTeam();
console.log(`  Engineering manager: ${engineering.manager?.name ?? "none"}`);

heading("8. Method Decorator @LogMethod – updateSalary()");
service.updateSalary(2, 60000);       // number
service.updateSalary(3, "52000");     // string (union type)
service.updateSalary(2, -100);        // invalid
service.updateSalary(50, 40000);      // employee not found

heading("9. Employee list");
service.getAllEmployees().forEach((e) => console.log("  " + e.getDetails()));

heading("10. Employees by department");
["Engineering", "Human Resources"].forEach((deptName) => {
  const list = service.getEmployeesByDepartment(deptName);
  console.log(`  ${deptName} (${list.length}): ${list.map((e) => e.name).join(", ")}`);
});

heading("11. Remove an employee");
service.removeEmployee(4);
console.log(`  HR department now has ${hr.getEmployeeCount()} employees`);

heading("12. Payroll report");
const report: SalaryReport = service.generateReport();
console.log(`  Total employees : ${report.totalEmployees}`);
console.log(`  Total payroll   : Rs.${report.totalPayroll}`);
console.log(`  Average salary  : Rs.${report.averageSalary}`);
console.log(`  Highest paid    : ${report.highestPaid}`);
