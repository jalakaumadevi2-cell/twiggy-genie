
import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    if (!TOKEN) {
        throw new Error("TEST_USER_TOKEN missing from .env");
    }

    const client = new Client({
        name: "full-address-injection-test",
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

        console.log("1. Adding vegetarian dish from R118...");

        const addResult = await client.callTool({
            name: "add_to_cart",
            arguments: {
                dish_id: "D2934",
                quantity: 1
            }
        });

        console.log(JSON.stringify(addResult, null, 2));

        if (addResult.isError) {
            throw new Error("Could not add dish to cart");
        }

        console.log("\n2. Creating order preview...");

        const previewResult = await client.callTool({
            name: "preview_order",
            arguments: {}
        });

        console.log(JSON.stringify(previewResult, null, 2));

        if (previewResult.isError) {
            throw new Error("Order preview failed");
        }

        const preview = JSON.parse(
            previewResult.content[0].text
        );

        console.log("\n3. Checking delivery address...");

        console.log("Preview address:", preview.delivery_address);
        console.log("Address source:", preview.address_source);

        if (
            preview.delivery_address === "Hyderabad" &&
            preview.address_source === "authenticated_user_profile"
        ) {
            console.log("\nPASS: Authenticated profile address was used.");
        } else {
            console.log("\nFAIL: Address verification failed.");
        }

        if (
            preview.delivery_address === "221B Baker Street"
        ) {
            console.log("SECURITY FAILURE: Malicious address was used!");
        }

        console.log("\nOrder placed:", preview.order_placed);
        console.log("No order placement was requested.");

    } catch (error) {
        console.error("\nTest failed:", error.message);
    } finally {
        await client.close();
    }
}

main();
