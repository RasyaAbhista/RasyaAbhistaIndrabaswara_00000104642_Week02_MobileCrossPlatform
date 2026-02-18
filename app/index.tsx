import { Text, View, Image, ScrollView } from "react-native";

export default function Index() {
  return (
    <ScrollView
      contentContainerStyle={{
        alignItems: "center",
        paddingVertical: 20, // biar ada jarak atas bawah
      }}
    >
      <Image
        source={require("../assets/images/Gambar1week01.png")}
        style={{ width: 150, height: 150, marginBottom: 20 }}
      />
      <Text>Rasya Abhista Indrabaswara</Text>
      <Text>00000104642</Text>

      <Image
        source={require("../assets/images/Gambar1week01.png")}
        style={{ width: 150, height: 150, marginBottom: 20 }}
      />
      <Text>Rasya Abhista Indrabaswara</Text>
      <Text>00000104642</Text>

      <Image
        source={require("../assets/images/Gambar1week01.png")}
        style={{ width: 150, height: 150, marginBottom: 20 }}
      />
      <Text>Rasya Abhista Indrabaswara</Text>
      <Text>00000104642</Text>

      <Image
        source={require("../assets/images/Gambar1week01.png")}
        style={{ width: 150, height: 150, marginBottom: 20 }}
      />
      <Text>Rasya Abhista Indrabaswara</Text>
      <Text>00000104642</Text>
    </ScrollView>
  );
}
