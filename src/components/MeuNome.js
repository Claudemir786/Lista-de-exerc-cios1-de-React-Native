import { Text, View, StyleSheet } from "react-native";


//exercicio 10
export default function MeuNome({nome='default', sobrenome='default'}){

    return(
        <Text>meu nome é {nome} {sobrenome}</Text>
    )

}