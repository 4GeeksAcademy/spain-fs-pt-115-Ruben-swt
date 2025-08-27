import { Outlet } from "react-router-dom"
import { getBooks } from "../services/serviceBook";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";
import { getAuthor } from "../services/servicesAuthor";
import { getFavorite } from "../services/servicesUser";
export default function RootLayout() {

    const { dispatch } = useGlobalReducer()

    
    const getBooksApi = async () => {
        const dataApi = await getBooks();
        if (dataApi.success) {
            dispatch({
                type: "add_books",
                payload: dataApi.data
            })
        }
    }
    const getAuthorApi = async () => {
        const response = await getAuthor()
        if (response.success) {
            dispatch({
                type: "add_author",
                payload: response.data

            })
        }
    }
    const getFavoritesApi = async () => {
        const token = localStorage.getItem("token");
        if (!token) return
        
        
        const response = await getFavorite()
        if (response.success) {
            dispatch({
                type: "add_favorites",
                payload: response.data,
            })
        }
    }

    useEffect(() => {
        getBooksApi();
        getAuthorApi();
        getFavoritesApi();

    }, [])
    return (
        <Outlet />
    )
}