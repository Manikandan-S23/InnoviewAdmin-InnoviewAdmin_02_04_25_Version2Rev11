module.exports = {
  module: {
    rules: [
      {
        test: /\.svg$/,
        oneOf: [
          {
            issuer: /\.[jt]sx?$/,
            use: [
              {
                loader: "@svgr/webpack",
              },
            ],
          },
          {
            use: "file-loader", // Fallback to file-loader for other cases
          },
        ],
      },
    ],
  },
//   devServer: {
//   proxy: {
//     "/internaluser": {
//       target: "https://dummy.innotrat.in",
//       changeOrigin: true,
//       secure: false
//     }
//   }
// }

};
