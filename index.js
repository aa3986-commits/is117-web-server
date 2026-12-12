const express = require('express')
const app = express()

app.get('/', (_req, res) => {
  res.type('text').send('Hello, IS117! Your web server is working.')
})

app.get('/about', (_req, res) => {
  res.type('text').send('A web server receives a request and sends a response.')
})

app.use((_req, res) => {
  res.status(404).type('text').send('Page not found.')
})

if (require.main === module) {
  const host = '127.0.0.1'
  const port = 3000
  const server = app.listen(port, host, () => {
    console.log('Server running at http://127.0.0.1:3000')
  })
  server.on('error', error => {
    console.error('Could not start the server:', error.message)
    process.exitCode = 1
  })
}

module.exports = app
