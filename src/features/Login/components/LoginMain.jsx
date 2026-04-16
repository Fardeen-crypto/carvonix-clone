import React, { useEffect, useState } from 'react'
import LoginFooter from './LoginFooter'
import { LoginPost, Logo } from '../../../defaultImages'
import Image from '../../../components/ui/Image'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom'
import Gif from '../../../assets/images/loading-gif.gif'
import { useDispatch, useSelector } from 'react-redux'
import { setCredentials } from '../../../Redux/Login/LoginSlice'
import { usePostLoginDataMutation } from '../../../Redux/Services/LoginPageApis'

const LoginMain = () => {
    const currentUser = useSelector((state) => state.auth.user);
    const currentToken = useSelector((state) => state.auth.token)
    const dispatch = useDispatch()

    const navigate = useNavigate()
    const [showPass, setShowPass] = useState(false)
    const [loading, setLoading] = useState(false)
    const [postLoginData] = usePostLoginDataMutation()
    const showpwd = () => {
        if (showPass === false) {
            setShowPass(true)
        }
        else if (showPass === true) {
            setShowPass(false)
        }
    }

    const initialValues = {
        email: '',
        password: ''
    }

    const onSubmit = async (values, onSubmitProps) => {
        try {
            setLoading(true)
            const response = await postLoginData(values);
            const token = response.data.data.tokens.access.token;
            const reftoken = response.data.data.tokens.refresh.token;
            const userTokens = {
                accessToken: token,
                refreshToken: reftoken
            };
            const userData = response?.data?.data?.user;
            dispatch(setCredentials({
                user: userData,
                token: userTokens
            }))
            onSubmitProps.resetForm();
            setLoading(false)
            navigate("/home");
        } catch (error) {
            toast.error("Incorrect Email/Password !!!");
        }
    };

    const validationSchema = Yup.object({
        email: Yup.string().email('Invalid email format').required('Required'),
        password: Yup.string().required('Required')
    })

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen">

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
                transition={Bounce}
            />

            <div className="absolute inset-0 bg-cover object-fill bg-center  " style={{ backgroundImage: `url(${LoginPost})` }}></div>
            <div className="relative  mx-auto z-10 p-4 md:w-[50%] lg:w-[35%] 2xl:w-[25%]">
                <div className='flex flex-col items-center justify-start'>
                    <h1 className='text-white font-semibold text-base'>Find your drive with </h1>
                    <Image src={Logo} className='h-10 lg:h-16 p-2 2xl:mt-2' />
                </div>

                <div>
                    <Formik initialValues={initialValues}
                        onSubmit={onSubmit}
                        validationSchema={validationSchema}
                        enableReinitialize
                    >
                        {formik => (
                            <Form>
                                <div className="form-control mt-4  flex flex-col justify-start text-white outline-none font-semibold">
                                    <label htmlFor="email" className=' font-semibold'>E-mail</label>
                                    <Field type="email"
                                        id='email'
                                        name='email'
                                        className=' outline-none font-light mt-2 '
                                        placeholder='Enter email'
                                    />
                                    <ErrorMessage name='email'>
                                        {
                                            errormsg => <div className='text-red-500 font-light ' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                </div>

                                <div className="form-control text-white outline-none flex flex-col font-semibold mt-4">
                                    <label htmlFor="password">Password</label>
                                    <div className='flex w-full  justify-between items-center'>
                                        <Field type={showPass ? "text" : "password"}
                                            id='password'
                                            name='password'
                                            className='mt-2 outline-0 font-light w-full'
                                            placeholder='Enter password'
                                        />
                                        {showPass ? <i onClick={showpwd} className="text-xs cursor-pointer text-gray-500 fa-solid fa-eye"></i> : <i onClick={showpwd} className="text-xs cursor-pointer fa-solid fa-eye-slash"></i>}
                                    </div>
                                    <ErrorMessage name='password'>
                                        {
                                            errormsg => <div className='text-red-500 font-light' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                </div>

                                <div className='justify-items-end'>
                                    <p className='cursor-pointer text-blue-600 text-sm mt-6 font-semibold hover:text-blue-400'>Forgot password ?</p>
                                </div>


                                <button
                                    type="submit"
                                    className="cursor-pointer w-full min-h-10 text-center font-normal text-white bg-blue-600 mt-6 py-2 rounded-xl flex items-center justify-center"
                                    disabled={!formik.isValid || formik.isSubmitting}
                                >
                                    {loading ? <img src={Gif} className="h-4 w-4" /> : "Log in"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>

                <LoginFooter />
            </div>
        </div>
    )
}

export default LoginMain
