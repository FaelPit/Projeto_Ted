import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function QuestionScreen({ route, navigation }) {
  const { subject, topics } = route.params;

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{subject}</Text>
      </View>

      {/* QUESTÃO */}
      <View style={styles.card}>
        <Text style={styles.question}>
          Quanto é 2 + 2?
        </Text>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>A) 3</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>B) 4</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>C) 5</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Tópicos selecionados: {topics.join(", ")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  back: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  question: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  option: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },
  optionText: {
    fontSize: 16,
  },
  footer: {
    marginTop: 20,
    color: "#555",
  },
});
