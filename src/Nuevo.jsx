import {useState} from 'react';

function Nuevo(){

    const [contador,setContador]=useState(0);
    
    const sumar = () => {
        setContador(contador+1);
    }

    const restar = () => {       
        setContador(contador-1);    
    }  
                          
    return(
        <div>
            <h1>contador de Hector Chambi</h1>
            <h2>{contador}</h2>

            <button onClick={sumar}>
                Click para auemtar el contador
            </button>

            <button onClick={restar}>
                Click para disminuir el contador
            </button>

            
        </div>
    );
}
export default Nuevo;