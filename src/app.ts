import { yarg } from "./config/plugins/args.plugin";
import { RunOptions, ServerApp } from "./presentation/server-app";

//Funcion anonima autoinvocada
(async() => {
 await main();
})();

async function main() {
  const { b: base, l: limit, s: showTable, n: fileName, d: destinationPath } = yarg;
  ServerApp.run({ base, limit, showTable, fileName, destinationPath } as RunOptions);
};
 