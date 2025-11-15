import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConTactViews } from '../service/apiserver';
import { environment } from '../environment/environment';
import Navbar from '../navbar/navbar';
import Sidenav from '../navbar/sidenav';
import './index.css';

function ContactUs_View() {
    const Navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState();
    const [date, setDate] = useState('');
    const [phoneno, setPhone] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const queryParams = window.location.pathname;
        const myArray = queryParams.split("/");
        const vendorId = myArray[3];
        ContactUsViewMethod(vendorId);
    }, []);

    const ContactUsViewMethod = async (id) => {
        try {
            const response = await ConTactViews(id);

            if (!response || !response.result || !response.result.ContactUsData) {
                throw new Error("Invalid response data");
            }

            const data = response.result.ContactUsData;
            console.log(data, "data");
            setName(data.id);
            setName(data.con_name);
            setEmail(data.con_email);
            setDate(data.created_date);
            setPhone(data.con_phone);
            setMessage(data.con_message);

        } catch (error) {
            console.log("Error handled =", error);
        }
    };

    return (
        <div>
            <Navbar />

            <div className="container-fluid page-body-wrapper full-page-wrapper">
                <Sidenav />
                <div className="content-wrapper d-flex align-items-center auth">
                    <div className="main-panel">
                        <div className="content-wrapper">
                            <div className="page-header">
                                <h3 className="page-title">
                                    <span className="page-title-icon bg-gradient-primary text-white me-2">
                                        <i className="mdi mdi-contacts menu-icon"></i>
                                    </span>
                                    ContactUs View
                                </h3>
                            </div>

                            <div className="row">
                                <div className="col-md-12">
                                    <div style={{ padding: '50px' }} className="auth-form-light text-left ">
                                        <p className='ordername'>ContactUs View Details :</p>
                                        <div className='row'>
                                            <div className='col-md-6 '>
                                                <h4 className='order-list'>Name :</h4>
                                                <h6 className='order-value'>{name}</h6>
                                                <h4 className='order-list'>E-mail :</h4>
                                                <h6 className='order-value'>{email}</h6>
                                            </div>
                                            <div className='col-md-6'>
                                                <h4 className='order-list'>Phone No :</h4>
                                                <h6 className='order-value'>{phoneno}</h6>
                                                <h4 className='order-list'>Message :</h4>
                                                <h6 className='order-value'>{message}</h6>
                                            </div>
                                            <div className='col-md-6'>
                                                <h4 className='order-list'>Date :</h4>
                                                <h6 className='order-value'>{date}</h6>
                                            </div>
                                        </div>
                                        
                                        <div >
                                            <button style={{ marginTop: '10px' }} onClick={() => Navigate('/ContactUs')} className='btn view-close btn-gradient-primary me-2'>Close</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUs_View;
