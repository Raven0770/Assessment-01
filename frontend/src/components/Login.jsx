import React, { useState } from "react"
import '../global.css'

export default function Login( {setToken}) {

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    return (
        <div className="login-wrapper">
            <h1>Please Login</h1>
            <form>
                <label>
                    <p>Email</p>
                    <input type="email" onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label>
                    <p>Password</p>
                    <input type="password" onChange={(e) => setPassword(e.target.value)} />
                </label>
                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}