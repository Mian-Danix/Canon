import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaCheck } from "react-icons/fa";
import Footer from "../share/Footer";

type ArrowProps = {
    onClick?: () => void;
};

const PrevArrow = ({ onClick }: ArrowProps) => (
    <div
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-gray-600 hover:text-black"
        onClick={onClick}
    >
        <IoIosArrowBack className="md:text-[1.25vw] text-base " />
    </div>
);

const NextArrow = ({ onClick }: ArrowProps) => (
    <div
        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-gray-600 hover:text-black"
        onClick={onClick}
    >
        <IoIosArrowForward className="md:text-[1.25vw] text-base " />
    </div>
);

// 🔹 Slider products
const sliderProducts = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    img: "/AdobeStock_469118808_Editorial_Use_Only 1.png",
    title: `Nikon D850 KIT AF-S 24-120MM ${i + 1}`,
    price: "1669.90€",
}));

const productCards = [
    {
        id: 1,
        img: "/AdobeStock.png",
        title: "Appareil photo Hybride Sony A7 III + 28-70mm",
        price: "2399.90€",
        specs: [
            "Idéal pour : Professionnel",
            "Capteur : Full Frame (24x36) - Résolution 24,2 mégapixels",
            "Sensibilité ISO maximale : 204800 - Vitesse d’obturation : 1/8000 à 30 s",
            "Connectivité : Wi-Fi, NFC, Bluetooth",
        ],
        rating: 3,
        available: true,
    },
    {
        id: 2,
        img: "/AdobeStock_2.png",
        title: "Objectif Reflex Canon EF 24-70mm f/2.8",
        price: "498.00€",
        specs: [
            "Idéal pour : Professionnel",
            "Capteur : Full Frame (24x36) - Résolution 24,2 mégapixels",
            "Sensibilité ISO maximale : 204800 - Vitesse d’obturation : 1/8000 à 30 s",
            "Connectivité : Wi-Fi, NFC, Bluetooth",
        ],
        rating: 3,
        available: true,
    },
    {
        id: 3,
        img: "/AdobeStock_3.png",
        title: "Appareil photo Hybride Nikon Z 30 + 16-50mm",
        price: "1499.90€",
        specs: [
            "Idéal pour : Professionnel",
            "Capteur : Full Frame (24x36) - Résolution 24,2 mégapixels",
            "Sensibilité ISO maximale : 204800 - Vitesse d’obturation : 1/8000 à 30 s",
            "Connectivité : Wi-Fi, NFC, Bluetooth",
        ],
        rating: 3,
        available: true,
    },
    {
        id: 4,
        img: "/AdobeStock_4.png",
        title: "Appareil photo Hybride Sony A7 III + 28-70mm",
        price: "999.90€",
        specs: [
            "Idéal pour : Professionnel",
            "Capteur : Full Frame (24x36) - Résolution 24,2 mégapixels",
            "Sensibilité ISO maximale : 204800 - Vitesse d’obturation : 1/8000 à 30 s",
            "Connectivité : Wi-Fi, NFC, Bluetooth",
        ],
        rating: 3,
        available: true,
    },
    {
        id: 5,
        img: "/AdobeStock_5.png",
        title: "Leica SL2-S Reporter",
        price: "999.90€",
        specs: [
            "Idéal pour : Professionnel",
            "Capteur : Full Frame (24x36) - Résolution 24,2 mégapixels",
            "Sensibilité ISO maximale : 204800 - Vitesse d’obturation : 1/8000 à 30 s",
            "Connectivité : Wi-Fi, NFC, Bluetooth",
        ],
        rating: 3,
        available: true,
    },
];

