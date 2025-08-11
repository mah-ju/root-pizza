import Image from "next/image";
export const AboutSection = () => {
  return (
    <section className="bg-text-light mt-5 mx-5 flex flex-col items-center  rounded-md py-10">
      <div>
        <h2 className="text-secondary text-4xl lg:text-5xl text-center font-bold mb-3">
          Sobre a Root
        </h2>
        <p className="text-center text-base px-4 lg:text-justify lg:px-10 lg:text-lg text-text-dark max-w-5xl leading-relaxed">
          A <strong className="text-primary">Root</strong> nasceu da paixão por
          sabores autênticos e ingredientes de qualidade. Mais do que uma
          pizzaria, somos um espaço para celebrar bons momentos, reunir amigos e
          aproveitar uma boa pizza — do jeitinho que você gosta. Nossa missão é
          levar até você uma experiência única, com massa artesanal, recheios
          frescos e combinações irresistíveis. Em 2024, fomos reconhecidos como a melhor pizzaria artesanal, reforçando nosso compromisso com sabor, qualidade e dedicação em cada fornada. 🍕
        </p>
      </div>
      <div className="mt-4 lg:px-8">
        <Image
          src="/pizza-man-v.jpg"
          alt="chef fazendo pizza"
          width={0}
          height={0}
          sizes="(min-width: 1024px) 700px, 300px"
          className="rounded-md w-[300px] lg:w-[500px] h-auto"
        />
      </div>
    </section>
  );
};
