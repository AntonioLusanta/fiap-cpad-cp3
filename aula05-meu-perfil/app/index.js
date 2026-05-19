import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  const nome = 'Antonio Lucas Santana Tavares';
  const inicial = nome.charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.inicial}>{inicial}</Text>
      </View>

      <Text style={styles.nome}>{nome}</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/perfil')}>
        <Text style={styles.botaoTexto}>Ver meu perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6A0DAD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  inicial: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ff8906',
  },
  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ff8906',
    marginBottom: 32,
  },
  botao: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 999,
  },
  botaoTexto: {
    color: '#ff8906',
    fontSize: 16,
    fontWeight: '600',
  },
});
