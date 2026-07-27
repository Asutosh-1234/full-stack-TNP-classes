
console.log("1. [Sync] Script start - Pushed directly to the Call Stack.");

// 1. Macrotask (Macrotask Queue / Callback Queue)
// setTimeout, setInterval, setImmediate, I/O tasks.
setTimeout(() => {
  console.log("6. [Macrotask] setTimeout callback - Runs in the next event loop tick after Microtasks are done.");
}, 0);

// 2. Microtask (Microtask Queue)
// Promises (.then/.catch/finally), queueMicrotask, process.nextTick.
// Microtasks have a higher priority than Macrotasks.
Promise.resolve()
  .then(() => {
    console.log("4. [Microtask] Promise 1 handler - Pushed to the Microtask Queue. Runs as soon as current sync execution completes.");
  })
  .then(() => {
    console.log("5. [Microtask] Promise 2 handler - Runs next because the Microtask queue must be completely empty before yielding.");
  });

// 3. Synchronous Function Execution
// Functions are pushed onto the Call Stack when called, and popped off when they return.
function firstFunction() {
  console.log("2. [Sync] Inside firstFunction - Pushed to Call Stack.");
  secondFunction();
  console.log("2b. [Sync] Back in firstFunction - Call Stack is popping functions off.");
}

function secondFunction() {
  console.log("2a. [Sync] Inside secondFunction - Pushed on top of firstFunction in the Call Stack.");
}

firstFunction();

console.log("3. [Sync] Script end - The synchronous execution stack is now empty. The Event Loop can now check the queues.");
