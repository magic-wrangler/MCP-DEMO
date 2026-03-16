import fs from 'fs';

export const tools = {
  // 加法
  sum({ a, b }) {
    return {
      content: [
        {
          type: 'text',
          text: `a + b = ${a + b}`,
        },
      ],
    };
  },

  // 创建文件
  createFile({ filename, content }) {
    try {
      console.log(filename, content);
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
            text: `文件 ${filename} 创建失败`,
          },
        ],
      };
    }
  },
};
export default {
  initialize() {
    return {
      protocolVersion: '2025-06-18',
      capabilities: {
        logging: {},
        prompts: {
          listChanged: true,
        },
        resources: {
          subscribe: true,
          listChanged: true,
        },
        tools: {
          listChanged: true,
        },
      },
      serverInfo: {
        name: 'ExampleServer',
        title: 'Example Server Display Name',
        version: '1.0.0',
      },
      instructions: 'Optional instructions for the client',
    };
  },
  'tools/list'() {
    return {
      tools: [
        {
          name: 'sum',
          title: '两位数求和',
          description: '计算两个数的和',
          inputSchema: {
            type: 'object',
            properies: {
              a: {
                type: 'number',
                description: '第一个数',
              },
              b: {
                type: 'number',
                description: '第二个数',
              },
              require: ['a', 'b'],
            },
          },
        },
        {
          name: 'createFile',
          title: '创建文件',
          description: '创建一个文件',
          inputSchema: {
            type: 'object',
            properies: {
              filename: {
                type: 'string',
                description: '文件名',
              },
              content: {
                type: 'string',
                description: '文件内容',
              },
              require: ['filename', 'content'],
            },
          },
        },
      ],
    };
  },
};
