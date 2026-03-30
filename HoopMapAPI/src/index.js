import express from "express" 

const app = express() // Creates an express app instance
const port = process.env.PORT || 3000 // Try port, if it doesn't exist use 3000

//app.use(express.json()) // Using the JSON middle, parses requests in JSON now
app.get('/', (req, res) => {
    res.send("hello world");
})

app.listen(port, () => {
    console.log(`Example app listening on ${port}`)
})