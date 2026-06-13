import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/MyRide-Logo.png'

import { CaptainDataContext } from '../context/CapatainContext';

const Captainlogin = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');


const { captain, setCaptain } =
    React.useContext(CaptainDataContext);

const navigate = useNavigate();

const submitHandler = async (e) => {
    e.preventDefault();

    try {
        setError('');

        const captain = {
            email,
            password
        };

        const response = await axios.post(
            `${import.meta.env.VITE_BASE_URL}/captains/login`,
            captain
        );

        if (response.status === 200) {
            const data = response.data;

            setCaptain(data.captain);
            localStorage.setItem('token', data.token);

            navigate('/captain-home');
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
                alt="Driver Logo"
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
                Join a fleet?{' '}
                <Link
                    to="/captain-signup"
                    className="text-blue-600"
                >
                    Register as a Captain
                </Link>
            </p>
        </div>

        <div>
            <Link
                to="/login"
                className="bg-[#d5622d] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg"
            >
                Sign in as User
            </Link>
        </div>
    </div>
);


};

export default Captainlogin;
