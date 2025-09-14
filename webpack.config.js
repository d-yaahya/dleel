const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/js/index.js', // ملف البداية للمشروع
  output: {
    filename: 'bundle.js', // اسم الملف المجمع
    path: path.resolve(__dirname, 'dist'), // مجلد الإخراج
    clean: true, // حذف الملفات القديمة في dist عند كل build
  },
  mode: 'development', 
    devServer: {
    static: {
        directory: path.resolve(__dirname, 'dist'),
    },
    port: 3030,
    open: true,
    hot: true,
    watchFiles: ['src/**/*'], // هذا مهم جداً للتحديث التلقائي
    },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', 
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {

        test: /\.scss$/i,
        use: [
          'style-loader',   
          'css-loader',     
          'sass-loader'     
        ],
      },
      {
      test: /\.(woff(2)?|ttf|otf|eot)$/,
      type: 'asset/resource',
      generator: {
        filename: 'fonts/[name][ext]', 
            }
        },
        {
        test: /\.(png|jpe?g|gif|svg)$/i,  
        type: 'asset/resource', 
        generator: {
            filename: 'images/[hash][ext][query]' 
        }
        },
        {
          test: /\.html$/i,
          loader: 'html-loader',
        }
    ],
  },
};
