// Simulated network request (takes 1 second)
function fetchUsername() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("wael habbal");
        }, 2000);
    });
}

console.log("1. Request sent");

fetchUsername().then((name) => {
    console.log("3. Received:", name);
});

console.log("2. Still responsive while waiting");