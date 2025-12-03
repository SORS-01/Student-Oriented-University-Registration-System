import React from "react";
import "./Login.css";
import {Link} from "react-router-dom";

// Import your images correctly (React cannot read relative paths like ../Images/... directly)
import SideImage from "../Images/Login Side Image.png";
import LoginLogo from "../Images/Login Logo.png";
import UserIcon from "../Icons/User.png";
import LockIcon from "../Icons/Lock.png";

function Login() {
    return (
        <div className="Login_Section">
            <div className="ImagesPanel">
                <img src={SideImage} alt="Side" width="90%" />
            </div>

            <div className="FormPanel">
                <div className="FormContainer">
                    <div className="LoginImageContainer">
                        <img src={LoginLogo} alt="Login Logo" width="55%" />
                    </div>

                    <form id="loginForm">
                        <div className="UsernameContainer">
                            <div>
                                <img src={UserIcon} alt="User Icon" width="30" height="30" />
                                <input type="text" name="username" placeholder="Username" required />
                            </div>
                        </div>

                        <div className="PasswordContainer">
                            <div>
                                <img src={LockIcon} alt="Lock Icon" width="30" height="30" />
                                <input type="password" name="password" placeholder="Password" required />
                            </div>
                        </div>

                        <div className="ForgetPasswordContainer">
                            <Link to="/forget-password">Forget Password?</Link>
                        </div>


                        <div className="SubmitContainer">
                            <input type="submit" value="Submit" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
