import { Text, View, StyleSheet, Button } from "react-native";

export default function CartaoDeVisita(){

    return(
        <View style={{borderBlockColor:1, borderColor:'#000', padding:15}}>
            <Text style={{fontSize:20, fontWeight:'bold'}}>João da Silva</Text>
            <Text style={{fontSize:16, color:'grey'}}>Desenvolvedor Reactive Native</Text>
            <Button title="Contato"/>
        </View>
    )
}