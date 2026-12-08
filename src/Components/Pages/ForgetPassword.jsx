import React from 'react'
import { Link } from 'react-router-dom'

const ForgetPassword = () => {
    return (
        <div className="forget-page">
            <div className="forget-card">

                <div className="forget-icon">🔐</div>

                <h1>Forgot Password?</h1>
                <p>Enter your registered email address
                   to reset your password.</p>

                <form>
                    <label>Email Address</label>
                    <input type="email"
                        placeholder="Enter your email address"
                        required
                    />
                    <button>
                        Send Reset Link
                    </button>
                </form>

                <Link to="/" className="back-login">
                    ← Back to Login
                </Link>

            </div>
        </div>
    )
}

export default ForgetPassword
