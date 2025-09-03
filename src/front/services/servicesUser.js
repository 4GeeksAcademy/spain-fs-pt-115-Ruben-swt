const urlApi = import.meta.env.VITE_BACKEND_URL;

export const getUser = async () => {
  try {
    const response = await fetch(`${urlApi}/api/users/profile`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }

    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};
export const createUser = async (newUser) => {
  try {
    const response = await fetch(`${urlApi}/api/users`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};


export const loginUser = async (user) => {
  try {
    const response = await fetch(`${urlApi}/api/users/login`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        succes: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
      token: data.token,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};
// -----------------------------------------------------------------------------
// favorites

export const getFavorite = async () => {
  try {
    const response =await  fetch(`${urlApi}/api/favorites`,{
      method:"GET",
      headers: {
        "Content-Type": "application",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      }
    });

    const data =await response.json();

    if (!response.ok){
      return{
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",

      };
    }

    return {
      success: true,
      data,
      status: response.status,
    }

  } catch (error) {
    return{
    success: false,
    error: error.message,
  }}
};
export const NewBookFavorite = async (bookID)=>{
  try {
    const response = await fetch(`${urlApi}/api/favorites/book/${bookID}`,{
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
    });
    const data = await response.json();
     if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export const NewAuthorFavorite = async (AuthorID)=>{
  try {
    const response = await fetch(`${urlApi}/api/favorites/author/${AuthorID}`,{
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      
    });
    const data = await response.json();
     if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export const deleteBookFavorite = async (bookID)=>{
  try {
    const response = await fetch(`${urlApi}/api/favorites/book/${bookID}`,{
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      }
    });
    const data = await response.json();
     if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export const deleteAuthorFavorite = async (authorID)=>{
  try {
    const response = await fetch(`${urlApi}/api/favorites/book/${authorID}`,{
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      }
    });
    const data = await response.json();
     if (!response.ok) {
      return {
        success: false,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }

 

} 

export const uploadImge = async (file) => {
  const formData =new FormData()
  formData.append("file",file)

  const response = await fetch(`${urlApi}/api/users/upload-img`, {
    method: "POST",
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    body: formData
  })
  const data =await response.json()
  return data 
}