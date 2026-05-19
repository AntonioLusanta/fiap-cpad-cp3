import { createContext, useContext, useState } from 'react';

const CarrinhoContext = createContext();

export function CarrinhoProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  const adicionar = (produto) => {
    setCarrinho((prev) => [...prev, produto]);
  };

  const remover = (index) => {
    setCarrinho((prev) => prev.filter((_, i) => i !== index));
  };

  const limpar = () => setCarrinho([]);

  const total = carrinho.reduce((soma, p) => soma + p.preco, 0);

  return (
    <CarrinhoContext.Provider value={{ carrinho, adicionar, remover, limpar, total }}>
      {children}
    </CarrinhoContext.Provider>
  );
}

export const useCarrinho = () => useContext(CarrinhoContext);
