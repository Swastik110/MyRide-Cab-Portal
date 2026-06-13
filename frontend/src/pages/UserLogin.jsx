import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/MyRide-Logo.png'

import { UserDataContext } from '../context/UserContext';

const UserLogin = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [userData, setUserData] = useState({});
const [error, setError] = useState('');


const { user, setUser } = useContext(UserDataContext);
const navigate = useNavigate();

const submitHandler = async (e) => {
    e.preventDefault();

    try {
        setError('');

        const userData = {
            email,
            password
        };

        const response = await axios.post(
            `${import.meta.env.VITE_BASE_URL}/users/login`,
            userData
        );

        if (response.status === 200) {
            const data = response.data;

            setUser(data.user);
            localStorage.setItem('token', data.token);

            navigate('/home');
        }

        setEmail('');
        setPassword('');

    } catch (err) {
        setError(
            err.response?.data?.message ||
            'Invalid email or password'
        );
    }
};

return (
    <div className="p-7 h-screen flex flex-col justify-between">
        <div>
            <img
                className="w-60 mb-1"
                src={logo}
                alt="MyRide-logo"
            />

            <form onSubmit={submitHandler}>
                <h3 className="text-lg font-medium mb-2">
                    What's your email
                </h3>

                <input
                    required
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base"
                />

                <h3 className="text-lg font-medium mb-2">
                    Enter Password
                </h3>

                <input
                    required
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base"
                />

                <button
                    className="bg-[#111] text-white font-semibold mb-3 rounded-lg px-4 py-2 w-full text-lg"
                >
                    Login
                </button>

                {error && (
                    <p className="text-red-500 text-center mb-3 font-medium">
                        {error}
                    </p>
                )}
            </form>

            <p className="text-center">
                New here?{' '}
                <Link
                    to="/signup"
                    className="text-blue-600"
                >
                    Create new Account
                </Link>
            </p>
        </div>

        <div>
            <Link
                to="/captain-login"
                className="bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg"
            >
                Sign in as Captain
            </Link>
        </div>
    </div>
);


};

export default UserLogin;
