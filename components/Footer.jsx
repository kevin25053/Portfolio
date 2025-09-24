import './Footer.css';
import { FaLinkedin, FaGithub} from "react-icons/fa";
import {SiWhatsapp} from "react-icons/si";
import {MdEmail} from "react-icons/md";

export default function Footers(){
    const phone_int= "27613151552";
    const msg= encodeURIComponent("Hi Kevin! I saw your portfolio and I would like to discuss...");
    const email="kevinnmdc28@gmail.com";
    const subject= encodeURIComponent("Enquiring More From Your Portfolio");
    const body=encodeURIComponent("Dear Kevin, \n\n I'd like to connect...");

    return(
        <div className='footer' id="contact">
            <div className='leftfooter'><h1>My Logo</h1></div>
            <div className='rightfooter'>
                <div className='contact'>
                    <a href="https://www.linkedin.com/in/kevin-muhirwa-ndagijimana-516a861b2/" target="_Kevin" title='LinkedIn'><FaLinkedin/></a>
                    <a href="https://github.com/kevin25053/" target="_Kevin" title='Github'><FaGithub/></a>
                    <a href={`https://wa.me/${phone_int}?text=${msg}`} target="_Kevin" title="WhatsApp"><SiWhatsapp/></a>
                    <a href={`mailto:${email}?subject=${subject}&body=${body}`} target="_Kevin" title="Email" ><MdEmail/></a>
                    
                    
                </div>
                <div className='copyrightdesc'> copyright 2025 Kevin Ndagijimana. All Rights Reserved</div>
            </div>
        </div>
    )

}