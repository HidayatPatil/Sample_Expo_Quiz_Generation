import Search from "@/components/search";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Resources(){
    return(
        <View style={styles.container}>
            <Search />
            <TextInput />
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
});