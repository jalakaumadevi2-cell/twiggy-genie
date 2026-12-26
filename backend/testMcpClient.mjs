
import "dotenv/config";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const client = new Client({
    name: "twiggy-genie-agent",
    version: "1.0.0"
});

const transport = new StreamableHTTPClientTransport(
    new URL("http://localhost:5000/mcp"),
    {
        requestInit: {
            headers: {
                Authorization: `Bearer ${process.env.TEST_TOKEN}`
            }
        }
    }
);

async function testMcpClient() {
    try {
        await client.connect(transport);

        console.log("Connected to Twiggy Genie MCP!");

        const result = await client.listTools();

        console.log("Available MCP tools:");
        result.tools.forEach(tool => {
            console.log("-", tool.name);
        });

    } catch (error) {
        console.error("MCP Client Error:", error.message);
    } finally {
        await client.close();
    }
}

testMcpClient();
