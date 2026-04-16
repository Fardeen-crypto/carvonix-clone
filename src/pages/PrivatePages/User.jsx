import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const User = () => {
    const currentUser = useSelector((state) => state.auth.user);
    return (
        <div className="bg-[#18191a] min-h-screen flex items-center justify-center p-4">
            <div className="bg-[#121313] text-white p-10 rounded-xl shadow-2xl text-center max-w-md w-full transform hover:scale-105 transition duration-300">
                <h1 className="text-4xl font-extrabold mb-4">Welcome to Carvonix</h1>
                <p className="text-gray-400 text-lg font-normal">
                    You are logged in and viewing your personalized dashboard.
                </p>
                <Link to={`/profile/${currentUser._id}`}>
                    <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-lg">
                        View Profile
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default User;
