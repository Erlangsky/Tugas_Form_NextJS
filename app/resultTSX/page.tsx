"use client";
import { useSearchParams } from "next/navigation";
import { useState, ChangeEvent } from "react";

interface FormData {
    nama: string;
    email: string;
    password: string;
}

export default function ResultPageTSX() {
    const params = useSearchParams();
    const [formData, setFormData] = useState<FormData>({
        nama: params.get("nama") || "",
        email: params.get("email") || "",
        password: params.get("password") || "",
    });
    const [editing, setEditing] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-md w-96">
                {!editing ? (
                    <>
                        <h1 className="text-2xl font-bold text-center mb-6">Hasil Registrasi (TSX)</h1>
                        <p><b>Nama:</b> {formData.nama}</p>
                        <p><b>Email:</b> {formData.email}</p>
                        <button className="mt-4 bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600" onClick={() => setEditing(true)}>Edit Data</button>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-bold text-center mb-6">Edit Data (TSX)</h1>
                        <input name="nama" className="border p-2 rounded mb-2 w-full" value={formData.nama} onChange={handleChange} />
                        <input name="email" className="border p-2 rounded mb-2 w-full" value={formData.email} onChange={handleChange} />
                        <input name="password" type="password" className="border p-2 rounded mb-2 w-full" value={formData.password} onChange={handleChange} />
                        <button className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600" onClick={() => setEditing(false)}>Simpan Perubahan</button>
                    </>
                )}
            </div>
        </div>
    );
}
