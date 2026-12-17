function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: 7, name: "Wael Habbal" }), 500);
    });
}

function fetchPosts(userId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve([`Post A by user ${userId}`, `Post B by user ${userId}`]), 500);
    });
}

async function loadUserDashboard() {
    try {
        const user = await fetchUser();
        const posts = await fetchPosts(user.id);
        console.log("User:", user.name);
        console.log("Posts:", posts);
    } catch (error) {
        console.error("Failed to load dashboard:", error.message);
    } finally {
        console.log("Dashboard load attempt finished.");
    }
}

loadUserDashboard();