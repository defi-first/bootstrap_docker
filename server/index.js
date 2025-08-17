const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.json({
        message: 'success'
    })
})

app.listen(7777, () => {
    console.log('server is on');
})

