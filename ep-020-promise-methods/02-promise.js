function getUserOrder(shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("Database connection lost"));
            } else {
                resolve({ orderId: 101, item: "Mechanical Keyboard" });
            }
        }, 800);
    });
}

let isLoading = true;

getUserOrder(true)
    .then((order) => {
        console.log("Order found:", order.item);
        return order.orderId; // Passed to the next .then()
    })
    .then((id) => {
        console.log("Fetching shipping details for order #" + id);
    })
    .catch((err) => {
        console.error("Something went wrong:", err.message);
    })
    .finally(() => {
        isLoading = false;
        console.log("Cleanup done. Loading:", isLoading);
    });