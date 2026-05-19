import { useState } from 'react';
import { StatusBar } from 'react-native';
import { CarrinhoProvider } from './context/CarrinhoContext';
import ProdutosScreen from './screens/ProdutosScreen';
import CarrinhoScreen from './screens/CarrinhoScreen';

export default function App() {
  const [tela, setTela] = useState('produtos');

  return (
    <CarrinhoProvider>
      <StatusBar barStyle="dark-content" />
      {tela === 'produtos' ? (
        <ProdutosScreen onAbrirCarrinho={() => setTela('carrinho')} />
      ) : (
        <CarrinhoScreen onVoltar={() => setTela('produtos')} />
      )}
    </CarrinhoProvider>
  );
}
