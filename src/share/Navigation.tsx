import { CiSearch, CiUser } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { useState } from "react";

const Navigation = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <section className="bg-[#fcf7f8] flex justify-between items-center">
            <div className="md:p-[1.25vw] p-4 flex items-center md:gap-[1.75vw] gap-6 md:text-[1vw] text-xs">
                <img
                    src="/Group 83.png"
                    alt="Logo"
                    className="md:w-[3.2vw] w-12 md:h-[3.2vw] h-12"
                />

                <div className="hidden md:flex items-center gap-[1.75vw]">
                    <h2 className="md:ml-[2vw]">Nouveautés</h2>
                    <h2>Appareil photo & Objectifs</h2>
                    <h2>Vidéos Sons & Drones</h2>
                    <h2>Les accessoires</h2>
                    <h2>Argentiques</h2>
                    <h2>Impressions</h2>
                    <h2>Informatiques</h2>
                </div>

                <div className="md:hidden ml-8 cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <HiX size={24} /> : <HiOutlineMenu size={24} />}
                </div>
            </div>

            <div className="flex items-center md:text-[1.2vw] text-base md:gap-[1vw] gap-3 md:p-[1.25vw] p-4">
                <div className="flex items-center bg-gray-300 rounded-2xl md:gap-[.75vw] gap-2">
                    <CiSearch className="md:text-[1vw] text-xs md:ml-[1.25vw] ml-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Recherche..."
                        className="md:py-[.4vw] py-1 border-none outline-none rounded-md md:text-[1vw] text-sm"
                    />
                </div>
                <IoLocationOutline />
                <CiUser />
                <HiOutlineShoppingBag />
            </div>

            {menuOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-lg flex flex-col items-start p-6 gap-4 md:hidden z-50">
                    <h2 className="cursor-pointer">Nouveautés</h2>
                    <h2 className="cursor-pointer">Appareil photo & Objectifs</h2>
                    <h2 className="cursor-pointer">Vidéos Sons & Drones</h2>
                    <h2 className="cursor-pointer">Les accessoires</h2>
                    <h2 className="cursor-pointer">Argentiques</h2>
                    <h2 className="cursor-pointer">Impressions</h2>
                    <h2 className="cursor-pointer">Informatiques</h2>
                </div>
            )}
        </section>
    );
};

export default Navigation;
