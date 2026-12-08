const r=require('express').Router();const c=require('../controllers/doctorController');const auth=require('../middleware/authGuard');const authorize=require('../middleware/authorize');r.get('/',c.list);r.get('/me',auth,authorize('doctor'),c.me);r.patch('/me',auth,authorize('doctor'),c.updateMe);r.patch('/:id',auth,authorize('doctor'),c.update);module.exports=r;

