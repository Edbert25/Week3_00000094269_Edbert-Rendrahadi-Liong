import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type CounterProps = {
  value: number;
  handleIncrement: () => void;
  handleDecrement: () => void;
  onPassValue: () => void;
};

const Counter: React.FC<CounterProps> = ({
  value,
  handleIncrement,
  handleDecrement,
  onPassValue,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.ageNumber}>{value}</Text>

      <TouchableOpacity style={styles.button} onPress={handleIncrement}>
        <Text style={styles.buttonText}>INCREMENT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleDecrement}>
        <Text style={styles.buttonText}>DECREMENT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={onPassValue}>
        <Text style={styles.buttonText}>PASS VALUE</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 10,
  },
  ageNumber: {
    fontSize: 24,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4DA3FF",
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginVertical: 5,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default Counter;
