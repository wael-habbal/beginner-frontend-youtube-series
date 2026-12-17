const mirror1 = Promise.reject(new Error("Mirror 1 down"));
const mirror2 = new Promise((resolve) => setTimeout(() => resolve("Downloaded from Mirror 2"), 250));
const mirror3 = new Promise((resolve) => setTimeout(() => resolve("Downloaded from Mirror 3"), 100));

Promise.any([mirror1, mirror2, mirror3])
    .then((winner) => console.log("First success:", winner))
    .catch((err) => console.error("All mirrors failed:", err.errors));