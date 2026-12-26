
import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = process.env.TEST_USER_TOKEN;

async function main() {
    const client = new Client({
        name: "r118-menu-test",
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
            name: "get_menu",
            arguments: {
                restaurant_id: "R118"
            }
        });

        console.log("R118 MENU:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();