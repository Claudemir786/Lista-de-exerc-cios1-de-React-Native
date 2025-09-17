#Lista de Exercícios

**Lista Número 01**- Intro ao JSX, Criando componentes (import e export Módulos do 
ECMAScript), Fragmentos (React.Fragment), Estilização (Stylesheet) - Alinhamentos, 
tamanhos, cores, botões. 
---
**Exercícios Teóricos** 
1. Pergunta: O que é JSX e qual a sua principal vantagem ao construir interfaces de usuário 
no React Native em comparação com a criação de elementos via JavaScript puro? 
2. Pergunta: Qual a diferença entre um export default e um export nomeado? Mostre 
um exemplo de como importar cada um deles em outro arquivo. 
3. Pergunta: Explique qual problema o React.Fragment (ou <>...</>) resolve ao 
renderizar múltiplos elementos em um componente. 
4. Pergunta: No StyleSheet do React Native, qual a diferença entre as propriedades 
justifyContent e alignItems? 
5. Pergunta: Por que é uma boa prática criar estilos usando StyleSheet.create({}) em 
vez de criar objetos de estilo inline diretamente no componente? 
6. Pergunta: Qual a diferença de comportamento entre um componente <Button> nativo e 
um <TouchableOpacity>? 
7. Pergunta: Como você pode definir uma largura para um componente que seja 80% da 
largura da tela do dispositivo? 
8. Pergunta: Para que serve a propriedade onPress de um componente de botão? Que tipo 
de valor ela espera (string, número, função, etc.)? 
---
**Exercícios Práticos** 
9. Crie um componente chamado Saudacao.js. Ele deve exibir a frase "Minha Primeira Aula 
de React Native!" dentro de um componente <Text>. Exporte-o como padrão e importe-o 
no seu App.js para ser renderizado. 
10. Crie um componente MeuNome.js que recebe duas props: nome e sobrenome. Ele deve 
exibir o nome completo em um único componente <Text>. 
11. Crie um componente que retorne um título (<Text>) e um subtítulo (<Text>) utilizando 
React.Fragment para que não seja necessário envolvê-los em uma <View>. 
12. No App.js, crie um layout com uma <View> que ocupe toda a tela. Dentro dela, centralize 
vertical e horizontalmente um texto "Olá, Mundo!". 
13. Crie um componente chamado BotaoPersonalizado. Ele deve ser um 
<TouchableOpacity> que contém um <Text>. O botão deve ter: 
• Cor de fundo: #007BFF 
• Texto na cor: #FFFFFF 
• padding de 10 
• Bordas arredondadas (borderRadius de 5) 
14. Crie um componente Header.js. Ele deve ter uma <View> com altura fixa de 60, cor de 
fundo #6A1B9A e deve alinhar um texto "Meu App" no centro. 
15. Desenvolva um componente CartaoDeVisita. Ele deve ter: 
• Uma <View> principal com uma borda preta de 1px e padding de 15. 
• Um <Text> para o nome (ex: "João da Silva") com fonte maior e em negrito. 
• Um <Text> para a profissão (ex: "Desenvolvedor React Native") com fonte menor e 
cor cinza. 
• Um <Button> com o título "Contato". 
16. Modifique o exercício 12 para que a cor de fundo da <View> seja #ADD8E6 (azul claro) e 
a cor do texto seja #4682B4 (azul aço). 
17. Crie um componente Caixa.js que recebe uma prop cor. O componente deve renderizar 
uma <View> quadrada (150x150) com a cor de fundo definida pela prop recebida. 
18. Crie um arquivo matematica.js e exporte duas funções nomeadas: somar(a, b) e 
multiplicar(a, b). Importe-as no App.js e exiba o resultado de multiplicar(5, 5) em um 
componente <Text>. 
19. Crie um componente Produto.js. Ele deve exibir o nome do produto e o preço. Estilize-o 
para que o nome fique à esquerda e o preço à direita, na mesma linha. 
20. Desenvolva um layout de rodapé (Footer). Ele deve ser uma <View> fixada na parte 
inferior da tela, com uma cor de fundo cinza e altura de 50. Dentro dele, adicione um 
texto de copyright "© 2025 Meu App" centralizado.