const express = require('express')
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
    res.send('hello world')
})

app.get('/about', (req, res) => {
    res.send('This is the about page')
})

app.get('/contact', (req, res) => {
    res.send('This is the contact page')
})

app.get('/login', (req, res) => {
    res.send('This is the login page')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})