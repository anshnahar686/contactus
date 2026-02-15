const express = require('express')
const dotenv = require('dotenv').config({ path: './config/dotenv.env' })
const path = require('path')
const Database = require('./config/database.js')
const routers = require('./routers/routes.js')

const app = express()
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')))
app.use('/contactus', routers)

app.set('view engine', 'ejs')

const PORT = process.env.PORT
Database()

app.listen(PORT, () => {
    console.log("server is started " + PORT)
})