const express = require('express')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Test route
app.get('/', (req, res) => {
  res.send('Flip Game API is running!')
})

// Test database connection
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')
    res.json({
      message: 'Database connected successfully!',
      time: result.rows[0].now,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Database connection failed' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
