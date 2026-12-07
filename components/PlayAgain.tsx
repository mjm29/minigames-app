import {Pressable, StyleSheet, Text} from 'react-native';

type PlayAgainProps = {
    newGame: () => void;
}
export default function PlayAgain({newGame}: PlayAgainProps) {
    return (
        <Pressable onPress={newGame}>
            <Text style={styles.newGame}>Play Again?</Text>
        </Pressable>
    );
};
 
const styles = StyleSheet.create({
    newGame: {
        color: "white",
        padding: 10,
        backgroundColor: "#2ECC71",
        borderRadius: 10,
        marginTop: 10,
  },
})