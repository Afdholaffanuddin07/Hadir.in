const express = require('express')
const app = express()
const { LISTEN_PORT } = require('./src/config/env')
const { router } = require('./src/config')

app.use(express.json())

router(app)

app.get('/', (req, res) => {
    res.send('Hello Kontol')
})

// app.listen(port, () =>{
//     console.log(`Example app listening on port ${port}`)
// })

function serveStart() { 
  console.log(`[INFO-SERVER]: Server running on port ${LISTEN_PORT}`);
}

app.listen(LISTEN_PORT, serveStart);
