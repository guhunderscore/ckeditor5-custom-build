/* VERSION DEV & PROD */
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = async (env, argv) => {
  const { styles } = await import('@ckeditor/ckeditor5-dev-utils');
  const isProduction = argv.mode === 'production';
  const entry = isProduction ? './src/js/ckeditor5-custom.js' : './src/js/index.js';

  // Loader for CKEditor CSS themes
  const ckeditorCssLoaders = [
    isProduction
      ? MiniCssExtractPlugin.loader
      : {
          loader: 'style-loader',
          options: { injectType: 'singletonStyleTag' }
        },
    {
      loader: 'css-loader',
      options: { importLoaders: 1 }
    },
    {
      loader: 'postcss-loader',
      options: {
        postcssOptions: styles.getPostCssConfig({
          themeImporter: {
            themePath: require.resolve('@ckeditor/ckeditor5-theme-lark')
          },
          plugins: [
            require('postcss-import'),
            require('postcss-mixins'),
            require('postcss-nesting'),
            require('postcss-custom-properties')({ preserve: false }),
            require('autoprefixer')
          ],
          minify: isProduction
        })
      }
    }
  ];

  // Loader for common CSS
  const generalCssLoaders = isProduction
    ? [MiniCssExtractPlugin.loader, 'css-loader']
    : ['style-loader', 'css-loader'];

  return {
    entry: entry,
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: 'ckeditor.bundle.js',
      library: 'CustomEditor',
      libraryTarget: 'umd',
      libraryExport: 'default',
      clean: true
    },
    plugins: [
      ...(isProduction
        ? [
            new MiniCssExtractPlugin({
              filename: 'ckeditor.bundle.css'
            })
          ]
        : []),
      new HtmlWebpackPlugin({
        template: './index.html'
      })
    ],
    module: {
      rules: [
        {
          test: /\.js$/,
          use: {
            loader: 'babel-loader',
            options: { 
              presets: [
                [
                  '@babel/preset-env',
                  {
                    targets: '> 0.25%, not dead',
                    modules: false,
                    useBuiltIns: false
                  }
                ]
              ]
            }
          }
        },
        {
          // test: /ckeditor5-[^/\\]+[/\\]theme[/\\]styles[/\\].+\.css$/,
          test: /ckeditor5-[^/\\]+[/\\]theme[/\\].+\.css$/,
          use: ckeditorCssLoaders
        },
        {
          test: /\.css$/,
          // exclude: /ckeditor5-[^/\\]+[/\\]theme[/\\]styles[/\\].+\.css$/,
          exclude: /ckeditor5-[^/\\]+[/\\]theme[/\\].+\.css$/,
          use: generalCssLoaders
        },
        {
          test: /\.svg$/,
          use: ['raw-loader']
        }
      ]
    },
    resolve: {
      extensions: ['.js', '.css'],
    },
    mode: isProduction ? 'production' : 'development',
    optimization: {
      minimize: isProduction,
      concatenateModules: true,
      minimizer: [
        new TerserPlugin({
          extractComments: false,
          terserOptions: {
            compress: {
              drop_console: true,
              pure_funcs: ['console.log', 'console.info', 'console.debug'],
              passes: 2
            },
            output: {
              comments: false
            }
          }
        })
      ],
      usedExports: true
    },
    devServer: {
      static: { directory: path.join(__dirname, './') },
      port: 9000,
      hot: true,
      open: true,
      liveReload: true
    }
  };
};
