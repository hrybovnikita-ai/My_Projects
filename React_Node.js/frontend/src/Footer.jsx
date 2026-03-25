import { useState } from "react";
import "./App.css";

function Footer() {
    return (
       <footer className="main-footer">
        <p>@ Hello</p>


        <div className="footer-main">
            <h1>Companies</h1>

            <div className="company-list">
            <p>Google</p>
            <p>Apple</p>
            <p>Amazon</p>
            <p>Microsoft</p>
            <p>Yahoo</p>
            <p>PayPal</p>
            <p>Spotify</p>
            <p>Figma</p>
            <p>Adobe</p> 
            <p>FaceBook</p>
            <p>Netflix</p>
            <p>YouToube</p> 
            </div>
        </div>

        <div className="company-apps">
        <h2>Contacts:</h2>
            <a>Telegram</a>
            <a>Youtube</a>
            <a>FaceBook</a>
            <a>Twitter</a>
            <a>Instagram</a>
        </div>
       </footer>
    )
}

export default Footer;