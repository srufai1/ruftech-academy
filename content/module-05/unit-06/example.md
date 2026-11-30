# Guided example — Publish a sports fixture

Create `~/academy-labs/scratch/u5-6/fixtures/` and put the following code in publish.mjs.

1. The first published fixture starts at 10:00. Read it by the returned issue ID.

```js
const live={home:"Gold",away:"Blue",kickoff:"10:00"};
const printed=new Map();

function preview(){
  return structuredClone(live);
}
function issue(){
  const id="fixture-"+(printed.size+1);
  printed.set(id,{...preview(),id});
  return id;
}
function reprint(id){
  return structuredClone(printed.get(id)??null);
}

const first = issue();
console.log(reprint(first));
```

Run `node publish.mjs`. The object contains fixture-1 and 10:00.

2. Correct the live kickoff. Read Preview.

```js
live.kickoff = "11:00";
console.log(preview());
```

Run the script again. The preview shows 11:00.

3. Reprint fixture-1 from the same run. Verify it still has 10:00.

   **Hint.** Use the saved issue ID and compare the kickoff fields.

4. Issue the correction and read both IDs. Verify the original kickoff stays 10:00 and the updated issue shows 11:00.

   **Hint.** Print both IDs and both objects. If both display 11:00, check whether creation copied an object or shared it.
