const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const deps = require("./package.json").dependencies;

module.exports = {
  entry: "./src/index.js",
  mode: "development",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: "/"
  },
  devServer: {
    port: 3000,
    historyApiFallback: true,
    hot: true
  },
   output: {
    publicPath: "auto", 
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader"
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"]
      }
    ]
  },
  resolve: {
    extensions: [".js", ".jsx"]
  },
  plugins: [
   new ModuleFederationPlugin({
    name: "host",
    filename: "remoteEntry.js",
    remotes: {
      chatApp: "chatApp@http://localhost:3001/remoteEntry.js",
      emailApp: "emailApp@http://localhost:3002/remoteEntry.js",
    },
    exposes: {
      "./Button": "./src/design-system/Button.jsx"
    },
    shared: {
      react: { singleton: true, eager: true, requiredVersion: deps.react },
      "react-dom": { singleton: true, eager: true, requiredVersion: deps["react-dom"] }
    }
  }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ]
};
