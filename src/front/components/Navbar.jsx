import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {

	const token = localStorage.getItem("token")
	const [isToken, setIsToken] = useState(false)

	useEffect(() => {
		if (token) { setIsToken(true) }
			
	}, [isToken, token])


	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				<div className="ml-auto">
					<Link to="/profil">
						<button className="btn btn-primary">Your User</button>
					</Link>
				</div>

				{!isToken ?
					<>
						<Link to={"/login"}>
							<button>Login</button>
						</Link>
						<Link to={"/sinup"}>
							<button>sin Up</button>
						</Link>
					</>
					:
					<button onClick={() =>{ localStorage.removeItem("token") , setIsToken(false)}}>log aut </button>
				}


			</div>
		</nav>
	)
}