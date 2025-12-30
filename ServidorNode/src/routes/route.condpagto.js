import { Router } from "express";
import controllerCondpagto from "../controllers/controller.condpagto.js";

const routeCondPagto = Router();

routeCondPagto.get("/condpagto", controllerCondpagto.Listar);


export default routeCondPagto;
