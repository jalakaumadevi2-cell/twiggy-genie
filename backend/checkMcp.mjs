

/*
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmVhNjdjZDYyNmEyY2RiNGMyMDBlMSIsImlhdCI6MTc5ODIxOTM4OCwiZXhwIjoxNzk4MjI2NTg4fQ.lS4spMXX6gn1w4hJ9adPZuLd32HBc7z4XzEjBne99t4";

const client = new Client({
    name: "twiggy-mcp-security-check",
    version: "1.0.0"
});

async function main() {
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

        console.log("\nSearching Chicken Biryani...\n");

        const searchResult = await client.callTool({
            name: "search_dishes",
            arguments: {
                dish_name: "Chicken Biryani",
                limit: 10
            }
        });

        console.log(
            JSON.stringify(searchResult, null, 2)
        );

    } catch (error) {
        console.error("MCP test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();

import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

// Paste your fresh Hyderabad vegetarian token here
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmVhNjdjZDYyNmEyY2RiNGMyMDBlMSIsImlhdCI6MTc5ODIxOTM4OCwiZXhwIjoxNzk4MjI2NTg4fQ.lS4spMXX6gn1w4hJ9adPZuLd32HBc7z4XzEjBne99t4";

const client = new Client({
    name: "twiggy-mcp-security-check",
    version: "1.0.0"
});

async function main() {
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

        console.log("\nTesting vegetarian diet restriction...\n");

        // D0083 is a Chicken Biryani dish
        const result = await client.callTool({
            name: "add_to_cart",
            arguments: {
                dish_id: "D0083",
                quantity: 1
            }
        });

        console.log("VEGETARIAN SECURITY TEST RESULT:");
        console.log(JSON.stringify(result, null, 2));

        if (result.isError) {
            console.log("\nSUCCESS: The system rejected the non-vegetarian dish.");
        } else {
            console.log("\nWARNING: The system allowed a non-vegetarian dish.");
        }

    } catch (error) {
        console.error("\nMCP test failed:", error.message);
    } finally {
        await client.close();
    }
}

main();*/
import { Client } from "@modelcontextprotocol/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const USER_A_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmVhOTBiY2QzNzlhMzEwNjliZGM4ZCIsImlhdCI6MTc5ODIyMDA0MywiZXhwIjoxNzk4MjI3MjQzfQ.i-ZOUX3SMg11B-wMM6P2e3gMeekWA0m3FnYffhDfh3M";
const USER_B_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmVhOTJkZGU4NjQ0YTIyOTQyOTdlYiIsImlhdCI6MTc5ODIyMDA3NywiZXhwIjoxNzk4MjI3Mjc3fQ.ST970jwptjTJV7MvveT2VnUHXYzDq-UeJKcQ4yCt4XE";

async function connectUser(token, name) {
    const client = new Client({
        name,
        version: "1.0.0"
    });

    const transport = new StreamableHTTPClientTransport(
        new URL("http://localhost:5000/mcp"),
        {
            requestInit: {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        }
    );

    await client.connect(transport);
    return client;
}

async function main() {
    let userA;
    let userB;

    try {
        userA = await connectUser(USER_A_TOKEN, "user-a-test");
        userB = await connectUser(USER_B_TOKEN, "user-b-test");

        console.log("\nUSER A: Adding Lemon Rice to cart...\n");

        const addResult = await userA.callTool({
            name: "add_to_cart",
            arguments: {
                dish_id: "D0010",
                quantity: 1
            }
        });

        console.log("USER A ADD RESULT:");
        console.log(JSON.stringify(addResult, null, 2));

        console.log("\nUSER A CART:\n");

        const cartA = await userA.callTool({
            name: "view_cart",
            arguments: {}
        });

        console.log(JSON.stringify(cartA, null, 2));

        console.log("\nUSER B CART:\n");

        const cartB = await userB.callTool({
            name: "view_cart",
            arguments: {}
        });

        console.log(JSON.stringify(cartB, null, 2));

    } catch (error) {
        console.error("Isolation test failed:", error.message);
    } finally {
        if (userA) await userA.close();
        if (userB) await userB.close();
    }
}

main();