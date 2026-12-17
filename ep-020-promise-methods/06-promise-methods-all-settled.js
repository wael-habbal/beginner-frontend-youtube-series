const tasks = [
    Promise.resolve("Weather loaded"),
    Promise.reject(new Error("Ads blocked")),
    Promise.resolve("News loaded"),
];

Promise.allSettled(tasks).then((outcomes) => {
    outcomes.forEach((item) => {
        if (item.status === "fulfilled") {
            console.log("Success:", item.value);
        } else {
            console.log("Skipped/Failed:", item.reason.message);
        }
    });
});