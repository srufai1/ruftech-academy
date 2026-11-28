// The header printed at the top of a pupil's report card for one term.
export type Student = { id: number; firstName: string; lastName: string; status: "active" | "withdrawn" | "alumni" };
export type Membership = { studentId: number; classId: number; termIds: number[]; endedOn: string | null };
export type SchoolClass = { id: number; name: string };

export function reportHeader(student: Student, memberships: Membership[], classes: SchoolClass[], termId: number) {
  const name = `${student.firstName} ${student.lastName}`;
  if (student.status !== "active") return { name, className: null };
  const current = memberships.find((m) => m.studentId === student.id && m.endedOn === null);
  const schoolClass = classes.find((c) => c.id === current?.classId);
  return { name, className: schoolClass?.name ?? null };
}
