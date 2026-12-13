import { Employee } from "./Employee";
import { EmployeeInfo } from "../types/EmployeeTypes";

/** Manager is an Employee who leads a team. */
export class Manager extends Employee {
  teamName: string;
  private team: Employee[] = [];

  constructor(info: EmployeeInfo, teamName: string) {
    super(info);
    this.teamName = teamName;
  }

  addTeamMember(employee: Employee): void {
    this.team.push(employee);
    console.log(`  ${this.name} added ${employee.name} to team "${this.teamName}".`);
  }

  getTeam(): Employee[] {
    return [...this.team];
  }

  displayTeam(): void {
    console.log(`  Team "${this.teamName}" led by ${this.name} (${this.team.length} members):`);
    this.team.forEach((member) => console.log(`    - ${member.name} (${member.role})`));
  }
}

// Default export as well as the named export above
export default Manager;
