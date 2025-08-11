import { ShoppingCart } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-text-light w-full h-30 flex items-center justify-between">
      <div className="flex items-center">
        <div className="w-16 h-16 bg-primary rounded-full pt-3 pl-2 ml-4">
          <p className="text-3xl">🍕</p>
        </div>
        <h1 className="font-bold ml-4 text-xl text-secondary">Root Pizza</h1>
      </div>

      <nav className="hidden md:block">
        <ul className="flex gap-12 text-lg">
          <li>Home</li>
          <li>Cardápio</li>
          <li>Sobre</li>
          <li>Contato</li>
        </ul>
      </nav>
      <div className="mr-6 relative border border-secondary rounded-md p-3 cursor-pointer">
        <ShoppingCart />
        <div className="">
          <p className="absolute -top-3 -right-2 bg-secondary w-6 h-6 rounded-full">
            <span className="relative left-2 text-bg-light">3</span>
          </p>
        </div>
      </div>
    </header>
  );
};
