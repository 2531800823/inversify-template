import "reflect-metadata";
import { Config } from "./Config";
import { Container } from "inversify";
import { ServiceInstanceMapping, ServiceMapping } from "./services";
import { initServices } from "./initServices";
import { Configs } from "./interfaces/config";

export class MainApplication {
  private _config: Config<Configs>;
  private _container!: Container;

  constructor(initialConfig: Configs) {
    this._config = new Config<Configs>(initialConfig);
    this.initContainer();
  }

  getService<T extends keyof ServiceMapping>(
    key: T
  ): ServiceInstanceMapping[T] {
    return this._container.get(key);
  }

  initContainer() {
    this._container = new Container();
    initServices(this._container);
  }

  get config(): Config<Configs> {
    return this._config;
  }
}
