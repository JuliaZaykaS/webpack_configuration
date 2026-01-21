import webpack from "webpack";
import { buildDevServer } from "./buildDevServer";
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildResolvers } from "./buildResolvers";
import { BuildOptions } from "./types/types";
import path from "path";

export function buildWebpack(options: BuildOptions): webpack.Configuration {
  const { mode, paths } = options;
  const isDev = mode === "development";

  return {
    // режим сборки development или production
    mode: mode ?? "development",
    // указываем точку входа в наше приложение (главный index.js файл)
    entry: paths.entry,
    // entry: path.resolve(__dirname, "src", "index.tsx"),
    // путь, куда будет происходить сборка и под каким именем
    output: {
      path: paths.output,
      filename: "[name].[contenthash].js", // лучше указывать название с хэшем, чтобы при новой сборке у пользователя перезаписывался кэш с новыми данными
      clean: true, // опция для очистки прошлых сборок при старте новой
    },
    // плагины
    plugins: buildPlugins(options),
    // подключение лоадеров
    module: {
      rules: buildLoaders(options),
    },
    resolve: buildResolvers(options),
    devtool: isDev ? "inline-source-map" : "source-map", // позволяет дебажить ошибки в коде, предоставляя понятный разработчику код (исходный)
    devServer: isDev ? buildDevServer(options) : undefined,
  };
}
