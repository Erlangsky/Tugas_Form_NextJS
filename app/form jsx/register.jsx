"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Nama wajib diisi!";
        if (!formData.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
            newErrors.email = "Email tidak valid!";
        if (formData.password.length < 6)
            newErrors.password = "Password minimal 6 karakter!";
        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = "Password tidak cocok!";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const foundErrors = validate();
        if (Object.keys(foundErrors).length > 0) {
            setErrors(foundErrors);
        } else {
            localStorage.setItem("userData", JSON.stringify(formData));
            router.push("/result");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
            >
                <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
                    🚀 Form Registrasi
                </h1>

                {["name", "email", "password", "confirmPassword"].map((field) => (
                    <div key={field} className="mb-4">
                        <label className="block text-gray-700 mb-2 capitalize">
                            {field === "confirmPassword" ? "Konfirmasi Password" : field}
                        </label>
                        <input
                            type={
                                field.includes("password")
                                    ? "password"
                                    : field === "email"
                                        ? "email"
                                        : "text"
                            }
                            value={formData[field]}
                            onChange={(e) =>
                                setFormData({ ...formData, [field]: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />
                        {errors[field] && (
                            <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
                        )}
                    </div>
                ))}

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition duration-200"
                >
                    Daftar
                </button>
            </form>
        </div>
    );
}
