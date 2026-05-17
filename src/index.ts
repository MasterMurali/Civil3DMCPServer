import dotenv from "dotenv";

dotenv.config();

import app from "./server";

app.listen(3847, () => {
  console.log("MCP Server running on port 3847");
});
