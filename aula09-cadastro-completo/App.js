import { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Switch,
  ScrollView, StyleSheet, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';

const formatarCPF = (v) =>
  v.replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})/, '$1-$2')
    .slice(0, 14);

const formatarTel = (v) =>
  v.replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})/, '$1-$2')
    .slice(0, 15);

const PERFIS = ['Estudante', 'Profissional', 'Freelancer'];

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [tel, setTel] = useState('');
  const [perfil, setPerfil] = useState('');
  const [termos, setTermos] = useState(false);
  const [erros, setErros] = useState({});
  const [carregando, setCarregando] = useState(false);

  const emailRef = useRef(null);
  const cpfRef = useRef(null);
  const telRef = useRef(null);

  const validar = () => {
    const e = {};
    if (!nome.trim()) e.nome = 'Nome obrigatório';
    if (!email.includes('@') || !email.includes('.')) e.email = 'E-mail inválido';
    if (cpf.length < 14) e.cpf = 'CPF incompleto';
    if (tel.length < 14) e.tel = 'Telefone incompleto';
    if (!perfil) e.perfil = 'Escolha um perfil';
    if (!termos) e.termos = 'Aceite os termos para continuar';
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    setCarregando(true);
    setTimeout(() => {
      setCarregando(false);
      Alert.alert('Cadastro realizado!', `Bem-vindo(a), ${nome}!`);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>Cadastro</Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            placeholder="Ex: Maria Silva"
            placeholderTextColor="#4b4b4b"
            value={nome}
            onChangeText={setNome}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current.focus()}
            style={[styles.input, erros.nome && styles.inputErro]}
          />
          {erros.nome ? <Text style={styles.erro}>{erros.nome}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            ref={emailRef}
            placeholder="maria@email.com"
            placeholderTextColor="#4b4b4b"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => cpfRef.current.focus()}
            style={[styles.input, erros.email && styles.inputErro]}
          />
          {erros.email ? <Text style={styles.erro}>{erros.email}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>CPF</Text>
          <TextInput
            ref={cpfRef}
            placeholder="000.000.000-00"
            placeholderTextColor="#4b4b4b"
            value={cpf}
            onChangeText={(v) => setCpf(formatarCPF(v))}
            keyboardType="numeric"
            maxLength={14}
            returnKeyType="next"
            onSubmitEditing={() => telRef.current.focus()}
            style={[styles.input, erros.cpf && styles.inputErro]}
          />
          {erros.cpf ? <Text style={styles.erro}>{erros.cpf}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput
            ref={telRef}
            placeholder="(11) 99999-9999"
            placeholderTextColor="#4b4b4b"
            value={tel}
            onChangeText={(v) => setTel(formatarTel(v))}
            keyboardType="phone-pad"
            maxLength={15}
            returnKeyType="done"
            style={[styles.input, erros.tel && styles.inputErro]}
          />
          {erros.tel ? <Text style={styles.erro}>{erros.tel}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Perfil</Text>
          <View style={styles.chips}>
            {PERFIS.map((op) => (
              <TouchableOpacity
                key={op}
                onPress={() => setPerfil(op)}
                style={[styles.chip, perfil === op && styles.chipAtivo]}
              >
                <Text style={{ color: perfil === op ? '#ff8906' : '#555', fontWeight: '600' }}>
                  {op}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {erros.perfil ? <Text style={styles.erro}>{erros.perfil}</Text> : null}
        </View>

        <View style={styles.termosRow}>
          <Switch
            value={termos}
            onValueChange={setTermos}
            trackColor={{ false: '#ccc', true: '#6c47ff' }}
          />
          <Text style={styles.termosText}>Aceito os termos de uso</Text>
        </View>
        {erros.termos ? <Text style={styles.erro}>{erros.termos}</Text> : null}

        <TouchableOpacity
          style={[styles.botao, carregando && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={carregando}
        >
          <Text style={styles.botaoTexto}>
            {carregando ? 'Enviando...' : 'Criar conta'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, paddingBottom: 60, backgroundColor: '#0f0e17' },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 24, color: '#ff8906' },
  campo: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#ff8906', marginBottom: 6 },
  input: {
    backgroundColor: '#131313',
    color: '#10b981',
    borderWidth: 1,
    borderColor: '#6A0DAD',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  inputErro: { borderColor: 'red' },
  erro: { color: 'red', fontSize: 12, marginTop: 4 },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#131313' },
  chipAtivo: { backgroundColor: '#6A0DAD'},
  termosRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  termosText: { fontSize: 15, color: '#ff8906' },
  botao: {
    backgroundColor: '#6A0DAD',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoTexto: { color: '#ff8906', fontSize: 18, fontWeight: 'bold' },
});
