const r=require('express').Router();const c=require('../controllers/doctorController');const auth=require('../middleware/authGuard');const authorize=require('../middleware/authorize');r.get('/',c.list);r.patch('/:id',auth,authorize('doctor'),c.update);module.exports=r;

