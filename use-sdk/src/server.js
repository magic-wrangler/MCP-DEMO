import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'fs';

const server = new McpServer({
  name: 'my-mcp-server',
  version: '0.0.1',
});

// 注册 两数求和
server.registerTool(
  'sum',
  {
    title: 'Sum',
    description: 'Get the sum of two numbers',
    outputSchema: {
      content: z.array(
        z.object({
          type: z.literal('text'),
          text: z.string(),
        })
      ),
    },
    inputSchema: {
      a: z.number().describe('The first number'),
      b: z.number().describe('The second number'),
    },
  },
  ({ a, b }) => {
    console.error('Received parameters:', a, b);
    const result = a + b;
    return {
      content: [
        {
          type: 'text',
          text: `${a} + ${b} = ${result}`,
        },
      ],
    };
  }
);

// 注册 创建文件
server.tool(
  'createFile',
  'create a file in the specified directory',
  z.object({
    filename: z.string().describe('File name'),
    content: z.string().describe('File content'),
  }),
  ({ filename, content }) => {
    try {
      fs.writeFileSync(filename, content);
      return {
        content: [
          {
            type: 'text',
            text: `文件 ${filename} 创建成功`,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: `文件 ${filename} 创建失败: ${error.message}`,
          },
        ],
      };
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Weather MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
