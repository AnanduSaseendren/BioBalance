import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const [serverError, setServerError] = useState("");

    // ✅ Validation schema updated with correct field names
    const validationSchema = Yup.object({
        firstName: Yup.string().required("First name is required"),
        lastName: Yup.string().required("Last name is required"),
        age: Yup.number().required("Age is required").positive().integer(),
        dateOfBirth: Yup.date().required("Date of Birth is required"),
        weight: Yup.number().required("Weight is required").positive(),
        height: Yup.number().required("Height is required").positive(),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
    });

    const formik = useFormik({
        initialValues: {
            firstName: "",
            lastName: "",
            age: "",
            dateOfBirth: "",
            weight: "",
            height: "",
            email: "",
            password: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                setServerError("");
                const res = await axios.post("http://localhost:5000/api/auth/register", values);

                if (res.status === 201) {
                    navigate("/login");
                }
            } catch (err) {
                if (err.response && err.response.status === 400) {
                    setServerError(err.response.data.message);
                } else {
                    setServerError("Something went wrong. Please try again.");
                }
            }
        },
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-gray-800 to-white">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-lg"
            >
                <h2 className="text-2xl font-bold text-center text-white mb-6">Create Account</h2>

                {serverError && <p className="text-red-500 text-center mb-4">{serverError}</p>}

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    {/* First + Last Name */}
                    <div className="flex space-x-4">
                        <div className="w-1/2">
                            <input
                                type="text"
                                name="firstName" // ✅ fixed
                                placeholder="First Name"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.firstName}
                                className="w-full px-4 py-2 rounded-lg border focus:outline-none"
                            />
                            {formik.touched.firstName && formik.errors.firstName && (
                                <p className="text-red-500 text-sm">{formik.errors.firstName}</p>
                            )}
                        </div>
                        <div className="w-1/2">
                            <input
                                type="text"
                                name="lastName" // ✅ fixed
                                placeholder="Last Name"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.lastName}
                                className="w-full px-4 py-2 rounded-lg border focus:outline-none"
                            />
                            {formik.touched.lastName && formik.errors.lastName && (
                                <p className="text-red-500 text-sm">{formik.errors.lastName}</p>
                            )}
                        </div>
                    </div>

                    {/* Other Fields */}
                    {["age", "dateOfBirth", "weight", "height", "email", "password"].map((field) => (
                        <div key={field}>
                            <input
                                type={
                                    field === "password"
                                        ? "password"
                                        : field === "dateOfBirth"
                                        ? "date"
                                        : "text"
                                }
                                name={field} // ✅ matches backend schema
                                placeholder={
                                    field === "dateOfBirth"
                                        ? "Date of Birth"
                                        : field.charAt(0).toUpperCase() + field.slice(1)
                                }
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values[field]}
                                className="w-full px-4 py-2 rounded-lg border focus:outline-none"
                            />
                            {formik.touched[field] && formik.errors[field] && (
                                <p className="text-red-500 text-sm">{formik.errors[field]}</p>
                            )}
                        </div>
                    ))}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
                    >
                        Register
                    </button>
                </form>

                {/* Link */}
                <p className="mt-4 text-center text-white">
                    Already have an account?{" "}
                    <Link to="/login" className="text-emerald-400 hover:underline">
                        Login
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}
