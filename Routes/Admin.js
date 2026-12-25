import express from 'express'
const Admin = express.Router()



Admin.get('/',(req,res)=>{
    res.render('Admin/index.ejs')
})

export default Admin