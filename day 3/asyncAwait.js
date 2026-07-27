// A mock asynchronous function that returns a Promise
function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, username: "john_doe" });
    }, 1000);
  });
}

// Another mock asynchronous function that depends on the user data
function fetchUserPosts(username) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Post 1", "Post 2", "Post 3"]);
    }, 1000);
  });
}

// 1. Sequential Async Operations (Resolves Callback Hell / Promise nesting)
async function getUserProfileAndPosts(userId) {
  const startTime = Date.now();

  try {
    // Wait for the user profile to resolve
    const user = await fetchUser(userId);
    console.log(`Fetched user: ${user.username}`);

    // Wait for the user's posts using the username retrieved above
    const posts = await fetchUserPosts(user.username);
    console.log("Fetched posts:", posts);

    console.log(`Finished in ${Date.now() - startTime}ms\n`);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// 2. Parallel Async Operations using Promise.all (Performance Optimization)
// Used when asynchronous operations do not depend on each other.
async function fetchConfigAndStatus() {
  const startTime = Date.now();

  const fetchConfig = () => new Promise((res) => setTimeout(() => res({ theme: "dark" }), 1500));
  const fetchStatus = () => new Promise((res) => setTimeout(() => res("API OK"), 1000));

  try {
    // Start both requests in parallel and wait for both to complete
    const [config, status] = await Promise.all([fetchConfig(), fetchStatus()]);
    console.log("Config:", config);
    console.log("Status:", status);

    // Runs in max(1500, 1000) = 1500ms rather than 1500 + 1000 = 2500ms
    console.log(`Finished in ${Date.now() - startTime}ms`);
  } catch (error) {
    console.error("Error in parallel fetch:", error);
  } finally {
    console.log("Finally block executed");
  }
}

// Run the examples sequentially
async function runExamples() {
  await getUserProfileAndPosts(1);
  await fetchConfigAndStatus();
}

runExamples();
