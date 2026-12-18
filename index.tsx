import { Link } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";
export default function Accueil() {
return (
<View style={styles.page}>
<Text style={styles.titre}>Bienvenue sur CampusServices</Text>
<Text style={styles.texte}>Découvrez les services de la FSA.</Text>
<Link href="/services" asChild>
<Pressable style={styles.bouton}>
<Text style={styles.boutonTexte}>Voir les services</Text>
</Pressable>
</Link>
</View>
);
}
const styles = StyleSheet.create({
page: { flex: 1, padding: 24, justifyContent: "center", gap: 18 },
titre: { fontSize: 23, fontWeight: "bold", color: "#00235C" },
texte: { fontSize: 16, color: "#4C5360" },
bouton: { backgroundColor: "#003796", padding: 15, borderRadius: 12 },
boutonTexte: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});