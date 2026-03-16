# MCP 

**mcp是一套标准协议，规定了应用程序之间如何通信**

## 如何通信

- 通信方式
  - stdio：推荐，高效、简洁、本地
  - http：可远程
- 通信格式
  - 基于 JSON-RPC 的进一步规范

官网地址：https://modelcontextprotocol.io/

### 基本规范

1. 初始化 **initialize**
   - 作用：初始化通信，建立连接
   - 方法名：initialize
   - 参数：
     - protocolVersion：JSON-RPC 协议版本，查看官网的更新时间
     - version：应用程序版本
     - protocolVersion：应用程序协议版本
   - 返回值：
     - name：应用程序名称
     - version：应用程序版本
     - protocolVersion：应用程序协议版本

**request**
```json
{
    "jsonrpc": "2.0",
    "method": "initialize",
    "params": {
        "protocolVersion": "2025-06-18",
        "capabilities": {
            "root": {
                "listChanged": true
            },
            "sampling": {},
            "elicitation": {}
        },
        "clientInfo": {
            // 告诉服务器客户端信息
            "name": "mcp-demo",
            "title": "Example MCP Client",
            "version": "1.0.0"
        }
    },
    "id": 1
}

```
**response**
```json
{
    "jsonrpc": "2.0",
    "result": {
        "protocolVersion": "2025-06-18",
        "capabulities": {
            "logging": {},
            "prompts": {
                "listChanged": true
            },
            "resources": {
                "subscribe": true,
                "listChanged": true
            },
            "tools": {
                "listChanged": true
            }
        },
        "serverInfo": {
            // 服务端信息
            "name": "mcp-demo",
            "title": "Example MCP Server",
            "version": "1.0.0"
        },
        "instructions": "Optional instructions for the client"
    },
    "id": 1
}
```

2. 工具发现 `tools/list`
服务器有哪些工具函数可以共客户端使用

**request**
```json
{
    "jsonrpc": "2.0",
    "method": "tools/list",
    "params": {},
    "id": 1
}
```
**response**

```json
{
    "jsonrpc": "2.0",
    "result": {
        "tools": [
            {
                "name": "sum",
                "title": "两位数求和",
                "description": "计算两个数的和",
                "inputSchema": {
                    "type": "object",
                    "properies": {
                        "a": {
                            "type": "number",
                            "description": "第一个数"
                        },
                        "b": {
                            "type": "number",
                            "description": "第二个数"
                        },
                        "require": [
                            "a",
                            "b"
                        ]
                    }
                }
            },
            {
                "name": "createFile",
                "title": "创建文件",
                "description": "创建一个文件",
                "inputSchema": {
                    "type": "object",
                    "properies": {
                        "filename": {
                            "type": "string",
                            "description": "文件名"
                        },
                        "content": {
                            "type": "string",
                            "description": "文件内容"
                        },
                        "require": [
                            "filename",
                            "content"
                        ]
                    }
                }
            }
        ]
    },
    "id": 1
}

```

3. 工具调用 `tools/call`

***request***
```json
{
    "jsonrpc": "2.0",
    "method": "tools/call",
    "params": {
        "name": "sum",
        "arguments": {
            "a": 1,
            "b": 3
        }
    },
    "id": 2
}
```
***response***
```json
{
    "jsonrpc": "2.0",
    "result": {
        "content": [
            // type 必填项 数据格式类型  
            // 更多类型查看 https://modelcontextprotocol.io/specification/2025-06-18/server/tools#data-types
            {
                "type": "text",
                "text": "a + b = 4"
            }
        ]
    },
    "id": 2
}

```

## MCP Server 调试工具

直接运行 `npx @modelcontextprotocol/inspector`


## MCP SDK 

使用 `npx @modelcontextprotocol/sdk` 可以更方便的开发 MCP server

```bash
pnpm install npx @modelcontextprotocol/sdk
```





