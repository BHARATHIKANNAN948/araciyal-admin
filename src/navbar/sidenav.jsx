import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./index.css";

function Sidenav() {
  const loginType = localStorage.getItem("login_type");
  const [isNewsDropdownOpen, setNewsDropdownOpen] = useState(false);
  const toggleNewsDropdown = () => setNewsDropdownOpen(!isNewsDropdownOpen);

  const location = useLocation();
  const dynamicEditPaths = [
    "/Tamilnadu/Edit/",
    "/India/Edit/",
    "/Worldnews/Edit/",
    "/Sportsnews/Edit/",
    "/MalaysiaNews/Edit/",
  ];
  const isNewsActive =
    [
      "/tamilnaduNews-list/3",
      "/IndiaNews-list/4",
      "/Worldnews-list/1",
      "/MalysiaNews-list/6",
      "/sportsnews-list/5",
      "/Worldnews/create",
      "/tamilnaduNews/create",
      "/Worldnews/create",
      "/Sportsnews/create",
      "/IndiaNews/create",
      "/MalaysiaNews/create",
    ].includes(location.pathname) ||
    dynamicEditPaths.some((path) => location.pathname.startsWith(path));

  useEffect(() => {
    const newsPaths = [
      "/tamilnaduNews-list/3",
      "/tamilnaduNews/create",
      "/Tamilnadu/Edit/",
      "/IndiaNews-list/4",
      "/IndiaNews/create",
      "/India/Edit/",
      "/Worldnews-list/1",
      "/Worldnews/create",
      "/Worldnews/Edit/",
      "/MalysiaNews-list/6",
      "/MalaysiaNews/create",
      "/MalaysiaNews/Edit/",
      "/sportsnews-list/5",
      "/Sportsnews/create",
      "/Sportsnews/Edit/",
    ];

    const shouldOpen = newsPaths.some((path) =>
      location.pathname.startsWith(path)
    );

    setNewsDropdownOpen(shouldOpen);
  }, [location.pathname]);

  return (
    <div>
      <div className="container-fluid page-body-wrapper">
        <nav
          style={{ paddingTop: "80px" }}
          className="sidebar sidebar-offcanvas"
          id="sidebar"
        >
          {loginType !== "malaysia_admin" && (
            <ul className="nav mt-4">
              <li
                className={`nav-item ${
                  location.pathname === "/admin-dashboard" ? "active" : ""
                }`}
              >
                <Link to="/admin-dashboard" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt menu-icon"></i>{" "}
                  <span className="menu-title">Dashboard</span>
                </Link>
              </li>
              <li className={`nav-item ${isNewsActive ? "active" : ""}`}>
                <a
                  class="nav-link"
                  data-bs-toggle="collapse"
                  href="#maintenanceModule"
                  aria-expanded={isNewsActive ? "true" : "false"}
                  aria-controls="maintenanceModule"
                  onClick={toggleNewsDropdown}
                  style={{ cursor: "pointer" }}
                >
                  <i className="nav-icon fas fa-boxes menu-icon"></i>
                  <span className="menu-title w-100">
                   <span className="d-flex justify-content-between align-items-center">
                     <span>News</span>
                    <i
                      className={`menu-arrow fas ${
                        isNewsDropdownOpen
                          ? "fa-chevron-down"
                          : "fa-chevron-right"
                      }`}
                    ></i>
                   </span>
                  </span>
                </a>
                <div
                  className={`collapse ${isNewsDropdownOpen ? "show" : ""}`}
                  id="maintenanceModule"
                >
                  <ul class="av flex-column sub-menu sidebar-ul">
                    <li
                      className={`nav-item p-0 ${
                        ["/tamilnaduNews-list/3", "/tamilnaduNews/create"].some(
                          (path) => location.pathname === path
                        ) || location.pathname.startsWith("/Tamilnadu/Edit/")
                          ? "active"
                          : ""
                      }`}
                    >
                      <Link
                        to={"/tamilnaduNews-list/3"}
                        className="nav-link nav2"
                      >
                        <i class="fa-solid fa-gopuram menu-icon"></i>{" "}
                        <span clspanss="nav-link" href="#">
                          {" "}
                          Tamilnadu News{" "}
                        </span>
                      </Link>
                    </li>
                    <li
                      className={`nav-item p-0 small-margin-check ${
                        ["/IndiaNews-list/4", "/IndiaNews/create"].some(
                          (path) => location.pathname === path
                        ) || location.pathname.startsWith("/India/Edit/")
                          ? "active"
                          : ""
                      }`}
                    >
                      <Link to={"/IndiaNews-list/4"} className="nav-link nav2">
                        <i class="fa-solid fa-landmark-dome menu-icon"></i>{" "}
                        <span clspanss="nav-link" href="#">
                          India News{" "}
                        </span>
                      </Link>
                    </li>
                    <li
                      className={`nav-item p-0 small-margin-check ${
                        ["/Worldnews-list/1", "/Worldnews/create"].some(
                          (path) => location.pathname === path
                        ) || location.pathname.startsWith("/Worldnews/Edit/")
                          ? "active"
                          : ""
                      }`}
                    >
                      <Link to={"/Worldnews-list/1"} className="nav-link nav2">
                        <i class="fa-solid fa-earth-americas menu-icon"></i>{" "}
                        <span clspanss="nav-link" href="#">
                          World News
                        </span>
                      </Link>
                    </li>
                    {loginType !== "admin" && (
                      <li
                        className={`nav-item p-0 small-margin-check ${
                          ["/MalysiaNews-list/6", "/MalaysiaNews/create"].some(
                            (path) => location.pathname === path
                          ) ||
                          location.pathname.startsWith("/MalaysiaNews/Edit/")
                            ? "active"
                            : ""
                        }`}
                      >
                        <Link
                          to={"/MalysiaNews-list/6"}
                          className="nav-link nav2"
                        >
                          <i class="fa-solid fa-archway menu-icon"></i>{" "}
                          <span clspanss="nav-link" href="#">
                            Malaysia News
                          </span>
                        </Link>
                      </li>
                    )}
                    <li
                      className={`nav-item p-0 small-margin-check ${
                        ["/sportsnews-list/5", "/Sportsnews/create"].some(
                          (path) => location.pathname === path
                        ) || location.pathname.startsWith("/Sportsnews/Edit/")
                          ? "active"
                          : ""
                      }`}
                    >
                      <Link to={"/sportsnews-list/5"} className="nav-link nav2">
                        <i class="fa-solid fa-broom-ball menu-icon"></i>{" "}
                        <span clspanss="nav-link" href="#">
                          Sports News
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
              {loginType !== "admin" && (
                <li
                  className={`nav-item ${
                    [
                      "/socialmedia-malaysia",
                      "/socialmedia-malaysia-create",
                    ].some((path) => location.pathname === path) ||
                    location.pathname.startsWith("/ImageGallery/Edit/")
                      ? "active"
                      : ""
                  }`}
                >
                  <Link to="/socialmedia-malaysia" className="nav-link">
                    <i class="fa-solid fa-radio menu-icon"></i>{" "}
                    <span className="menu-title">Malaysia Social Media </span>
                  </Link>
                </li>
              )}
              <li
                className={`nav-item ${
                  ["/VideoList", "/VideoList/create"].some(
                    (path) => location.pathname === path
                  ) || location.pathname.startsWith("/VideoList/Edit/")
                    ? "active"
                    : ""
                }`}
              >
                <Link to="/VideoList" className="nav-link">
                  <i class="fa-regular fa-circle-play menu-icon"></i>{" "}
                  <span className="menu-title">Videos</span>
                  {/* <i className="nav-icon fas fa-boxes menu-icon"></i> */}
                </Link>
              </li>
              <li
                className={`nav-item ${
                  ["/ImageGallery", "/ImageGallery/create"].some(
                    (path) => location.pathname === path
                  ) || location.pathname.startsWith("/ImageGallery/Edit/")
                    ? "active"
                    : ""
                }`}
              >
                <Link to="/ImageGallery" className="nav-link">
                  <i class="fa-regular fa-image menu-icon"></i>{" "}
                  <span className="menu-title">Image Gallery </span>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  location.pathname === "/editor-pic" ? "active" : ""
                }`}
              >
                <Link to="/editor-pic" className="nav-link">
                  <i class="mdi mdi-image-edit menu-icon"></i>{" "}
                  <span className="menu-title">Editor Pic's</span>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  location.pathname === "/advertisment" ? "active" : ""
                }`}
              >
                <Link to="/advertisment" className="nav-link">
                  <i class="mdi mdi-bullhorn menu-icon"></i>{" "}
                  <span className="menu-title">Advertisment</span>
                </Link>
              </li>

              {loginType !== "admin" && (
                <li
                   className={`nav-item ${
                  ["/ContactUs", "/ContactUs/View/"].some(
                    (path) => location.pathname === path
                  ) || location.pathname.startsWith("/ContactUs/View/")
                    ? "active"
                    : ""
                }`}
                >
                  <Link to="/ContactUs" className="nav-link">
                    <i class="mdi mdi-contacts menu-icon"></i>{" "}
                    <span className="menu-title">Contact Us</span>
                  </Link>
                </li>
              )}
            </ul>
          )}
          {loginType === "malaysia_admin" && (
            <ul className="nav mt-4">
              <li
                className={`nav-item ${
                  location.pathname === "/admin-dashboard" ? "active" : ""
                }`}
              >
                <Link to="/admin-dashboard" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt menu-icon"></i>{" "}
                  <span className="menu-title">Dashboard</span>
                </Link>
              </li>
              <li
                className={`nav-item  ${
                  ["/MalysiaNews-list/6", "/MalaysiaNews/create"].some(
                    (path) => location.pathname === path
                  ) || location.pathname.startsWith("/MalaysiaNews/Edit/")
                    ? "active"
                    : ""
                }`}
              >
                <Link to="/MalysiaNews-list/6" className="nav-link">
                  <i class="nav-icon fas fa-boxes menu-icon"></i>{" "}
                  <span className="menu-title"> Malaysia News </span>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  [
                    "/socialmedia-malaysia",
                    "/socialmedia-malaysia-create",
                  ].some((path) => location.pathname === path) ||
                  location.pathname.startsWith("/ImageGallery/Edit/")
                    ? "active"
                    : ""
                }`}
              >
                <Link to="/socialmedia-malaysia" className="nav-link">
                  <i class="fa-solid fa-radio menu-icon"></i>{" "}
                  <span className="menu-title">Malaysia Social Media </span>
                </Link>
              </li>
            </ul>
          )}
        </nav>
      </div>
    </div>
  );
}

export default Sidenav;
