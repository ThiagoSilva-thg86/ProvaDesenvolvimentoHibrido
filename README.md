# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Thiago Soares da Silva
- Matricula: 1250120061

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `App.js` | Importava `./src/screens/ProdutoScreen`, arquivo inexistente (o arquivo real é `DetalheScreen.js`), impedindo o app de compilar/abrir. | Corrigi o import e o componente da rota `Detalhe` para `DetalheScreen` de `./src/screens/DetalheScreen`. |
| `App.js` | A aplicação não estava envolvida por `<FavoritosProvider>`, fazendo `useFavoritos()` retornar `null` e quebrando a `ListaScreen` e os favoritos. | Importei `FavoritosProvider` de `./src/context/FavoritosContext` e envolvi `<NavigationContainer>` com ele. |
| `src/screens/ListaScreen.js` | Navegava para `Detalhe` passando `{ id: item.id }`, mas `DetalheScreen` lia `{ produtoId }` de `route.params` (ficando `undefined`). Além disso, clicar em "Favoritar" podia propagar o clique para o card. | Alterei o parâmetro da navegação para `{ produtoId: item.id }` e adicionei `e?.stopPropagation?.()` no botão de favoritar. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: prova-hibrido-thiagosilva

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` | O token de sessão era salvo em texto plano no `AsyncStorage` (que no navegador grava no `localStorage`, visível no DevTools). | Exposição de credenciais/token de sessão em texto plano: qualquer script malicioso (XSS), extensão do navegador ou acesso ao dispositivo pode ler o token e sequestrar a sessão do usuário. | Removi o uso de `AsyncStorage` e passei a usar `expo-secure-store` (armazenamento criptografado em Android/iOS) com fallback apenas em memória na web, impedindo que o token seja gravado no `localStorage`. |
| `src/screens/DetalheScreen.js` | O `useEffect` iniciava um `setInterval` a cada abertura da tela sem chamar `clearInterval` na limpeza, acumulando múltiplos intervalos ativos em paralelo mesmo após sair da tela. | Vazamento de memória (memory leak), consumo excessivo de bateria/CPU/rede, atualização de estado em componente desmontado e multiplicação de requisições à API (podendo gerar lentidão ou bloqueio por rate limit). | Guardei o ID retornado por `setInterval`, adicionei controle `ativo` para evitar `setState` após desmontar e retornei uma função de cleanup no `useEffect` executando `clearInterval(intervalo)`. |
