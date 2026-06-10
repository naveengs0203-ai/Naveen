import { useState } from "react";

function Colors() {
  const colors = [
    {
      id: "blue",
      name: "Titânio Azul",
      image: "/src/assets/img/appleIphoneIMages/iphone-blue.png",
      colorClass: "bg-blue-500",
    },
    {
      id: "silver",
      name: "Titânio Natural",
      image: "/src/assets/img/appleIphoneIMages/iphone-silver.png",
      colorClass: "bg-gray-300",
    },
    {
      id: "orange",
      name: "Titânio Laranja",
      image: "/src/assets/img/appleIphoneIMages/iphone-orange.png",
      colorClass: "bg-orange-500",
    },
  ];

  const [selectedColor, setSelectedColor] = useState("blue");
  return (
    <section id="cores" className="bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-5xl md:text-6xl font-bold mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Escolha sua cor
          </h2>
          <p
            className="text-xl text-gray-400"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Três acabamentos em titânio lindos
          </p>
        </div>
        <div
          className="flex justify-center mb-12"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="relative w-full max-w-3xl">
            <div className="relative flex items-center justify-center min-h-[500px]">
              <img
                src={colors.find((color) => color.id === selectedColor).image}
                alt="Cor do Iphone"
                className="max-w-full max-h-[600px] mx-auto"
              />
            </div>
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <div className="px-8 py-4 rounded-full backdrop-blur bg-black/40 inline-block">
                <h3 className="text-2xl font-semibold">
                  {colors.find((color) => color.id === selectedColor).name}
                </h3>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-8">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`relative transition-all duration-300 cursor-pointer`}
            >
              <div
                className={`w-16 h-16 rounded-full border-4 ${
                  color.colorClass
                } ${
                  selectedColor === color.id
                    ? "border-white"
                    : "border-gray-600"
                }`}
              ></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Colors;
