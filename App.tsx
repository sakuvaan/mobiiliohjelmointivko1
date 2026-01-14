import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [age, setAge] = useState<string>("");

  let lower = "0.00";
  let upper = "0.00";

  const ageNumber = Number(age);

  if (age !== "" && !isNaN(ageNumber)) {
    lower = ((220 - ageNumber) * 0.65).toFixed(2);
    upper = ((220 - ageNumber) * 0.85).toFixed(2);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>

      <Text style={styles.text}>Enter your age:</Text>

      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
      />

      <View style={styles.result}>
        <Text style={styles.text}>Lower limit: {lower} bpm</Text>
        <Text style={styles.text}>Upper limit: {upper} bpm</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 24,
    marginTop: 32,
    marginBottom: 16,
  },
  text: {
    marginVertical: 8,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    width: 120,
  },
  result: {
    marginTop: 16,
  },
});
