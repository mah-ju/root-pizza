import Image from "next/image";

export type CardProps = {
  name: string;
  description: string;
  price: string;
  image: string;
};
export const CardPizza = ({ name, description, price, image }: CardProps) => {
  return (
    <div className="border border-primary rounded-md my-5 p-6">
      <div className="">
        <Image
          src={image}
          alt={`pizza de ${name}`}
          width={300}
          height={200}
          className="rounded-md"
        />
      </div>
      <div className="mt-3">
        <h2 className="font-bold text-xl">{name}</h2>
        <p className="text-gray-500">{description}</p>
        <p className="text-xl text-secondary font-bold">R$ {price}</p>
      </div>
      <div className="mt-4">
        <button className="text-bg-light font-bold bg-secondary py-2.5 px-14 rounded-md">
          + Adicionar ao carrinho
        </button>
      </div>
    </div>
  );
};
