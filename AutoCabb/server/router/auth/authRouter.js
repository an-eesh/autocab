const express=require('express')
const router=express.Router()
const authController=require('../../controller/auth/authController')

router.post('/register',authController.register)
router.post('/login',authController.login)

router.post('/forget-password',authController.forgetPassword)

router.post('/reset-password/:token',authController.resetPassword)

router.get('/role-check/:uid',authController.checkRole)

router.post('/role-assign',authController.roleAssign)

module.exports=router