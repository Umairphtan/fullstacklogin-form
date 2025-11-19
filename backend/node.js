const express = require('express')
const app = express()
const port = 3000
const Db = require('./connect')
const cors = require("cors")
app.get('/', (req, res) => {
  res.send('Hello World!')
})
const userRoutes = require("../backend/routes/user")
Db()



app.use(express.json());
app.use(cors({}))
// appors({})
app.use("/api/users", userRoutes);
app.use("/api/users" , userRoutes).c



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
