import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
app.set("view engine", "ejs");
app.set("views", "./views")

app.get('/', (req, res) => {
  res.render('index');
});

app.get("/", (req, res) => {
  res.send("Show 100 Products")
})

app.get('/products/Tea', (req, res) => {
  res.status(200).json({
    "id" : 5,
    "name" : "Jeevraj 9",
    "price" : 150,
    "weight" : "500gm"
  })
})

app.get('/admin', (req, res) => {
  res.status(403).end();
})

app.listen(9999, () => {
  console.log('Server is running on http://localhost:9999')
})