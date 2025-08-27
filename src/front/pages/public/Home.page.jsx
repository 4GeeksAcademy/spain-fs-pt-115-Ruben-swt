import React, { useEffect } from 'react';
import './public.css';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Card } from '../../components/Card';
import useGlobalReducer from '../../hooks/useGlobalReducer';
import { getFavorite } from '../../services/servicesUser';


export default function HomePage() {
    

    return (
        <div className="d-flex flex-column min-vh-100">

            <Card className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" />
            <Footer></Footer>
        </div>
    )
}

