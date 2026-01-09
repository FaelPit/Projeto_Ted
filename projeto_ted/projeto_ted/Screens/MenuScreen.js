import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function MenuScreen({ navigation, route }) {
  const nome = route?.params?.nome || "Aluno";

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QuestENEM</Text>
        <Text style={styles.settings}>⚙️</Text>
      </View>

      {/* Conteúdo */}
      <View style={styles.content}>
        <Text style={styles.greeting}>Olá, {nome}! 👋</Text>
        <Text style={styles.subtitle}>O que você quer fazer hoje?</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("SelectSubject")}
        >
          <Text style={styles.primaryText}>📚 Responder Questões</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => alert("Ver Desempenho")}
        >
          <Text style={styles.secondaryText}>📊 Ver Desempenho</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => alert("Sobre o App")}
        >
          <Text style={styles.secondaryText}>ℹ️ Sobre o App</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => alert("Trocar Usuário")}>
          <Text style={styles.logout}>Sair / Trocar Usuário</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  settings: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: "#13a4ec",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  primaryText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  secondaryButton: {
    backgroundColor: "#e6f4fb",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  secondaryText: {
    color: "#13a4ec",
    fontSize: 16,
    fontWeight: "bold",
  },
  logout: {
    marginTop: 24,
    textAlign: "center",
    color: "#777",
    fontSize: 14,
  },
});
