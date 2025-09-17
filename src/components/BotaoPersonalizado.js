import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function BotaoPersonalizado(){

    return(
        <TouchableOpacity style={styles.botao}>
            <Text style={{color:'#fff'}}>
                Botão personalizado
            </Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({

    botao:{
        backgroundColor:'#007bff',
        padding:10,
        borderRadius:5,
    }
})