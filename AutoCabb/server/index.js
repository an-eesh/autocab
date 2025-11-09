require('dotenv').config();
const express=require('express')
const cors=require('cors')

const server=express()
const PORT=process.env.PORT || 5000

server.use(cors({
    origin:'http://localhost:5173'
}))

server.use(express.json())

const router=express.Router();

// ----------------------------routes-----------------------------------------
const authRouter=require('./router/auth/authRouter')
const driverRouter=require('./router/driver/driverRouter')

server.use('/auth',authRouter)

server.use('/driver',driverRouter)

// server.get('/viewx',(req,res)=>{
//     res.send("hi");
// })

server.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
})

