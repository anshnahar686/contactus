const express=require('express')
const controllers=require('../controllers/controllers.js')
const routers=express.Router()
routers.get('/',controllers.GetAlluser).get('/add-contact',controllers.PostUsers).post('/add-data',controllers.Senddata).get('/show-data/:id',controllers.GetData).get('/update-profile/:id',controllers.UpdateProfile).get('/delete-data/:id',controllers.DeletesData).post('/updates/:id',controllers.Updatedata)
module.exports=routers