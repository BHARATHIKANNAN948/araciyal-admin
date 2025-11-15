import React, { useEffect, useRef, useState } from "react";
import Navbar from "../navbar/navbar";
import Sidenav from "../navbar/sidenav";
import Footer from "../navbar/footer";
import "./index.css";
import { toast } from "react-toastify";
import {
  NewsAdList,
  AdvertismentNewsDelete,
  NewsAdCreate,
} from "../service/apiserver";
import { environment } from "../environment/environment";
import Swal from "sweetalert2";

function AdvertismentNews() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setImageList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [video, setVideo] = useState(null);
  const [allvideo, setAllNews] = useState(null);
  const [tamilnadu, setTamilnaduNews] = useState(null);
  const [india, setIndiaNews] = useState(null);
  const [world, setWorldNews] = useState(null);
  const [sports, setSportsNews] = useState(null);

  const [videoPreview, setVideoPreview] = useState(null);
  const [allnewsPreview, setAllNewsPreview] = useState(null);
  const [tamilnaduPreview, setTamilnaduPreview] = useState(null);
  const [indiaPreview, setIndiaPreview] = useState(null);
  const [worldPreview, setWorldPreview] = useState(null);
  const [sportsPreview, setSportsPreview] = useState(null);

  const videRef = useRef(null);
  const allNewsRef = useRef(null);
  const tamilnaduRef = useRef(null);
  const indiaRef = useRef(null);
  const worldRef = useRef(null);
  const sportsRef = useRef(null);

  // list,
  const fetchDataList = async (pageNumber) => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const responseData = await NewsAdList(token);

      if (responseData.apiStatus.code === "200") {
        setImageList(responseData.AdvertisementView);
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
          const response = await AdvertismentNewsDelete(id);
          if (response.success) {
            toast.success("Advertisment deleted successfully!");
            setImageList((prev) => ({
              ...prev,
              video: prev.video?.id === id ? null : prev.video,
              news: prev.news?.id === id ? null : prev.news,
              tamilnadu: prev.tamilnadu?.id === id ? null : prev.tamilnadu,
              india: prev.india?.id === id ? null : prev.india,
              world: prev.world?.id === id ? null : prev.world,
              sports: prev.sports?.id === id ? null : prev.sports,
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
  const handleUploadClick = async (image, header) => {
    if (!image) {
      toast.warning("Please select an image first.");
      return;
    }

    setLoading(true);
    try {
      const responseData = await NewsAdCreate(image, header);
      if (responseData.apiStatus?.code === "200") {
        toast.success(
          responseData.apiStatus.message || "Uploaded successfully!"
        );
        setVideo(null);
        setVideoPreview(null);
        setAllNews(null);
        setAllNewsPreview(null);
        setTamilnaduNews(null);
        setIndiaNews(null);
        setWorldNews(null);
        setSportsNews(null);
        setTamilnaduPreview(null);
        setIndiaPreview(null);
        setWorldPreview(null);
        setSportsPreview(null);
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
      <h4 className="mt-4">News :</h4>
      <div className="trending-news-header-underline"></div>

      <div className="row">
        <div className="col-md-6">
          <div className="border p-4">
            <h4>All News : (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.news && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.news.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.news.path}${list.news.altered_file_name}`}
                    alt="Advertisement"
                  />
                </div>
              )}
            </div>
            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => allNewsRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>
              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(allvideo, "news")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>
              <input
                type="file"
                accept="image/*"
                ref={allNewsRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setAllNews(file);
                  if (file) {
                    setAllNewsPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>
            {allnewsPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button className="advertisment-close-btn position-absolute top-0 end-0">
                    <i
                      className="mdi mdi-close"
                      onClick={() => setAllNewsPreview(null)}
                    ></i>
                  </button>
                  <img
                    src={allnewsPreview}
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
          <div className="border p-4">
            <h4>Video News: (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.video && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.video.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.video.path}${list.video.altered_file_name}`}
                    alt="Top Advertisement"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => videRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>

              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(video, "video")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept="image/*"
                ref={videRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setVideo(file);
                  if (file) {
                    setVideoPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>

            {videoPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button
                    className="advertisment-close-btn position-absolute top-0 end-0"
                    onClick={() => {
                      setVideo(null);
                      setVideoPreview(null);
                    }}
                  >
                    <i className="mdi mdi-close"></i>
                  </button>
                  <img
                    src={videoPreview}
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
          <div className="border mt-4 p-4">
            <h4>TamilNadu News : (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.tamilnadu && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.tamilnadu.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.tamilnadu.path}${list.tamilnadu.altered_file_name}`}
                    alt="Bottom Advertisement"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => tamilnaduRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>

              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(tamilnadu, "tamilnadu")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept="image/*"
                ref={tamilnaduRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setTamilnaduNews(file);
                  if (file) {
                    setTamilnaduPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>

            {tamilnaduPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button
                    className="advertisment-close-btn position-absolute top-0 end-0"
                    onClick={() => {
                      setTamilnaduNews(null);
                      setTamilnaduPreview(null);
                    }}
                  >
                    <i className="mdi mdi-close"></i>
                  </button>
                  <img
                    src={tamilnaduPreview}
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
        <div className="col-md-6">
          <div className="border mt-4 p-4">
            <h4>India News : (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.india && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.india.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.india.path}${list.india.altered_file_name}`}
                    alt="Bottom Advertisement"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => indiaRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>

              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(india, "india")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept="image/*"
                ref={indiaRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setIndiaNews(file);
                  if (file) {
                    setIndiaPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>

            {indiaPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button
                    className="advertisment-close-btn position-absolute top-0 end-0"
                    onClick={() => {
                      setIndiaNews(null);
                      setIndiaPreview(null);
                    }}
                  >
                    <i className="mdi mdi-close"></i>
                  </button>
                  <img
                    src={indiaPreview}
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
        <div className="col-md-6">
          <div className="border mt-4 p-4">
            <h4>World News : (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.world && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.world.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.world.path}${list.world.altered_file_name}`}
                    alt="Bottom Advertisement"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => worldRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>

              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(world, "world")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept="image/*"
                ref={worldRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setWorldNews(file);
                  if (file) {
                    setWorldPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>

            {worldPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button
                    className="advertisment-close-btn position-absolute top-0 end-0"
                    onClick={() => {
                      setWorldNews(null);
                      setWorldPreview(null);
                    }}
                  >
                    <i className="mdi mdi-close"></i>
                  </button>
                  <img
                    src={worldPreview}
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
        <div className="col-md-6">
          <div className="border mt-4 p-4">
            <h4>Sports News : (Image size: 1294 x 120)</h4>
            <div className="advertisment-img-show-place">
              {list?.sports && (
                <div className="card">
                  <button className="advertisment-close-btn">
                    <i
                      className="mdi mdi-close"
                      onClick={() => handleDelete(list.sports.id)}
                    ></i>
                  </button>
                  <img
                    src={`${API_BASE_URL}/${list.sports.path}${list.sports.altered_file_name}`}
                    alt="Bottom Advertisement"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 d-flex gap-3">
              <button
                className="advertisment-browse-btn"
                onClick={() => sportsRef.current.click()}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload-outline"></i> Browse
              </button>

              <button
                className="advertisment-upload-btn"
                onClick={() => handleUploadClick(sports, "sports")}
                disabled={loading}
              >
                <i className="mdi mdi-cloud-upload"></i>{" "}
                {loading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept="image/*"
                ref={sportsRef}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setSportsNews(file);
                  if (file) {
                    setSportsPreview(URL.createObjectURL(file));
                  }
                }}
                style={{ display: "none" }}
              />
            </div>

            {sportsPreview && (
              <div className="advertisment-img-show-place mt-4">
                <div className="card position-relative">
                  <button
                    className="advertisment-close-btn position-absolute top-0 end-0"
                    onClick={() => {
                      setSportsNews(null);
                      setSportsPreview(null);
                    }}
                  >
                    <i className="mdi mdi-close"></i>
                  </button>
                  <img
                    src={sportsPreview}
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
    </div>
  );
}

export default AdvertismentNews;
