import React, { useEffect, useState } from "react";
import { VideoList, VideoDelete, toggleNewsStatus1 } from "../service/apiserver";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { environment } from "../environment/environment";
import Navbar from "../navbar/navbar";
import Sidenav from "../navbar/sidenav";
import "../productlist/productlist.css";
import Pagination from "react-bootstrap/Pagination";
import Swal from "sweetalert2";
import Embed from "react-embed";
import Footer from "../navbar/footer";

function Video_news() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const navigate = useNavigate();
  const recordsPerPage = 10;

  //News list

  const fetchData = async (pageNumber) => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const responseData = await VideoList(
        token,
        pageNumber - 1,
        recordsPerPage
      );
      if (responseData.apiStatus.code === "200") {
        setList(responseData.result.VideoGalleryData);
        const totalRecords = responseData.result.totalRecordCount;
        setTotalRecords(totalRecords);
        setTotalPages(Math.ceil(totalRecords / recordsPerPage));
        localStorage.setItem("VideoCount", totalRecords);
      } else {
        toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error handled:", error);
      toast.error("An error occurred while fetching the News list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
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
        <Pagination.Item
          key="1"
          active={1 === currentPage}
          onClick={() => handlePageChange(1)}
        >
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
      }
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      items.push(
        <Pagination.Item
          key={totalPages}
          active={totalPages === currentPage}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return items;
  };


  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You need to confirm by clicking 'I agree to delete the news'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "I agree to delete the news",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        try {
          const response = await VideoDelete(id);
          if (response.success) {
            toast.success("News deleted successfully!");
            setList(list.filter((vendor) => vendor.id !== id));
          } else {
            toast.error(response.message);
          }
        } catch (error) {
          console.error("Error during News deletion:", error);
          toast.error("An error occurred while trying to delete the News.");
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
      [`${id}-${key}`]: !prev[`${id}-${key}`],
    }));
  };

function getEmbedLink(url) {
  try {
    const urlObj = new URL(url);
    let videoId = urlObj.searchParams.get("v");

    if (!videoId) {
      const pathname = urlObj.pathname;
      const shortsMatch = pathname.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
      const embedMatch = pathname.match(/\/embed\/([a-zA-Z0-9_-]+)/);

      if (shortsMatch) {
        videoId = shortsMatch[1];
      } else if (embedMatch) {
        videoId = embedMatch[1];
      }
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  } catch {
    return url;
  }
}


const handleToggleStatus = async (id) => {
          setLoading(true);
          try {
            const response = await toggleNewsStatus1(id);
            if (response.apiStatus.code === "200") {
              toast.success(response.apiStatus.message);
      
              setList((prevList) =>
                prevList.map((item) =>
                  item.id === id
                    ? {
                        ...item,
                        publish_status: item.publish_status === "1" ? "0" : "1",
                      }
                    : item
                )
              );
            } else {
              toast.error(response.apiStatus.message || "Failed to update status");
            }
          } catch (error) {
            console.error("Toggle status failed:", error);
            toast.error("An error occurred while updating status.");
          } finally {
            setLoading(false);
          }
        };

  return (
    <div>
      <Navbar />
      <div className="container-fluid page-body-wrapper">
        <Sidenav />
        <div style={{ paddingTop: "80px" }} className="main-panel">
          <div className="content-wrapper">
            <div className="page-header">
              <h3 className="page-title">
                <span className="page-title-icon bg-gradient-primary text-white me-2">
                  <i className="fa-regular fa-circle-play menu-icon"></i>
                </span>{" "}
                Video Gallery
              </h3>
              <nav aria-label="breadcrumb">
                <ul className="breadcrumb">
                  <button
                    onClick={() => navigate("/VideoList/create")}
                    className="btn btn-primary"
                  >
                    Add
                  </button>
                </ul>
              </nav>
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
                        zIndex: 9999,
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
                            {/* <th>Thumbnail_Image</th> */}
                            <th>Video</th>
                            <th>Title</th>
                            <th>Publish Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {list.map((value, ind) => (
                            <tr key={value.id}>
                              <th scope="row">
                                {(currentPage - 1) * recordsPerPage + ind + 1}
                              </th>
                              <td>
                                {/* <video width={'250px'} height={'150px'} controls>
                                                                    <source src={API_BASE_URL + value.video_link} type="video/mp4" />
                                                                    Your browser does not support the video tag.
                                                                </video> */}
                                {/* <embed type="video/webm" src="movie.mp4" width="200" height="100" /> */}
                                {/* <Embed url='https://soundcloud.com/s1sh1/kravts-glupyy-molodoy-na-meli' /> */}
                                <iframe
                                  width="auto"
                                  height="100"
                                  src={getEmbedLink(value.video_link)}
                                  title="YouTube video player"
                                  frameBorder="0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  referrerPolicy="strict-origin-when-cross-origin"
                                  allowFullScreen
                                ></iframe>
                              </td>
                              <td className="text-start">
                                {truncateText(
                                  value.title,
                                  4,
                                  9,
                                  value.id,
                                  "title"
                                )}
                                {value.title.split(" ").length > 5 && (
                                  <span
                                    className="text-primary"
                                    style={{
                                      cursor: "pointer",
                                      display: "block",
                                    }}
                                    onClick={() =>
                                      toggleExpand(value.id, "title")
                                    }
                                  >
                                    {expandedItems[`${value.id}-title`]
                                      ? "Show less"
                                      : "Show more"}
                                  </span>
                                )}
                              </td>

                              {/* <td>
                                <div
                                  className="badge"
                                  style={{ cursor: "pointer" }}
                                  onClick={() =>
                                    toggleStatus(value.id, value.publish_status)
                                  }
                                >
                                  {value.publish_status === "1" ? (
                                    <i className="fa-solid fa-toggle-on toggle-red"></i>
                                  ) : (
                                    <i className="fa-solid fa-toggle-off toggle-green"></i>
                                  )}
                                </div>
                              </td> */}

                              <td>
                                <label className="toggle-container">
                                  <input
                                    type="checkbox"
                                    className="toggle-input"
                                     checked={value.publish_status === "1"}
                                    onChange={() =>
                                      handleToggleStatus(value.id)
                                    }
                                  />
                                  <span className="toggle-slider"></span>
                                </label>
                              </td>

                              <td className="clients">
                                <li>
                                  <Link
                                    to={`/VideoList/Edit/${value.id}`}
                                    className="edit"
                                  >
                                    <i className="fa-regular fa-pen-to-square edit-font font-size-main"></i>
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
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          marginTop: "20px",
                        }}
                      >
                        <Pagination>
                          <Pagination.Prev
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                          />
                          {renderPaginationItems()}
                          <Pagination.Next
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                          />
                        </Pagination>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Video_news;
