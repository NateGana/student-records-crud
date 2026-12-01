// Shared helper: every frontend module calls the backend through this.
const API_URL = "api/";

// Sends a request to a PHP endpoint and returns the parsed JSON.
// Example: apiRequest("create.php", "POST", { name: "Ana", course: "BSIT", year_level: 2 })
async function apiRequest(endpoint, method = "GET", data = null) {
    const options = { method, headers: { "Content-Type": "application/json" } };
    if (data) options.body = JSON.stringify(data);

    try {
        const response = await fetch(API_URL + endpoint, options);
        // The server always replies with JSON, even for errors (400, 404, 405, 500).
        return await response.json();
    } catch (error) {
        // Network problem, or the server sent something that is not JSON
        // (for example a PHP error). Keep the same { success, message } shape.
        console.error("apiRequest failed:", error);
        return { success: false, message: "Could not reach the server or read its response." };
    }
}
