import { useEffect, useState } from "react";
import { getBooks } from "../services/serviceBook";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { deleteBookFavorite, getFavorite, NewAuthorFavorite, NewBookFavorite } from "../services/servicesUser";



export const Card = () => {
  const { store, dispatch } = useGlobalReducer();

  if (!store.books.length) {
    return <div>Loading...</div>;
  }
  console.log(store.favorites?.books);

  const handleAddToFavorites = async (id) => {

    const bookForFavorite = store.favorites.books.some(
      (favBook) => favBook.id === id
    );


    if (!bookForFavorite) {
      await NewBookFavorite(id);
    } else {
      await deleteBookFavorite(id)
    }
    const response = await getFavorite()
    if (response.success) {
      dispatch({
        type: "add_favorites",
        payload: response.data,
      })
    }
  }

  return (

    <>
      {store.books.map((book) => (
        <div className="card" style={{ width: 280, flex: '0 0 auto' }}>
          <div key={book.id}>
            <h1>{book.title}</h1>
            <img src={book.cover} />
            <p>{book.description}</p>
            <p><strong>Author:</strong> {book.author}</p>
            <button
              type="button"
              onClick={() => handleAddToFavorites(book.id)}
              style={{
                backgroundColor: store.favorites?.books?.some(favBook => favBook.id === book.id) ? "red" : "gray",
              }}
            >
              {store.favorites?.books?.some(favBook => favBook.id === book.id)
                ? "Eliminar de favoritos"
                : "Agregar a favoritos"}
            </button>

          </div>
        </div>))}

    </>
  )
}