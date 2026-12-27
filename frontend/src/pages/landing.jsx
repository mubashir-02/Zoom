import React from 'react';
import "../App.css";
import { Link } from 'react-router-dom';

function Landing() {
    return ( 
        <div className="landingPageContainer">
            <nav>
                <div className="navHeader">
                    <h2>Apna Video Call</h2>
                </div>
                <div className="navList">
                    <p>Join as Guest</p>
                    <p>Register</p>
                    <div role="button">
                        <p>Login</p>
                    </div>
                </div>
            </nav>

            <div className="landingMainContainer">
                <div>
                    <h1 ><span style={{color:"#FF9839"}}>Connect</span>  with our loved ones</h1>

                    <p>Cover a distance by Apna Video Call</p>
                    <div className="" role="button">
                        <Link to="/home"> Get Started </Link>
                    </div>
                </div>
                <div>
                    <img src="/mobile.png" alt="" />
                </div>
            </div>
            
        </div>
     );
}

export default Landing;
