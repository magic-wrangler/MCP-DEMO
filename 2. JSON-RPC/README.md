# 通信格式 JSON-RPC

## request

> jsonrpc  版本号，固定为 2.0
> method  方法名，用于标识请求的方法
> params  参数，可选，用于传递方法的参数
> id  请求id，可选，用于标识请求的唯一性

```json
{
    "jsonrpc": "2.0",
    "method": "method_name",
    "params": {
        "param1": "value1",
        "param2": "value2"
    },
    "id": 1
}
```

> result  结果，可选，用于返回方法的执行结果

## response

```json
{
    "jsonrpc": "2.0",
    "result": "result_val",
    "id": 1
}
```

