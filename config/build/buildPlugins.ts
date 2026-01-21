import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import path from "path";
import { Configuration, DefinePlugin } from "webpack";
import webpack from "webpack";
import { BuildOptions } from "./types/types";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";

export function buildPlugins(options: BuildOptions): Configuration["plugins"] {
  const { mode, paths, analyzer, platform } = options;
  const isDev = mode === "development";
  const isProd = mode === "production";

  const plugins: Configuration["plugins"] = [
    // подставляет скрипты из бандла в главный html файл
    new HtmlWebpackPlugin({
      template: paths.html,
      favicon: path.resolve(paths.public, "favicon.ico"),
    }),
    // для замены переменных на значения, переданные на этапе сборки
    new DefinePlugin({
      __PLATFORM__: JSON.stringify(platform),
    }),
  ];

  if (isDev) {
    plugins.push(
      // для отображения прогресса сборки приложения в дев режиме
      new webpack.ProgressPlugin(),
    );
    plugins.push(
      // для проверки ts-типов в реальном времени,чтобы не нагружать сборку
      new ForkTsCheckerWebpackPlugin(),
    );
    plugins.push(
      // для отображения изменений в коде без перезагрузки страницы
      new ReactRefreshWebpackPlugin(),
    );
  }

  if (isProd) {
    plugins.push(
      // для вынесения файлов со стилями отдельно от скриптов
      new MiniCssExtractPlugin({
        filename: "css/[name].[contenthash:8].css",
        chunkFilename: "css/[name].[contenthash:8].css",
      }),
    );
    plugins.push(
      // для копирования статических файлов из папки public в сборку
      new CopyPlugin({
        // каждую папку нужно прописывать отдельно, чтобы файлы не располагались в общей куче
        //
        patterns: [
          {
            from: path.resolve(paths.public, "files"),
            to: path.resolve(paths.output, "files"),
          },
        ],
      }),
    );
  }

  if (analyzer) {
    plugins.push(new BundleAnalyzerPlugin());
  }

  return plugins;
}
