import { CardPizza } from "./CardPizza";
import { CardProps } from "./CardPizza";

export const MenuSection = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pizza`, {
    cache : "no-store",
  });

  if(!res.ok) {
    throw new Error("Falha ao buscar pizzas");
  }

  const pizzas = await res.json();

  return (
    <section className="bg-text-light mx-5 flex flex-col items-center rounded-md py-10">
      <h2 className="text-secondary text-4xl lg:text-5xl text-center font-bold mb-3">
        Nosso Cardápio
      </h2>
      <p className="text-center px-4 pb-8 lg:text-xl text-gray-500">
        Pizzas artesanais feitas com ingredientes selecionados e muito amor
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {pizzas.map((pizza: CardProps) => (
          <CardPizza key={pizza.name} image={pizza.image} name={pizza.name} description={pizza.description} price={pizza.price}/>
        ))}
      </div>
    
    </section>
  );
};
