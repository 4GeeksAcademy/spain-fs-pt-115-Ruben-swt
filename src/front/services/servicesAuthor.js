const urlApi = import.meta.env.VITE_BACKEND_URL;

export const getAuthor = async () => {
  try {
    const response = await fetch(`${urlApi}/api/author`, {
      method: "GET",
    });
    const data = await response.json();

    if (!response.ok) {
      return {
        success: response.ok,
        error:
          data.msg || data.message || data.error || "Error no identificado",
      };
    }
    return {
      success: response.ok,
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

export const createAuthors = async () => {
  const autores = [
    { complete_name: "Gabriel García Márquez" },
    { complete_name: "Isabel Allende" },
    { complete_name: "Jorge Luis Borges" },
    { complete_name: "Mario Vargas Llosa" },
    { complete_name: "Laura Esquivel" },
    { complete_name: "Carlos Fuentes" },
  ];
  
  
  try {
    const responses = await Promise.all(
      autores.map(async (author) => {
        const response = await fetch(`${urlApi}/api/author`, {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(author),
        });
        
       
        if (!response.ok) {

          return {
            success: false,
            error:
              data.msg || data.message || data.error || "Error no identificado",
          };
        }

        
      })
    );

    return {
          success: true,
        };

  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};
