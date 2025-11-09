import React from 'react';
// Import necessary Lucide React icons
import { MapPin, Clock, Globe, Car, Leaf, Wallet, Package, ChevronDown } from 'lucide-react';

const RiderView = () => {

    // Helper component for the Location Inputs
    const LocationInputGroup = () => (
        <div className="relative mb-6">
            {/* Vertical Line and Dots (Visual connection) */}
            <div className="absolute top-[3.5rem] left-5 bottom-[3.5rem] w-0.5 bg-gray-300"></div>
            {/* Pickup Dot (Black) */}
            <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-black z-10"></div>
            {/* Destination Dot (Green Border) */}
            <div className="absolute top-[6.5rem] left-4 w-3 h-3 rounded-full border-2 border-[#00CC99] bg-white z-10"></div>
            
            {/* Pickup Input */}
            <div className="relative flex items-center bg-gray-100 p-3 pl-10 rounded-xl transition duration-200 border border-transparent focus-within:shadow-[0_0_0_3px_rgba(0,204,153,0.3)] focus-within:border-[#00CC99]">
                <MapPin className="w-5 h-5 absolute left-3 text-gray-600" />
                <input type="text" placeholder="Enter pickup location" className="w-full bg-transparent focus:outline-none text-lg py-1" defaultValue="Current Location" />
            </div>

            <div className="h-4"></div>
            
            {/* Destination Input */}
            <div className="relative flex items-center bg-gray-100 p-3 pl-10 rounded-xl transition duration-200 border border-transparent focus-within:shadow-[0_0_0_3px_rgba(0,204,153,0.3)] focus-within:border-[#00CC99]">
                <MapPin className="w-5 h-5 absolute left-3 text-gray-600" />
                <input type="text" placeholder="Where to?" className="w-full bg-transparent focus:outline-none text-lg py-1" />
            </div>
        </div>
    );

    // Helper component for Service Cards
    const ServiceCard = ({ icon: Icon, title, subtitle, isGreen = false }) => (
        <div className={`bg-white p-4 rounded-xl shadow-sm flex flex-col items-center hover:shadow-lg transition cursor-pointer 
            ${isGreen ? 'border-2 border-[#00CC99]' : 'border border-gray-100'}`}
        >
            <Icon className={`w-8 h-8 mb-2 ${isGreen ? 'text-[#00CC99]' : 'text-black'}`} />
            <p className={`text-sm font-semibold ${isGreen ? 'text-[#00CC99]' : 'text-black'}`}>{title}</p>
            <p className="text-xs text-gray-500 text-center">{subtitle}</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 font-inter">

            {/* Main Content Container */}
            <main className="max-w-7xl mx-auto p-4 sm:p-8 lg:p-12">
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Left Column: Ride Request Form */}
                    <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                        <h1 className="text-3xl font-extrabold text-black mb-6">Request a ride</h1>

                        <LocationInputGroup />

                        {/* Schedule Option */}
                        <button className="w-full flex items-center justify-start bg-gray-100 text-gray-800 font-medium p-3 rounded-xl hover:bg-gray-200 transition mb-6">
                            <Clock className="w-5 h-5 text-gray-600 mr-3" />
                            Schedule for later
                        </button>
                        
                        {/* Action Button */}
                        <button className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:bg-gray-800 transition text-lg">
                            Confirm Ride
                        </button>
                    </div>

                    {/* Right Columns: Map and Suggestions */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* Map Placeholder */}
                        <div className="bg-gray-300 h-64 sm:h-96 rounded-xl overflow-hidden shadow-md border border-gray-200 flex items-center justify-center">
                            <span className="text-xl font-semibold text-gray-600">Live Map View (Placeholder)</span>
                        </div>

                        {/* Suggested Services Grid */}
                        <div>
                            <h2 className="text-xl font-bold text-black mb-4">Explore Uber Services</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                
                                <ServiceCard 
                                    icon={Car} 
                                    // title="Standard" 
                                    // subtitle="Affordable everyday rides"
                                />
                                <ServiceCard 
                                    icon={Leaf} 
                                    // title="Uber Green" 
                                    // subtitle="Eco-friendly options"
                                    // isGreen={true}
                                />
                                <ServiceCard 
                                    icon={Wallet} 
                                    // title="Comfort" 
                                    // subtitle="Newer cars, more legroom"
                                />
                                <ServiceCard 
                                    icon={Package} 
                                    // title="Delivery" 
                                    // subtitle="Send packages same-day"
                                />

                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default RiderView;
