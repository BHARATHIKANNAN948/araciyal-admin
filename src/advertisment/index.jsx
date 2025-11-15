import React, { useEffect, useRef, useState } from "react";
import Navbar from "../navbar/navbar";
import Sidenav from "../navbar/sidenav";
import Footer from "../navbar/footer";
import "./index.css";
import { toast } from "react-toastify";
import {
  AdvertimentList,
  AdvertismentDelete,
  Advertismentcreate,
} from "../service/apiserver";
import { environment } from "../environment/environment";
import Swal from "sweetalert2";
import AdvertismentNews from "./news";
import DetailsAdvertisment from "./detail";

function Advertisment() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setImageList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [topImage, setTopImage] = useState(null);
  const [middleImage, setMiddleImage] = useState(null);
  const [bottomImage, setBottomImage] = useState(null);

  const [topPreview, setTopPreview] = useState(null);
  const [middlePreview, setMiddlePreview] = useState(null);
  const [bottomPreview, setBottomPreview] = useState(null);

  const topRef = useRef(null);
  const middleRef = useRef(null);
  const bottomRef = useRef(null);

  // list,
  const fetchDataList = async (pageNumber) => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const responseData = await AdvertimentList(token);

      if (responseData.apiStatus.code === "200") {
        setImageList(responseData.AdvertisementView[0]);
      } else {
        toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error handled:", error);
      // toast.error("An error occurred while fetching the Advertisment list.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDataList();
  }, []);

  // delete,

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You need to confirm by clicking 'I agree to delete the Advertisment'.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "I agree to delete the Advertisment",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        try {
          const response = await AdvertismentDelete(id);
          if (response.success) {
            toast.success("Advertisment deleted successfully!");
            setImageList((prev) => ({
              ...prev,
              homeScreenTop:
                prev.homeScreenTop?.id === id ? null : prev.homeScreenTop,
              homeScreenMiddle:
                prev.homeScreenMiddle?.id === id ? null : prev.homeScreenMiddle,
              homeScreenBottom:
                prev.homeScreenBottom?.id === id ? null : prev.homeScreenBottom,
            }));
          } else {
            toast.error(response.message);
          }
        } catch (error) {
          // toast.error(
          //   "An error occurred while trying to delete the Advertisment."
          // );
        } finally {
          setLoading(false);
        }
      }
    });
  };

  // Upload file
  const handleUploadClick = async (image, position) => {
    if (!image) {
      toast.warning("Please select an image first.");
      return;
    }

    setLoading(true);
    try {
      const responseData = await Advertismentcreate(image, position);
      if (responseData.apiStatus?.code === "200") {
        toast.success(
          responseData.apiStatus.message || "Uploaded successfully!"
        );
        setTopImage(null);
        setTopPreview(null);
        setMiddleImage(null);
        setMiddlePreview(null);
        setBottomImage(null);
        setBottomPreview(null);
        fetchDataList();
      } else {
        toast.error(responseData.apiStatus.message || "Upload failed.");
      }
    } catch (error) {
      toast.error("Upload failed.");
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
                  <i className="nav-icon mdi mdi-bullhorn menu-icon"></i>
                </span>{" "}
                Advertisment
              </h3>
              {/* <nav aria-label="breadcrumb">
                <ul className="breadcrumb">
                  <button
                    className="btn btn-primary"
                  >
                    Add
                  </button>
                </ul>
              </nav> */}
            </div>
            <div className="card">
              <div className="table-responsive">
                <div className="card-body">
                  <h4>Home :</h4>
                  <div className="trending-news-header-underline"></div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="border p-4">
                        <h4>Home Top banner : (Image size: 1294 x 120)</h4>
                        <div className="advertisment-img-show-place">
                          {list?.homeScreenTop && (
                            <div className="card">
                              <button className="advertisment-close-btn">
                                <i
                                  className="mdi mdi-close"
                                  onClick={() =>
                                    handleDelete(list.homeScreenTop.id)
                                  }
                                ></i>
                              </button>
                              <img
                                src={`${API_BASE_URL}/${list.homeScreenTop.path}${list.homeScreenTop.altered_file_name}`}
                                alt="Top Advertisement"
                              />
                            </div>
                          )}
                        </div>

                        <div className="mt-3 d-flex gap-3">
                          <button
                            className="advertisment-browse-btn"
                            onClick={() => topRef.current.click()}
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload-outline"></i>{" "}
                            Browse
                          </button>

                          <button
                            className="advertisment-upload-btn"
                            onClick={() => handleUploadClick(topImage, "top")}
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload"></i>{" "}
                            {loading ? "Uploading..." : "Upload"}
                          </button>

                          <input
                            type="file"
                            accept="image/*"
                            ref={topRef}
                            onChange={(e) => {
                              const file = e.target.files[0];
                              setTopImage(file);
                              if (file) {
                                setTopPreview(URL.createObjectURL(file));
                              }
                            }}
                            style={{ display: "none" }}
                          />
                        </div>

                        {topPreview && (
                          <div className="advertisment-img-show-place mt-4">
                            <div className="card position-relative">
                              <button
                                className="advertisment-close-btn position-absolute top-0 end-0"
                                onClick={() => {
                                  setTopImage(null);
                                  setTopPreview(null);
                                }}
                              >
                                <i className="mdi mdi-close"></i>
                              </button>
                              <img
                                src={topPreview}
                                alt="Top Advertisement Preview"
                                style={{
                                  width: "100%",
                                  height: "auto",
                                  objectFit: "cover",
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="border p-4">
                        <h4>Home Medium banner : (Image size: 1294 x 120)</h4>
                        <div className="advertisment-img-show-place">
                          {list?.homeScreenMiddle && (
                            <div className="card">
                              <button className="advertisment-close-btn">
                                <i
                                  className="mdi mdi-close"
                                  onClick={() =>
                                    handleDelete(list.homeScreenMiddle.id)
                                  }
                                ></i>
                              </button>
                              <img
                                src={`${API_BASE_URL}/${list.homeScreenMiddle.path}${list.homeScreenMiddle.altered_file_name}`}
                                alt="Advertisement"
                              />
                            </div>
                          )}
                        </div>
                        <div className="mt-3 d-flex gap-3">
                          <button
                            className="advertisment-browse-btn"
                            onClick={() => middleRef.current.click()}
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload-outline"></i>{" "}
                            Browse
                          </button>
                          <button
                            className="advertisment-upload-btn"
                            onClick={() =>
                              handleUploadClick(middleImage, "middle")
                            }
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload"></i>{" "}
                            {loading ? "Uploading..." : "Upload"}
                          </button>
                          <input
                            type="file"
                            accept="image/*"
                            ref={middleRef}
                            onChange={(e) => {
                              const file = e.target.files[0];
                              setMiddleImage(file);
                              if (file) {
                                setMiddlePreview(URL.createObjectURL(file));
                              }
                            }}
                            style={{ display: "none" }}
                          />
                        </div>
                        {middlePreview && (
                          <div className="advertisment-img-show-place mt-4">
                            <div className="card position-relative">
                              <button className="advertisment-close-btn position-absolute top-0 end-0">
                                <i
                                  className="mdi mdi-close"
                                  onClick={() => setMiddlePreview(null)}
                                ></i>
                              </button>
                              <img
                                src={middlePreview}
                                alt="Advertisement Preview"
                                style={{
                                  width: "100%",
                                  height: "auto",
                                  objectFit: "cover",
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="border mt-4 p-4">
                        <h4>Home Bottom banner : (Image size: 1294 x 120)</h4>
                        <div className="advertisment-img-show-place">
                          {list?.homeScreenBottom && (
                            <div className="card">
                              <button className="advertisment-close-btn">
                                <i
                                  className="mdi mdi-close"
                                  onClick={() =>
                                    handleDelete(list.homeScreenBottom.id)
                                  }
                                ></i>
                              </button>
                              <img
                                src={`${API_BASE_URL}/${list.homeScreenBottom.path}${list.homeScreenBottom.altered_file_name}`}
                                alt="Bottom Advertisement"
                              />
                            </div>
                          )}
                        </div>

                        <div className="mt-3 d-flex gap-3">
                          <button
                            className="advertisment-browse-btn"
                            onClick={() => bottomRef.current.click()}
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload-outline"></i>{" "}
                            Browse
                          </button>

                          <button
                            className="advertisment-upload-btn"
                            onClick={() =>
                              handleUploadClick(bottomImage, "bottom")
                            }
                            disabled={loading}
                          >
                            <i className="mdi mdi-cloud-upload"></i>{" "}
                            {loading ? "Uploading..." : "Upload"}
                          </button>

                          <input
                            type="file"
                            accept="image/*"
                            ref={bottomRef}
                            onChange={(e) => {
                              const file = e.target.files[0];
                              setBottomImage(file);
                              if (file) {
                                setBottomPreview(URL.createObjectURL(file));
                              }
                            }}
                            style={{ display: "none" }}
                          />
                        </div>

                        {bottomPreview && (
                          <div className="advertisment-img-show-place mt-4">
                            <div className="card position-relative">
                              <button
                                className="advertisment-close-btn position-absolute top-0 end-0"
                                onClick={() => {
                                  setBottomImage(null);
                                  setBottomPreview(null);
                                }}
                              >
                                <i className="mdi mdi-close"></i>
                              </button>
                              <img
                                src={bottomPreview}
                                alt="Bottom Advertisement Preview"
                                style={{
                                  width: "100%",
                                  height: "auto",
                                  objectFit: "cover",
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <AdvertismentNews />

                  <DetailsAdvertisment />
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

export default Advertisment;
