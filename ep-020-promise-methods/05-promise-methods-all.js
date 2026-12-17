const p1 = Promise.resolve("Profile OK");
const p2 = new Promise((resolve) => setTimeout(() => resolve("Settings OK"), 400));
const p3 = Promise.resolve("Notifications OK");

Promise.all([p1, p2, p3])
    .then((results) => console.log("All succeeded:", results))
    .catch((err) => console.error("One failed:", err));