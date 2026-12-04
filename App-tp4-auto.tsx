
import { useState, useRef } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Categorie = 'Cours' | 'Transport' | 'Vie';

type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

const depensesInitiales: Depense[] = [
  {
    id: 1,
    libelle: 'Cahier',
    montant: 35,
    categorie: 'Cours',
    validee: true,
  },
  {
    id: 2,
    libelle: 'Transport',
    montant: 20,
    categorie: 'Transport',
    validee: false,
  },
  {
    id: 3,
    libelle: 'Livre',
    montant: 120,
    categorie: 'Cours',
    validee: true,
  },
  {
    id: 4,
    libelle: 'Café',
    montant: 15,
    categorie: 'Vie',
    validee: false,
  },
];

function App() {
  const [depenses, setDepenses] = useState<Depense[]>(depensesInitiales);
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
  const [erreur, setErreur] = useState('');
  const [idModification, setIdModification] = useState<number | null>(null);
  const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');

  const nextId = useRef(5);

  const annulerModification = () => {
    setIdModification(null);
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setErreur('');
  };

  const ajouterDepense = () => {
    const nom = libelle.trim();
    const valeur = montant.trim().replace(',', '.');

    if (nom === '') {
      setErreur('Veuillez saisir un libellé.');
      return;
    }

    if (valeur === '') {
      setErreur('Veuillez saisir un montant.');
      return;
    }

    if (!/^\d+(\.\d{1,2})?$/.test(valeur)) {
      setErreur('Montant invalide : maximum deux décimales.');
      return;
    }

    const nombre = Number(valeur);

    if (!Number.isFinite(nombre) || nombre <= 0) {
      setErreur('Le montant doit être supérieur à zéro.');
      return;
    }

    if (idModification !== null) {
      setDepenses(prev =>
        prev.map(depense =>
          depense.id === idModification
            ? {
                ...depense,
                libelle: nom,
                montant: nombre,
                categorie: categorie,
              }
            : depense
        )
      );

      annulerModification();
      return;
    }

    const nouvelleDepense: Depense = {
      id: nextId.current++,
      libelle: nom,
      montant: nombre,
      categorie: categorie,
      validee: false,
    };

    setDepenses(prev => [...prev, nouvelleDepense]);

    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setErreur('');
  };

  const changerValidation = (id: number) => {
    setDepenses(prev =>
      prev.map(depense =>
        depense.id === id
          ? { ...depense, validee: !depense.validee }
          : depense
      )
    );
  };

  const supprimerDepense = (id: number) => {
    setDepenses(prev =>
      prev.filter(depense => depense.id !== id)
    );

    if (idModification === id) {
      annulerModification();
    }
  };

  const modifierDepense = (depense: Depense) => {
    setIdModification(depense.id);
    setLibelle(depense.libelle);
    setMontant(String(depense.montant));
    setCategorie(depense.categorie);
    setErreur('');
  };

  const nombreDepenses = depenses.length;

  const montantTotal = depenses.reduce(
    (total, depense) => total + depense.montant,
    0
  );

  const montantValide = depenses
    .filter(depense => depense.validee)
    .reduce((total, depense) => total + depense.montant, 0);

  const montantAttente = depenses
    .filter(depense => !depense.validee)
    .reduce((total, depense) => total + depense.montant, 0);

  const budget = 200;
  const budgetRestant = budget - montantTotal;

  const depensesFiltrees = depenses.filter(
    depense => filtre === 'Toutes' || !depense.validee
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusBudget</Text>
      <Text style={styles.subtitle}>Gérez vos dépenses facilement</Text>

      <View style={styles.summary}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Total</Text>
          <Text style={styles.statValue}>{montantTotal} MAD</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statLabel}>Budget restant</Text>
          <Text
            style={[
              styles.statValue,
              budgetRestant < 0 && styles.dangerText,
            ]}
          >
            {budgetRestant} MAD
          </Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statLabel}>Dépenses</Text>
          <Text style={styles.statValue}>{nombreDepenses}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.detailText}>
          Validé : {montantValide} MAD
        </Text>
        <Text style={styles.detailText}>
          En attente : {montantAttente} MAD
        </Text>
      </View>

      {budgetRestant < 0 && (
        <Text style={styles.dangerMessage}>
          Attention ! Dépassement de {Math.abs(budgetRestant)} MAD
        </Text>
      )}

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>
          {idModification !== null
            ? 'Modifier une dépense'
            : 'Ajouter une dépense'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Libellé"
          value={libelle}
          onChangeText={setLibelle}
        />

        <TextInput
          style={styles.input}
          placeholder="Montant (MAD)"
          value={montant}
          onChangeText={setMontant}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Catégorie :</Text>

        <View style={styles.categoryRow}>
          {(['Cours', 'Transport', 'Vie'] as Categorie[]).map(cat => (
            <Pressable
              key={cat}
              style={[
                styles.categoryButton,
                categorie === cat && styles.selectedButton,
              ]}
              onPress={() => setCategorie(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  categorie === cat && styles.selectedText,
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        {erreur !== '' && (
          <Text style={styles.error}>{erreur}</Text>
        )}

        <Pressable style={styles.addButton} onPress={ajouterDepense}>
          <Text style={styles.addButtonText}>
            {idModification !== null ? 'Enregistrer' : 'Ajouter'}
          </Text>
        </Pressable>

        {idModification !== null && (
          <Pressable
            style={styles.cancelButton}
            onPress={annulerModification}
          >
            <Text style={styles.cancelText}>Annuler</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.sectionTitle}>Liste des dépenses</Text>

      <View style={styles.filterRow}>
        <Pressable
          style={[
            styles.filterButton,
            filtre === 'Toutes' && styles.selectedButton,
          ]}
          onPress={() => setFiltre('Toutes')}
        >
          <Text
            style={[
              styles.categoryText,
              filtre === 'Toutes' && styles.selectedText,
            ]}
          >
            Toutes
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterButton,
            filtre === 'En attente' && styles.selectedButton,
          ]}
          onPress={() => setFiltre('En attente')}
        >
          <Text
            style={[
              styles.categoryText,
              filtre === 'En attente' && styles.selectedText,
            ]}
          >
            En attente
          </Text>
        </Pressable>
      </View>

      <FlatList
        style={styles.list}
        data={depensesFiltrees}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aucune dépense à afficher.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{item.libelle}</Text>
              <Text style={styles.cardAmount}>{item.montant} MAD</Text>
              <Text style={styles.cardCategory}>{item.categorie}</Text>
              <Text
                style={[
                  styles.status,
                  item.validee ? styles.validated : styles.pending,
                ]}
              >
                {item.validee ? 'Validée' : 'En attente'}
              </Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={styles.validateButton}
                onPress={() => changerValidation(item.id)}
              >
                <Text style={styles.actionText}>
                  {item.validee ? 'Annuler' : 'Valider'}
                </Text>
              </Pressable>

              <Pressable
                style={styles.editButton}
                onPress={() => modifierDepense(item)}
              >
                <Text style={styles.actionText}>Modifier</Text>
              </Pressable>

              <Pressable
                style={styles.deleteButton}
                onPress={() => supprimerDepense(item.id)}
              >
                <Text style={styles.actionText}>Supprimer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F2ED',
    padding: 18,
    paddingTop: 45,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#49372E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#88796F',
    textAlign: 'center',
    marginBottom: 20,
  },
  summary: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#88796F',
    textAlign: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#49372E',
    marginTop: 6,
  },
  dangerText: {
    color: '#C0392B',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  detailText: {
    color: '#65554B',
    fontSize: 12,
    fontWeight: '600',
  },
  dangerMessage: {
    color: '#C0392B',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#49372E',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#F7F5F2',
    borderWidth: 1,
    borderColor: '#E2DAD2',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 15,
  },
  label: {
    color: '#49372E',
    fontWeight: '600',
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  categoryButton: {
    flex: 1,
    padding: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#D8C9BB',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#49372E',
    borderColor: '#49372E',
  },
  categoryText: {
    color: '#49372E',
    fontWeight: '600',
    fontSize: 12,
  },
  selectedText: {
    color: '#FFFFFF',
  },
  error: {
    color: '#C0392B',
    marginBottom: 10,
    fontSize: 13,
  },
  addButton: {
    backgroundColor: '#49372E',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cancelButton: {
    padding: 10,
    alignItems: 'center',
  },
  cancelText: {
    color: '#49372E',
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8C9BB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 13,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EAE3DC',
  },
  cardInfo: {
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#49372E',
  },
  cardAmount: {
    fontSize: 16,
    color: '#8B674F',
    fontWeight: 'bold',
    marginTop: 4,
  },
  cardCategory: {
    color: '#88796F',
    marginTop: 4,
  },
  status: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: 'bold',
  },
  validated: {
    color: '#27845A',
  },
  pending: {
    color: '#C17B27',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  validateButton: {
    backgroundColor: '#27845A',
    padding: 9,
    borderRadius: 8,
  },
  editButton: {
    backgroundColor: '#8B674F',
    padding: 9,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: '#C0392B',
    padding: 9,
    borderRadius: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#88796F',
    padding: 25,
  },
});

export default App;
