// import axios from 'axios'
// import React from 'react'
// import { BASE_URL } from '../service/base_url'
// import { useNavigate, useParams } from 'react-router-dom'
// import { useEffect } from 'react'
// import { useState } from 'react'
// import ChooseRole from '../pages/ChooseRole'


// function AppLayout() {
//     const {uid}=useParams()
//     const navigate=useNavigate()
//     const [role,setRole]=useState('')
//     console.log(uid);
    
//     const checkRole=async()=>{
//         try {
//             const response = await axios.get(`${BASE_URL}/auth/role-check/${uid}`);
//             setRole(response?.data?.role)
//         } catch (err) {
//             console.error("Error fetching role:", err);
//         }
//     }

//     useEffect(()=>{
//         checkRole()
//     },[uid])


//   return (
//     <>
//         {
//         //   role=='undefined'?
//         // <ChooseRole uid={uid}/>
//         // :''
//           if(role=='undefined')
//           {
//             <ChooseRole uid={uid}/>
//           }
//           else if(role=='driver')
//           {
//             navigate('/driver-view')
//           }
//           else if(role=='rider')
//           {
//             navigate('/rider-view')
//           }
//         }
//     </>
//   )
// }

// export default AppLayout

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../service/base_url'
import { useNavigate, useParams } from 'react-router-dom'
import ChooseRole from '../pages/ChooseRole'

function AppLayout() {
    const { uid } = useParams()
    const navigate = useNavigate()
    const [role, setRole] = useState('')

    // Fetch role from backend
    const checkRole = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/auth/role-check/${uid}`)
            setRole(response?.data?.role)
        } catch (err) {
            console.error("Error fetching role:", err)
        }
    }

    useEffect(() => {
        checkRole()
    }, [uid])

    // Handle navigation when role changes
    useEffect(() => {
        if (!role || role === 'undefined') return

        if (role === 'driver') {
            navigate('/driver-registration')
        } else if (role === 'rider') {
            navigate('/rider-view')
        }
    }, [role, navigate])

    // Render ChooseRole if role is undefined
    if (!role || role === 'undefined') {
        return <ChooseRole uid={uid} />
    }

    // Optional: show nothing or a loader while redirecting
    return null
}

export default AppLayout
