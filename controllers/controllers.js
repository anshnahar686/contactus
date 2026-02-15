const moduled = require('../modules/modules.js')
const mongoose=require('mongoose')
exports.GetAlluser = async (req, res) => {
    try {
        const page=Math.max(1,parseInt(req.query.page)||1)
        const limit=Math.max(1,parseInt(req.query.limit)||3)
        const options={page,limit}
        // const r
        const result = await moduled.paginate({},options)
        console.log(result)
        res.render('../views/home.ejs', { totalDocks:result.totalDocs,limits:result.limit,totalpages:result.totalPages,pages:page,counter:result.pagingCounter,previous:result.hasPrevPage,nextpage:result.hasNextPage,preview:result.prevPage,nextpage:result.nextPage,result:result.docs })
    } catch (error) {
            res.render('../views/500.ejs',{message:error.message})
    }
}
exports.PostUsers = async (req, res) => {
    res.render('../views/form.ejs')
}
exports.Senddata = async (req, res) => {
    try {
        console.log(req.body)
        const result = await moduled.create(req.body)
        res.render('../views/form.ejs')
    } catch (error) {
         res.render('../views/500.ejs',{message:error.message})
    }
}
exports.GetData = async (req, res) => {
    try {

        const result = await moduled.findById(req.params.id)
        console.log(result)
        res.render('../views/show.ejs', { result })
    } catch (error) {
        res.render('../views/500.ejs',{message:error.message})
    }
}
exports.DeletesData = async (req, res) => {
    try {
        const id = req.params.id
        var paramsId=mongoose.Types.ObjectId.isValid(id)
        console.log(paramsId)
        if(!paramsId)
        {
            res.render('../views/400.ejs',{message:'Invalid Id'})
        }
        const result = await moduled.findByIdAndDelete(id)

        res.redirect('/contactus')
    } catch (error) {
        res.render('../views/500.ejs',{message:error.message})
    }
}
exports.UpdateProfile = async (req, res) => {
    try {
        const id = req.params.id
        const result = await moduled.findById(id)
         var paramsId=mongoose.Types.ObjectId.isValid(id)
        console.log(paramsId)
        if(!paramsId)
        {
            res.render('../views/400.ejs',{message:'Invalid Id'})
        }
        console.log(paramsId)
        res.render('../views/update.ejs', { result })
    } catch (error) {
         res.render('../views/500.ejs',{message:error.message})
    }
}
exports.Updatedata = async (req, res) => {
    try {
        const id = req.params.id
       
        const result = await moduled.findByIdAndUpdate(id, req.body)
        console.log(result)
        res.redirect('/contactus/')

    } catch (error) {
         res.render('../views/500.ejs',{message:error.message})
    }
}