import "./pedido-editar.css";
import Navbar from "../../components/navbar/navbar";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";
import api from "../../services/api.js";
import AutoCompleteCliente from "../../components/autocomplete-cliente/autocomplete-cliente.jsx";
import {NumericFormat} from "react-number-format";

function PedidoEditar(props) {
  const { id_pedido } = useParams();
  const navigate = useNavigate();

  const [id_cliente, setIdCliente] = useState(0);
  const [nome_cliente, setNomeCliente] = useState("");
  const [dt_pedido, setDtPedido] = useState("");
  const [id_cond_pagto, setIdCondPagto] = useState(0);
  const [dt_entrega, setDtEntrega] = useState("");
  const [obs, setObs] = useState("");
  const [vl_total, setVlTotal] = useState(0);
  const [produtos, setProdutos] = useState([]);
  const [msg, setMsg] = useState("");
  
  const [cond_pagtos, setCondPagtos] = useState([]);
  const [lista_produtos, setListaProdutos] = useState([]);

  function AdicionarProduto() {
    const prod = {
      id_item: uuidv4(),
      id_produto: 0,
      descricao: "",
      qtd: 1,
      vl_unit: 0,
      vl_total: 0,
    };

    setProdutos([...produtos, prod]);
    //console.log(produtos);
  }

  function PesquisarProdutos() {
    // Fazer GET no servidor...
    api
      .get("/produtos")
      .then((retorno) => {
        if (retorno.status == 200) setListaProdutos(retorno.data);
        else {
          setMsg("Erro ao listar produtos");
          console.log(retorno);
        }
      })
      .catch((err) => {
        if (err.response) {
          if (err.response.data) setMsg(err.response.data);
          else {
            setMsg("Erro ao listar produtos");
            console.log(err);
          }
        }
      });
  }

  function handleDescricaoChange(id_produto, descricao, index) {
    const prod = [...produtos];

    prod[index].id_produto = id_produto;
    prod[index].descricao = descricao;

    setProdutos(prod);
  }

  function handleQtdChange(qtd, index) {
    const prod = [...produtos];

    prod[index].qtd = qtd;
    prod[index].vl_total = qtd * prod[index].vl_unit;

    setProdutos(prod);
  }

  function handleVlUnitChange(vl, index) {
    const prod = [...produtos];

    prod[index].vl_unit = vl;
    prod[index].vl_total = prod[index].qtd * vl;

    setProdutos(prod);
  }

  function CalculaTotal() {
    let total = 0;

    produtos.map((prod) => {
      total = total + prod.vl_total;
    });

    setVlTotal(total);
  }

  function ExcluirProduto(id_item) {
    const prod = [];

    produtos.map((p) => {
      if (p.id_item != id_item) {
        prod.push(p);
      }
    });

    setProdutos(prod);
  }

  function CarregarDadosPedido(id_ped) {
    if (id_ped > 0) {
      // editando
      api
        .get("/pedidos/" + id_ped)
        .then((retorno) => {
          setIdCliente(retorno.data.id_cliente);
          setNomeCliente(retorno.data.cliente);
          setDtPedido(retorno.data.dt_pedido.substring(0, 10)); // yyyy-mm-dd = pegando apenas os primeiros 10 caracteres
          setIdCondPagto(retorno.data.id_cond_pagto);
          setDtEntrega(retorno.data.dt_entrega.substring(0, 10));
          setObs(retorno.data.obs);

          setProdutos(retorno.data.itens);

        })
        .catch((err) => {
          console.log("--------->>> Erro ao carregar pedidos: " + err);
        })     

     
    } else {
      // inserindo
      setIdCliente(0);
      setNomeCliente("");
      setDtPedido(moment().format("yyyy-MM-dd"));
      setIdCondPagto(0);
      setDtEntrega(moment().format("yyyy-MM-dd"));
      setObs("");

      setProdutos([]);
    }
  }

  function PesquisarCondPagtos() {
    // Fazer GET no servidor...
    api
      .get("/condpagto")
      .then((retorno) => {
        if (retorno.status == 200) setCondPagtos(retorno.data);
        else {
          setMsg("Erro ao listar condição de pagamento");
          console.log(retorno);
        }
      })
      .catch((err) => {
        if (err.response) {
          if (err.response.data) setMsg(err.response.data);
          else setMsg("Erro ao listar condição de pagamento");
        }
      });
  }
  

  function SalvarDados() {
    //alert(id_pedido);
    const dados_pedido = {
      id_cliente: id_cliente,
      id_cond_pagto: id_cond_pagto,
      id_usuario: localStorage.getItem("sessionId"),
      dt_pedido: dt_pedido,
      dt_entrega: dt_entrega,
      vl_total: vl_total,
      itens: produtos,
    };

    if (id_pedido > 0) {
      // alteração
      api
        .put("/pedidos/" + id_pedido, dados_pedido)
        .then((retorno) => {
          if (retorno.status == 200) {
            navigate("/pedidos");
          } else {
            setMsg("Erro ao editar o pedido");
            console.log(retorno);
          }
        })
        .catch((err) => {
          if (err.response) {
            if (err.response.data.sqlMessage) {
              setMsg(err.response.data.sqlMessage);
            } else if (err.response.data){
              setMsg(err.response.data);
            } else {
              setMsg("Erro ao editar pedido");
            }
          }
        });
    } else {
      // Inserir
      console.log("--------------> cadastrar pedido");
      api
        .post("/pedidos", dados_pedido)
        .then((retorno) => {
          console.log(retorno);

          if (retorno.status == 201) navigate("/pedidos");
          else {
            setMsg("Erro ao cadastrar o pedido");
            console.log(retorno);
          }
        })
        .catch((err) => {
          if (err.response) {
            if (err.response.data.sqlMessage) 
              setMsg(err.response.data.sqlMessage)
            else if (err.response.data)
             setMsg(err.response.data);
          }else
            setMsg("Erro ao salvar pedido");
        });
    }
  }

  useEffect(() => {
    // disparado quando a página é carregada
    PesquisarProdutos();
    PesquisarCondPagtos();
    CarregarDadosPedido(id_pedido);
  }, []);

  useEffect(() => {
    // disparado sempre que a varável produto alterar o valor
    CalculaTotal();
  }, [produtos]);

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-page form-pedido-editar">
        <div className="row col-lg-6 offset-lg-3 ">
          <div className="col-12 mb-4 mt-2">
            <h2 className="d-inline">
              {id_pedido > 0 ? "Editar Pedido " + id_pedido : "Novo Pedido"}
            </h2>
          </div>

          <div className="col-md-8 mb-4">
            <label htmlFor="clientes" className="form-label">Cliente</label>
            <AutoCompleteCliente
              placeholder="Pesquisar clientes..."
              onClickId={setIdCliente}
              onClickNome={setNomeCliente}
              value={nome_cliente}
            />
          </div>

          <div className="col-md-4 mb-4">
            <label htmlFor="datavenda" className="form-label">
              Data Venda
            </label>
            <input
              type="date"
              id="datavenda"
              aria-describedby="datavenda"
              onChange={(e) => setDtPedido(e.target.value)}
              value={dt_pedido}
              className="form-control"
            />
          </div>

          <div className="col-md-8 mb-4">
            <label htmlFor="cond_pagto" className="form-label">
              Cond. Pagamento
            </label>
            <div className="form-control mb-2">
              <select
                name="cond_pagto"
                id="cond_pagto"
                onChange={(e) => setIdCondPagto(e.target.value)}
                value={id_cond_pagto}
              >
                <option value="0">Selecione a cond. pagto</option>
                {cond_pagtos.map((c) => {
                  return (
                    <option key={c.id_cond_pagto} value={c.id_cond_pagto}>
                      {c.cond_pagto}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <label htmlFor="dt_entrega" className="form-label">
              Previsão de Entrega
            </label>
            <input
              type="date"
              name="dt_entrega"
              id="dt_entrega"
              className="form-control"
              aria-describedby="dt_entrega"
              onChange={(e) => setDtEntrega(e.target.value)}
              value={dt_entrega}
            />
          </div>

          <div className="col-m12 mb-4">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Produto</th>
                  <th scope="col">Qtd</th>
                  <th scope="col">Valor Unit.</th>
                  <th scope="col">Valor Total</th>
                  <th scope="col"></th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((prod, index) => {
                  return (
                    <tr key={prod.id_item}>
                      <td>
                        <div className="form-control">
                          <select
                            name="produtos"
                            id="produtos"
                            value={prod.id_produto}
                            onChange={(e) =>
                              handleDescricaoChange(
                                e.target.value,
                                e.target[e.target.selectedIndex].text,
                                index
                              )
                            }
                          >
                            <option value="0">Selecione Produto</option>
                            {lista_produtos.map((p) => {
                              return (
                                <option key={p.id_produto} value={p.id_produto}>
                                  {" "}
                                  {p.descricao}{" "}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                      </td>
                      <td>                                            
                        <NumericFormat 
                          className="form-control" 
                          defaultValue={prod.qtd.toLocaleString("pt-br", {minimumFractionDigits: 0})} 
                          decimalSeparator=","
                          thousandSeparator="."
                          decimalScale={0}
                          placeholder=""
                          allowNegative={false}
                          onValueChange={(values) =>{
                            handleQtdChange(values.value, index)
                          }}
                          
                        />
                      </td>
                      <td>                        
                        <NumericFormat 
                          className="form-control"
                          defaultValue={prod.vl_unit.toLocaleString("pt-br", {minimumFractionDigits: 2})}
                          decimalSeparator=","
                          thousandSeparator="."
                          decimalScale={2}
                          placeholder=""
                          prefix="R$ "
                          onValueChange={(values) => {
                            handleVlUnitChange(values.value, index)
                          }}
                        />

                      </td>
                      <td>                                             
                        <NumericFormat 
                          className="form-control"
                          disabled
                          value={prod.vl_total.toLocaleString("pt-br", {minimumFractionDigits: 2})}
                          decimalSeparator=","
                          thousandSeparator="."
                          decimalScale={2}
                          placeholder=""
                          prefix="R$ "
                        />
                      </td>
                      <td>
                        <button
                          onClick={(e) => ExcluirProduto(prod.id_item)}
                          type="button"
                          className="btn btn-danger"
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {produtos.length == 0 ? (
              <div className="no-item"> Nenhum produto cadastrado</div>
            ) : null}
          </div>

          <div className="col-md-6">
            <button
              onClick={AdicionarProduto}
              type="button"
              className="btn btn-sm btn-primary"
            >
              Adicionar Produto
            </button>
          </div>

          <div className="col-md-6 text-end mb-5">
            <span className="me-4">Total Pedido:</span>
            <b>
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(vl_total)}
            </b>
          </div>

          <div className="col-12">
            <label htmlFor="obs" className="form-label">
              Obs
            </label>
            <textarea
              type="text"
              onChange={(e) => setObs(e.target.value)}
              value={obs}
              className="form-control"
              name="obs"
              id="obs"
            />
          </div>

          <div className="col-12 mt-3">
            {msg.length > 0 ? (
              <div className="alert alert-danger mt-4 text-center"> {msg}</div>
            ) : null}

            <div>
              <div className="d-flex justify-content-end">
                <Link
                  to="/pedidos"
                  type="button"
                  className="btn btn-outline-primary me-4"
                >
                  Cancelar
                </Link>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={SalvarDados}
                >
                  Salvar Dados
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PedidoEditar;
