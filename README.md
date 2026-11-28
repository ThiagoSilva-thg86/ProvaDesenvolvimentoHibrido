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
| | | | |
