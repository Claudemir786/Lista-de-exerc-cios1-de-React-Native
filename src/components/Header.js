import { Text, View, StyleSheet } from "react-native";


export default function Header(){

    return(

        <View style={styles.container}>
            <Text>Meu App</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    container:{
        height:60,
        backgroundColor:'#6a1b9a',
        alignItems:'center',
        justifyContent:'center',
    }
})