// import React, { useState } from "react";
// import {
//   User,
//   Phone,
//   Car,
//   IdCard,
//   FileUp,
//   Mail,
//   Camera,
//   Calendar,
//   Gauge,
//   ChevronDown,
// } from "lucide-react";

// const DriverRegister = () => {
//   const [photoPreview, setPhotoPreview] = useState(null);
//   const [licensePreview, setLicensePreview] = useState(null);

//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (file) setPhotoPreview(URL.createObjectURL(file));
//   };

//   const handleLicenseChange = (e) => {
//     const file = e.target.files[0];
//     if (file) setLicensePreview(URL.createObjectURL(file));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 font-inter flex items-center justify-center p-6">
//       <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-5xl">
//         <h1 className="text-3xl font-extrabold text-black mb-8 text-center">
//           Driver Registration
//         </h1>

//         <form className="space-y-6">
//           {/* BASIC INFO */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Name */}
//             <div className="relative">
//               <User className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Email */}
//             <div className="relative">
//               <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Phone */}
//             <div className="relative">
//               <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Experience */}
//             <div className="relative">
//               <Gauge className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="number"
//                 placeholder="Driving Experience (in years)"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>
//           </div>

//           {/* VEHICLE DETAILS */}
//           <h2 className="text-xl font-semibold text-gray-700 mt-10 mb-3">
//             Vehicle Information
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {/* Vehicle Model */}
//             <div className="relative">
//               <Car className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="Vehicle Model (e.g. Honda City)"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Plate Number */}
//             <div className="relative">
//               <IdCard className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="License Plate Number"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Vehicle Type Dropdown */}
//             <div className="relative">
//               <select
//                 className="w-full appearance-none pl-10 pr-10 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg text-gray-700"
//               >
//                 <option value="">Select Vehicle Type</option>
//                 <option value="car">Car</option>
//                 <option value="bike">Bike</option>
//                 <option value="van">Van</option>
//               </select>
//               <Car className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-600 pointer-events-none" />
//             </div>
//           </div>

//           {/* LICENSE INFO */}
//           <h2 className="text-xl font-semibold text-gray-700 mt-10 mb-3">
//             License Details
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* License Number */}
//             <div className="relative">
//               <IdCard className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="Driver License Number"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>

//             {/* Expiry Date */}
//             <div className="relative">
//               <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
//               <input
//                 type="date"
//                 className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
//               />
//             </div>
//           </div>

//           {/* UPLOAD SECTION */}
//           <h2 className="text-xl font-semibold text-gray-700 mt-10 mb-3">
//             Upload Documents
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//             {/* Driver Photo Upload */}
//             <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00CC99] transition flex flex-col items-center justify-center">
//               {photoPreview ? (
//                 <img
//                   src={photoPreview}
//                   alt="Driver"
//                   className="w-36 h-36 rounded-full object-cover border-4 border-[#00CC99] mb-2"
//                 />
//               ) : (
//                 <>
//                   <Camera className="w-8 h-8 text-gray-500 mb-2" />
//                   <p className="text-gray-600 font-medium">
//                     Upload Driver Photo
//                   </p>
//                 </>
//               )}
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handlePhotoChange}
//                 className="absolute inset-0 opacity-0 cursor-pointer"
//               />
//             </div>

//             {/* License Upload */}
//             <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00CC99] transition flex flex-col items-center justify-center">
//               {licensePreview ? (
//                 <img
//                   src={licensePreview}
//                   alt="License"
//                   className="w-60 h-36 rounded-lg object-cover border-2 border-[#00CC99] mb-2"
//                 />
//               ) : (
//                 <>
//                   <FileUp className="w-8 h-8 text-gray-500 mb-2" />
//                   <p className="text-gray-600 font-medium">
//                     Upload Driver License / ID
//                   </p>
//                 </>
//               )}
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleLicenseChange}
//                 className="absolute inset-0 opacity-0 cursor-pointer"
//               />
//             </div>
//           </div>

//           {/* SUBMIT BUTTON */}
//           <div className="pt-6">
//             <button
//               type="submit"
//               className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:bg-gray-800 transition text-lg"
//             >
//               Register Driver
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default DriverRegister;


import React, { useState } from "react";
import {
  User,
  Phone,
  Car,
  IdCard,
  FileUp,
  Mail,
  Camera,
  Calendar,
  Gauge,
  ChevronDown,
} from "lucide-react";

