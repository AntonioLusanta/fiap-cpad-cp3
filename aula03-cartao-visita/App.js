import { View, Text, Image, TouchableOpacity, StyleSheet, StatusBar, Linking } from 'react-native';

export default function App() {
  const usuario = {
    nome: 'Antonio Lucas Santana Tavares',
    curso: 'Ciência da Computação',
    ano: '2º Ano · 2026',
    frase: 'A verdadeira defesa requer pensar como um atacante.',
    avatar: require('./assets/foto-perfil.png'), 
    github: 'https://github.com/AntonioLusanta',
    linkedin: 'https://www.linkedin.com/in/antonio-lucas-santana/',
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Image source={usuario.avatar} style={styles.avatar} />

      <Text style={styles.nome}>{usuario.nome}</Text>
      <Text style={styles.curso}>{usuario.curso}</Text>
      <Text style={styles.ano}>{usuario.ano}</Text>

      <Text style={styles.frase}>"{usuario.frase}"</Text>

      <View style={styles.links}>
        <TouchableOpacity style={styles.link} onPress={() => Linking.openURL(usuario.github)}>
          <Text style={styles.linkTexto}>GitHub</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.link} onPress={() => Linking.openURL(usuario.linkedin)}>
          <Text style={styles.linkTexto}>LinkedIn</Text>
        </TouchableOpacity>
      </View>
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
    width: 140,
    height: 140,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: '#6A0DAD',
    marginBottom: 24,
  },
  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ff8906',
    marginBottom: 4,
  },
  curso: {
    fontSize: 15,
    color: '#a7a9be',
  },
  ano: {
    fontSize: 13,
    color: '#a7a9be',
    marginBottom: 20,
  },
  frase: {
    fontSize: 15,
    color: '#ff8906',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  links: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  link: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  linkTexto: {
    color: '#ff8906',
    fontWeight: 'bold',
  },
});
