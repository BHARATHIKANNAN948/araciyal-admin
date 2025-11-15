import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  SocialMediaMalyCreate,
  MalaysiaSocialUpdate,
  SocialPlatformList,
  Spec_dropdown,
} from "../service/apiserver";
import { environment } from "../environment/environment";
import { API_URL } from "../service/api-endpoint";
import { CKEditor } from "ckeditor4-react";
import "../productlist/productlist.css";

function SocialMediaMalaysiaForm() {
  const navigate = useNavigate();
  const API_BASE_URL = environment.apiBaseUrl;
  const [title, settitle] = useState("");
  const [list, setList] = useState([]);
  const [id, setId] = useState("");
  const [description, setdescription] = useState("");
  const [platform_id, setplatform_id] = useState("");
  const [platform_url, setplatform_url] = useState("");
  const [status, setStatus] = useState("");
  const [image, setImage] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState({});
  const editorInstanceRef = useRef(null);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [editorReady, setEditorReady] = useState(false);
  const [editloading, seteditLoading] = useState(false);

  useEffect(() => {
    setEditorReady(true);
  }, []);
  useEffect(() => {
    if (id) {
      getMethod(id);
    }
  }, [id]);

  useEffect(() => {
    const queryParams = window.location.pathname;
    const myArray = queryParams.split("/");
    setValue(myArray[2]);

    getMethod(myArray[3]);
    console.log(myArray[2], "s");
  }, []);

  //create
  const saveButton = async (e) => {
    e.preventDefault();

    let isValid = true;
    let errors = {};

    if (!title) {
      errors.title = "*Title is required.";
      isValid = false;
    }
    if (!image) {
      errors.image = "*Image is required.";
      isValid = false;
    }
    if (!platform_id) {
      errors.platform_id = "*Platform is required.";
      isValid = false;
    }
    if (!platform_url) {
      errors.platform_url = "*Platform URL is required.";
      isValid = false;
    }

    setErrors(errors);

    if (!isValid) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }
    setLoading(true);

    try {
      const responseData = await SocialMediaMalyCreate(
        title,
        image,
        platform_id,
        platform_url
      );

      if (responseData.apiStatus?.code === "200") {
        toast.success(
          responseData.apiStatus.message || "News created successfully!"
        );
        Navigate("/socialmedia-malaysia");
      } else {
        toast.error(
          responseData.apiStatus.message || "Failed to create the News."
        );
      }
    } catch (error) {
      toast.error("An error occurred while creating the News.");
    } finally {
      setLoading(false);
    }
  };

  // update function
  const updateFunction = async (e) => {
    e.preventDefault();
    setLoading(true);
    const updateStatus = currentStatus === "Active" ? 1 : 0;

    try {
      const responseData = await MalaysiaSocialUpdate(
        id,
        title,
        platform_id,
        platform_url,
        image,
        updateStatus
      );

      if (responseData.apiStatus.code === "200") {
        toast.success(responseData.apiStatus.message);
        navigate("/socialmedia-malaysia");
      } else {
        console.error("API response error:", responseData.apiStatus.message);
        toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error in updateFunction:", error);
      toast.error("An error occurred while updating the News.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  // News-get method
  const getMethod = async (id) => {
    seteditLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_URL.MalaysiaSocialGet}${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const responceData = await response.json();
      const data = responceData.result.SocialMediaDetailsView;

      setId(data.id);
      settitle(data.title);
      setplatform_id(data.platform_name);
      setplatform_url(data.url);
      setCurrentStatus(
        data.publish_status == 0
          ? "Inactive"
          : "" || data.publish_status == 1
          ? "Active"
          : ""
      );
      setHasUserTyped(false);
      seteditLoading(false);
    } catch (errors) {
      console.error("Error handled =", errors);
      seteditLoading(false);
    }
  };
  useEffect(() => {
    if (
      editorInstanceRef.current &&
      !hasUserTyped &&
      description !== undefined
    ) {
      editorInstanceRef.current.setData(description);
    }
  }, [description, hasUserTyped]);

  // dropdownlist,
  const fetchData = async () => {
    setLoading(true);
    try {
      const responseData = await SocialPlatformList();

      if (responseData.apiStatus.code === "200") {
        setList(responseData.responseData.platformList); // ✅ correct
        console.log("Thaslim", responseData.responseData.platformList); // ✅ correct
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
    fetchData();
  }, []);

  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current && inputRef.current.showPicker) {
      inputRef.current.showPicker();
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <form className="forms-sample" onSubmit={saveButton}>
          {editloading ? (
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
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
                <div
                  style={{
                    borderColor: "red",
                    backgroundColor: "rgba(242, 113, 113, 0.8)",
                  }}
                ></div>
              </div>
            </div>
          ) : (
            <>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label htmlFor="productName">Title</label>
                    <input
                      type="text"
                      className={`form-control ${
                        errors.title ? "border-danger" : ""
                      }`}
                      id="productName"
                      onChange={(e) => settitle(e.target.value)}
                      value={title}
                      placeholder="title"
                    />
                    {errors.title && (
                      <span className="text-danger">{errors.title}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label htmlFor="img">Image (size: 140 x 213)</label>
                    <input
                      type="file"
                      className={`form-control ${
                        errors.image ? "border-danger" : ""
                      }`}
                      id="img"
                      onChange={handleImageChange}
                    />
                    {errors.image && (
                      <span className="text-danger">
                        {"*Image is required"}
                      </span>
                    )}
                  </div>
                  {value === "Edit" && (
                    <div>
                      <div
                        className="form-group"
                        style={{ position: "relative" }}
                      >
                        <label htmlFor="statusInput">Publish Status</label>
                        <input
                          type="text"
                          className="form-control"
                          id="statusInput"
                          onChange={(e) => setCurrentStatus(e.target.value)}
                          value={currentStatus}
                          placeholder="Hover to select status"
                          readOnly
                          style={{ cursor: "pointer" }}
                          onMouseOver={(e) => setShowDropdown(true)}
                          onMouseOut={(e) => setShowDropdown(false)}
                        />
                        {showDropdown && (
                          <ul
                            className="dropdown-menu"
                            style={{
                              display: "block",
                              position: "absolute",
                              top: "100%",
                              left: 0,
                              zIndex: 1000,
                              backgroundColor: "#fff",
                              border: "1px solid #ddd",
                              borderRadius: "4px",
                              listStyle: "none",
                              padding: "10px",
                              width: "100%",
                            }}
                            onMouseOver={() => setShowDropdown(true)}
                            onMouseOut={() => setShowDropdown(false)}
                          >
                            <li
                              style={{ padding: "2px", cursor: "pointer" }}
                              onClick={() => setCurrentStatus("Active")}
                            >
                              Active
                            </li>
                            <li
                              style={{ padding: "2px", cursor: "pointer" }}
                              onClick={() => setCurrentStatus("Inactive")}
                            >
                              Inactive
                            </li>
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label htmlFor="subCategory">Platform</label>
                    <select
                      className={`form-control ${
                        errors.platform_id ? "border-danger" : ""
                      }`}
                      id="subCategory"
                      onChange={(e) => setplatform_id(e.target.value)}
                      value={platform_id}
                      style={{
                        height: "47px",
                        cursor: "pointer",
                        backgroundColor: "#fff",
                        color:
                          platform_id === "" ? "rgb(99, 99, 99)" : "#212529",
                        paddingLeft: "20px",
                        appearance: "none",
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        backgroundImage:
                          'url(\'data:image/svg+xml;utf8,<svg fill="%23333" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>\')',
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "16px",
                      }}
                    >
                      <option value="" disabled hidden>
                        Choose Platform
                      </option>
                      {list.map((value, index) => (
                        <option key={index} value={value.id}>
                          {value.platform_name}
                        </option>
                      ))}
                    </select>
                    {errors.platform_id && (
                      <span className="text-danger">{errors.platform_id}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label htmlFor="productName">Platform URL</label>
                    <input
                      type="text"
                      className={`form-control ${
                        errors.platform_url ? "border-danger" : ""
                      }`}
                      id="productName"
                      onChange={(e) => setplatform_url(e.target.value)}
                      value={platform_url}
                      placeholder="url"
                    />
                    {errors.platform_url && (
                      <span className="text-danger">{errors.platform_url}</span>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => navigate("/socialmedia-malaysia")}
              >
                Cancel
              </button>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              {value === "Edit" ? (
                <button className="btn btn-primary" onClick={updateFunction}>
                  Update
                </button>
              ) : (
                <button onClick={saveButton} className="btn btn-primary">
                  Create
                </button>
              )}
              {/* onClick={updateFunction}      */}
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default SocialMediaMalaysiaForm;
