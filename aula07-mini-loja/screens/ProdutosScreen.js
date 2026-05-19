import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { produtos } from '../data/produtos';
import { useCarrinho } from '../context/CarrinhoContext';

export default function ProdutosScreen({ onAbrirCarrinho }) {
  const { adicionar, carrinho } = useCarrinho();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Produtos</Text>
        <TouchableOpacity style={styles.carrinhoBotao} onPress={onAbrirCarrinho}>
          <Text style={styles.carrinhoBotaoTexto}>Carrinho ({carrinho.length})</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.categoria}>{item.categoria}</Text>
              <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.botao} onPress={() => adicionar(item)}>
              <Text style={styles.botaoTexto}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#0f0e17' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#ff8906' },
  carrinhoBotao: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  carrinhoBotaoTexto: { color: '#ff8906', fontWeight: '600' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#131313',
    padding: 16,
    marginVertical: 6,
    borderRadius: 24,
    alignItems: 'center',
  },
  nome: { fontSize: 16, fontWeight: '600', color: '#ff8906' },
  categoria: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  preco: { fontSize: 14, color: '#10b981', marginTop: 4, fontWeight: '600' },
  botao: {
    backgroundColor: '#6A0DAD',
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoTexto: { color: '#ff8906', fontSize: 24, fontWeight: 'bold' },
});
