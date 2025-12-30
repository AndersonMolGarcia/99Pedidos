import { Router } from "express";
import ControllerDashboard from "../controllers/controller.dashboard.js";


const routeDashboard = Router();

routeDashboard.get("/dashboard/clientes", ControllerDashboard.DashboardClientes);
routeDashboard.get("/dashboard/vendas", ControllerDashboard.DashboardVendas);
routeDashboard.get("/dashboard/produtos", ControllerDashboard.DashboardProdutos);
routeDashboard.get("/dashboard/cidades", ControllerDashboard.DashboardCidades);

export default routeDashboard;
