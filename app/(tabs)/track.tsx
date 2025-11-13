import { StyleSheet, Text, View } from "react-native";

export default function Track() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Track Your Progress</Text>
    </View>
  );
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
});
