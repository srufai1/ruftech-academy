# Guided example — Limit print credits

Create `~/academy-labs/scratch/u6-5/print-credits/` and save credits.mjs. The exercise gives each desk two previews per ten-second window.

1. Build the desk allowance. Use a clock value supplied by the caller.

```js
function createDeskCredits(){
 const budgets=new Map();
 return function take(desk,nowMs){
  const duration=10000;
  const window=Math.floor(nowMs/duration);
  const previous=budgets.get(desk);
  const count=previous?.window===window?previous.count:0;
  if(count>=2)return {allowed:false,retryAfterMs:(window+1)*duration-nowMs};
  budgets.set(desk,{window,count:count+1});
  return {allowed:true,retryAfterMs:0};
 };
}
const take = createDeskCredits();
```

2. Use milliseconds for the seconds 0, 1 and 2. Add these lines and run `node credits.mjs`. The first two calls succeed, and the third waits 8,000 ms.

```js
console.log(take("Desk A", 0));
console.log(take("Desk A", 1000));
console.log(take("Desk A", 2000));
```

3. At 2,000 ms, make a request for Desk B. Predict its response before running it.

   **Hint.** Desk B uses a different map entry.

4. At exactly 10,000 ms, try Desk A again. Compare it with one millisecond earlier.

   **Hint.** Inspect the number returned by Math.floor for each timestamp.
