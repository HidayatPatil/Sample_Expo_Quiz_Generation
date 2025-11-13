import Search from "@/components/search";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Resources(){
    // const [text, onChangeText] = React.useState('');

    return(
        <View style={styles.container}>
            <Search />
            {/* <TextInput style={styles.input} value={text} /> */}
            <Text style={styles.text}>Find Your Resources</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
  },
//   input: {
//     height: 40,
//     margin: 12,
//     borderWidth: 1,
//     padding: 10,
//   },
});