const DriverRegister = () => {
  // Driver info state
  const [driverInfo, setDriverInfo] = useState({
    name: "",
    experience: "",
    license: "",
    id_proof: "",
    contact: { email: "", phone: "" },
  });

  // Vehicle info state
  const [vehicleInfo, setVehicleInfo] = useState({
    vehicle_no: "",
    vehicle_model: "",
    vehicle_type: "",
    seats: "",
    image: null,
  });

  // Image previews
  const [driverPhoto, setDriverPhoto] = useState(null);
  const [licenseImage, setLicenseImage] = useState(null);
  const [vehicleImagePreview, setVehicleImagePreview] = useState(null);

  // Handle input changes
  const handleDriverChange = (e) => {
    const { name, value } = e.target;
    if (name === "email" || name === "phone") {
      setDriverInfo((prev) => ({
        ...prev,
        contact: { ...prev.contact, [name]: value },
      }));
    } else {
      setDriverInfo((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleVehicleChange = (e) => {
    const { name, value } = e.target;
    setVehicleInfo((prev) => ({ ...prev, [name]: value }));
  };

  // Image handlers
  const handleDriverPhoto = (e) => {
    const file = e.target.files[0];
    if (file) setDriverPhoto(file);
  };

  const handleLicenseImage = (e) => {
    const file = e.target.files[0];
    if (file) setLicenseImage(file);
  };

  const handleVehicleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVehicleInfo((prev) => ({ ...prev, image: file }));
      setVehicleImagePreview(URL.createObjectURL(file));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create JSON data structure
    const formData = {
      driver: {
        ...driverInfo,
      },
      vehicle: {
        ...vehicleInfo,
      },
    };

    console.log("Driver Registration JSON:", formData);
    console.log("Driver Photo:", driverPhoto);
    console.log("License Image:", licenseImage);
    console.log("Vehicle Image:", vehicleInfo.image);

    // TODO: send `formData` + images to backend via Axios
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-6xl">
        <h1 className="text-3xl font-extrabold text-black mb-8 text-center">
          Driver Registration
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* DRIVER INFO */}
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Driver Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={driverInfo.name}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <Gauge className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="number"
                name="experience"
                placeholder="Experience (years)"
                value={driverInfo.experience}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <IdCard className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="license"
                placeholder="License Number"
                value={driverInfo.license}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <IdCard className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="id_proof"
                placeholder="ID Proof (Aadhaar / PAN / etc.)"
                value={driverInfo.id_proof}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={driverInfo.contact.email}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={driverInfo.contact.phone}
                onChange={handleDriverChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>
          </div>

          {/* VEHICLE INFO */}
          <h2 className="text-xl font-semibold text-gray-700 mt-8 mb-3">Vehicle Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative">
              <Car className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="vehicle_model"
                placeholder="Vehicle Model"
                value={vehicleInfo.vehicle_model}
                onChange={handleVehicleChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <IdCard className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="text"
                name="vehicle_no"
                placeholder="Vehicle Number"
                value={vehicleInfo.vehicle_no}
                onChange={handleVehicleChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>

            <div className="relative">
              <select
                name="vehicle_type"
                value={vehicleInfo.vehicle_type}
                onChange={handleVehicleChange}
                className="w-full appearance-none pl-10 pr-10 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg text-gray-700"
              >
                <option value="">Select Vehicle Type</option>
                <option value="sedan">Sedan</option>
                <option value="hatchback">Hatchback</option>
                <option value="XUV">XUV</option>
              </select>
              <Car className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-600 pointer-events-none" />
            </div>

            <div className="relative">
              <Gauge className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <input
                type="number"
                name="seats"
                placeholder="Seats"
                value={vehicleInfo.seats}
                onChange={handleVehicleChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-[#00CC99] text-lg"
              />
            </div>
          </div>

          {/* UPLOADS */}
          <h2 className="text-xl font-semibold text-gray-700 mt-8 mb-3">Upload Images</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Driver Photo */}
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00CC99] transition flex flex-col items-center justify-center">
              {driverPhoto ? (
                <img
                  src={URL.createObjectURL(driverPhoto)}
                  alt="Driver"
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#00CC99] mb-2"
                />
              ) : (
                <>
                  <Camera className="w-8 h-8 text-gray-500 mb-2" />
                  <p className="text-gray-600 font-medium">Driver Photo</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleDriverPhoto}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>

            {/* License */}
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00CC99] transition flex flex-col items-center justify-center">
              {licenseImage ? (
                <img
                  src={URL.createObjectURL(licenseImage)}
                  alt="License"
                  className="w-60 h-36 rounded-lg object-cover border-2 border-[#00CC99] mb-2"
                />
              ) : (
                <>
                  <FileUp className="w-8 h-8 text-gray-500 mb-2" />
                  <p className="text-gray-600 font-medium">License / ID Proof</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleLicenseImage}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>

            {/* Vehicle Image */}
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00CC99] transition flex flex-col items-center justify-center">
              {vehicleImagePreview ? (
                <img
                  src={vehicleImagePreview}
                  alt="Vehicle"
                  className="w-60 h-36 rounded-lg object-cover border-2 border-[#00CC99] mb-2"
                />
              ) : (
                <>
                  <Car className="w-8 h-8 text-gray-500 mb-2" />
                  <p className="text-gray-600 font-medium">Vehicle Image</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleVehicleImage}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:bg-gray-800 transition text-lg"
            >
              Register Driver
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DriverRegister;

