import React from "react";
import { View, Text, StyleSheet } from "react-native";

type ProfileProps = {
  name: string;
  age: number;
};

const Profile: React.FC<ProfileProps> = ({ name, age }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Halo nama ku, {name}!</Text>
      <Text style={styles.text}>Umur ku, {age} tahun</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
  },
});

export default Profile;
