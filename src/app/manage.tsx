import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextInput, Button } from "react-native";
import { router } from "expo-router"; // <--- Removido useLocalSearchParams
import { addCar, updateCar, carroParaEditar } from "../services/carService"; // <--- Importamos a variável direta

export default function Manage() {
    const id = carroParaEditar?.id;

    const [name, setName] = useState("");
    const [brand, setBrand] = useState("");
    const [year, setYear] = useState("");

    useEffect(() => {
        if (carroParaEditar) {
            setName(carroParaEditar.name);
            setBrand(carroParaEditar.brand);
            setYear(carroParaEditar.year);
        }
    }, []);

    async function handleSave() {
        if (!name || !brand || !year) return;

        if (id) {
            await updateCar(id, { name, brand, year });
        } else {
            await addCar({ name, brand, year });
        }

        router.replace("/");
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{id ? "Editar Carro" : "Novo Carro"}</Text>

            <TextInput style={styles.input} placeholder="Nome" placeholderTextColor="#9CA3AF" value={name} onChangeText={setName} />
            <TextInput style={styles.input} placeholder="Marca" placeholderTextColor="#9CA3AF" value={brand} onChangeText={setBrand} />
            <TextInput style={styles.input} placeholder="Ano" placeholderTextColor="#9CA3AF" keyboardType="numeric" value={year} onChangeText={setYear} />

            <Button title={id ? "Salvar Alterações" : "Adicionar Carro"} color="#C084FC" onPress={handleSave} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#130F26", padding: 20, justifyContent: "center" },
    title: { fontSize: 24, fontWeight: "bold", color: "#C084FC", marginBottom: 20, textAlign: "center" },
    input: { backgroundColor: "#251D4A", color: "#FFF", padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 }
});