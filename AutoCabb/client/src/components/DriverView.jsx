import React, { useState } from 'react';
import { MapPin, Clock, Globe, Car, User, ChevronDown } from 'lucide-react';

const DriverView = () => {
    const [isOnline, setIsOnline] = useState(false);

    const toggleOnlineStatus = () => setIsOnline(!isOnline);

    // Example Ride Request Card
    const RideRequestCard = ({ passenger, pickup, destination, fare }) => (
        <div className="bg-white p-4 rounded-xl shadow-sm mb-4 hover:shadow-lg transition cursor-pointer border border-gray-100">
            <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-lg">{passenger}</p>
                <p className="font-bold text-green-600">${fare}</p>
            </div>
            <div className="flex items-center mb-1">
                <MapPin className="w-4 h-4 mr-2 text-gray-600" />
                <p className="text-gray-700">{pickup}</p>
            </div>
            <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-gray-600" />
                <p className="text-gray-700">{destination}</p>
            </div>
            <button className="mt-3 w-full bg-black text-white py-2 rounded-xl font-semibold hover:bg-gray-800 transition">
                Accept Ride
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 font-inter">

            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-4 sm:p-8 lg:p-12 grid lg:grid-cols-3 gap-8">
                
                {/* Left Column: Status & Ride Requests */}
                <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                    <h1 className="text-3xl font-extrabold text-black mb-6">Driver Dashboard</h1>

                    {/* Online/Offline Toggle */}
                    <button
                        onClick={toggleOnlineStatus}
                        className={`w-full py-3 rounded-xl font-bold mb-6 transition ${
                            isOnline ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-black hover:bg-gray-400'
                        }`}
                    >
                        {isOnline ? 'Online' : 'Offline'}
                    </button>

                    {/* Incoming Ride Requests */}
                    <h2 className="text-xl font-bold text-black mb-4">Incoming Ride Requests</h2>
                    <RideRequestCard
                        passenger="John Doe"
                        pickup="123 Main St"
                        destination="456 Oak Ave"
                        fare={12.5}
                    />
                    <RideRequestCard
                        passenger="Jane Smith"
                        pickup="789 Pine Rd"
                        destination="321 Elm St"
                        fare={18.0}
                    />
                </div>

                {/* Right Column: Map */}
                <div className="lg:col-span-2 bg-gray-300 h-96 rounded-xl overflow-hidden shadow-md border border-gray-200 flex items-center justify-center">
                    <span className="text-xl font-semibold text-gray-600">Live Map View (Placeholder)</span>
                </div>

            </main>
        </div>
    );
};

export default DriverView;
