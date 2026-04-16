import { Navigate, Outlet } from "react-router-dom";
import { GetUserData } from "../LocalStorage";
import { useSelector } from "react-redux";

const Protected = () => {
    const currentToken = useSelector((state) => state.auth.token)
    return currentToken?.accessToken
        ? <Outlet />
        : <Navigate to="/login" replace />;
};

export default Protected;
