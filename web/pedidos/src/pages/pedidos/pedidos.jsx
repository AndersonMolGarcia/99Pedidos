import "./pedidos.css";
import Navbar from "../../components/navbar/navbar.jsx";
import { Link } from "react-router-dom";
import Pedido from "../../components/pedido/pedido.jsx";
import { useEffect, useState } from "react";
import api from "../../services/api.js";

function Pedidos(props) {

  const [pedidos, setPedidos] = useState([]);
  const [status, setStatus] = useState("");

  function consultarPedidos() {

    api
      .get("/pedidos?status=" + status)
      .then((retorno) => {
        setPedidos(retorno.data)
      })
      .catch((err) => {
        setPedidos([]);
        if (err.response) {
          console.log(err.response.data)
        }
        alert("Erro ao consultar os pedidos");
      })

  };

  useEffect(() => {
    consultarPedidos();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-page form-pedido">
        <div className="ms-4 d-flex justify-content-between">
          <div>
            <h2 className="d-inline">Pedidos</h2>
            <Link className="btn btn-success ms-5 mb-2" to="/pedidos/novo">
              Adicionar Pedido
            </Link>
          </div>

          <div>
            <div className="form-control d-inline me-3">
              <select name="status" id="status" onChange={(e) => setStatus(e.target.value) }>
                <option value="">Todos os Status</option>
                <option value="A">Aberto</option>
                <option value="F">Finalizado</option>
              </select>
            </div>

            <button className="btn btn-primary" onClick={consultarPedidos}>Filtrar</button>
          </div>
          
        </div>

        <div className="mt-5 ms-4 me-4">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Pedido</th>
                <th scope="col">Cliente</th>
                <th scope="col">Dt. Venda</th>
                <th scope="col">Status</th>
                <th scope="col">Valor Total</th>
                <th scope="col"></th>
              </tr>
            </thead>

            <tbody>
              {pedidos.map((ped) => {
                return (
                  <Pedido
                    key={ped.id_pedido}
                    id_pedido={ped.id_pedido}
                    cliente={ped.cliente}
                    dt_pedido={ped.dt_pedido}
                    status={ped.status}
                    status_descricao={ped.status_descricao}
                    vl_total={ped.vl_total}
                    atualizar_lista = {consultarPedidos}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Pedidos;
