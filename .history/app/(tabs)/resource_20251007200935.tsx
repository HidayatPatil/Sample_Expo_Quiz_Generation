import Search from "@/components/search";
import { StyleSheet, Text, View } from "react-native";

export default function Resources(){
    return(
        <View style={styles.container}>
            <Search />
            <Text style={styles.text}>Find Your Resources</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "top",
    alignItems: "center",
    gap: 400,
  },
  text: {
    color: "#fff",
  },
});