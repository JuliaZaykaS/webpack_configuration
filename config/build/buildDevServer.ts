import { type Configuration as DevServerConfiguration } from "webpack-dev-server";
import { BuildOptions } from "./types/types";

export function buildDevServer(options: BuildOptions): DevServerConfiguration {
  return {
    port: options.port ?? 3000,
    open: true,
    // если раздавать статику через nginx, то надо делать проксирование на index.html
    historyApiFallback: true, // для корректной работы роутера в рамках дев сервера
    hot: true, // для обновления кода без перезагрузки страницы в режиме разработки
  };
}
