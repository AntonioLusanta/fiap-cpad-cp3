import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useCarrinho } from '../context/CarrinhoContext';

export default function CarrinhoScreen({ onVoltar }) {
  const { carrinho, remover, limpar, total } = useCarrinho();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onVoltar} style={styles.voltar}>
        <Text style={styles.voltarTexto}>← Produtos</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Carrinho</Text>

      {carrinho.length === 0 ? (
        <Text style={styles.vazio}>Carrinho vazio</Text>
      ) : (
        <>
          <FlatList
            data={carrinho}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item, index }) => (
              <View style={styles.item}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.nome}>{item.nome}</Text>
                  <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
                </View>
                <TouchableOpacity onPress={() => remover(index)}>
                  <Text style={styles.remover}>×</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValor}>R$ {total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity style={styles.botaoLimpar} onPress={limpar}>
            <Text style={styles.botaoLimparTexto}>Esvaziar carrinho</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#0f0e17' },
  voltar: { marginBottom: 12 },
  voltarTexto: { color: '#ff8906', fontSize: 16, fontWeight: '600' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#ff8906', marginBottom: 20 },
  vazio: { color: '#9ca3af', fontSize: 16, textAlign: 'center', marginTop: 40 },
  item: {
    flexDirection: 'row',
    backgroundColor: '#131313',
    padding: 14,
    borderRadius: 10,
    marginVertical: 4,
    alignItems: 'center',
  },
  nome: { fontSize: 15, fontWeight: '600', color: '#ff8906' },
  preco: { fontSize: 13, color: '#10b981', marginTop: 2 },
  remover: { fontSize: 22, color: '#ef4444', paddingHorizontal: 12 },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
    backgroundColor: '#131313',
    borderRadius: 12,
    marginTop: 12,
  },
  totalLabel: { color: '#ff8906', fontSize: 16 },
  totalValor: { color: '#10b981', fontSize: 22, fontWeight: 'bold' },
  botaoLimpar: { padding: 14, alignItems: 'center', marginTop: 8 },
  botaoLimparTexto: { color: '#ef4444', fontSize: 14, fontWeight: '600' },
});
