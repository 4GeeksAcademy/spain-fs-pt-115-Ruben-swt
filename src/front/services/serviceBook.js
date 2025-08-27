const urlApi = import.meta.env.VITE_BACKEND_URL;

export const getBooks = async () => {
  try {
    const response = await fetch(`${urlApi}/api/books`, { method: "GET" });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: response.ok,
        error: data.msg || data.message || data.error || "E tu quen ere nano.",
      };
    }
    return {
      success: response.ok,
      data,
      status: response.status,
    };
  } catch (error) {
    return {
      susscess: false,
      error: error.message,
    };
  }
};

export const cerateBooks = async () => {
  const libros = [
    {
      title: "Cien años de soledad",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/7/7f/Cien_a%C3%B1os_de_soledad_%28book_cover%29.jpg",
      description: "Una saga familiar en el mítico pueblo de Macondo.",
      author_id: 1,
    },
    {
      title: "El amor en los tiempos del cólera",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/e/ef/Love_in_the_Time_of_Cholera.jpg",
      description:
        "Una historia de amor que supera el tiempo y las enfermedades.",
      author_id: 1,
    },
    {
      title: "La casa de los espíritus",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/e/ef/HouseOfTheSpirits.jpg",
      description: "Relato multigeneracional con realismo mágico.",
      author_id: 2,
    },
    {
      title: "Eva Luna",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/d/dc/Eva_Luna_%28novel%29.jpg",
      description: "La historia de una narradora con una vida extraordinaria.",
      author_id: 2,
    },
    {
      title: "Ficciones",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/6/65/Ficciones_%28first_edition%29.jpg",
      description: "Colección de cuentos sobre el infinito y lo irreal.",
      author_id: 3,
    },
    {
      title: "El Aleph",
      cover: "https://upload.wikimedia.org/wikipedia/en/3/38/Elaleph.jpg",
      description: "Relatos que exploran lo metafísico y lo filosófico.",
      author_id: 3,
    },
    {
      title: "La ciudad y los perros",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/5/5c/La_ciudad_y_los_perros.jpg",
      description: "Crítica al sistema militar en una academia de Lima.",
      author_id: 4,
    },
    {
      title: "Conversación en La Catedral",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/e/ed/Conversaci%C3%B3n_en_La_Catedral.jpg",
      description: "Retrato social y político del Perú.",
      author_id: 4,
    },
    {
      title: "Como agua para chocolate",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/f/fd/Como_agua_para_chocolate.jpg",
      description: "Una historia de amor y cocina con toques mágicos.",
      author_id: 5,
    },
    {
      title: "La ley del amor",
      cover: "https://pictures.abebooks.com/isbn/9780060925858-us-300.jpg",
      description: "Una novela multimedia sobre el amor y la reencarnación.",
      author_id: 5,
    },
    {
      title: "La muerte de Artemio Cruz",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/1/1d/La_muerte_de_Artemio_Cruz.jpg",
      description: "Un repaso crítico de la historia mexicana del siglo XX.",
      author_id: 6,
    },
    {
      title: "Aura",
      cover:
        "https://upload.wikimedia.org/wikipedia/en/4/4c/Aura_%28Carlos_Fuentes%29.jpg",
      description: "Una inquietante historia de amor y misterio.",
      author_id: 6,
    },
  ];
  try {
    const response = await Promise.all(
      libros.map(async (libro) => {
        const reponse = await fetch(`${urlApi}/api/books/${libro.author_id}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(libro),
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
