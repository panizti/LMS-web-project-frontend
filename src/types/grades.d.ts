export interface GradeDto {
  studentId: string;
  courseId: string;
  grade: number;
  term?: string;
}

export interface GradeResponse {
  _id: string;
  id?: string;
  studentId: string;
  courseId: string;
  grade: number;
  term?: string;
}

export interface TranscriptCourse {
  courseId: string;
  courseTitle: string;
  courseCode: string;
  units: number;
  grade: number;
  status: "قبول" | "مردود";
}

export interface TranscriptTerm {
  term: string;
  courses: TranscriptCourse[];
  gpa: number;
  units: number;
}

export interface Transcript {
  terms: TranscriptTerm[];
  totalGPA: number;
  totalUnits: number;
  totalCourses: number;
}
