// Which term are we in today, and which pupils match a search?
export type Term = { name: string; startsOn: string; endsOn: string };
export type Pupil = { id: string; name: string };

export function currentTerm(now: Date, terms: Term[]): Term | null {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (const term of terms) {
    const start = new Date(term.startsOn);
    const end = new Date(term.endsOn);
    if (today >= start && today <= end) return term;
  }
  return null;
}

export function findPupils(list: Pupil[], query: string): Pupil[] {
  return list.filter((pupil) => pupil.name.toLowerCase().includes(query.toLowerCase()));
}
