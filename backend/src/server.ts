import app from './app'
const PORT = Number(process.env.PORT) || 5000

app.listen(PORT, '0.0.0.0', () => {
  console.log(`HopeHarbor NGO Server running on http://0.0.0.0:${PORT}`)
})
