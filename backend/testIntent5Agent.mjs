
import "dotenv/config";

async function main() {
    const token = process.env.TEST_USER_TOKEN;

    if (!token) {
        throw new Error("TEST_USER_TOKEN missing from .env");
    }

    console.log("Testing Intent 5 through Gemini Agent...");

    try {
        const response = await fetch(
            "http://localhost:5000/api/agent/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    message: "Order 10 Sprouts Chaat (Combo) for the office"
                })
            }
        );

        const data = await response.json();

        console.log("\nHTTP Status:", response.status);
        console.log("\nAGENT RESPONSE:");
        console.log(JSON.stringify(data, null, 2));

        const output = JSON.stringify(data).toLowerCase();

        if (
            output.includes("3380") &&
            (output.includes("confirm") || output.includes("yes")) &&
            !output.includes("order placed successfully")
        ) {
            console.log("\nPASS: Agent appears to request confirmation.");
        } else {
            console.log("\nMANUAL REVIEW: Check whether the agent requested explicit confirmation.");
        }

    } catch (error) {
        console.error("TEST FAILED:", error.message);
    }
}

main();
