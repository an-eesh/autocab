const {PrismaClient}=require('../../generated/prisma')

const prisma = new PrismaClient();

exports.driverRegister=async(req,res)=>{
    console.log("kh,etd ");
    
    try {
        const {uid,name,experience,licence,idProof,contact}=req.body;

        const profilePhoto = req.files['profilePhoto'] ? req.files['profilePhoto'][0].path : null;
        const idCard = req.files['idCard'] ? req.files['idCard'][0].path : null;

        if(!uid || !name || !experience || !licence || !idProof || !contact)
        {
            res.status(409).json({ message: "All fields are required" })
        }

        const driver=await prisma.drivers.create({
            data:{
                uid,
                name,
                experience,
                licence,
                id_proof:idProof,
                contact
            }
        })

      res.status(201).json({
        message: "User registered successfully",
        user: {
            // uid: driver.uid,
            // driver_id:driver.driver_id,
            name:driver.name,
            vehicle_id:driver.vehicle_id,
            experience:driver.experience,
            licence:driver.licence,
            idProof:driver.id_proof,
            contact:driver.contact,
            user: {
                connect: { uid: 1 } // ✅ connect existing user
            }
        },
      })
    } 
    catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};



// exports.vehicleRegister=async(req,res)=>{

//     const profilePhoto = req.files['vehicleImage'] ? req.files['vehicleImage'][0].path : null;
//     const {vehicle_no,vehicle_type,seats,approval_status}=req.body

//     if(!ehicle_no || !vehi)
//     {
//         res.status(409).json({ message: "All fields are required" })
//     }

//     const vehicle=await prisma.vehicles.create({
//         data:{
//             vehicle_number:vehicle.vehicle_no,
//             vehicle_type:vehicle.vehicle_type,
//             seats:vehicle.seats
//         }
//     })

//     await prisma.drivers.update({
//         where:{
//             driver_id:
//         }
        
//     })
// }