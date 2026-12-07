import {Pressable, Text, StyleSheet, View} from 'react-native';

type CashOutProps = {
    onAccept: () => void;
}

export default function CashOut ({onAccept}: CashOutProps) {

    return (
        <Pressable 
            style={styles.container}
            onPress={onAccept}
        >
            <View style={styles.cashOutContainer}>
                <Text style={styles.text}>Cash Out</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        width: '100%',
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10,
        textAlign: 'center',
    },
    cashOutContainer: {
        height: 60,
        backgroundColor: '#7BCB8A',
        borderRadius:10,
        width:75,
        alignItems: 'center',
        justifyContent: 'center',
  },
});
