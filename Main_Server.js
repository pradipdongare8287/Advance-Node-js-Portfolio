import express from 'express'
import Admin from './Routes/Admin.js'
import Website from './Routes/Website.js'


    Website.use(express.static('public'))
    Website.use(express.urlencoded({extended:true}))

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