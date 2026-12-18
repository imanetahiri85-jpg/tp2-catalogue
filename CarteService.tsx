import { Link } from 'expo-router';
import { Pressable, Text, StyleSheet } from 'react-native';
import type { Service } from '../data/services';
type Props = { service: Service };
export function CarteService({ service }: Props) {
return (
<Link href={{ pathname: '../services/[id]', params: { id: service.id } }} asChild>
<Pressable style={styles.carte}>
<Text style={styles.nom}>{service.nom}</Text>
<Text style={styles.texte}>{service.lieu}</Text>
<Text style={styles.action}>Consulter le détail</Text>
</Pressable>
</Link>
);
}
const styles = StyleSheet.create({
carte: { backgroundColor: '#F2F7FD', padding: 16,
marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#BED1EB' },
nom: { fontSize: 18, fontWeight: 'bold', color: '#00235C' },
texte: { fontSize: 15, color: '#4C5360', marginTop: 5 },
action: { fontSize: 14, color: '#003796', marginTop: 9, fontWeight: 'bold' },
});