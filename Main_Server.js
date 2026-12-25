import express from 'express'
import Admin from './Routes/Admin.js'
import Website from './Routes/Website.js'

const Server = express()

Server.use('/',Website)
Server.use('/admin',Admin)

Server.listen(3000,(err)=>{
    if(err){
        console.log('Server Crash ',err)
    }
    else{
        console.log('Server Started On 3000 Port number')
    }
})