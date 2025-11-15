import { API_URL } from "../service/api-endpoint"; // Ensure this import is correct
import { environment } from "../environment/environment";

const API_BASE_URL = environment.apiBaseUrl;

//login form

export const Vendorlogin = async (email, password, loginType) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.productLogin}`, {
      method: "POST",

      body: JSON.stringify({
        loginType: loginType,
        email_id: email,
        password: password,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Login failed");
    }

    return responseData;
  } catch (error) {
    console.error("Error in adminLogin:", error);
    throw error;
  }
};

// tamilnadu news,
export const Tamilnadu = async (token, pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: "3",
          category_id: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};
// tamilnadu create,
export const TNcreate = async (
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link
) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

// tamilnadu get,

export const TNget = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    const baseUrl = `${API_BASE_URL}${API_URL.tamilnaduGet}${news_id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
// tamilnadu update,

export const TNUpdate = async (
  news_id,
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link,
  publish_status
) => {
  try {
    const formData = new FormData();
    formData.append("id", news_id);
    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    formData.append("publish_status", publish_status);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

// tamilnadu delete,

export const TNdeleteProduct = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.tamilnaduDelete}${news_id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

export const Sub_cate_dropdown = async (
  pageIndex,
  dataLength,
  vendorId,
  category_id
) => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.Sub_deropdown}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        category_id: "1",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

export const Spec_dropdown = async (
  pageIndex,
  dataLength,
  vendorId,
  category_id
) => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.specificationList}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          pageIndex: 0,
          dataLength: 10,
        }),
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

//product list

export const productListss = async (
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: 0,
        dataLength: 10,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: subcategoryId,
          category: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};
//product create

