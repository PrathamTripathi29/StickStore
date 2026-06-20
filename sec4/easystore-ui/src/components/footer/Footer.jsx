import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
// import styled from "styled-components";
import "./footer.css";
// import EazyButton from "../EazyButton";

// const H1 = styled.h1`
//     color: #5b21b6;
//     text-align: center;
// `
export default function Footer() {
     return (
        <>
            {/* <H1>Demo od styled components from footer</H1>
            <EazyButton $primary>Submit</EazyButton> */}
            <footer className="footer">
                Built with
                <FontAwesomeIcon 
                    icon={faHeart}
                    className="footer-icon"
                    aria-hidden="true"
                />
                by
                <a href="https://eazybytes.com/" target="_blank" rel="noreferrer">eazybytes</a>
            </footer>
        </>
     );
}