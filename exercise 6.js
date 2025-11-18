function fetchdata(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve({
                    id: userId,
                    name: "khangelani mhlakane",
                    email: "kmhlakane@gmail.com",
                    registrationDate: "2004-03-27"
                });
            } else {
                reject(new Error("Invalid userId. Must be positive"));
            }
        }, 1500);
    });
}

function generatingusersHTmlfilr(user) {
    return `
    <div class="user-card">
        <h2>User Profile</h2>
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Registered On:</strong> ${user.registrationDate}</p>
    </div>`;
}

function fetchuserspost(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!userId || userId <= 0) {
                reject(new Error("Invalid userId. Cannot fetch posts."));
                return;
            }

            const posts = [
                { id: 1, title: "My Original Post", content: "This is the content of the first post.", userId },
                { id: 2, title: "Another Day, Another Post", content: "Here’s some more content for the second post.", userId },
                { id: 3, title: "Final Thoughts", content: "This is the last sample post for now.", userId }
            ];

            resolve(posts);

        }, 1000);
    });
}
function getUserWithPost(userId) {
    return fetchdata(userId)
        .then(user => {
            return fetchuserspost(userId)
                .then(posts => {
                    return { user, posts };
                });
        })
        .catch(error => {
            console.error("Error in chain:", error.message);
            throw error;
        });
}
async function fetchUserWithPosts(userId) {
    try {
        console.log(`Fetching user ${userId}...`);
        const user = await fetchdata(userId);
        console.log(`User ${userId} fetched:`, user);

        console.log(`Fetching posts for user ${userId}...`);
        const posts = await fetchuserspost(userId);
        console.log(`Posts for user ${userId} fetched:`, posts);

        const result = { user, posts };
        console.log("Combined data:", result);
        return result;

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    }
}
function fetchMultipleUsersinParallel(userIds) {
    const promises = userIds.map(id =>
        fetchdata(id)
            .then(user => user)
            .catch(error => {
                console.error(`Failed to fetch user with ID ${id}: ${error.message}`);
                return null; // ignore failed users
            })
    );

    return Promise.all(promises)
        .then(results => results.filter(user => user !== null));
}
// Simulate fetching user data from a server
function fetchUser(userId) {
        return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (userId > 0) {
        resolve({
            id: userId,
            name: `User ${userId}`,
            email: `user${userId}@example.com`,
                registrationDate: new Date().toISOString()
        });
        }  else {
        reject(new Error(`Invalid user ID: ${userId}`));
        }
    }, 1500);
    });
}

// Simulate fetching posts for a given user
function fetchPosts(userId) {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (userId > 0) {
        resolve([
            { id: 1, title: `Post 1 by User ${userId}`, content: "Sample content..." },
            { id: 2, title: `Post 2 by User ${userId}`, content: "More sample content..." }
        ]);
        } else {
        reject(new Error(`Invalid user ID: ${userId}`));
        }
    }, 1500);
    });
}

// Fetch multiple users in parallel
async function fetchUsers(userIds) {
    const results = await Promise.allSettled(userIds.map(id => fetchUser(id)));

  // Keep only successful results
    return results
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);
}

// Fetch users and their posts together
async function fetchUsersWithPosts(userIds) {
    const users = await fetchUsers(userIds);

    const usersWithPosts = await Promise.all(
    users.map(async user => {
        try {
        const posts = await fetchPosts(user.id);
        return { ...user, posts };
        } catch {
        console.warn(`Could not fetch posts for user ${user.id}`);
        return { ...user, posts: [] };
        }
    })
    );

    return usersWithPosts;
}

// Quick test runner
(async function runTests() {
  const ids = [1, 2, 3, -1]; // includes an invalid ID for error handling

    const users = await fetchUsers(ids);
    console.log("Users fetched:", users);

    const usersWithPosts = await fetchUsersWithPosts(ids);
    console.log("Users with posts:", usersWithPosts);
})();
