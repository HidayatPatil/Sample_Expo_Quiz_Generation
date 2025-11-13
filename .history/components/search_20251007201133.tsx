import React from "react";
import { StyleSheet, TextInput } from "react-native";

export default function Search() {
  const [text, onChangeText] = React.useState('');

  return (
    <>
      <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        value={text}
        placeholder="Type here"
      />
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    backgroundColor: 'white',
    width: "100%",
    height: 50,
    padding: 12,
    margin: 24,
  },
});
