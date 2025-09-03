import { useEffect, useState } from "react";
import { getUser, uploadImge } from "../services/servicesUser";
export const ProfileUser = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);

    const [file, setFile] = useState(null);

    console.log(file);




    const handelClick = async () => {
        await uploadImge(file)
        await getUserApi()
        setFile(null)
    }
    const getUserApi = async () => {
        const response = await getUser();
        console.log(response.data);

        if (response.success) {
            setUser(response.data);
        } else {
            setError(response.error);
        }
    };


    useEffect(() => {


        getUserApi();
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!user) {
        return <div>Loading...</div>;
    }

    console.log();


    return (
        <div className="card" style={{ width: 380, flex: '0 0 auto' }}>
            <div>
                <h1>{user.username}</h1>
            </div>

            {/* Robot emoji as profile picture */}
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handelClick} >Guardar</button>
            {user.img ?
                <img src={user.img} />
                : <div style={{
                    fontSize: '100px',
                    textAlign: 'center',
                    marginBottom: '1rem'
                }}>
                    🤖
                </div>}

            {/* email*/}
            <p><strong>Email:</strong> {user.email}</p>

            {/* Favorite Books */}
            <div>
                <h3>Favorite Books</h3>
                {user.favorite_books && user.favorite_books.length > 0 ? (
                    <ul>
                        {user.favorite_books.map((book, index) => (
                            <li key={index}>{book.title}</li>
                        ))}
                    </ul>
                ) : (
                    <p>No favorite books</p>
                )}
            </div>

            {/* Favorite Authors */}
            <div>
                <h3>Favorite Authors</h3>
                {user.favorite_author && user.favorite_author.length > 0 ? (
                    <ul>
                        {user.favorite_author.map((author, index) => (
                            <li key={index}>{author.name}</li>
                        ))}
                    </ul>
                ) : (
                    <p>No favorite authors</p>
                )}
            </div>
        </div>
    )
}