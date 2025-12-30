import modelDashboard from "../models/model.dashboard.js";

function DashboardClientes(req, res) {

    modelDashboard.DashboardClientes((err, result) => {
        if (err) {
            res.status(500).send(err)
        }else{
            res.status(200).json(result)
        }
    })


};

function DashboardVendas(req, res) {

    modelDashboard.DashboardVendas((err, result) => {
        if (err) {
            res.status(500).send(err)
        }else {
            res.status(200).json(result)
        }
    })
};


function DashboardProdutos(req, res) {

    modelDashboard.DashboardProdutos((err, result) => {
        if (err) {
            res.status(500).send(err)
        }else {
            res.status(200).json(result)
        }
    })
};

function DashboardCidades(req, res) {

    modelDashboard.DashboardCidades((err, result) => {
        if (err) {
            res.status(500).send(err)
        }else {
            res.status(200).json(result)
        }
    })
};




export default { DashboardClientes, DashboardVendas, DashboardProdutos, DashboardCidades };