import { Phone, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-text-light mt-8 py-10 px-4 lg:px-8">
      <div className="lg:flex lg:justify-between lg:items-center">
        {/* Logo + Descrição */}
        <div className="">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-12 h-12 bg-primary rounded-full pt-1.5 pl-1.5">
              <p className="text-2xl">🍕</p>
            </div>
            <h1 className="font-bold ml-4 text-lg text-secondary">
              Root Pizza
            </h1>
        
          </div>
              <p className="text-gray-500 mt-3 max-w-sm">Pizzas artesanais feitas com ingredientes frescos. 
                Tradição com sabores únicos e especiais.</p>
        </div>
        <div>
          <h2 className="text-text-dark text-lg font-bold mt-4">Contato</h2>
          <div className="mt-2 text-gray-500 space-y-2">
            <div className="flex items-center gap-2">
              <Phone size={20} />
              <p>(11) 99999-9999</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={20} />
              <p>contato@rootpizza.com</p>
            </div>
            <div className="flex items-center gap-2">
              <MapPin />
              <p>Rua das Pizzas, 123 - São Paulo</p>
            </div>
          </div>
        </div>
        <div>
          {/* Newsletter */}
          <h2 className="text-text-dark text-lg font-bold mt-6">Newsletter</h2>
          <p className="text-gray-500 mt-2">
            Receba ofertas especiais e novidades direto no seu email.
          </p>
          <div className="flex gap-2 mt-3 max-w-md">
            <input
              type="email"
              className="border w-full py-2 px-3 rounded-md outline-none"
              placeholder="Seu e-mail"
            />
            <button className="bg-secondary px-6 py-2 rounded-md text-bg-light font-bold">
              Assinar
            </button>
          </div>
        </div>
      </div>

      {/* Linha divisória */}
      <div className="h-px bg-gray-200 mt-10" />

      {/* Copyright */}
      <div className="text-center mt-4">
        <p className="text-sm text-gray-400">
          © 2025 RootPizza. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
