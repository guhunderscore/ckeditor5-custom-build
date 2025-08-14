const path = require('path');

module.exports = {
  entry: './src/js/ckeditor5-custom.js',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'ckeditor.bundle.js',
    library: 'CustomEditor',
    libraryTarget: 'umd',
    libraryExport: 'default',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [ '@babel/preset-env' ]
          }
        }
      },
      {
        test: /\.css$/i,
        use: [ 'style-loader', 'css-loader' ]
      },
      {
        test: /\.svg$/,
        use: [ 'raw-loader' ]
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.css'],
  },
  mode: 'production',
  optimization: {
    minimize: true
  },
    devServer: {
      static: {
        directory: path.join(__dirname, './'),
      },
      port: 9000,
      hot: true,
      open: true
    }
};



// const path = require('path');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const { styles } = require('@ckeditor/ckeditor5-dev-utils');

// module.exports = {
//   entry: './src/js/index.js',
//   output: {
//     path: path.resolve(__dirname, 'build'),
//     filename: 'ckeditor.bundle.js',
//     library: 'CustomEditor',
//     libraryTarget: 'umd',
//     libraryExport: 'default',
//     clean: true
//   },
//   plugins: [
//     new MiniCssExtractPlugin({
//       filename: 'ckeditor.bundle.css'
//     }),
//     new HtmlWebpackPlugin({
//       template: './index.html'
//     })
//   ],
//   module: {
//     rules: [
//       {
//         test: /\.js$/,
//         use: {
//           loader: 'babel-loader',
//           options: {
//             presets: [ '@babel/preset-env' ]
//           }
//         }
//       },
//       {
//         test: /ckeditor5-[^/\\]+[/\\]theme[/\\]styles[/\\].+\.css$/,
//         // use: [ MiniCssExtractPlugin.loader, 'css-loader' ]
//         use: [
//           // 'style-loader',
//           // {
//           //   loader: 'css-loader',
//           //   options: {
//           //     importLoaders: 1,
//           //   }
//           // },
//           {
//             loader: 'style-loader',
//             options: {
//               injectType: 'singletonStyleTag'
//             }
//           },
//           {
//             loader: 'css-loader',
//             options: {
//               importLoaders: 1
//             }
//           },
//           {
//             loader: 'postcss-loader',
//             options: {
//               postcssOptions: styles.getPostCssConfig({
//                 themeImporter: {
//                   themePath: require.resolve('@ckeditor/ckeditor5-theme-lark')
//                 },
//                 minify: true,
//                 config: true
//               })
//             }
//           }
//         ]
//       },
//       {
//         test: /\.css$/,
//         exclude: /ckeditor5-[^/\\]+[/\\]theme[/\\]styles[/\\].+\.css$/,
//         use: ['style-loader', 'css-loader']
//       },
//       {
//         test: /\.svg$/,
//         use: [ 'raw-loader' ]
//       }
//     ]
//   },
//   resolve: {
//     extensions: ['.js', '.css'],
//   },
//   mode: 'production',
//   optimization: {
//     minimize: true
//   },
//   devServer: {
//     static: {
//       directory: path.join(__dirname, './'),
//     },
//     port: 9000,
//     hot: true,
//     open: true,
//     liveReload: true
//   }
// };
