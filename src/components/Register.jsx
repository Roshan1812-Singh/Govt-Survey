import React, { useState } from 'react'
import logo1 from '../assets/logo1.png'
import logo2 from '../assets/logo2.png'
import loginlogo from '../assets/login.png'
import { useNavigate } from 'react-router-dom'
// import { api } from '../api'
import { Link } from 'react-router-dom'

export default function Register() {
    const [firstName, setFirstname] = useState('');
    const [lastName, setLastname] = useState('');
    const [email, setEmail] = useState('');
    const [country, setCountry] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setSuccess('')
        // try {
        //     await api.register({ name, email, password })
        //     setSuccess('Registered successfully. You can login now.')
        //     setTimeout(() => navigate('/login'), 1200)
        // } catch (err) {
        //     setError(err.message || 'Registration failed')
        // }
    }

    return (
        <div className='min-h-screen bg-white px-4 sticky'>
            {/* Header */}
            <div className="flex justify-between">
                <div className="mt-3 ml-3">
                    <img
                        src={logo1}
                        alt="Logo1"
                        style={{ width: "max(20vw, 12px)" }}
                    />
                </div>
                <div className="mt-2">
                    <p className='text-2xl font-semibold text-blue-500'>
                        <Link to={'/'} className='cursor-pointer no-underline'>An Online Mircodata <br />Library</Link>
                    </p>
                </div>
                <div className="mt-3 mr-3">
                    <img
                        src={logo2}
                        alt="Logo2"
                        style={{ width: "max(20vw, 12px)" }}
                    />
                </div>
            </div>
            <div className='flex justify-center w-full rounded-lg bg-blue-900 text-center color-white text-white text-xl font-semibold sticky'>

                <nav className='bg-transparent'>
                    <ul className='flex justify-center gap-3 items-center'>
                        <li className='bg-blue-900 p-2 text-white focus:outline-none hover:bg-gray-300 hover:text-black '>Home</li>
                        <li className='bg-blue-900 p-2 text-white focus:outline-none hover:bg-gray-300 hover:text-black '>Policies & Guidelines</li>
                        <li className='bg-blue-900 p-2 text-white focus:outline-none hover:bg-gray-300 hover:text-black '>Download Manual</li>
                        <li className='bg-blue-900 p-2 text-white focus:outline-none hover:bg-gray-300 hover:text-black '>Contact Us</li>
                        <li className='flex justify-center p-2 items-center gap-0.5'>
                            <img src={loginlogo} alt="" className='w-10 h-10 rounded-full' />
                            <select className='bg-blue-900 text-white focus:outline-none hover:bg-gray-300 hover:text-black '>
                                <option value="login">Login</option>
                            </select>
                        </li>
                    </ul>
                </nav>
            </div>

            <div className="mx-0 my-auto bg-white p-[18px] rounded-lg shadow-2xl">
                <form className='flex flex-col' onSubmit={handleSubmit}>
                    <h2 className='flex justify-start font-semibold text-lg'>User Registration</h2>
                    <div className='flex flex-col'>
                        <label className='mt-[10px] flex-col'>First Name</label>
                        <input
                            value={firstName}
                            onChange={(e) => setFirstname(e.target.value)}
                            required
                            className=' border border-solid border-[#ddd] rounded-md'
                        />
                        <label className='mt-[10px] flex-col'>Last Name</label>
                        
                        <input
                            value={lastName}
                            onChange={(e) => setLastname(e.target.value)}
                            required
                            className=' border border-solid border-[#ddd] rounded-md'
                        />

                    </div>
                    <label className='mt-[10px] flex-col'>Email</label>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className=' border border-solid border-[#ddd] rounded-md'
                    />

                    <label className='mt-[10px] flex-col'>Country</label>
                    <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                        className=' border border-solid border-[#ddd] rounded-md'
                    />


                    <label className='mt-[10px] flex-col'>Password</label>
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className=' border border-solid border-[#ddd] rounded-md'
                    />

                    <label className='mt-[10px] flex-col'>Confirm Password</label>
                    <input
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className=' border border-solid border-[#ddd] rounded-md'
                    />

                    {error && <div className="error">{error}</div>}
                    {success && <div className="success">{success}</div>}
                    <button
                        type="submit"
                        className='mt-4 p-2 bg-blue-600 text-white border-none rounded-md cursor-pointer hover:bg-blue-500'
                    >
                        Register
                    </button>
                </form>
            </div>

        </div>
    )
}

