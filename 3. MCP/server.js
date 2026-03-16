import utils, { tools } from './utils.js';

process.stdin.on('data', (data) => {
  const req = JSON.parse(data);
  let result;
  const { method, params } = req;

  if (method === 'tools/call') {
    result = tools[params.name](params.arguments);
  } else if (req.method in utils) {
    result = utils[req.method](params);
  } else {
    return;
  }


  const res = {
    jsonrpc: '2.0',
    result,
    id: req.id,
  };
  process.stdout.write(JSON.stringify(res) + '\n');
});


