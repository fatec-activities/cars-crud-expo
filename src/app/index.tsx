import { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";
import { router } from "expo-router";
import { Car } from "../models/Car";
import { getCars, deleteCar, definirCarroParaEditar } from "../services/carService"; // <--- Importamos a nova função
import { CarCard } from "../components/CarCard";

export default function Index() {
  const [cars, setCars] = useState<Car[]>([]);

  async function loadCars() {
    const data = await getCars();
    setCars(data);
  }

  useEffect(() => {
    loadCars();
  }, []);

  async function handleDelete(id: string) {
    await deleteCar(id);
    loadCars();
  }

  function handleEdit(car: Car) {
    definirCarroParaEditar(car);
    router.push("/manage");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Garagem Antiga</Text>

      <FlatList
        data={cars}
        keyExtractor={(item) => item.id!}
        renderItem={({ item }) => <CarCard car={item} onDelete={handleDelete} onEdit={handleEdit} />}
      />

      <Button
        title="Adicionar Carro"
        color="#C084FC"
        onPress={() => {
          definirCarroParaEditar(null);
          router.push("/manage");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#130F26", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#C084FC", marginBottom: 20 }
});