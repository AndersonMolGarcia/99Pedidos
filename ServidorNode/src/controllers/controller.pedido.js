import modelPedido from "../models/model.pedido.js";

function Listar(req, res) {
  // Query Params
  // http://localhost:3001/pedidos?status=A

  modelPedido.Listar(req.query.status, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(200).json(result);
    }
  });
}

function ListarId(req, res) {
  // URI Params --- o id esta definido na rota
  // http://localhost:3001/pedidos/3658 -----

  modelPedido.ListarId(req.params.id_pedido, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(Object.keys(result).length > 0 ? 200 : 404).json(result);
    }
  });
}

function InserirPedido(req, res) {

  modelPedido.InserirPedido(req.body, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(201).json(result);
    }
  });
}

function EditarPedido(req, res) {

  modelPedido.EditarPedido(req.params.id_pedido, req.body, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(200).json(result);
    }
  });
}

function ExcluirPedido(req, res) {

  modelPedido.ExcluirPedido(req.params.id_pedido, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(200).json(result);
    }
  });
}

function StatusPedido(req, res) {

  modelPedido.StatusPedido(req.params.id_pedido, req.body.status, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(200).json(result);
    }
  });
}

export default { Listar, ListarId, InserirPedido, EditarPedido, ExcluirPedido, StatusPedido };
