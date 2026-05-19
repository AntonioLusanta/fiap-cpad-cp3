import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  const [copos, setCopos] = useState(0);
  const [metaAtingida, setMetaAtingida] = useState(false);

  useEffect(() => {
    if (copos >= 8) {
      setMetaAtingida(true);
    } else {
      setMetaAtingida(false);
    }
  }, [copos]);

  return (
    <View style={[styles.container, metaAtingida && styles.containerMeta]}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.titulo}>Hidratação</Text>

      <Text style={styles.contador}>{copos}</Text>
      <Text style={styles.subtitulo}>de 8 copos</Text>

      {metaAtingida && (
        <Text style={styles.meta}>🎉Boooa, atingiu a meta!🎉</Text>
      )}

      <TouchableOpacity style={styles.botaoAdd} onPress={() => setCopos(copos + 1)}>
        <Text style={styles.botaoAddTexto}>+ 1 copo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoReset} onPress={() => setCopos(0)}>
        <Text style={styles.botaoResetTexto}>Resetar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  containerMeta: {
    backgroundColor: '#064e3b',
  },
  titulo: {
    fontSize: 18,
    color: '#94a3b8',
    marginBottom: 8,
  },
  contador: {
    fontSize: 96,
    fontWeight: 'bold',
    color: '#ff8906',
  },
  subtitulo: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 32,
  },
  meta: {
    fontSize: 18,
    color: '#10b981',
    fontWeight: 'bold',
    marginBottom: 24,
  },
  botaoAdd: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 999,
    marginBottom: 12,
  },
  botaoAddTexto: {
    color: '#ff8906',
    fontSize: 20,
    fontWeight: 'bold',
  },
  botaoReset: {
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  botaoResetTexto: {
    color: '#94a3b8',
    fontSize: 14,
  },
});
