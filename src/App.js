import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Login from "./login_forms/login";
import Dashboard from "./navbar/dashboard";
import Tamilnadu_news from "./News/tamilnadu news/list";
import TNFormPage from "./News/tamilnadu news/formpage";
import India_News from "./News/India news/list";
import INDFormPage from "./News/India news/formpage";
import World_News from "./News/world news/list";
import Sports_News from "./News/sports news/list";
import WorldFormPage from "./News/world news/formpage";
import SportsFormPage from "./News/sports news/formpage";
import Video_news from "./Video-news/list";
import Video_Upload from "./Video-news/formpage";
import Malaysia_news from "./News/Malaysia News";
import MLFormPage from "./News/Malaysia News/formpage";
import ContactUs from "./ContactUs";
import ContactUs_View from "./ContactUs/view";
import Gallery_Image from "./GalleryImage/list";
import GalleryFormPage from "./GalleryImage/formpage";
import Advertisment from "./advertisment";
import MalaysiaSocialMedia_List from "./malaysiaSocialMedia/list";
import SocialMediaMalaysiaForm from "./malaysiaSocialMedia/form";
import SocialMediaMalyFormPage from "./malaysiaSocialMedia/formpage";
import EditorPics from "./editorPics";
import PageNotFound from "./404";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="/admin-dashboard" element={<Dashboard />} />
          <Route path="/tamilnaduNews-list/3" element={<Tamilnadu_news />} />
          <Route path="/tamilnaduNews/create" element={<TNFormPage />} />
          <Route path="/Tamilnadu/Edit/:id" element={<TNFormPage />} />
          <Route path="/IndiaNews-list/4" element={<India_News />} />
          <Route path="/Worldnews-list/1" element={<World_News />} />
          <Route path="/Worldnews/create" element={<WorldFormPage />} />
          <Route path="/Worldnews/Edit/:id" element={<WorldFormPage />} />
          <Route path="/sportsnews-list/5" element={<Sports_News />} />
          <Route path="/Sportsnews/create" element={<SportsFormPage />} />
          <Route path="/Sportsnews/Edit/:id" element={<SportsFormPage />} />
          <Route path="/MalysiaNews-list/6" element={<Malaysia_news />} />
          <Route path="/MalaysiaNews/create" element={<MLFormPage />} />
          <Route path="/MalaysiaNews/Edit/:id" element={<MLFormPage />} />
          <Route path="/IndiaNews/create" element={<INDFormPage />} />
          <Route path="/India/Edit/:id" element={<INDFormPage />} />
          <Route path="/VideoList" element={<Video_news />} />
          <Route path="/VideoList/create" element={<Video_Upload />} />
          <Route path="/VideoList/Edit/:id" element={<Video_Upload />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/ContactUs/View/:id" element={<ContactUs_View />} />
          <Route path="/ImageGallery" element={<Gallery_Image />} />
          <Route path="/ImageGallery/create" element={<GalleryFormPage />} />
          <Route path="/ImageGallery/Edit/:id" element={<GalleryFormPage />} />
          <Route path="/advertisment" element={<Advertisment />} />
          <Route path="/socialmedia-malaysia" element={<MalaysiaSocialMedia_List />} />
          <Route path="/socialmedia-malaysia-create" element={<SocialMediaMalyFormPage />} />
          <Route path="/socialmedia-malaysia/Edit/:id" element={<SocialMediaMalyFormPage />} />
          <Route path="/editor-pic" element={<EditorPics />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer
        position="bottom-right"
        autoClose={1500}
        hideProgressBar={true}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
        toastStyle={{
          background: "#333",
          color: "#fff",
          fontFamily: "Roboto Slab, Arial, Helvetica, sans-serif",
          borderRadius: "10px",
          padding: "12px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}

export default App;
