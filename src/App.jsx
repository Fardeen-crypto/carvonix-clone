import './App.css'
import Login from './pages/PublicPages/Login'
import Main from './pages/PublicPages/Main'
import SignUp from './pages/PublicPages/SignUp'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import User from './pages/PrivatePages/User'
import Protected from './routes/ProtectedRoute'
import PublicRoutes from './routes/PublicRoute'
import ErrorPage from './pages/ErrorPage/ErrorPage'
import Profile from './pages/PrivatePages/Profile'
import PublicGarage from './pages/PrivatePages/PublicGarage'
import Messenger from './pages/PrivatePages/Messenger'
import ChatPage from './pages/PrivatePages/ChatPage'
import Explore from './pages/PrivatePages/Explore'
import CrewPage from './pages/PrivatePages/CrewPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<ErrorPage />} />
        <Route element={<PublicRoutes />}>
          <Route path="/" element={<Main />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>

        <Route element={<Protected />}>
          <Route path="/home" element={<User />} />
          <Route path="/profile/:_id" element={<Profile />} />
          <Route path="/public-garage" element={<PublicGarage />} />
          <Route path="/messenger" element={<Messenger />} />
          <Route path="/user/garage/:year/:make/:model/:_id" element={<Explore />} />
          <Route path="/view-chat/:userId" element={<ChatPage />} />
          <Route path="/crews/all" element={<CrewPage />} />
        </Route>
      </Routes>
    </BrowserRouter>

  )
}
