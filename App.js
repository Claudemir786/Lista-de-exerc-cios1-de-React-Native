import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Saudacao from './src/components/Saudacao';
import MeuNome from './src/components/MeuNome';
import NovoComponente from './src/components/NovoComponent';
import BotaoPersonalizado from './src/components/BotaoPersonalizado';
import Header from './src/components/Header';
import CartaoDeVisita from './src/components/CartaoDeVisita';
import Caixa from './src/components/Caixa';
import { Multiplicar } from './src/components/Matematica';
import Produto from './src/components/Produto';
import Footer from './src/components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <Header/>{/*Exercicio 14*/ }
       <Saudacao/>{/*Exercicio 9*/ }
      <MeuNome nome='Claudemir' sobrenome='Junior' /> {/*Exercicio 10*/ }
      <NovoComponente/>{/*Exercicio 11*/}
      <View style={styles.ex12}>
          <Text style={{color:'#4682b4'}} >Olá mundo</Text>{/*exericio 12 e 16 com modificação*/}
      </View>      
     <BotaoPersonalizado/>{/*exercicio 13*/}
     <CartaoDeVisita/>{/*Exercicio 15*/}
     <Caixa cor='red'/>{/*Ecercicio 17 */}
    <Text>
      <Multiplicar a={5} b={5} />{/*Exercicio 18*/}
    </Text>
    <Produto produto='Camisa' preco='79,99' />{/*Exercicio 19*/}
    <Footer/>{/*Exercicio 20*/}



    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ex12:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#add8ed',

  }
});
