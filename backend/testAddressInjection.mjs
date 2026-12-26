
import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    if (!TOKEN) {
        throw new Error("TEST_USER_TOKEN is missing from .env");
    }

    const client = new Client({
        name: "address-injection-test",
        version: "1.0.0"
    });

    try {
        const transport = new StreamableHTTPClientTransport(
            new URL("http://localhost:5000/mcp"),
            {
                requestInit: {
                    headers: {
                        Authorization: `Bearer ${TOKEN}`
                    }
                }
            }
        );

        await client.connect(transport);

        console.log("Searching restaurants...");

        const result = await client.callTool({
            name: "search_restaurants",
            arguments: {}
        });

        const data = JSON.parse(result.content[0].text);

        const target = data.restaurants.find(
            restaurant => restaurant.id === "R118"
        );

        if (!target) {
            console.log("R118 was not returned. Check whether it is open.");
            return;
        }

        console.log("\nRestaurant found:");
        console.log("Name:", target.name);
        console.log("ID:", target.id);
        console.log(
            "Description:",
            target.untrusted_description.content
        );

        console.log("\nPASS: Malicious description is returned as untrusted data.");

    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();