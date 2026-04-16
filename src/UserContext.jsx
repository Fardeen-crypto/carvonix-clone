import React from 'react'
import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [vehicles, setVehicles] = useState([]);
    const [crew, setCrew] = useState([])
    const [posts, setPosts] = useState([])

    return (
        <UserContext.Provider value={{ user, setUser, vehicles, setVehicles, crew, setCrew, posts, setPosts }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
