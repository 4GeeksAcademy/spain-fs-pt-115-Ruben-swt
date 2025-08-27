import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { ProfileUser } from '../../components/ProfileUser';

export default function PerfilPage() {

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar></Navbar>
            <ProfileUser/>
            
            <Footer></Footer>
        </div>
    )
}