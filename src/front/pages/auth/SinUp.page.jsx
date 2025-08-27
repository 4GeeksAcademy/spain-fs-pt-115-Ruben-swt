import React, { useState } from 'react';
import './sinUp.css';
import { createUser } from '../../services/servicesUser';
import { useNavigate } from 'react-router-dom';

export default function SinUpPage() {

    const [dataUser, setDataUser] = useState({});
    const [error, setError] = useState(null);
    const navigate = useNavigate()

    const handelOnchange = (e) => {
        const { name, value } = e.target
        const updatedData = { ...dataUser, [name]: value };
        setDataUser(updatedData);

        if (updatedData.password2 && updatedData.password !== updatedData.password2) {
            setError("La contraseña no coincide" );
            return 
        } else {
            setError(null);
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        

        const responseApi = await createUser({
            email: dataUser.email,
            username: dataUser.username,
            password: dataUser.password,

        }); 
        if (!responseApi.success){
           
            setError(responseApi.error)
            return 
        }
        navigate("/login")
        
    };
    
    



    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="text-center bg-light p-5 rounded shadow">
                <form className="form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Enter your username"
                        name="username"
                        onChange={e => handelOnchange(e)}
                        required
                    />
                    <input
                        type="email"
                        className="form-control mb-3"
                        placeholder="Enter your email"
                        name="email"
                        onChange={e => handelOnchange(e)}
                        required
                    />
                    <input
                        type="password"
                        className="form-control mb-4"
                        placeholder="Enter your password"
                        name="password"
                        onChange={e => handelOnchange(e)}
                        required
                    />
                    <input
                        type="password2"
                        className="form-control mb-4"
                        placeholder="Comfirm password"
                        name="password2"
                        onChange={e => handelOnchange(e)}
                        required
                    />
                    <div>
                        {error && (
                            <div className="text-danger mb-3">{error}</div>
                        )}
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                        OK
                    </button>
                </form>
            </div>
        </div>


    )
}


