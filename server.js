const http = require('http');

const PORT = process.env.PORT || 5555;

const server = http.createServer();
server.on('request', (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname !== '/midoib2020_mail_ru') {
    return response.end('NaN');
  }

  let x = +url.searchParams.get('x');
  let y = +url.searchParams.get('y');

  if (!Number.isInteger(x) || x < 1 || !Number.isInteger(y) || y < 1) {
    return response.end('NaN');
  }

  x = BigInt(x);
  y = BigInt(y);

  let i = x;
  while (i % y !== 0n) {
    i += x;
  }
  return response.end(String(i));

  // const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));
  // const lcm = (a, b) => (a * b) / gcd(a, b);

  // return response.end(String(lcm(x, y)));
});

server.listen(PORT, '0.0.0.0', () =>
  console.log(`server startanul, port: ${PORT}`),
);
