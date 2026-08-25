import axios from "axios";
import { Car } from "../models/Car";

const API_URL = "http://localhost:3000/cars";

export let carroParaEditar: Car | null = null;

export function definirCarroParaEditar(car: Car | null) {
    carroParaEditar = car;
}

export async function getCars() {
    const res = await axios.get<Car[]>(API_URL);
    return res.data;
}

export async function addCar(car: Car) {
    const res = await axios.post<Car>(API_URL, car);
    return res.data;
}

export async function deleteCar(id: string) {
    await axios.delete(`${API_URL}/${id}`);
}

export async function updateCar(id: string, car: Car) {
    const res = await axios.put<Car>(`${API_URL}/${id}`, car);
    return res.data;
}