import React, { useState } from 'react'
import { Logo } from '../../defaultImages'
import Image from '../../components/ui/Image'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup';

const initialValues = {
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    password: '',
    confirmpassword: '',
    phonenumber: ''
}

const onSubmit = (values, onSubmitProps) => {
    onSubmitProps.setSubmitting(false)
    onSubmitProps.resetForm()
}

const validationSchema = Yup.object({
    firstname: Yup.string().required('Firstname is required'),
    lastname: Yup.string().required('Lastname is also required'),
    username: Yup.string().required('Username is required'),
    email: Yup.string().email('Invalid email format').required('Required'),
    password: Yup.string().required('Required'),
    confirmpassword: Yup.string().required('Confirm Password is required'),
})


const SignupFeatures = () => {

    const [state, setstate] = useState(true)
    const [showPass, setShowPass] = useState(false)
    const [showCnfmPass, setShowCnfmPass] = useState(false)
    const setBtn = () => {
        if (state === true) {
            setstate(false)
        }
        else if (state === false) {
            setstate(true)
        }
    }

    const showpwd = () => {
        if (showPass === false) {
            setShowPass(true)
        }
        else if (showPass === true) {
            setShowPass(false)
        }
    }

    const showcnfmpwd = () => {
        if (showCnfmPass === false) {
            setShowCnfmPass(true)
        }
        else if (showCnfmPass === true) {
            setShowCnfmPass(false)
        }
    }

    return (
        <div class="bg-[#121313] min-h-screen flex flex-col items-center justify-center">

            <div class="w-full md:w-[50%] 2xl:w-[30%] mx-auto z-10 p-4   pt-6">

                <div className='flex flex-col items-center justify-start'>
                    <Image src={Logo} className='h-10 md:h-14 p-2 filter brightness-0 invert' />
                    <h1 className='text-white text-xl md:text-3xl'>Let's get started.</h1>
                </div>


                <div className='mt-4 flex flex-col justify-start'>
                    <Formik initialValues={initialValues}
                        onSubmit={onSubmit}
                        validationSchema={validationSchema}
                        enableReinitialize
                    >
                        {formik => (
                            <Form>
                                <div className="form-control mt-4  flex flex-col justify-start text-white outline-none font-semibold">

                                    <label htmlFor="email" className=' text-xl'>What's your name?</label>

                                    <div className='flex gap-2 items-center'>

                                        <div className='flex flex-col gap-4 w-1/2 '>
                                            <Field type="name"
                                                id='firstname'
                                                name='firstname'
                                                className=' outline-none font-normal  text-lg mt-2 border-b border-gray-600'
                                                placeholder='First name'
                                            />
                                            <ErrorMessage name='firstname'>
                                                {
                                                    errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                                }
                                            </ErrorMessage>
                                        </div>

                                        <div className='flex flex-col gap-4 w-1/2  '>
                                            <Field type="name"
                                                id='lastname'
                                                name='lastname'
                                                className=' outline-none  font-normal text-lg mt-2 border-b border-gray-600'
                                                placeholder='Last name'
                                            />
                                            <ErrorMessage name='lastname'>
                                                {
                                                    errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                                }
                                            </ErrorMessage>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-control mt-6  flex flex-col justify-start text-white outline-none font-semibold">
                                    <label htmlFor="email" className=' text-xl'>What's your email?</label>
                                    <Field type="email"
                                        id='email'
                                        name='email'
                                        className=' outline-none font-normal  text-lg  border-b border-gray-600'
                                        placeholder='Email address'
                                    />
                                    <ErrorMessage name='email'>
                                        {
                                            errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                </div>

                                <div className="form-control mt-6  flex flex-col justify-start text-white outline-none font-semibold">
                                    <label htmlFor="username" className=' text-xl'>Create a username.</label>
                                    <Field type="name"
                                        id='username'
                                        name='username'
                                        className=' outline-none font-normal  text-lg  border-b border-gray-600'
                                        placeholder='Username'
                                    />
                                    <ErrorMessage name='username'>
                                        {
                                            errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                </div>

                                <div className="form-control mt-6  flex flex-col justify-start text-white outline-none font-semibold">
                                    <label htmlFor="password" className=' text-xl'>Create a password</label>
                                    <div className='flex w-full border-b border-gray-600 justify-between items-center'>
                                        <Field type={showPass ? "text" : "password"}
                                            id='password'
                                            name='password'
                                            className=' outline-none font-normal w-full text-lg'
                                            placeholder='Password'
                                        />
                                        {showPass ? <i onClick={showpwd} className="cursor-pointer text-gray-500 fa-solid fa-eye"></i> : <i onClick={showpwd} className="cursor-pointer fa-solid fa-eye-slash"></i>}
                                    </div>
                                    <ErrorMessage name='password'>
                                        {
                                            errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                    <div className='mt-4 flex w-full border-b border-gray-600 justify-between items-center'>
                                        <Field
                                            type={showCnfmPass ? "text" : "password"}
                                            id='confirmpassword'
                                            name='confirmpassword'
                                            className=' outline-none font-normal w-full text-lg'
                                            placeholder='Confirm Password'
                                        />
                                        {showCnfmPass ? <i onClick={showcnfmpwd} className="cursor-pointer text-gray-500 fa-solid fa-eye"></i> : <i onClick={showcnfmpwd} className="cursor-pointer fa-solid fa-eye-slash"></i>}
                                    </div>
                                    <ErrorMessage name='confirmpassword'>
                                        {
                                            errormsg => <div className='text-red-500 text-xs' >{errormsg}</div>
                                        }
                                    </ErrorMessage>
                                </div>

                                <div className='justify-items-end'>
                                    <p className='cursor-pointer text-blue-600 text-sm mt-6 font-semibold hover:text-blue-400'>Forgot password ?</p>
                                </div>

                                <div className='text-white p-4 text-sm'>
                                    <ul className='list-disc grid grid-cols-2 opacity-70'>
                                        <li>8+ characters</li>
                                        <li>1 uppercase letter</li>
                                        <li>1 speacial character</li>
                                        <li>1 number</li>
                                    </ul>
                                </div>

                                <div className="form-control mt-6  flex flex-col justify-start text-white outline-none font-semibold">
                                    <label htmlFor="number" className=' text-xl'>What's your phone number?</label>
                                    <Field type="text"
                                        id='phonenumber'
                                        name='phonenumber'
                                        className=' outline-none font-normal  text-lg  border-b border-gray-600'
                                    />
                                </div>

                                <div className='flex gap-1 mt-4 items-center'>
                                    <input type="checkbox" name="" id="" />
                                    <p className='text-gray-400 text-xs'>By submitting this form I agree to Carvonix's <b className='text-blue-600 text-xs font-normal'>Terms of Use</b> and <b className='text-blue-600 text-xs font-normal'>Privacy Policy</b> </p>
                                </div>

                                <div className='flex gap-1 mt-4 items-center'>
                                    <input type="checkbox" name="" id="" onClick={setBtn} />
                                    <p className='text-gray-400 flex gap-x-0.5  text-xs'>
                                        Yes, I want to receive recurring promotional automated SMS messages from Carvonix.</p>
                                </div>

                                <div className='flex flex-col justify-center'>
                                    <h1 className='mt-6 text-white opacity-75 text-sm text-center'>A verification code will be sent to your email.</h1>
                                    <button type='submit' disabled={!formik.isValid || formik.isSubmitting} className={state ? 'w-full text-center font-normal text-white bg-gray-500 mt-1  py-2 rounded-xl' : 'w-full text-center font-normal text-white bg-blue-500 mt-1  py-2 rounded-xl'}>Next </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>

            </div>

        </div>
    )
}

export default SignupFeatures
