const http = require('http');
const path = require('path');

const PORT = process.env.PORT || 5555;

const server = http.createServer();
server.on('request', (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname !== '/midoib2020_mail_ru') {
    response.writeHead(404);
    response.end('Change mail in the url adress');
    return;
  }

  response.writeHead(200, {
    // 'content-type': 'text/plain',
    'content-type': 'application/json',
  });

  const x = +url.searchParams.get('x');
  const y = +url.searchParams.get('y');

  function isIntager(num) {
    return Number.isInteger(num) && num > 0;
  }

  if (!isIntager(x) || !isIntager(y)) {
    response.end('NaN');
    return;
  } else {
    // let i = 1;
    // while (i % x !== 0 || i % y !== 0) {
    //   i++;
    // }
    // response.end(String(i));
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const lcm = (a, b) => (a * b) / gcd(a, b);
    response.end(String(lcm(x, y)));
  }
});

server.listen(PORT, '0.0.0.0', () =>
  console.log(`server startanul, port: ${PORT}`),
);
