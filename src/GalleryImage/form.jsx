import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Galleryshow,
  GalleryUpdate,
  Sub_cate_dropdown,
  Spec_dropdown,
} from "../service/apiserver";
import { environment } from "../environment/environment";
import { API_URL } from "../service/api-endpoint";
import { CKEditor } from "ckeditor4-react";
import "../productlist/productlist.css";

function GalleryForm() {
  const navigate = useNavigate();
  const API_BASE_URL = environment.apiBaseUrl;
  const [title, settitle] = useState("");
  const [id, setNewsId] = useState("");
  const [description, setdescription] = useState("");
  const [image, setImage] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState({});
  const editorInstanceRef = useRef(null);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [editloading, seteditLoading] = useState(false);
  const [editorReady, setEditorReady] = useState(false);
  
    useEffect(() => {
      setEditorReady(true);
    }, []);
  useEffect(() => {
    const queryParams = window.location.pathname;
    const myArray = queryParams.split("/");
    setValue(myArray[2]);
    console.log(myArray[3], "kkkkkkkk");

    setNewsId(myArray[3]);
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
    if (!description) {
      toast.error("*Description is required.");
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
      const responseData = await Galleryshow(title, description, image);

      if (responseData.apiStatus?.code === "200") {
        toast.success(
          responseData.apiStatus.message || "News created successfully!"
        );
        Navigate("/ImageGallery");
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
      const responseData = await GalleryUpdate(
        id,
        title,
        description,
        image,
        updateStatus
      );

      if (responseData.apiStatus.code === "200") {
        toast.success(responseData.apiStatus.message);

        navigate("/ImageGallery");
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

  // image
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
        `${API_BASE_URL}${API_URL.galleryGet}${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const responceData = await response.json();
      const data = responceData.result.ImageGalleryData;

      console.log(data, "data");
      setNewsId(data.id);
      settitle(data.title);
      setdescription(data.description);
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
    if (editorInstanceRef.current && !hasUserTyped && description !== undefined) {
      editorInstanceRef.current.setData(description);
    }
  }, [description,hasUserTyped]);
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
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="img">Image (size: 285 x 159)</label>
                <input
                  type="file"
                  className={`form-control ${
                    errors.title ? "border-danger" : ""
                  }`}
                  id="img"
                  onChange={handleImageChange}
                />
              </div>

              {value === "Edit" && (
                <div>
                  <div className="form-group" style={{ position: "relative" }}>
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
            <div className="col-md-12">
              <div className="form-group">
                <label htmlFor="description">Description</label>
                {editorReady &&<CKEditor
                  config={{
                    toolbar: [
                      [
                        "Bold",
                        "Italic",
                        "Underline",
                        "Strike",
                        "Image",
                        "Table",
                        "Link",
                        "Unlink",
                        "Anchor",
                      ],
                      ["NumberedList", "BulletedList", "Outdent", "Indent"],
                      ["JustifyLeft", "JustifyCenter", "JustifyRight"],
                      ["Styles", "Format", "Font", "FontSize"],
                    ],
                    resize_enabled: false,
                    removePlugins: "about",
                    ignoreUnsupportedBanner: true,
                  }}
                  onInstanceReady={(event) => {
                    editorInstanceRef.current = event.editor;
                    if (description) {
                      event.editor.setData(description);
                    }
                  }}
                  onChange={(event) => {setHasUserTyped(true);setdescription(event.editor.getData())}}
                />}
                {/* <input
                                    type="text"
                                    className="form-control"
                                    id="description"
                                    onChange={(e) => setdescription(e.target.value)}
                                    value={description}
                                    placeholder="Description"
                                /> */}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => navigate("/ImageGallery")}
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
          </>
        )}
        </form>
      </div>
    </div>
  );
}

export default GalleryForm;
