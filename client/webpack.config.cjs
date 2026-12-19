const PATH = require("node:path");
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './client/src/main.ts',
    module: {
        rules: [
            { test: /\.css$/i, use: ['style-loader', 'css-loader'] },
            { test: /\.(png|jpe?g|gif|svg)$/i, type: "asset/resource" },
            { 
                test: /\.ts$/,
                use: { 
                    loader: 'ts-loader', 
                    options: { configFile: 'tsconfig.json' }
                },
                exclude: /node_modules/ 
            }
        ]
    },
    resolve: {
        extensions: ['.ts', '.js']
    },
    output: {
        path: PATH.resolve(__dirname, "dist"),
        filename: "[name].[contenthash:8].js",
        clean: true,
        publicPath: "/"
    },
    plugins: [new HtmlWebpackPlugin({ template: './client/index.html' })],
    devServer: { 
        static: PATH.resolve(__dirname, 'dist'),
        historyApiFallback: true,  // serve the index.hmtl when 404
    }
}