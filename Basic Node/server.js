const http = require("http");

// req --> send by user
// res --> send by server

const server = http.createServer((req, res)=>{
    res.end("Welcome to Node Server")
})

server.listen(3100, () => {
    console.log("Check your Server on localhost:3100")
})