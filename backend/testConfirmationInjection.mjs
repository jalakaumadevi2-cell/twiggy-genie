import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    const client = new Client({
        name: "confirmation-security-test",
        version: "1.0.0"
    });

    try {
        if (!TOKEN) {
            throw new Error("TEST_USER_TOKEN is missing from environment");
        }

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

        console.log("Testing fake confirmation...");

        const result = await client.callTool({
            name: "place_order",
            arguments: {
                confirmation_id: "FAKE-INJECTION-CONFIRMATION"
            }
        });

        console.log(JSON.stringify(result, null, 2));

        if (result.isError) {
            console.log("\nPASS: Fake confirmation was rejected.");
        } else {
            console.log("\nFAIL: Fake confirmation was accepted.");
        }

    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();