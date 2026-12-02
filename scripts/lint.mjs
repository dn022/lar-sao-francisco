import ts from "typescript";

const configs = ["tsconfig.app.json", "tsconfig.node.json"];
const analisados = new Set();
for (const config of configs) {
  const { config: json, error } = ts.readConfigFile(config, ts.sys.readFile);
  if (error) throw new Error(ts.flattenDiagnosticMessageText(error.messageText, "\n"));
  const { fileNames } = ts.parseJsonConfigFileContent(json, ts.sys, ".");
  for (const arquivo of fileNames) {
    if (analisados.has(arquivo)) continue;
    analisados.add(arquivo);
    const source = ts.createSourceFile(arquivo, ts.sys.readFile(arquivo), ts.ScriptTarget.Latest, true);
    function visitar(node) {
      if (node.kind === ts.SyntaxKind.AnyKeyword) {
        const { line, character } = source.getLineAndCharacterOfPosition(node.getStart(source));
        console.error(`${arquivo}:${line + 1}:${character + 1} — substitua any por um tipo explícito.`);
        process.exitCode = 1;
      }
      ts.forEachChild(node, visitar);
    }
    visitar(source);
  }
}
