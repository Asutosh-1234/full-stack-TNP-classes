// 1. Error-First Callback Pattern (Traditional Node.js way)
// The first parameter of the callback is reserved for the error object.
function divideNumbersCallback(a, b, cb) {
  setTimeout(() => {
    if (b === 0) {
      cb(new Error("Cannot divide by zero (Callback)"));
    } else {
      cb(null, a / b);
    }
  }, 1000);
}

divideNumbersCallback(10, 0, (err, result) => {
  if (err) {
    console.error("Callback Error Caught:", err.message);
  } else {
    console.log("Callback Success:", result);
  }
});


// 2. Promises with .catch()
function divideNumbersPromise(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error("Cannot divide by zero (Promise)"));
      } else {
        resolve(a / b);
      }
    }, 1500);
  });
}

setTimeout(() => {
  divideNumbersPromise(10, 0)
    .then(result => console.log("Promise Success:", result))
    .catch(err => console.error("Promise Error Caught:", err.message));
}, 1200);


// 3. Async/Await with try...catch
async function runAsyncAwaitExample() {
  try {
    const result = await divideNumbersPromise(10, 0);
    console.log("Async Success:", result);
  } catch (err) {
    console.error("Async/Await Error Caught:", err.message);
  }
}

setTimeout(runAsyncAwaitExample, 3000);
