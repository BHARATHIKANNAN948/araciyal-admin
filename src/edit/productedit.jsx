import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { vendorCreate, vendorEditFunction } from '../../service/apiserver';
import { environment } from '../../environments/enviornments';
import { API_URL } from '../../service/api-endpoint';

function VendorForm() {
    const navigate = useNavigate();
    const { id } = useParams(); // This should capture the 'id' from the URL
    console.log(id, "id");

    const API_BASE_URL = environment.apiBaseUrl;

    const [vendorId, setVendorId] = useState('');
    const [shopName, setShopName] = useState('');
    const [shopOwner, setShopOwner] = useState('');
    const [contact, setContact] = useState('');
    const [shopType, setShopType] = useState('');
    const [userName, setUserName] = useState('');
    const [image, setImage] = useState(null);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [value, setValue] = useState('');


    //create
    const saveButton = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const responseData = await vendorCreate(
                shopName,
                shopOwner,
                contact,
                shopType,
                userName,
                password,
                confirmPassword,
                image
            );

            if (responseData.apiStatus?.code === "200") {
                toast.success(responseData.apiStatus.message);
                navigate("/vendorlist");
            } else {
                toast.error(responseData.apiStatus.message);
            }
        } catch (error) {
            // console.error('Error:', error);
            toast.error('An error occurred while creating the vendor.');
        } finally {
            setLoading(false);
        }
    };

    // update function
    const updateFunction = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const responseData = await vendorEditFunction(
                vendorId,
                shopName,
                shopOwner,
                contact,
                shopType,
                userName,
                image,
                password,
                confirmPassword,
                currentPassword,
            );

            if (responseData.apiStatus.code === '200') {
                toast.success(responseData.apiStatus.message);

                navigate('/vendorlist');
            } else {
                console.error('API response error:', responseData.apiStatus.message);
                toast.error(responseData.apiStatus.message);
            }
        } catch (error) {
            console.error('Error in updateFunction:', error);
            toast.error('An error occurred while updating the vendor.');
        } finally {
            setLoading(false);
        }
    };

     // image 
    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };


    useEffect(() => {
        const queryParams = window.location.pathname;
        const myArray = queryParams.split("/");
        setValue(myArray[2]);

        getMethod(myArray[3]);
        console.log(myArray[2], "s");





    }, []);
  

    // get api 

    const getMethod = async (vendorId) => {
        // let token = localStorage.getItem("token");

        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.vendorGet}${vendorId}`, {
                method: "GET",

            });


            const responceData = await response.json();
            const data = responceData.result.VendorData;


            console.log(data, "data");
            setVendorId(data.vendorId)

            setShopName(data.shop_name);

            setShopOwner(data.shop_owner);
            setContact(data.contact);
            setShopType(data.shop_type);
            setUserName(data.username);

            setImage(data.avatar);
            setVendorId(data.id);

        } catch (errors) {
            console.error("Error handled =", errors);
            toast.error("Failed to fetch vendor data");
        }
    };

   










    return (
        <div>
            <div className="card">
                <div className="card-body">
                    <form className="forms-sample">
                        <div className='row'>
                            {/* Form Fields */}
                            <div className='col-md-6'>
                                <div className="form-group">
                                    <label htmlFor="shopName">Shop Name</label>
                                    <input type="text" className="form-control" id="shopName"
                                        onChange={(e) => setShopName(e.target.value)}
                                        value={shopName}
                                        placeholder="Shop Name" />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputEmail1">Shopowner</label>
                                    <input type="email" class="form-control" id="exampleInputEmail1"
                                        onChange={(e) => setShopOwner(e.target.value)}
                                        value={shopOwner}
                                        placeholder="Shopowner" />
                                </div>
                            </div>

                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputUsername1">Contact</label>
                                    <input type="text" class="form-control" id="exampleInputUsername1"
                                        onChange={(e) => setContact(e.target.value)}
                                        value={contact}
                                        placeholder="contact" />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputUsername1">Shop Type</label>
                                    <input type="text" class="form-control" id="exampleInputUsername1"
                                        onChange={(e) => setShopType(e.target.value)}
                                        value={shopType}
                                        placeholder="Shop Type" />
                                </div>
                            </div>

                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputUsername1">UserName</label>
                                    <input type="text" class="form-control" id="exampleInputUsername1"
                                        onChange={(e) => setUserName(e.target.value)}
                                        value={userName}
                                        placeholder="username" />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className="form-group">
                                    <label htmlFor="exampleInputUsername1">Image</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        id="exampleInputUsername1"
                                        onChange={handleImageChange}

                                        placeholder="image"
                                    />
                                </div>
                            </div>

                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputUsername1">Password</label>
                                    <input type="password" class="form-control" id="exampleInputUsername1"
                                        onChange={(e) => setPassword(e.target.value)}

                                        placeholder="password" />


                                </div>

                            </div>

                            <div className='col-md-6'>
                                <div class="form-group">
                                    <label for="exampleInputUsername1">ConfirmPassword</label>
                                    <input type="password" class="form-control" id="exampleInputUsername1"
                                        onChange={(e) => setConfirmPassword(e.target.value)}

                                        placeholder="confirmPassword" />


                                </div>

                            </div>


                            {value === "Edit" && (
                                <div className='col-md-6'>
                                    <div className="form-group">
                                        <label htmlFor="exampleInputUsername1">Current Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="exampleInputUsername1"
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            value={currentPassword}
                                            placeholder="Current Password"
                                        />
                                    </div>
                                </div>
                            )}


                        </div>

                        {value === "Edit" ? <button onClick={updateFunction} className="btn btn-primary">update</button> : <button onClick={saveButton} className="btn btn-primary" >Create</button>}


                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

                        <button type="button" className="btn btn-danger" onClick={() => navigate("/vendorlist")}>
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default VendorForm;