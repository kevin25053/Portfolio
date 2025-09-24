import './About.css';
import React,{useState,useEffect,useMemo} from "react";
export default function About(){
    
    const lang_desc=[
        {id:"french",text:"Bonjour, je m'appelle ",text2:". Je suis "},
        {id:"english",text:"Hello, my name is ",text2:". I'am a "},
        {id:"german",text:"Hallo, mein Name ist",text2:", ich bin "}
];
const capable=[{position:"Web Developer"},
                {position:"ML Analyst"},
                {position:"Cloud Architect"},
                {position:"The IT GUY"}

];

    const [tindex,tetindex]=useState(0);
    const text = capable[tindex].position;
    const n = text.length;                 // number of characters
    const typeSpeed = 90;                  // ms per char (tweak)
    const pauseAfterType = 600;  
    const totalMs = n * typeSpeed + pauseAfterType;          // extra pause after typing
    const dur = (n * typeSpeed) / 1000;    // seconds

    useEffect(()=>{
        const id =setTimeout(()=>{
            tetindex((i)=>(i+1)%capable.length);
          
        },totalMs);
        return ()=> clearTimeout(id);
    }, [tindex,totalMs]);
    const typinganim= useMemo(
        ()=>`typing ${dur}s steps(${n}, end) 0s forwards,blink .75s step-end infinite`,
        [dur,n]
    );

const [index,setIndex]=useState(0);
    useEffect(() =>{
        const interval =setInterval(()=>{
            setIndex((prevIndex)=>(prevIndex+1)% lang_desc.length);
        },15000);
        return () => clearInterval(interval);
    }, []);

    return(
        <div className='backgabout' id='about'>
        <div className='texabout'>
        <h1 className='titabout'> {lang_desc[index].text} Kevin <br></br> 
        {lang_desc[index].text2}
        <span className='texchange' key={tindex} style={{
            ["--n"]: `${n}`,
            animation:typinganim
        }}>{
          capable[tindex].position
            }</span></h1>
        <p className='pabout'>I am an ambitious and curious individual, deeply inspired by the limitless possibilities of the tech industry. 
            My passion spans across artificial intelligence, web development, 
            and data analysis, as I continuously strive to expand my expertise and become the reliable “go-to” professional in IT. 
            Through consistent learning and practical application,
             I aim to harness technology to solve real problems and ultimately create meaningful impact in the world.</p>
        </div>
        
        </div>
    )
}