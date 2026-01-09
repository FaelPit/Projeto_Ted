import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function SelectTopicScreen({ navigation, route }) {
  const { subject } = route.params;

  // 🔥 TÓPICOS POR MATÉRIA
  const topicsBySubject = {
    Matemática: [
      "Álgebra",
      "Geometria",
      "Funções",
      "Estatística",
      "Probabilidade",
    ],
    Português: [
      "Interpretação de Texto",
      "Gramática",
      "Literatura",
    ],
    Física: [
      "Cinemática",
      "Dinâmica",
      "Leis de Newton",
    ],
    Química: [
      "Estequiometria",
      "Química Orgânica",
      "Reações Químicas",
    ],
    Biologia: [
      "Ecologia",
      "Genética",
      "Citologia",
    ],
    História: [
      "Brasil Colônia",
      "Brasil República",
      "História Geral",
    ],
    Geografia: [
      "Geopolítica",
      "Climatologia",
      "Cartografia",
    ],
    Redação: [
      "Competências do ENEM",
      "Temas Atuais",
    ],
  };

  const topics = topicsBySubject[subject] || [];

  const [selected, setSelected] = useState([]);

  function toggleTopic(topic) {
    if (selected.includes(topic)) {
      setSelected(selected.filter(item => item !== topic));
    } else {
      setSelected([...selected, topic]);
    }
  }

  function handleStart() {
    if (selected.length === 0) {
      alert("Selecione pelo menos um tópico");
      return;
    }

    navigation.navigate("Question", {
      subject,
      topics: selected,
    });
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{subject}</Text>
        <Text style={styles.subtitle}>
          Selecione os tópicos que você deseja praticar
        </Text>
      </View>

      {/* LISTA DE TÓPICOS */}
      <View style={styles.list}>
        {topics.map(topic => (
          <TouchableOpacity
            key={topic}
            style={[
              styles.item,
              selected.includes(topic) && styles.itemSelected,
            ]}
            onPress={() => toggleTopic(topic)}
          >
            <Text
              style={[
                styles.itemText,
                selected.includes(topic) && styles.itemTextSelected,
              ]}
            >
              {topic}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BOTÃO */}
      <TouchableOpacity style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Começar Estudo</Text>
      </TouchableOpacity>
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
    alignItems: "center",
    marginBottom: 24,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 0,
    top: 0,
    padding: 10,
  },
  backText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
    textAlign: "center",
  },
  list: {
    flex: 1,
  },
  item: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },
  itemSelected: {
    backgroundColor: "#e6f4fb",
    borderColor: "#13a4ec",
  },
  itemText: {
    fontSize: 16,
    fontWeight: "500",
  },
  itemTextSelected: {
    color: "#13a4ec",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#13a4ec",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
