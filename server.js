// const http = require('http');
// const path = require('path');

// const PORT = process.env.PORT || 5555;

// const server = http.createServer();
// server.on('request', (request, response) => {
//   const url = new URL(request.url, `http://${request.headers.host}`);

//   if (url.pathname !== '/app/midoib2020_mail_ru') {
//     response.writeHead(404);
//     response.end('NaN');
//     return;
//   }

//   response.writeHead(200, {
//     'content-type': 'text/plain',
//   });

//   const x = Number(url.searchParams.get('x'));
//   const y = Number(url.searchParams.get('y'));

//   function isIntager(num) {
//     return Number.isInteger(num) && num > 0;
//   }

//   if (!isIntager(x) || !isIntager(y)) {
//     response.end('NaN');
//     return;
//   } else {
//     const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
//     const lcm = (a, b) => (a * b) / gcd(a, b);
//     response.end(String(lcm(x, y)));
//   }
// });

// server.listen(PORT, '0.0.0.0', () =>
//   console.log(`server startanul, port: ${PORT}`),
// );


// проверка бота дискорда на тестирование
const http = require('http');

const PORT = process.env.PORT || 5555;
const PATH_SUFFIX = '/midoib2020_mail_ru';

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;
const isNatural = (s) => /^[1-9]\d*$/.test(s);

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathOk = url.pathname.replace(/\/+$/, '').endsWith(PATH_SUFFIX);

  if (request.method !== 'GET' || !pathOk) {
    response.writeHead(pathOk ? 405 : 404, { 'content-type': 'text/plain' });
    response.end('NaN');
    return;
  }

  const xStr = url.searchParams.get('x');
  const yStr = url.searchParams.get('y');

  response.writeHead(200, { 'content-type': 'text/plain' });

  if (!isNatural(xStr) || !isNatural(yStr)) {
    response.end('NaN');
    return;
  }

  response.end(String(lcm(Number(xStr), Number(yStr))));
});

server.listen(PORT, '0.0.0.0', () =>
  console.log(`server started, port: ${PORT}`),
);
