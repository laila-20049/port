import React, { useState } from "react";




const Header = () => {
const [isMenuOpen, setIsMenuOpen] = useState(false);
 const navList = [
        {href : "#home", label : "Home"},
        {href : "#about me", label: "About me"},
        {href : "#skills", label: "Skills"},
        {href : "#projects", label: "Projects"},
        {href : "#contact", label: "Contact"},
    ]
   
    return (
     <header className="scroll-mt-20 bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
            <div className=" flex items-center space-x-2">
              
                <span className="text-xl font-bold text-sky-600">MY PORTFOLIO</span>
             </div>
             <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
                {navList.map((link) => (
                    <a href={link.href} key={link.href} className="hover:text-sky-600 transition ">{link.label}
                    </a>
                ))}
                             </nav>
               <div className="hidden md:flex items-center space-x-2">
                
                <a href="#" className="bg-sky-600 text-white px-4 py-2 rounded-xl hover:bg-sky-700 transition text-sm">Projects</a>
                </div>
                <div className="md:hidden">
                    <button onClick={()=> setIsMenuOpen(!isMenuOpen)}>
                        ghjghjghjgj
                    </button>
                </div>
        </div>

        {   
    isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md px-4 py-4 space-y-3 text-gray-700 font-medium">
            {navList.map((link) => (
                <a
                 href={link.href} 
                key={link.href} 
                className="block hover:text-sky-600 transition"
                onClick={() => setIsMenuOpen(false)}>
                {link.label}
                </a>
            ))}
        </div>
    )
        }

     </header>

    )
}


export default Header