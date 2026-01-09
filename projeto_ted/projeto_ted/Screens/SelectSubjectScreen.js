import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function SelectSubjectScreen({ navigation }) {
  const subjects = [
    "Matemática",
    "Português",
    "Química",
    "Física",
    "Biologia",
  ];

  const [selected, setSelected] = useState(null);

  function handleSelect(subject) {
    setSelected(subject);
  }

  function handleConfirm() {
    if (!selected) {
      alert("Selecione uma matéria");
      return;
    }

    navigation.navigate("SelectTopic", {
      subject: selected,
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Selecione a matéria</Text>
      </View>

      <View style={styles.list}>
        {subjects.map(subject => (
          <TouchableOpacity
            key={subject}
            style={[
              styles.item,
              selected === subject && styles.itemSelected,
            ]}
            onPress={() => handleSelect(subject)}
          >
            <Text
              style={[
                styles.itemText,
                selected === subject && styles.itemTextSelected,
              ]}
            >
              {subject}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirmar</Text>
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
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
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
