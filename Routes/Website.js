import express from 'express'
const Website = express.Router()


// ==========*** Midelware *** ==========  //
    // Website.use(express.static('public'))
    // Website.use(express.urlencoded({extended:true}))
//                                         //
// ======================================  //



Website.get('/',(req,res)=>{
    res.render('Website/Home.ejs')
})

Website.get('/about',(req,res)=>{
    res.render('Website/About.ejs')
    
})

Website.get('/service',(req,res)=>{
    res.render('Website/Service.ejs')
})

Website.get('/portfolio',(req,res)=>{
    res.render('Website/Portfolio.ejs')
})

Website.get('/client',(req,res)=>{
    res.render('Website/Client.ejs')
})

Website.get('/work',(req,res)=>{
    res.render('Website/Work.ejs')
})

Website.get('/statistic',(req,res)=>{
    res.render('Website/Statistic.ejs')
})

Website.get('/blog',(req,res)=>{
    res.render('Website/Blog.ejs')
})

Website.get('/contact',(req,res)=>{
    res.render('Website/Contact.ejs')
})

export default Website