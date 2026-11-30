# Guided example — Queue library labels

Create `~/academy-labs/scratch/u6-4/labels/` and save the following as labels.mjs. It uses a simulated printer.

1. Enqueue label L1 twice. Keep one job in the queue.

```js
const queue=new Map();
const receipts=new Map();
function enqueue(key,label){
  if(!queue.has(key))queue.set(key,{label,state:"queued"});
  return queue.get(key);
}
function print(key,dropAcknowledgement){
  const job=queue.get(key);
  if(!receipts.has(key))receipts.set(key,"printer-1");
  job.state=dropAcknowledgement?"reconciling":"ready";
}
enqueue("L1", "Label for the atlas");
enqueue("L1", "Label for the atlas");
console.log(queue.size);
```

Run `node labels.mjs`. It prints 1.

2. Let the printer finish but lose the acknowledgement. Print the saved job state and the receipt count.

```js
print("L1", true);
console.log(queue.get("L1").state, receipts.size);
```

Run the script again. It prints reconciling and 1.

3. Read the existing printer receipt by key before retrying. Give the job a ready state when you find it.

   **Hint.** The receipt map represents a provider that can reconcile an earlier request.

4. Repeat the decision with no access to receipts. Keep the job’s outcome unknown and explain what a user can safely do.

   **Hint.** Avoid enqueuing a second job just to get an answer.
