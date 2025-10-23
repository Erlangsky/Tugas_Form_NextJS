"use client";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
    nama: string;
    email: string;
    password: string;
}

export default function HomePageTSX() {
    const router = useRouter();
    const [formData, setFormData] = useState<FormData>({
        nama: "",
        email: "",
        password: "",
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!formData.nama || !formData.email || !formData.password) {
            alert("Semua field wajib diisi!");
            return;
        }
        const query = new URLSearchParams(formData as any).toString();
        router.push(`/resultTSX?${query}`);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-md w-96">
                <h1 className="text-2xl font-bold text-center mb-6">Form Registrasi (TSX)</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input name="nama" placeholder="Nama" className="border p-2 rounded" onChange={handleChange} />
                    <input name="email" placeholder="Email" className="border p-2 rounded" onChange={handleChange} />
                    <input name="password" type="password" placeholder="Password" className="border p-2 rounded" onChange={handleChange} />
                    <button type="submit" className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Kirim</button>
                </form>
            </div>
        </div>
    );
}
