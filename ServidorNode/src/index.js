import express from "express";
import cors from "cors";
import basicAuth from "express-basic-auth";
import routeCliente from "./routes/route.cliente.js";
import routeProduto from "./routes/route.produto.js";
import routeCondPagto from "./routes/route.condpagto.js";
import routeDashboard from "./routes/route.dashboard.js";
import routePedido from "./routes/route.pedido.js";


const app = express();

app.use(express.json());
app.use(cors());

app.use(routeCliente);
app.use(routeProduto);
app.use(routeCondPagto);
app.use(routeDashboard);
app.use(routePedido);


app.use(basicAuth({
    authorizer: function(usuario, senha) {
        return basicAuth.safeCompare(usuario, '99coders') && basicAuth.safeCompare(senha, '12345');
    }
}));

app.listen(3001, function() {
    console.log("Servidor rodando na porta: 3001");
});



