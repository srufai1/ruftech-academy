# Guided example — Publish a choir list

Create `~/academy-labs/scratch/u5-4/choir/` and save the following as choir.mjs.

1. Create a draft and a separate history of published editions. Make two changes and inspect the public list before publishing.

```js
function makeChoir(){
  const draft=new Map();
  const editions=[];
  return {
    edit(name,part){draft.set(name,part);},
    published(){return structuredClone(editions.at(-1)??null);},
    publish(){
      const voices=[...draft].map(([name,part])=>({name,part}));
      if(voices.length!==2 || voices.some(v=>!["alto","soprano","tenor"].includes(v.part))){
        return "Check the full list";
      }
      const id=editions.length+1;
      editions.push({id,voices});
      return id;
    },
    history(){return structuredClone(editions);}
  };
}

const choir = makeChoir();
choir.edit("Mina", "alto");
choir.edit("Jo", "tenor");
console.log(choir.published());
```

Run `node choir.mjs`. The public list is null.

2. Publish both entries together. Add these lines and run the same command. The result is edition 1 with two voices.

```js
console.log(choir.publish());
console.log(choir.published());
```

3. Change Mina’s part in the draft without publishing. Check the existing public list again.

   **Hint.** Read the part from published() before you request another edition.

4. Publish edition 2 and compare it with edition 1 in history(). Then enter an unknown part and try publishing. Confirm the refusal keeps edition 2 current.

   **Hint.** Validate the full copy before appending a new edition.
