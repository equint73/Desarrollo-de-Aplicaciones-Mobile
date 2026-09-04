const { resolve } = require("path");
module.exports = {
  entry: resolve(__dirname, "app/main.ts"),
  resolve: {
    extensions: [".ts", ".js"]
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/
      }
    ]
  }
};