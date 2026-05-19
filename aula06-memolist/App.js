import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Switch, StyleSheet, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'tarefas';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  useEffect(() => {
    carregarTarefas();
  }, []);

  const carregarTarefas = async () => {
    try {
      const dados = await AsyncStorage.getItem(STORAGE_KEY);
      if (dados) setTarefas(JSON.parse(dados));
    } catch (e) {
      console.error('Erro ao carregar:', e);
    }
  };

  const salvarTarefas = async (lista) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (e) {
      console.error('Erro ao salvar:', e);
    }
  };

  const adicionarTarefa = () => {
    if (!texto.trim()) return;
    const nova = { id: Date.now().toString(), texto: texto.trim(), concluida: false };
    const novaLista = [...tarefas, nova];
    setTarefas(novaLista);
    salvarTarefas(novaLista);
    setTexto('');
  };

  const alternarConcluida = (id) => {
    const novaLista = tarefas.map((t) =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    setTarefas(novaLista);
    salvarTarefas(novaLista);
  };

  const removerTarefa = (id) => {
    const novaLista = tarefas.filter((t) => t.id !== id);
    setTarefas(novaLista);
    salvarTarefas(novaLista);
  };

  const limparTudo = async () => {
    setTarefas([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const pendentes = tarefas.filter((t) => !t.concluida).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.titulo}>MemoList</Text>
      <Text style={styles.contador}>{pendentes} pendentes · {tarefas.length} total</Text>

      <View style={styles.formRow}>
        <TextInput
          style={styles.input}
          value={texto}
          onChangeText={setTexto}
          placeholder="Nova tarefa..."
          onSubmitEditing={adicionarTarefa}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.botaoAdd} onPress={adicionarTarefa}>
          <Text style={styles.botaoAddTexto}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.tarefa}>
            <Switch
              value={item.concluida}
              onValueChange={() => alternarConcluida(item.id)}
              trackColor={{ false: '#ffffff', true: '#10b981' }}
            />
            <Text style={[styles.tarefaTexto, item.concluida && styles.tarefaConcluida]}>
              {item.texto}
            </Text>
            <TouchableOpacity onPress={() => removerTarefa(item.id)}>
              <Text style={styles.remover}>×</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma tarefa por aqui ainda.</Text>
        }
      />

      {tarefas.length > 0 && (
        <TouchableOpacity style={styles.botaoLimpar} onPress={limparTudo}>
          <Text style={styles.botaoLimparTexto}>Limpar tudo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: '#0f0e17' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#ff8906' },
  contador: { fontSize: 14, color: '#6b7280', marginBottom: 16 },
  formRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#d1d5db',
  },
  botaoAdd: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 10,
  },
  botaoAddTexto: { color: '#ff8906', fontSize: 24, fontWeight: 'bold' },
  tarefa: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d1d5db',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    gap: 12,
  },
  tarefaTexto: { flex: 1, fontSize: 16, color: '#ff8906' },
  tarefaConcluida: { textDecorationLine: 'line-through', color: '#9ca3af' },
  remover: { fontSize: 22, color: '#ef4444', paddingHorizontal: 8 },
  vazio: { textAlign: 'center', color: '#9ca3af', marginTop: 40, fontSize: 15 },
  botaoLimpar: {
    marginTop: 12,
    padding: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  botaoLimparTexto: { color: '#ef4444', fontSize: 14, fontWeight: '600' },
});
