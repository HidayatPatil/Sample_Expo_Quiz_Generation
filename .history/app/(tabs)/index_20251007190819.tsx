// import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Everything in the palm of your hand</Text>
      {/* <Link href={"/(tabs)/about"} style={styles.link_button}>
        Go to About Screen
      </Link> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
  },
  link_button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
});
