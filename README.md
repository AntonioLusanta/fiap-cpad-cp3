# fiap-cpad-cp3 — Antonio Lucas Santana Tavares

Portfólio prático da disciplina Cross-Platform Application Development. Reúne os exercícios desenvolvidos em aula ao longo do semestre.

---

## Informações do Aluno

- **Nome:** Antonio Lucas Santana Tavares
- **RM:** 565516    
- **Turma:** 2CCPO

---

## Índice de Exercícios

| Aula | Exercício | Pasta |
|------|-----------|-------|
| 03 | Cartão de Visita Digital | [aula03-cartao-visita](./aula03-cartao-visita/) |
| 04 | Contador de Hidratação | [aula04-contador-hidratacao](./aula04-contador-hidratacao/) |
| 05 | Meu Perfil (Expo Router) | [aula05-meu-perfil](./aula05-meu-perfil/) |
| 06 | MemoList Plus | [aula06-memolist](./aula06-memolist/) |
| 07 | Mini Loja | [aula07-mini-loja](./aula07-mini-loja/) |
| 09 | Cadastro Completo | [aula09-cadastro-completo](./aula09-cadastro-completo/) |

---

## Como Rodar Cada Projeto

```bash
git clone https://github.com/[seu-usuario]/fiap-cpad-cp3
cd fiap-cpad-cp3/[pasta-do-exercicio]
npm install
npx expo start
```

Depois é só escanear o QR Code com o Expo Go no celular, ou apertar `a` pro emulador Android.

---

## Aula 03 — Cartão de Visita Digital

App de apresentação pessoal com foto remota, nome, curso, frase pessoal e três botões de "link" visuais (GitHub, LinkedIn, Portfólio). Pratiquei os componentes core do React Native (`View`, `Text`, `Image`, `TouchableOpacity`) e estilização com `StyleSheet` em paleta escura customizada.

![Tela do app](./aula03-cartao-visita/screenshots/print.png)

---

## Aula 04 — Contador de Hidratação

App que registra os copos d'água do dia. Tem botão de adicionar copo, botão de resetar e uma mensagem de meta atingida quando passa de 8 copos. Pratiquei `useState` pra controlar o contador e `useEffect` pra disparar a mudança quando a meta é alcançada (incluindo troca de cor do fundo).

![Tela do app](./aula04-contador-hidratacao/screenshots/print.png)

---

## Aula 05 — Meu Perfil (Expo Router)

Mini-app com duas telas usando file-based routing do Expo Router. A Home tem nome, uma "foto" simulada com a inicial dentro de um círculo colorido, e um botão que navega pra tela de perfil. A tela Perfil mostra curso, turma e três tecnologias favoritas em cards lado a lado (Flexbox `row`), com um botão de Voltar.

![Tela do app](./aula05-meu-perfil/screenshots/print.png)

---

## Aula 06 — MemoList Plus

Evolução do MemoList da aula. Cada tarefa tem um `Switch` que marca como concluída e risca o texto. O estado de conclusão é persistido no `AsyncStorage`, então fechar e abrir o app mantém tudo. No topo aparece um contador de tarefas pendentes, e tem um botão "Limpar tudo" que zera a lista da tela e do storage.

![Tela do app](./aula06-memolist/screenshots/print.png)

---

## Aula 07 — Mini Loja

App de e-commerce simplificado com 8 produtos mockados, carrinho global via Context API e duas telas (Produtos e Carrinho) com navegação por estado. O contador de itens no carrinho atualiza em tempo real conforme o usuário adiciona, e a tela de carrinho mostra a soma total dos valores.

![Tela do app](./aula07-mini-loja/screenshots/print.png)

---

## Aula 09 — Cadastro Completo

Formulário de cadastro com máscaras de CPF e Telefone (sem biblioteca, só regex), navegação entre campos via `useRef`, seleção de perfil em chips, Switch de aceite de termos e validação completa com erros inline (borda vermelha e mensagem embaixo do campo). O botão de enviar tem estado de loading com opacidade reduzida e texto "Enviando..." durante o submit.

![Tela do app](./aula09-cadastro-completo/screenshots/print.png)

---

## Reflexão Final

A parte mais difícil pra mim foi a Aula 05 com Expo Router. Não foi o código em si, foi entender que o `App.js` da raiz precisava sumir e que o roteamento passa a ser pela pasta `app/`. Demorei pra ligar que o `package.json` precisa apontar `"main": "expo-router/entry"` pra coisa funcionar. Depois que entendi, ficou tranquilo.

O que mais consolidei foi a combinação de `useState` + `useEffect` + persistência. A Aula 06 (MemoList com AsyncStorage) foi a que mais pareceu um app real: você abre, fecha, abre de novo, e os dados estão lá. Isso muda totalmente a sensação do que você está construindo.

Pra projetos futuros, eu levaria a estrutura de pastas que apareceu na Aula 07 (`context/`, `data/`, `screens/`). Organizar o código por responsabilidade desde o começo facilita demais quando o app cresce.
