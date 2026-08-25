import { View, Text, StyleSheet, Button } from "react-native";
import { Car } from "../models/Car";

type Props = {
    car: Car;
    onDelete: (id: string) => void;
    onEdit: (car: Car) => void; // <--- ADICIONADO
};

export function CarCard({ car, onDelete, onEdit }: Props) {
    return (
        <View style={styles.card}>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{car.name}</Text>
                <Text style={styles.details}>{car.brand} — {car.year}</Text>
            </View>

            <View style={styles.actions}>
                <Button title="Editar" color="#A78BFA" onPress={() => onEdit(car)} />
                <Button title="X" color="#EF4444" onPress={() => onDelete(car.id!)} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: "#251D4A", padding: 15, borderRadius: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
    name: { color: "#FFF", fontSize: 18, fontWeight: "bold" },
    details: { color: "#9CA3AF", fontSize: 14 },
    actions: { flexDirection: "row", gap: 10 } // <--- ADICIONADO
});