import {useState} from 'react';
import { StyleSheet } from 'react-native';
//do use state so if clicked then even off or if pick a numebr than pick a number
import EvenOdd from '@/components/EvenOdd';
import PickNumber from '@/components/PickNumber';
import Switch from '@/components/Switch';
import Balance from '@/components/Balance';
import {View} from '@/components/Themed';

export default function TabTwoScreen() {
  const [isSwitch, setisSwitch] = useState(false);
  const [bet, setBet] = useState('100');
  const [balance, setBalance] = useState('1000');
  
  //if switch is true then pick number component will be displayed, otherwise even odd component is displayed
  return (
    <View style={styles.container}>
      <Balance 
        balance={balance}
        setBalance={setBalance}/>
      <Switch onSwitch={setisSwitch} isSwitch={isSwitch}/>
      
      {isSwitch ? (
        <PickNumber
          bet={bet}
          setBet={setBet}
          balance={balance}
          setBalance={setBalance}/>
      ): (
        <EvenOdd
          bet={bet}
          setBet={setBet}
          balance={balance}
          setBalance={setBalance}/>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
container: {
  flex: 1,
  alignItems: 'center',
  backgroundColor: '#153A14',
  padding: 20,
},
});

//used AI for help in error checking, useState, and design inspiration
