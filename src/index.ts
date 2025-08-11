import { MainApplication } from "./context";
import { EnumConfigKey } from "./interfaces/config";
import { EnumServiceKey } from "./services";

function main() {
  const app = new MainApplication({
    ApplicationName: "MyApp",
    ApplicationVersion: "1.0.0",
  });

  const store = app.getService(EnumServiceKey.StoreManager);

  store.set("info", {
    description: "This is a sample application",
    name: "SampleApp",
    version: "1.0.0",
  });

  console.log(`Application Name: ${JSON.stringify(store.get("info"))}`);

  app.config.watch(EnumConfigKey.ApplicationName).subscribe((name) => {
    console.log(`Application Name changed to: ${name}`);
  });
}

main();
