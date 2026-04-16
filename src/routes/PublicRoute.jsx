import React from 'react'
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from 'react-redux';

const PublicRoute = () => {
    const currentToken = useSelector((state) => state.auth.token)
    return currentToken?.accessToken
        ? <Navigate to="/home" replace />
        : <Outlet />;
}

export default PublicRoute
