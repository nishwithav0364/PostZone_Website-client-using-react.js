const express = require('express');
const http = require('http');
const app = express();
const router = require('./routes/users');

app.use(express.json());
app.use('/auth', router);

const server = app.listen(3006, () => {
  const req = http.request({
    method: 'POST',
    host: '127.0.0.1',
    port: 3006,
    path: '/auth',
    headers: {'Content-Type': 'application/json'}
  }, res => {
    console.log('status', res.statusCode);
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      console.log(d);
      server.close();
    });
  });

  req.on('error', e => { console.error('error', e.message); server.close(); });
  req.write(JSON.stringify({ username: 'test', password: 'test' }));
  req.end();
});
