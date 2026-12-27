import express from 'express'
const Admin = express.Router()



Admin.get('/',(req,res)=>{
    res.render('Admin/index.ejs')
})

Admin.get('/slider',(req,res)=>{
    res.render('Admin/Slider.ejs')
})

Admin.get('/about',(req,res)=>{
    res.render('Admin/About.ejs')
})

Admin.get('/service',(req,res)=>{
    res.render('Admin/Service.ejs')
})

Admin.get('/portfolio',(req,res)=>{
    res.render('Admin/Portfolio.ejs')
})

Admin.get('/client',(req,res)=>{
    res.render('Admin/client.ejs')
})

Admin.get('/work',(req,res)=>{
    res.render('Admin/Work.ejs')
})

Admin.get('/statistic',(req,res)=>{
    res.render('Admin/Statistic.ejs')
})

Admin.get('/blog',(req,res)=>{
    res.render('Admin/Blog.ejs')
})

Admin.get('/contact',(req,res)=>{
    res.render('Admin/Contact.ejs')
})

Admin.get('/information',(req,res)=>{
    res.render('Admin/About_info.ejs')
})

export default Admin
