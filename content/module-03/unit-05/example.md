# Guided example — One class’s attendance

Start a scratch app in `~/academy-labs/scratch/u3-5/attendance/`. Two fictional club members can be Present, Absent or Late. A note can hold up to 40 characters.

1. Create an `app` folder and the following package.json. Install the packages once with `npm install`.

```json
{
  "name": "attendance",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3096"
  },
  "dependencies": {
    "next": "^16",
    "react": "^19",
    "react-dom": "^19"
  }
}
```

2. Save this root layout as `app/layout.jsx`. Save the server page below it as `app/page.jsx`. The server gives the sheet a list of names.

```jsx
export default function Layout({children}){
  return <html lang="en"><body><main>{children}</main></body></html>;
}
```

```jsx
import AttendanceSheet from "./attendance-sheet";
export default function Page() {
  return <><h1>Attendance</h1><AttendanceSheet pupils={["Mina","Jo"]}/></>;
}
```

3. Create `app/attendance-sheet.jsx` with the client sheet below. Read the validator first. Then trace a valid change from the input through state into storage. Trace an invalid change up to the early return.

```jsx
"use client";
import {useEffect, useRef, useState} from "react";
const key = "attendance:club:2026-11-12";
export function validateNote(note) {
  return Array.from(note).length > 40 ? "40 characters max" : "";
}
export default function AttendanceSheet({pupils}) {
  const [rows,setRows] = useState({});
  const [saved,setSaved] = useState(false);
  const notes = useRef([]);
  useEffect(()=>{
    try {
      const stored=JSON.parse(localStorage.getItem(key) ?? "{}");
      const safe=Object.fromEntries(Object.entries(stored).filter(([name,row]) =>
        pupils.includes(name) && ["Present","Absent","Late"].includes(row?.mark) &&
        typeof row.note==="string" && !validateNote(row.note)));
      setRows(safe);
    } catch { setRows({}); }
  },[pupils]);
  function edit(name,patch) {
    const row={mark:"Present",note:"",...rows[name],...patch};
    setRows({...rows,[name]:row});
    if (validateNote(row.note)) { setSaved(false); return; }
    const stored=JSON.parse(localStorage.getItem(key) ?? "{}");
    localStorage.setItem(key,JSON.stringify({...stored,[name]:row}));
    setSaved(true);
  }
  return <><p role="status">{saved?"✓ Saved":""}</p>
    {pupils.map((name,i)=>{
      const row=rows[name] ?? {mark:"Present",note:""}, error=validateNote(row.note);
      return <fieldset key={name}><legend>{name}</legend>
        <label>Attendance for {name}<select value={row.mark} onChange={e=>edit(name,{mark:e.target.value})}>
          {["Present","Absent","Late"].map(m=><option key={m}>{m}</option>)}</select></label>
        <label>Note for {name}<input ref={el=>{notes.current[i]=el;}} value={row.note}
          aria-invalid={error?"true":undefined} aria-describedby={error?"error-"+i:undefined}
          onChange={e=>edit(name,{note:e.target.value})}/></label>
        {error&&<p id={"error-"+i}>{error}</p>}</fieldset>;
    })}
  </>;
}
```

4. Run `npm run dev` and open http://localhost:3096. Mark Mina Late, enter “After lunch”, then reload. The selection and note should return. Type a 41-character note. The input should show the error and storage should still contain “After lunch”.

5. Add one bottom button. Write a pure label function. Two invalid notes give “2 notes to fix ↑”. Clicking it focuses the first invalid note. When the notes are valid, a Done button confirms the review.

   **Hint.** Derive the list of invalid names from the current rows.

6. Register a beforeunload warning only while that list is nonempty. Correct the notes and reload to test that the warning goes away.

   **Hint.** A browser may require a real user gesture. Remove the listener in the effect cleanup.

7. Use the existing input refs to move focus from Mina’s note to Jo’s when Enter is pressed. Verify that pressing Enter in the final row keeps focus on the sheet.

   **Hint.** Try at 360px and use only the keyboard for the last run.
