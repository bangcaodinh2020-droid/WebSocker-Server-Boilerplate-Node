import http from 'http'

console.log("start INDEX");

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(`<h1>Welcome to our app!</h1>`);
    res.write(`<p>Current date: </p>`);
    res.write(`<p>Formatted amount:</p>`);
    res.end();
}).listen(8080);
