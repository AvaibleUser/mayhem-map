import * as mongoose from "mongoose";

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error("Missing MONGO_URI in environment variables");
}

mongoose
  .connect(mongoUri, { autoIndex: true, ignoreUndefined: true })
  .then(() => {
    console.log("Conectado a la base de datos");
  })
  .catch((err: Error) => {
    console.error(
      `Hubo un error al conectar a la base de datos: ${err.message}`
    );
    process.exit(1);
  });
