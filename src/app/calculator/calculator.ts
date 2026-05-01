import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class CalculatorComponent {
  viewMode: 'teacher' | 'student' = 'teacher';
  
  // Teacher Inputs
  rollNo: string = '';
  name: string = '';
  os: number = 0;
  python: number = 0;
  webUser: number = 0;
  uiux: number = 0;
  networks: number = 0;
  attendance: number = 0;

  searchRoll: string = '';
  foundStudent: any = null;
  allStudents: any[] = [];

  // Helper to get grade for each subject
  getSubjectGrade(m: number): string {
    if (m >= 90) return 'A+';
    if (m >= 80) return 'A';
    if (m >= 60) return 'B';
    if (m >= 40) return 'C';
    return 'F';
  }

  saveData() {
    const totalMarks = this.os + this.python + this.webUser + this.uiux + this.networks;
    const avg = totalMarks / 5;
    
    // Logic: Pass if Average >= 40 AND Attendance >= 75
    const status = (avg >= 40 && this.attendance >= 75) ? 'PASS' : 'FAIL';

    this.allStudents.push({
      id: this.rollNo,
      name: this.name,
      marks: {
        os: { val: this.os, grade: this.getSubjectGrade(this.os) },
        py: { val: this.python, grade: this.getSubjectGrade(this.python) },
        web: { val: this.webUser, grade: this.getSubjectGrade(this.webUser) },
        ui: { val: this.uiux, grade: this.getSubjectGrade(this.uiux) },
        net: { val: this.networks, grade: this.getSubjectGrade(this.networks) }
      },
      avg: avg.toFixed(2),
      att: this.attendance,
      res: status
    });

    alert('Results saved for ' + this.name);
    this.resetForm();
  }

  resetForm() {
    this.rollNo = ''; this.name = ''; this.os = 0; this.python = 0;
    this.webUser = 0; this.uiux = 0; this.networks = 0; this.attendance = 0;
  }

  findResult() {
    this.foundStudent = this.allStudents.find(s => s.id === this.searchRoll);
    if (!this.foundStudent) alert('Roll Number not found!');
  }
}