export const create = async (
  vendorId,
  productname,
  categoryname1,
  description1,
  cost,
  img
) => {
  try {
    const formData = new FormData();
    formData.append("vendor_id", vendorId);
    formData.append("product_name", productname);
    formData.append("categoryName", categoryname1);
    formData.append("description", description1);
    formData.append("cost", cost);
    if (img) {
      formData.append("image", img);
    }

    const response = await fetch(`${API_BASE_URL}${API_URL.create}`, {
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

//product get

export const productget = async (productId) => {
  try {
    // Construct the correct API URL using the clientId
    const baseUrl = `${API_BASE_URL}${API_URL.productget}${productId}`;

    const response = await fetch(baseUrl, {
      method: "GET",
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};

//product update

export const productEditFunction = async (
  productId,
  productname,
  cost,
  categoryname1,
  description1,
  status,
  img
) => {
  try {
    const formData = new FormData();
    formData.append("product_id", productId);
    formData.append("product_name", productname);
    formData.append("cost", cost);
    formData.append("categoryName", categoryname1);
    formData.append("description", description1);
    formData.append("status", status);

    if (img) {
      formData.append("image", img);
    }

    const response = await fetch(`${API_BASE_URL}${API_URL.update}`, {
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

// vendor delete api
export const deleteProduct = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.productDelete}/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          // Add other headers like authorization if necessary
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

// india news,
export const India = async (
  token,
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  // const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: "4",
          category_id: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// india create,
export const INDcreate = async (
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link
) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

// tamilnadu get,

export const INDget = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.tamilnaduGet}${news_id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
// tamilnadu update,

export const INDUpdate = async (
  news_id,
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link,
  currentStatus
) => {
  try {
    const formData = new FormData();
    formData.append("id", news_id);
    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    formData.append("publish_status", currentStatus);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

// world news,

export const World = async (
  token,
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  // const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: "1",
          category_id: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};
// world create,
export const Worldcreate = async (
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link
) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

// world get,

export const worldGet = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.tamilnaduGet}${news_id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
// world update,

export const WorldUpdate = async (
  news_id,
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link,
  currentStatus
) => {
  try {
    const formData = new FormData();
    formData.append("id", news_id);
    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    formData.append("publish_status", currentStatus);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};
// sportsnews,

export const Sports = async (
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: 0,
        dataLength: 10,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: "5",
          category_id: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// world create,
export const Sportscreate = async (
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link
) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

// world get,

export const SportsGet = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.tamilnaduGet}${news_id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
// world update,

export const SportsUpdate = async (
  news_id,
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link,
  currentStatus
) => {
  try {
    const formData = new FormData();
    formData.append("id", news_id);
    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    formData.append("publish_status", currentStatus);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

export const Malaysia = async (
  token,
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  // const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.product}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        filter: {
          date: "",
          tags: "",
          news_speciality_id: "",
          subcategory_id: 6,
          category_id: null,
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// Malaysia create,
export const Malaysiacreate = async (
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link
) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

// Malaysia get,

export const MalaysiaGet = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.tamilnaduGet}${news_id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
// Malaysia update,

export const MalaysiaUpdate = async (
  news_id,
  settitle,
  sub_title,
  description,
  news_category,
  news_sub_category,
  date,
  tags,
  specification,
  news_reporter,
  image,
  video_link,
  currentStatus
) => {
  try {
    const formData = new FormData();
    formData.append("id", news_id);
    formData.append("title", settitle);
    formData.append("sub_title", sub_title);
    formData.append("description", description);
    formData.append("news_category", news_category);
    formData.append("news_sub_category", news_sub_category);
    formData.append("date", date);
    formData.append("tags", tags);
    formData.append("news_speciality", specification);
    formData.append("news_reporter", news_reporter);
    formData.append("image", image);
    formData.append("news_video_link", video_link);
    formData.append("publish_status", currentStatus);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.tamilnaduUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

// video list,

export const VideoList = async (
  token,
  pageIndex,
  dataLength,
  vendorId,
  subcategoryId
) => {
  // const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.Video}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

export const Video_Create = async (settitle, description, video_link) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("description", description);
    formData.append("video_link", video_link);
    // formData.append('file[]', image);
    // if (image) {
    //     formData.append('file[]', image);
    // }
    // if (image) formData.append("file[]", image);
    // if (videos.length > 0) {
    //     videos.forEach((video) => {
    //         formData.append("file[]", video);
    //     });
    // }

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.videoCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

export const VideoGet = async (id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.videoGet}${id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};
export const VideoUpdate = async (
  id,
  settitle,
  description,
  image,
  video_link,
  publish_status
) => {
  try {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("title", settitle);
    // formData.append('sub_title', sub_title);
    formData.append("description", description);
    // formData.append('news_category', news_category);
    // formData.append('news_sub_category', news_sub_category);
    // formData.append('date', date);
    // formData.append('tags', tags);
    // formData.append('news_speciality', specification);
    // formData.append('news_reporter', news_reporter);
    formData.append("image", image);
    formData.append("video_link", video_link);
    formData.append("publish_status", publish_status);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.videoUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

export const VideoDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.videoDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

// ContactUs,

export const Contact_Us = async (token, pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.Conatct_us}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

export const Contact_delete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.ContactUs_Delete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

export const ConTactViews = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.Contact_view}${id}`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};

// gallery

export const GalleryImg = async (token, pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.galleryImage}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

export const Galleryshow = async (settitle, description, image) => {
  try {
    const formData = new FormData();

    formData.append("title", settitle);
    formData.append("description", description);
    formData.append("file[]", image);
    if (image) {
      formData.append("file[]", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.galleryCreate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the product."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in productCreate:", error);
    throw error;
  }
};

export const GalleryGet = async (id) => {
  const token = localStorage.getItem("token");
  try {
    // Construct the correct API URL using the clientnews_id
    const baseUrl = `${API_BASE_URL}${API_URL.galleryGet}${id}`;

    const response = await fetch(baseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const responseData = await response.json();
      throw new Error(responseData.apiStatus?.message || "Data not fetched");
    }

    // Parse the JSON response only if the request was successful
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Error in clientGet:", error);
    throw error;
  }
};

export const GalleryUpdate = async (
  id,
  settitle,
  description,
  image,
  publish_status
) => {
  try {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("title", settitle);
    // formData.append('sub_title', sub_title);
    formData.append("description", description);
    // formData.append('news_category', news_category);
    // formData.append('news_sub_category', news_sub_category);
    // formData.append('date', date);
    // formData.append('tags', tags);
    // formData.append('news_speciality', specification);
    // formData.append('news_reporter', news_reporter);
    formData.append("image", image);
    formData.append("publish_status", publish_status);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.galleryUp}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

export const Gallery_delete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.galleryDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

export const toggleNewsStatus = async (news_id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.NewsActive}/${news_id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Toggle status error:", error);
    return { success: false, message: "Network error" };
  }
};

export const toggleNewsStatus1 = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.VideoActive}/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Toggle status error:", error);
    return { success: false, message: "Network error" };
  }
};

// advertisment create:

export const Advertismentcreate = async (image, position) => {
  try {
    const formData = new FormData();
    formData.append("advertisement_image", image);
    formData.append("position", position);
    formData.append("header_name", "home");
    if (image) {
      formData.append("advertisement_image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.AdvertismentCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the advertisment."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in advertismentCreate:", error);
    throw error;
  }
};

// advertisment delete:

export const AdvertismentDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.AdvertismentDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

// advertisment List,

export const AdvertimentList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.AdvertismentList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filter: "home",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};
// advertisment create:

export const AdvertismentNewscreate = async (image, position) => {
  try {
    const formData = new FormData();
    formData.append("advertisement_image", image);
    formData.append("position", position);
    formData.append("header_name", "home");
    if (image) {
      formData.append("advertisement_image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.AdvertismentCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the advertisment."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in advertismentCreate:", error);
    throw error;
  }
};

// advertisment delete:

export const AdvertismentNewsDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.AdvertismentDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};

// advertisment List,

export const AdvertimentNewsList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.AdvertismentList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filter: "home",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// addnewslist
export const NewsAdList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsAdList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filter: "home",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// addnewscreate,

export const NewsAdCreate = async (image, header) => {
  try {
    const formData = new FormData();
    formData.append("advertisement_image", image);
    formData.append("header_name", header);
    if (image) {
      formData.append("advertisement_image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.AdvertismentCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the advertisment."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in advertismentCreate:", error);
    throw error;
  }
};

// newsDetails List,

export const NewsDetailsList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsDetailsList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        // filter:"home"
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// newsdetails create,

export const NewsDetailsCreate = async (image, position) => {
  try {
    const formData = new FormData();
    formData.append("advertisement_image", image);
    formData.append("position", position);
    if (image) {
      formData.append("advertisement_image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.NewsDetailsCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the advertisment."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in advertismentCreate:", error);
    throw error;
  }
};

// countlist,

export const CountList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.CountList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        // filter:"home"
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// socialmedia-malaysia

export const MalaysiaSocialListMain = async (
    token,
  pageIndex,
  dataLength,
) => {
  // const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.MalaysiaSocialList}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          pageIndex: pageIndex,
          dataLength: dataLength,
        }),
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// dropdownlist,

export const SocialPlatformList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.SocialMediaPlatformList}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// create,

export const SocialMediaMalyCreate = async (
  title,
  image,
  platform_id,
  platform_url
) => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("platform_id", platform_id);
    // formData.append("image", image);
    formData.append("url", platform_url);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.MalaysiaSocialCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the advertisment."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in advertismentCreate:", error);
    throw error;
  }
};


export const MalaysiaSocialDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.MalaysiaSocialDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};


export const MalaysiaSocialUpdate = async (
  id,
  title,
  platform_id,
  platform_url,
  image,
  publish_status
) => {
  try {
    const formData = new FormData();
    formData.append("social_media_id", id);
    formData.append("title", title);
    formData.append("platform_id", platform_id);
    formData.append("image", image);
    formData.append("url", platform_url);
    formData.append("publish_status", publish_status);
    if (image) {
      formData.append("image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${API_URL.MalaysiaSocialUpdate}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: formData,
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Response error:", responseData);
      throw new Error(
        responseData.apiStatus.message || "Failed to update vendor data"
      );
    }

    console.log("Response data:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error in vendorEditFunction:", error);
    throw error;
  }
};

export const MalysiaSocialActive = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.MalaysiaSocialActive}/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Toggle status error:", error);
    return { success: false, message: "Network error" };
  }
};

// editorpic List,

export const EditorPicList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.EditorPicImageList}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filter: "home",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};

// EditorPic create:

export const EditorPicCreate = async (image, main) => {
  try {
    const formData = new FormData();
    // formData.append("editor_image", image);
    formData.append("header_name", main);
    if (image) {
      formData.append("editor_image", image);
    }
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_BASE_URL}${API_URL.EditorPicCreate}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.apiStatus?.message || "Failed to create the EditorPic."
      );
    }

    return responseData;
  } catch (error) {
    console.error("Error in EditorPicCreate:", error);
    throw error;
  }
};

// EditorPic delete:

export const EditorPicDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `${API_BASE_URL}${API_URL.EditorPicDelete}/${id}`,
      {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Failed to delete product",
      };
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      message: "An error occurred while deleting the product",
    };
  }
};