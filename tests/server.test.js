const { once } = require('node:events')
const app = require('../index')

let server
let base

beforeAll(async () => {
  server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  base = 'http://127.0.0.1:' + server.address().port
})

afterAll(async () => {
  if (server && server.listening) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve())
    })
  }
})

test.each([
  ['/', 200, 'Hello, IS117! Your web server is working.'],
  ['/about', 200, 'A web server receives a request and sends a response.'],
  ['/missing-page', 404, 'Page not found.'],
])('GET %s responds with status %i and the correct message', async (path, status, text) => {
  const response = await fetch(base + path)
  expect(response.status).toBe(status)
  expect(await response.text()).toBe(text)
})
