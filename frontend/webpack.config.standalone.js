const path = require('path');
const webpack = require('webpack');
const dotenv = require('dotenv');
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

dotenv.config();

module.exports = {
    mode: 'development',
    devtool: 'cheap-module-source-map',
    entry: {
        index: path.resolve('./src/app/index.jsx'),
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/env', ['@babel/preset-react', { runtime: 'automatic' }]],
                },
            },
            {
                use: ['style-loader', 'css-loader'],
                test: /\.css$/,
            },
            {
                test: /\.(png|jpe?g|gif)$/i,
                loader: 'file-loader',
                options: {
                    outputPath: 'images',
                },
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: 'Vault Toolbox',
            filename: 'index.html',
            chunks: ['index'],
        }),
        new webpack.DefinePlugin({
            'process.env': JSON.stringify(process.env),
        }),
        new MonacoWebpackPlugin({
            languages: ['javascript'],
        }),
    ],
    resolve: {
        extensions: ['*', '.js', '.jsx'],
    },
    output: {
        filename: '[name].js',
        path: path.resolve(__dirname, 'dist-standalone'),
        clean: true,
    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist-standalone'),
        },
        compress: true,
        port: 3000,
        hot: true,
        open: true,
        historyApiFallback: true,
    },
};