const Nouveautes = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <section className="relative w-[95vw] mx-auto">
            npm            <h1 className="md:text-[1.45vw] text-2xl font-bold md:p-[2.25vw] p-8">
                Nouveautes
            </h1>

            <Slider {...settings}>
                {sliderProducts.map((item) => (
                    <div key={item.id} className="md:px-[1vw] px-3">
                        <div className="rounded-lg overflow-hidden shadow-md flex flex-col items-center p-4">
                            <img src={item.img} alt={item.title} className="w-full object-cover" />
                            <h2 className="text-center font-bold md:text-[1.1vw] text-sm mt-2">
                                {item.title}
                            </h2>
                            <p className="text-center font-bold md:text-[1vw] text-xs md:py-[.4vw] py-1">
                                {item.price}
                            </p>
                            <button className="md:mt-[.75vw] mt-2 md:px-[.75vw] px-2 md:py-[.75vw] py-2 bg-white text-black border text-sm md:text-[0.9vw] rounded-lg hover:bg-gray-200 transition">
                                Plus d’informations
                            </button>
                        </div>
                    </div>
                ))}
            </Slider>

            <div className="md:p-[.75vw] p-2 md:my-[1.25vw] my-4 relative">
                <img
                    src="/Rectangle 3.png"
                    alt=""
                    className="w-full md:h-[14vw] h-30 object-cover rounded-2xl"
                />
                <p className="absolute inset-0 flex items-center md:ml-[2.25vw] ml-8 text-white font-bold text-lg md:text-[1.2vw]">
                    Digit Photo, partenaire agrée de Canon®
                </p>
            </div>

            {productCards.map((item) => (
                <div
                    key={item.id}
                    className="bg-[#d4d7e6] rounded-lg md:p-[1.25vw] p-4 md:mt-[1.7vw] mt-6 flex flex-col md:flex-row items-center md:items-start md:gap-[1.75vw] gap-6 w-full"
                >
                    <div className="relative">
                        <img
                            src={item.img}
                            alt={item.title}
                            className="md:w-[18vw] w-48 md:h-[10vw] h-40 object-cover rounded-md"
                        />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                        <h2 className="font-bold text-lg md:text-[1.25vw]">{item.title}</h2>
                        <ul className="md:text-[1vw] text-sm md:mt-[1.25vw] mt-4 list-disc md:ml-[1.3vw] ml-5 space-y-2">
                            {item.specs.map((spec, idx) => (
                                <li key={idx}>{spec}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col items-center md:items-end md:gap-[1.25vw] gap-4 ">
                        <p className="font-bold text-lg md:text-[1.25vw]">{item.price}</p>

                        <div className="flex text-orange-400 text-base md:text-[1.25vw]">
                            {Array.from({ length: 5 }).map((_, i) =>
                                i < item.rating ? <AiFillStar key={i} /> : <AiOutlineStar key={i} />
                            )}
                        </div>

                        <div className="flex items-center md:gap-[.75vw] gap-2 md:text-[1vw] text-sm text-gray-800">
                            <FaCheck className="text-black" />{" "}
                            {item.available ? "Disponible" : "Indisponible"}
                        </div>

                        <button className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 border border-black rounded-full md:text-[.75vw] text-sm hover:bg-black hover:text-white transition">
                            Plus d’informations
                        </button>
                    </div>
                </div>
            ))}

            <div className="md:w-[40vw] w-40 md:h-[.2vw] h-1 md:ml-[28vw] ml-34 md:mt-[2.25vw] mt-8 bg-black"></div>

            <h2 className="md:text-[1.55vw] text-3xl text-center md:mt-[1.25vw] mt-4">
                Le club Photo !
            </h2>

            <div className="md:mt-[1.25vw] mt-4">
                <img
                    src="/Rectangle 14.png"
                    alt=""
                    className="w-full md:h-[20vw] h-60 object-cover rounded-lg"
                />

                <div className="flex justify-center md:gap-[1.7vw] gap-6 md:-mt-[4vw] -mt-14">
                    <div>
                        <img
                            src="/[Linked] Ellipse 14.png"
                            alt=""
                            className="md:w-[6vw] w-16 md:h-[6vw] h-16 object-cover rounded-full"
                        />
                        <p className="md:text-[1.35vw] text-xl text-center">Alexis</p>
                    </div>
                    <div>
                        <img
                            src="/[Linked] Ellipse 13.png"
                            alt=""
                            className="md:w-[6vw] w-16 md:h-[6vw] h-16 object-cover rounded-full"
                        />
                        <p className="md:text-[1.35vw] text-xl text-center">Asma</p>
                    </div>
                    <div>
                        <img
                            src="/[Linked] Ellipse 15.png"
                            alt=""
                            className="md:w-[6vw] w-16 md:h-[6vw] h-16 object-cover rounded-full"
                        />
                        <p className="md:text-[1.35vw] text-xl text-center">André</p>
                    </div>
                </div>

                <p className="md:text-[1vw] text-sm font-medium mt-4 text-center">
                    Chaque semaine, nous publions sur notre site et nos réseaux sociaux une
                    photo d’un de nos clients. <br />
                    Venez découvrir les photos du mois dans le coin des photographes, et
                    tenter de recevoir une récompense !
                </p>

                {/* Divider */}
                <div className="md:w-[40vw] w-40 md:h-[.2vw] h-1 md:ml-[28vw] ml-34 md:mt-[2.25vw] mt-8 bg-black"></div>
            </div>

            <Footer />
        </section>
    );
};

export default Nouveautes;
