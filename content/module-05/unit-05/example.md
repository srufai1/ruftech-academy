# Guided example — Correct a printed concert programme

Create `~/academy-labs/scratch/u5-5/concert/` and put the following code in concert.mjs.

1. Issue the first running order. Try editing it. Print the refusal and inspect the original issue. It still has Strings and Choir.

```js
const published=[];
const history=[];
let draft=["Strings","Choir"];
let locked=false;

function issue(){
  if(locked)throw new Error("Running order is locked");
  const programme={id:"concert-"+(published.length+1),acts:[...draft]};
  published.push(programme);
  locked=true;
  return programme.id;
}
function edit(index,act){
  if(locked)throw new Error("Running order is locked");
  draft[index]=act;
}
function sendBack(producer,reason){
  const note=reason.trim();
  if(!producer||note.length<1||note.length>500)throw new Error("Producer and reason required");
  history.push({reason:note,affected:draft.map((_,i)=>i+1)});
  locked=false;
}
function read(id){
  return structuredClone(published.find(p=>p.id===id)??null);
}


const first = issue();
try { edit(1, "Dance"); }
catch (error) { console.log(error.message); }
console.log(read(first));
```

Run `node concert.mjs`. It prints the lock and issue concert-1.

2. Let the producer return the whole order. Print the event and check its reason and both affected acts.

```js
sendBack(true, "The choir cannot attend");
console.log(history.at(-1));
```

3. Replace the second act with Dance and issue a new version.

   **Hint.** The producer’s return unlocks the draft. Publication creates a new copy.

4. Read both programmes by ID. Check that concert-1 still has Choir and the new issue has Dance. Explain what would happen if both issues held a reference to the same array.

   **Hint.** Compare values and IDs. The return event still names both acts.
