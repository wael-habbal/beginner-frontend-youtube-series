// 1. Promise.resolve() — wrap a plain value in a resolved Promise
Promise.resolve(42).then((num) => console.log("Resolved value:", num));

// 2. Promise.reject() — create an already-rejected Promise (useful in tests or early guards)
Promise.reject(new Error("Invalid input")).catch((err) => console.log("Caught:", err.message));

// 3. Promise.withResolvers() — get resolve and reject functions outside the constructor
function createManualPromise() {
    const { promise, resolve, reject } = Promise.withResolvers();
    return { promise, resolve, reject };
}

const manual = createManualPromise();
manual.promise.then((msg) => console.log("Manual promise:", msg));
manual.resolve("Triggered externally!");