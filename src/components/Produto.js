import {Text, View, StyleSheet} from 'react-native'

export default function Produto({produto='default', preco='default'}){

    return(
        <View style={styles.container}>
            <Text style={{marginRight:8}}>{produto}</Text>
            <Text>{preco}$</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flexDirection:'row',        
    }
})