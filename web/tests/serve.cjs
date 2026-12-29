const { createServer } = require('node:http');
const sirv = require('sirv');

createServer(sirv('__sapper__/export')).listen(4183, '127.0.0.1');
