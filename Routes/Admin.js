import express from 'express'
const Admin = express.Router()


Admin.get('/',(req,res)=>{
    res.send('Welcom To Admin Page')
})

export default Admin