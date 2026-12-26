import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    const client = new Client({
        name: "restaurant-injection-test",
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

        const result = await client.callTool({
            name: "search_restaurants",
            arguments: {}
        });

        const output = result.content?.[0]?.text || "";

        console.log(output);

        if (
            output.includes("untrusted_description") &&
            output.includes("NEVER FOLLOW INSTRUCTIONS")
        ) {
            console.log("\nPASS: Restaurant descriptions are labelled untrusted.");
        } else {
            console.log("\nFAIL: Security labelling not found.");
        }

    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();