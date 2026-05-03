import express from "express";

const app = express();
const port = process.env.PORT || 8080;

app.get("/", (_request, response) => {
  response.status(200).json({
    ok: true,
    fixture: "opc-node-express-root-fixture",
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`OPC Node Express fixture listening on ${port}`);
});
