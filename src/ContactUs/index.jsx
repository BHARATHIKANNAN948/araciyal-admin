import React, { useEffect, useState } from 'react';
import { Contact_Us, Contact_delete, productListss } from '../service/apiserver'; // Import deleteVendor
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { environment } from '../environment/environment';
import Navbar from '../navbar/navbar';
import Sidenav from '../navbar/sidenav';
import '../productlist/productlist.css';
import Pagination from 'react-bootstrap/Pagination';
import Swal from "sweetalert2";
import Footer from '../navbar/footer';

function ContactUs() {

    const API_BASE_URL = environment.apiBaseUrl;
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalRecords, setTotalRecords] = useState(0);
    const navigate = useNavigate();
    const recordsPerPage = 5;

    //list

    const fetchDataList = async (pageNumber) => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            const responseData = await Contact_Us(token, pageNumber - 1, recordsPerPage);

            if (responseData.apiStatus.code === "200") {
                setList(responseData.result.ContactUsData);
                const totalRecords = responseData.result.totalRecordCount;
                setTotalRecords(totalRecords);
                setTotalPages(Math.ceil(totalRecords / recordsPerPage));
                localStorage.setItem("ContactUsCount", totalRecords);

            } else {
                toast.error(responseData.apiStatus.message);
            }

        } catch (error) {
            console.error("Error handled:", error);
            toast.error("An error occurred while fetching the news list.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDataList(currentPage);
    }, [currentPage]);

    const handlePageChange = (pageNumber) => {
        if (pageNumber < 1 || pageNumber > totalPages) return;
        setCurrentPage(pageNumber);
    };

    // Pagination Method
    const renderPaginationItems = () => {
        let items = [];
        const maxPageNumbersToShow = 3;
        const halfRange = Math.floor(maxPageNumbersToShow / 2);

        let startPage, endPage;
        if (totalPages <= maxPageNumbersToShow) {
            startPage = 1;
            endPage = totalPages;
        } else if (currentPage <= halfRange) {
            startPage = 1;
            endPage = maxPageNumbersToShow;
        } else if (currentPage + halfRange >= totalPages) {
            startPage = totalPages - maxPageNumbersToShow + 1;
            endPage = totalPages;
        } else {
            startPage = currentPage - halfRange;
            endPage = currentPage + halfRange;
        }

        if (startPage > 1) {
            items.push(
                <Pagination.Item key="1" active={1 === currentPage} onClick={() => handlePageChange(1)}>
                    1
                </Pagination.Item>
            );
            if (startPage > 2) {
                items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
            }
        }

        for (let number = startPage; number <= endPage; number++) {
            items.push(
                <Pagination.Item key={number} active={number === currentPage} onClick={() => handlePageChange(number)}>
                    {number}
                </Pagination.Item>
            );
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
            }
            items.push(
                <Pagination.Item key={totalPages} active={totalPages === currentPage} onClick={() => handlePageChange(totalPages)}>
                    {totalPages}
                </Pagination.Item>
            );
        }

        return items;
    };
    //delete function

    // const handleDelete = async (id) => {
    //     if (window.confirm("Are you sure you want to delete this Contact?")) {
    //         setLoading(true);
    //         try {
    //             const result = await Contact_delete(id);
    //             if (result.success) {
    //                 toast.success("Contact deleted successfully!");
    //                 setList(list.filter(vendor => vendor.id !== id));
    //             } else {
    //                 toast.error(result.message);
    //             }
    //         } catch (error) {
    //             console.error("Error during Contact deletion:", error);
    //             toast.error("An error occurred while trying to delete the Contact.");
    //         } finally {
    //             setLoading(false);
    //         }
    //     }
    // };

     const handleDelete = async (id) => {
            Swal.fire({
              title: "Are you sure?",
              text: "You need to confirm by clicking 'I agree to delete the Contact'.",
              icon: "warning",
              showCancelButton: true,
              confirmButtonColor: "#d33",
              cancelButtonColor: "#3085d6",
              confirmButtonText: "I agree to delete the Contact",
              cancelButtonText: "Cancel"
            }).then(async (result) => {
              if (result.isConfirmed) {
                setLoading(true);
                try {
                  const response = await Contact_delete(id);
                  if (response.success) {
                    toast.success("Contact deleted successfully!");
                    setList(list.filter(vendor => vendor.id !== id));
                  } else {
                    toast.error(response.message);
                  }
                } catch (error) {
                  console.error("Error during Contact deletion:", error);
                  toast.error("An error occurred while trying to delete the Contact.");
                } finally {
                  setLoading(false);
                }
              }
            });
          };

    const [expandedItems, setExpandedItems] = useState({});
    const truncateText = (text, wordLimit, expandedLimit, id, key) => {
        if (!text) return "";
        const words = text.split(" ");

        if (words.length <= wordLimit || expandedItems[`${id}-${key}`]) {
            if (words.length > wordLimit && expandedItems[`${id}-${key}`]) {
                return (
                    <>
                        {words.slice(0, wordLimit).join(" ")}
                        <br />
                        {words.slice(wordLimit, expandedLimit).join(" ")}
                    </>
                );
            }
            return text;
        }

        return words.slice(0, wordLimit).join(" ") + "...";
    };

    const toggleExpand = (id, key) => {
        setExpandedItems((prev) => ({
            ...prev,
            [`${id}-${key}`]: !prev[`${id}-${key}`]
        }));
    };

    return (
        <div>
            <Navbar />
            <div className="container-fluid page-body-wrapper">
                <Sidenav />
                <div style={{ paddingTop: "80px" }} className="main-panel">
                    <div className="content-wrapper con-2">
                        <div className="page-header">
                            <h3 className="page-title">
                                <span className="page-title-icon bg-gradient-primary text-white me-2">
                                    <i className="mdi mdi-contacts menu-icon"></i>
                                </span> Contact Us
                            </h3>
                        </div>
                        <div className="card">
                            <div className="table-responsive">
                                <div className="card-body">
                                    {loading ? (
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                minHeight: "100vh",
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                width: "100%",
                                                backgroundColor: "rgba(255, 255, 255, 0.8)",
                                                zIndex: 9999
                                            }}
                                        >
                                            <div className="spinner">
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                        <div style={{ borderColor:"red",backgroundColor:"rgba(242, 113, 113, 0.8)" }}></div>
                      </div>
                                        </div>
                                    ) : (
                                        <>
                                            <table className="table table-hover tableHost text-center">
                                                <thead>
                                                    <tr>
                                                        <th>S.No</th>
                                                        <th>Date</th>
                                                        <th>Name</th>
                                                        <th>E-mail</th>
                                                        <th>Phone No</th>
                                                        <th>Message</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {list.map((value, ind) => (
                                                        <tr key={value.id}>
                                                            <th scope="row">{(currentPage - 1) * recordsPerPage + ind + 1}</th>
                                                            <td>{value.created_date}</td>
                                                            <td>{value.con_name}</td>
                                                            <td>{value.con_email}</td>
                                                            <td>{value.con_phone}</td>
                                                            <td>
                                                                {truncateText(value.con_message, 4, 20, value.id, "con_message")}{" "}
                                                                {value.con_message?.split(" ").length > 10 && (
                                                                    <button onClick={() => toggleExpand(value.id, "con_message")}>
                                                                        {expandedItems[`${value.id}-con_message`] ? "Show Less" : "Show More"}
                                                                    </button>
                                                                )}
                                                            </td>

                                                            <td className="clients">
                                                                <li>
                                                                    <Link className="eye" to={`/ContactUs/View/${value.id}`}>
                                                                        <i className="text-warning fa-solid fa-eye eye font-size-main"></i>
                                                                    </Link>
                                                                </li>
                                                                <li>
                                                                    <Link
                                                                        className="delete"
                                                                        onClick={() => handleDelete(value.id)}
                                                                    >
                                                                        <i className="fa-solid fa-trash delete-font font-size-main"></i>
                                                                    </Link>
                                                                </li>
                                                            </td>

                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                                                <Pagination>
                                                    <Pagination.Prev onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} />
                                                    {renderPaginationItems()}
                                                    <Pagination.Next onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} />
                                                </Pagination>
                                            </div>
                                        </>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>
                    <Footer/>
                </div>
            </div>
        </div>
    );
}

export default ContactUs;