import express from 'express'
const Admin = express.Router()



Admin.get('/',(req,res)=>{
    res.render('Admin/index.ejs')
})

Admin.get('/slider',(req,res)=>{
    res.render('Admin/Slider.ejs')
})

Admin.get('/about',(req,res)=>{
    res.render('Admin/About_skill.ejs')
})

Admin.get('/manage_about',(req,res)=>{
    res.render('Admin/Manage_about.ejs')
})

Admin.get('/service',(req,res)=>{
    res.render('Admin/Service.ejs')
})

Admin.get('/manage_service',(req,res)=>{
    res.render('Admin/manage_service.ejs')
})

Admin.get('/portfolio',(req,res)=>{
    res.render('Admin/Portfolio.ejs')
})

Admin.get('/manage_portfolio',(req,res)=>{
    res.render('Admin/Manage_portfolio.ejs')
})

Admin.get('/client',(req,res)=>{
    res.render('Admin/client.ejs')
})

Admin.get('/manage_client',(req,res)=>{
    res.render('Admin/manage_client.ejs')
})

Admin.get('/work',(req,res)=>{
    res.render('Admin/Work.ejs')
})

Admin.get('/manage_work',(req,res)=>{
    res.render('Admin/Manage_work.ejs')
})

Admin.get('/statistic',(req,res)=>{
    res.render('Admin/Statistic.ejs')
})

Admin.get('/manage_statistic',(req,res)=>{
    res.render('Admin/Manage_statistic.ejs')
})

Admin.get('/blog',(req,res)=>{
    res.render('Admin/Blog.ejs')
})

Admin.get('/manage_blog',(req,res)=>{
    res.render('Admin/Manage_blog.ejs')
})

Admin.get('/pending_message',(req,res)=>{
    res.render('Admin/Pending_message.ejs')
})

Admin.get('/accept_message',(req,res)=>{
    res.render('Admin/Accept_message.ejs')
})

Admin.get('/reject_message',(req,res)=>{
    res.render('Admin/Reject_message.ejs')
})

Admin.get('/contact',(req,res)=>{
    res.render('Admin/Contact.ejs')
})

Admin.get('/information',(req,res)=>{
    res.render('Admin/About_info.ejs')
})

Admin.get('/map/contact',(req,res)=>{
    res.render('Admin/update_map_and_contact.ejs')
})


export default Admin
