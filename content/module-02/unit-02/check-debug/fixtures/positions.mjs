// Gives each student a position in the class, best total first.
export function rankClass(students) {
  const sorted = students.sort((a, b) => b.total - a.total);
  return sorted.map((student, index) => ({ id: student.id, position: index + 1 }));
}
