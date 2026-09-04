const webpack = require("webpack");

module.exports = function(config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine"],
    files: [
      "tests/**/*.spec.ts"
    ],
    preprocessors: {
      "tests/**/*.spec.ts": ["webpack"]
    },
    webpack: {
      mode: "development",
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
    },
    reporters: ["progress", "junit"],
    junitReporter: {
      outputDir: "test-results",
      outputFile: "junit.xml",
      suite: "NativeScriptFirebaseSocialCameraMaps",
      useBrowserName: false
    },
    browsers: ["ChromeHeadless"],
    singleRun: true,
    autoWatch: false,
    concurrency: Infinity,
    plugins: [
      require("karma-jasmine"),
      require("karma-webpack"),
      require("karma-chrome-launcher"),
      require("karma-junit-reporter")
    ]
  });
};