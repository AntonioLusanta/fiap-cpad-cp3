import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Perfil() {
  const router = useRouter();
  const tecnologias = ['OSINT', 'Sock Puppet', 'Dark Web'];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>
      <Text style={styles.curso}>CC · 2º Ano · 2026</Text>

      <Text style={styles.subtitulo}>Tecnologias favoritas</Text>

      <View style={styles.cards}>
        {tecnologias.map((tech) => (
          <View key={tech} style={styles.card}>
            <Text style={styles.cardTexto}>{tech}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.botaoTexto}>← Voltar</Text>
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
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff8906',
    marginBottom: 4,
  },
  curso: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
  },
  subtitulo: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  cards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
  },
  cardTexto: {
    color: '#ff8906',
    fontWeight: '600',
    fontSize: 15,
  },
  botao: {
    paddingVertical: 12,
  },
  botaoTexto: {
    color: '#ff8906',
    fontSize: 16,
    fontWeight: '600',
  },
});
