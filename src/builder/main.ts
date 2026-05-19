import { DocumentBuilder } from "./DocumentBuilder";

const builder = new DocumentBuilder();
const output = builder
  .addHeader("ACME Corporation — Report")
  .addBody("Quarterly performance increased by 12%.")
  .addFooter("--- Confidential ---")
  .build();

console.log(output);

console.log("\n--- Порядок викликів не впливає на результат ---\n");

const reordered = new DocumentBuilder()
  .addFooter("--- Confidential ---")
  .addBody("Quarterly performance increased by 12%.")
  .addHeader("ACME Corporation — Report")
  .build();

console.log(reordered);
console.log("\nОднаковий результат:", output === reordered);
