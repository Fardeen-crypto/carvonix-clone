import React from 'react'

const ErrorPage = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="text-center p-10 bg-white shadow-xl rounded-lg">
                <h1 className="text-9xl font-extrabold text-indigo-600 mb-4">
                    404
                </h1>
                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Page Not Found
                </h2>
                <p className="text-gray-600 mb-6">
                    Oops! The page you are looking for does not exist.
                </p>

            </div>
        </div>
    )
}

export default ErrorPage
