import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#fefafa] text-black md:py-[4.25vw] py-16">
            <div className=" md:px-[1.7vw] px-6 flex flex-col items-center ">
                <div className="flex flex-col md:flex-row justify-between w-full">

                    <div className="flex-1 flex justify-center ">
                        <img
                            src="/Group 83.png"
                            alt="Logo"
                            className="md:w-[12vw] w-14 md:h-[6vw] h-14  object-contain"
                        />
                    </div>

                    <div className="flex-[2] grid grid-cols-3 md:grid-cols-3 md:gap-[1vw] gap-3 text-center md:text-left">
                        <div>
                            <h3 className="font-semibold md:mb-[1vw] mb-3 md:text-[1vw] text-base">Rester en contact</h3>
                            <ul className="md:space-y-[.75vw] space-y-2 md:text-[1vw] text-sm">
                                <li><a href="#">Nous Écrire</a></li>
                                <li><a href="#">Recevoir Nos Mails</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold md:mb-[1vw] mb-3 md:text-[1vw] text-base">Service client</h3>
                            <ul className="md:space-y-[.75vw] space-y-2 md:text-[1vw] text-sm">
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">CGV</a></li>
                                <li><a href="#">Suivi de commande</a></li>
                            </ul>
                        </div>


                        <div>
                            <h3 className="font-semibold"></h3>
                            <ul className="md:space-y-[.75vw] space-y-2 md:text-[1vw] text-sm">
                                <li><a href="#">Notre histoire</a></li>
                                <li><a href="#">Nos valeurs</a></li>
                                <li><a href="#">Notre magasin à Metz</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="md:mt-[2.75vw] mt-10 text-center w-full">
                    <h3 className="font-semibold md:text-[1.3vw] text-lg md:mb-[1.25vw] mb-4">Suivez-nous</h3>
                    <div className="flex justify-center md:gap-[1.7vw] gap-6 md:text-[1.45vw] text-2xl text-black">
                        <a href="#"><FaInstagram /></a>
                        <a href="#"><FaFacebook /></a>
                        <a href="#"><FaYoutube /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
