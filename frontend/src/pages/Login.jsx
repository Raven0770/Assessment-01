import React, { useContext, useEffect, useState } from "react"
import '../global.css'
import { Link } from 'react-router-dom'
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";


const Login = () => {
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const { login, user } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        // console.log(formData.email, formData.password)
        try {
            login(formData.email, formData.password)
        }
        catch (error) {
            console.error(error)
        }
        finally {
            setSubmitting(false)
        }
    }

    if (user) {
        return <Navigate to="/dashboard" replace="true" />
    }


    return (
        // <div classNameName="login-wrapper">
        //     <h1>Please Login</h1>
        //     <form onSubmit={handleSubmit}>
        //         <input
        //             type="email"
        //             name="email"
        //             value={formData.email}
        //             onChange={handleChange}
        //             placeholder="Enter Email"
        //         />
        //         <input
        //             type="password"
        //             name="password"
        //             placeholder="Enter Password"
        //             value={formData.password}
        //             onChange={handleChange}
        //         />

        //         <button
        //             type="submit"
        //             disabled={submitting}
        //         >
        //             {submitting? "Logging...":"Login"}
        //         </button>
        //     </form>
        // </div>
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Sign In</h2>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            name="email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            name="password"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        {/* <label className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                            <span className="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>
                        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500">Forgot password?</a> */}
                    </div>

                    <button
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? "Logging..." : "Login"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?
                    {/* <a href="#" className="text-indigo-600 hover:text-indigo-500 font-medium">Sign up</a> */}
                    <Link to="/register" className="text-indigo-600 hover:text-indigo-500 font-medium">Register</Link>
                </div>
            </div>
        </div>
    )
}


export default Login;