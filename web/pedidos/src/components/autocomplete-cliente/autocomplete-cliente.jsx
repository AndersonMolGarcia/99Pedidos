import { useEffect, useState } from "react";
import "./autocomplete-cliente.css";
import api from "../../services/api.js";
import btnClear from "../../assets/clear.png";

function AutoCompleteCliente(props) {
  const [texto, setTexto] = useState("");
  const [lista_clientes, setListaClientes] = useState([]);

  function PesquisarClientes(busca) {

    if (busca.length > 0) {
      
      api
        .get(`/clientes?busca=${busca}`)
        .then((retorno) => {
          setListaClientes(retorno.data);          
        })
        .catch((err) => {
          alert("Erro ao consultar clientes");
          console.log("Erro ao listar clientes: " + err);
        });
    }


  }

  function Filtrar(e) {
    setTexto(e.target.value);
    PesquisarClientes(e.target.value);
  }

  function SelecionarItem(id, nome) {

    setTexto(nome);

    props.onClickId(id);
    props.onClickNome(nome);

    setListaClientes("");
  }

  function Clear() {
    setTexto("");
    props.onClickId(0);
    props.onClickNome("");
    setListaClientes([]);

  } 

  useEffect(() => {
    document.addEventListener('click', (e) => setListaClientes([]));
  }, []);

  useEffect(() =>{
    setTexto(props.value);
  },[props.value]);

  return (
    <div className="autocomplete">
      <input
        className="form-control input"
        
        type="text"
        onChange={Filtrar}
        placeholder={props.placeholder}
        value={texto}        
      />

      {
        texto.length > 0 ?

          <button className="autocomplete-clear" onClick={Clear}>
          <img src={btnClear} className="autocomplete-img"/>
          </button>

        : null
      }

      {lista_clientes.length > 0 ? 
        <div className="autocomplete-itens">
          {lista_clientes.map((cli) => {
            return <div 
                      className="autocomplete-item" 
                      onClick={(e) => SelecionarItem(cli.id_cliente, cli.nome) } 
                      key={cli.id_cliente} 
                      >

                      <b>{cli.nome}</b>
                      <br /> 

                  </div>
            
          })}
        </div>
       : null}
    </div>
  );
}

export default AutoCompleteCliente;
