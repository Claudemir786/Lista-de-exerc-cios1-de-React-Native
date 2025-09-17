import{View, StyleSheet, Text} from 'react-native'


export default function Caixa({cor='#fff'}){

    return(
        <View style={[{backgroundColor:cor},styles.container]}>
            <Text>View quadrada</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        width:150,
        height:150,
    }
})