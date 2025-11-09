const express=require('express')
const router=express.Router()
const createUpload=require('../../middlewares/uploadMiddleware')

const driverController=require('../../controller/driver/driverController')

router.post('/register-driver',createUpload([
        { name: 'profilePhoto', maxCount: 1 },
        { name: 'idCard', maxCount: 1 },
        { name: 'documents', maxCount: 1 }, 
    ]),
    driverController.driverRegister)

// router.post('/register-vehicle',createUpload([
//         { name: 'vehicleImage', maxCount: 1 }, 
//     ]),
//     driverController.register)

module.exports=router;