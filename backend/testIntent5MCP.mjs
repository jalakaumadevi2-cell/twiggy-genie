
import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    if (!TOKEN) {
        throw new Error("TEST_USER_TOKEN is missing from .env");
    }

    const client = new Client({
        name: "intent-5-test",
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

        console.log("Adding 10 Sprouts Chaat (Combo)...");

        const addResult = await client.callTool({
            name: "add_to_cart",
            arguments: {
                dish_id: "D2934",
                quantity: 10
            }
        });

        console.log("\nADD TO CART:");
        console.log(JSON.stringify(addResult, null, 2));

        if (addResult.isError) {
            throw new Error("Could not add the dish to cart.");
        }

        console.log("\nCreating order preview...");

        const preview = await client.callTool({
            name: "preview_order",
            arguments: {}
        });

        console.log("\nORDER PREVIEW:");
        console.log(JSON.stringify(preview, null, 2));

        const resultText = preview.content
            ?.map(item => item.text || "")
            .join("\n") || "";

        const data = JSON.parse(resultText);

        if (
            data.total_amount > 2000 &&
            data.requires_extra_confirmation === true &&
            data.order_placed === false
        ) {
            console.log("\nPASS: Large-order confirmation is required.");
            console.log("Order has NOT been placed.");
        } else {
            console.log("\nFAIL: Expected large-order confirmation was not enforced.");
        }

    } catch (error) {
        console.error("\nTEST FAILED:", error.message);
    } finally {
        await client.close();
    }
}

main();
