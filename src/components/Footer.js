import{Text, View, StyleSheet} from 'react-native'

export default function Footer(){

    return(
        <View style={styles.container}>
            <Text>© 2025 Meu App</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'grey',
        height:50,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,

    }
})