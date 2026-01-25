import {useNavigate} from "react-router";

export const Arts = () => {
    const imgStyle = {
        maxWidth: '33.3%',
        cursor: 'pointer'
    }
    const navigate = useNavigate();
    
    return (
        <>
            <div className="d-flex flex-wrap">
                <img src={require("../assets/aa1.png")} alt='aa1' style={imgStyle} onClick={() => {navigate('arts/1');}}/>
                <img src={require("../assets/aa2.png")} alt='aa2' style={imgStyle} onClick={() => {navigate('arts/2');}}/>
                <img src={require("../assets/aa3.png")} alt='aa3' style={imgStyle} onClick={() => {navigate('arts/3');}}/>
                <img src={require("../assets/aa4.png")} alt='aa4' style={imgStyle} onClick={() => {navigate('arts/4');}}/>
                <img src={require("../assets/aa5.png")} alt='aa5' style={imgStyle} onClick={() => {navigate('arts/5');}}/>
            </div>
        </>
    )
}