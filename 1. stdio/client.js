// 向服务端发送消息并通过 stdout 获取响应

import { spawn } from 'child_process';

// 启动serve.js 子进程
const child = spawn('node', ['server.js']);

// 监听子进程的输出
child.stdout.on('data', (data) => {
  console.log(data.toString());
});

// 发几条消息测试
const messages = ['hello', 'world', 'node'];

// 向子进程发送消息
messages.forEach((msg, index) => {
  setTimeout(() => {
    console.log(`向子进程发送消息: ${msg}`);
    child.stdin.write(`${msg}\n`);
  }, index * 1000);
});
