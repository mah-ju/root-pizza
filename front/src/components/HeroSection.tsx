import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="mx-5 mt-8 py-6 flex flex-col items-center lg:flex-row lg:justify-evenly lg:items-start ">
      <div className="text-center lg:text-justify">
        <h1 className="text-6xl font-bold text-secondary">Root Pizza</h1>
        <h2 className="text-xl font-bold ml-0.5">Pizzas artesanais</h2>
        <p className="text-lg md:max-w-md mt-4 lg:text-xl text-gray-500 lg:mr-3">
          Sabores únicos, ingredientes frescos e a tradição italiana no conforto
          da sua casa.
        </p>
      </div>

      <div className="mt-4">
        <Image
          src="/pizza-hero.jpg"
          alt="Imagem de uma pizza"
          width={0}
          height={0}
          sizes="(min-width: 1024px) 700px, 500px"
          className="w-[500px] lg:w-[600px] h-auto rounded-md"
        />
      </div>
    </section>
  );
};
