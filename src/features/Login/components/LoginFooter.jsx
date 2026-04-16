import React from 'react'
import { Link } from 'react-router-dom'

const LoginFooter = () => {
    return (
        <div>
            <div className='mt-4 flex items-center justify-center gap-1.5'>
                <div className='bg-white w-1/2 h-0.5 opacity-75'></div>
                <h1 className='text-white  font-semibold opacity-75'>OR</h1>
                <div className='bg-white w-1/2  h-0.5 opacity-75'></div>
            </div>

            <div className='flex items-center justify-center mt-4 gap-4'>
                <button className='transition duration-300 ease-in-out hover:-translate-y-1 cursor-pointer p-2 opacity-85 hover:opacity-100 hover:bg-blue-600 bg-gray-500 rounded-full'>  <i className="text-white text-lg  fa-brands fa-google"></i></button>
                <button className='transition duration-300 ease-in-out hover:-translate-y-1 cursor-pointer p-2 opacity-85 hover:opacity-100 hover:bg-blue-600 bg-gray-500 rounded-full'> <i className="text-white text-xl  fa-brands fa-apple"></i></button>
            </div>

            <div className='flex items-center justify-center mt-4'>
                <h1 className='text-white opacity-80'>Dont have an account?</h1>
                <Link to='/SignUp'>
                    <h1 className='font-semibold text-blue-600 cursor-pointer hover:text-blue-400'>Sign Up</h1>
                </Link>
            </div>


            <div className='flex gap-1 mt-4 items-center justify-center text-center'>
                <p className='text-gray-400 text-xs'>By signing up you agree to our <b className='text-blue-600 text-xs font-normal'> Terms</b>, and <b className='text-blue-600 text-xs font-normal'> Privacy Policy</b> </p>

            </div>
        </div >
    )
}

export default LoginFooter
