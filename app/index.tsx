import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2c3e50",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#ecf0f1",
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  text: {
    fontSize: 20,
    color: "#ecf0f1",
    textAlign: "center",
    marginTop: 20,
    lineHeight: 30,
  },
  input: {
    width: "90%",
    borderColor: "#34495e",
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#34495e",
    color: "#ecf0f1",
    marginBottom: 15,
    fontSize: 18,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    color: "#ecf0f1",
    marginBottom: 5,
    alignSelf: "flex-start",
    marginLeft: "5%",
  },
  buttonContainer: {
    width: "90%",
    marginTop: 10,
  },
});

export default function Index() {
  const [investimentoinicial, setInvestimentoInicial] = useState("");
  const [taxajuros, setTaxaJuros] = useState("");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularJuros = () => {
    const C = parseFloat(investimentoinicial.replace(',', '.'));
    const i = parseFloat(taxajuros.replace(',', '.')) / 100;
    const t = parseInt(tempo);

    if (isNaN(C) || isNaN(i) || isNaN(t) || C <= 0 || t <= 0) {
      setResultado("Por favor, preencha todos os campos corretamente com valores válidos e maiores que zero.");
      return;
    }

    const jurosCompostos = C * Math.pow(1 + i, t);
    const jurosSimples = C * i * t;
    const montanteSimples = C + jurosSimples;

    setResultado(
      `Montante (Juros Compostos): R$ ${jurosCompostos.toFixed(2)}\n` +
      `Montante (Juros Simples): R$ ${montanteSimples.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de Juros</Text>

      <Text style={styles.label}>Investimento Inicial:</Text>
      <TextInput
        placeholder="R$"
        placeholderTextColor="#95a5a6"
        value={investimentoinicial}
        onChangeText={setInvestimentoInicial}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Taxa de Juros (%):</Text>
      <TextInput
        placeholder="Ex: 5.5 (para 5.5%)"
        placeholderTextColor="#95a5a6"
        value={taxajuros}
        onChangeText={setTaxaJuros}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Tempo (períodos):</Text>
      <TextInput
        placeholder="Ex: 12, 24, 36..."
        placeholderTextColor="#95a5a6"
        value={tempo}
        onChangeText={setTempo}
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Calcular Juros"
          onPress={calcularJuros}
          color="#3498db"
        />
      </View>

      {resultado ? (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.text}>{resultado}</Text>
        </View>
      ) : null}
    </View>
  );
}