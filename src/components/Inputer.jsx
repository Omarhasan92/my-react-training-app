import { useState } from "react";
function Inputer() {
    const [ text, setTex ] = useState( "Fakirkaaga qor" );
    const hanleChange = ( e ) =>
    {
        setTex( e.target.value );
    };
    return (
        <div>
            <input type="text" onChange={ hanleChange } />
            <p>{ text }</p>
        </div>
    );
}
export default Inputer;