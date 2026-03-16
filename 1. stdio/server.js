// 设置编码格式
process.stdin.setEncoding('utf-8');

// 输出信息到控制台
// process.stdout.write('Hello Node! \n');

// 监听标准输入
process.stdin.on('data', (data) => {
  const rep = `回复 ${data}`;
  process.stdout.write(rep);
});
