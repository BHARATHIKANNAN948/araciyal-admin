import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Video_Create,
  VideoUpdate,
  Sub_cate_dropdown,
  Spec_dropdown,
} from "../service/apiserver";
import { environment } from "../environment/environment";
import { API_URL } from "../service/api-endpoint";
import { CKEditor } from "ckeditor4-react";
import "../productlist/productlist.css";

function Video_Upload_create() {
  const navigate = useNavigate();
  const API_BASE_URL = environment.apiBaseUrl;
  const [title, settitle] = useState("");
  const [list, setList] = useState([]);
  const [list1, setSpec] = useState([]);
  const [id, setNewsId] = useState("");
  const [description, setdescription] = useState("");
  const [image, setImage] = useState(null);
  const [video_link, setnews_video_link] = useState("");
  const [currentStatus, setCurrentStatus] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editloading, seteditLoading] = useState(false);
  const Navigate = useNavigate();
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState({});
  const editorInstanceRef = useRef(null);
  const [hasUserTyped, setHasUserTyped] = useState(false);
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
 
  
  const saveButton = async (e) => {
    e.preventDefault();

    let isValid = true;
    let errors = {};

    if (!title) {
      errors.title = "*Title is required.";
      isValid = false;
    }
    if (!video_link) {
      errors.video_link = "*Video link is required.";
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
      const responseData = await Video_Create(title, description, video_link);

      if (responseData.apiStatus?.code === "200") {
        toast.success(
          responseData.apiStatus.message || "News created successfully!"
        );
        Navigate("/VideoList");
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
      const responseData = await VideoUpdate(
        id,
        title,
        description,
        image,
        video_link,
        updateStatus
      );

      if (responseData.apiStatus.code === "200") {
        toast.success(responseData.apiStatus.message);

        navigate("/VideoList");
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
      const response = await fetch(`${API_BASE_URL}${API_URL.videoGet}${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const responceData = await response.json();
      const data = responceData.result.videoGalleryData;

      console.log(data, "data");
      setNewsId(data.id);
      settitle(data.title);
      setdescription(data.description);
      setnews_video_link(data.video_link);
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
  // dropdownlist,
  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const token = localStorage.getItem("token");

      try {
        const responseData = await Sub_cate_dropdown(1); // Pass correct parameters

        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setList(responseData.result.subategoryData);
            console.log("Thaslim", responseData.result.subategoryData);
          } else {
            toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          toast.error("An error occurred while fetching the News list.");
        }
      } finally {
        if (!multiTimeApiCall) {
          setLoading(false); // Ensure loading state is stopped
        }
      }
    };

    fetchData();

    return () => {
      multiTimeApiCall = true; // Cancel any pending state updates if the component unmounts
    };
  }, []);

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const token = localStorage.getItem("token");

      try {
        const responseData = await Spec_dropdown(0, 10); // Pass correct parameters

        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setSpec(responseData.result.SubcategoryData);
            console.log("Thaslim", responseData.result.SubcategoryData);
          } else {
            toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          toast.error("An error occurred while fetching the News list.");
        }
      } finally {
        if (!multiTimeApiCall) {
          setLoading(false); // Ensure loading state is stopped
        }
      }
    };

    fetchData();

    return () => {
      multiTimeApiCall = true; // Cancel any pending state updates if the component unmounts
    };
  }, []);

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
                  id="NewsName"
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
                <label htmlFor="cost">Video Link</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.video_link ? "border-danger" : ""
                  }`}
                  id="cost"
                  onChange={(e) => setnews_video_link(e.target.value)}
                  value={video_link}
                  placeholder="Video Link"
                />
                {errors.video_link && (
                  <span className="text-danger">{errors.video_link}</span>
                )}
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
                {editorReady &&
                <CKEditor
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
                  />
                  }
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => navigate("/VideoList")}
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

export default Video_Upload_create;
