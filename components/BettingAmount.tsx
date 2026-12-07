import {TextInput, Text, View, StyleSheet} from 'react-native';
import { Felt } from '@/constants/BettingTheme';
import {Dispatch, SetStateAction} from 'react';

type BettingAmountProps = {
    error: string;
    money: number;
    bet: string;
    setBet: Dispatch<SetStateAction<string>>;
}

export default function BettingAmount ({error, money, bet, setBet}: BettingAmountProps) {

    return (
        <View style={styles.container}>
          <Text style={{color: "white", textAlign: "center", marginBottom:5}}>Enter Your Betting Amount</Text>

          <TextInput 
            value={bet}
            onChangeText={setBet}
            placeholder = "0"
            keyboardType="numeric"
            style={styles.input}
          />

        {/*if error is not empty and is true, then display error */}
        {error !== '' && (
            <Text style={styles.error}>
                {error}
            </Text>     
        )}            
    
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Felt.background,
        alignItems: 'center',
        width: '100%',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: "white",
        borderRadius: 5,
        padding:7,
        marginBottom: 20,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});
