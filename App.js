import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Counter from "./components/Counter";
import Profile from "./components/Profile";

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);

  const [finalName, setFinalName] = useState("Anonymous");
  const [finalAge, setFinalAge] = useState(0);

  const increment = () => setAge(age + 1);
  const decrement = () => setAge(age - 1);

  const passValue = () => {
    setFinalName(name.trim() === "" ? "Anonymous" : name);
    setFinalAge(age);
  };

  return (
    <View style={styles.container}>
      <Profile name={finalName} age={finalAge} />

      <Counter
        value={age}
        handleIncrement={increment}
        handleDecrement={decrement}
        onPassValue={passValue}
      />

      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        value={name}
        onChangeText={setName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  input: {
    borderWidth: 1,
    width: "80%",
    padding: 10,
    marginTop: 15,
    backgroundColor: "white",
  },
});
