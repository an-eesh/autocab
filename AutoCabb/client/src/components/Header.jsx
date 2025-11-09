import React from 'react'

function Header() {
  return (
    <div>
      <header className="bg-white shadow-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center space-x-8">
                        <a href="#" className="text-3xl font-bold text-black">AutoCab</a>
                        <nav className="hidden lg:flex space-x-6 text-sm font-medium text-gray-800">
                            <a href="#" className="hover:text-black transition">Ride</a>
                            <a href="#" className="hover:text-black transition">Drive</a>
                            <a href="#" className="hover:text-black transition">Business</a>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="flex items-center text-sm font-medium text-gray-800 hover:text-black transition">
                            {/* <Globe className="w-4 h-4 mr-1" /> EN <ChevronDown className="w-3 h-3 ml-1" /> */}
                        </button>
                        <button className="bg-black text-white px-3 py-1 rounded-full text-xs font-semibold hover:bg-gray-800 transition">
                            Sign In
                        </button>
                    </div>
                </div>
            </header>
    </div>
  )
}

export default Header

// import React from 'react'

// function Header() {
//   return (
//     <div>Header</div>
//   )
// }

// export default Header