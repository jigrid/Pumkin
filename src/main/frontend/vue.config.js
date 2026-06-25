module.exports = {
    filenameHashing: true,
    configureWebpack: {
        devtool: 'source-map',
        performance: { //배포용 파일이 너무 크다는 경고 제거
            hints: false, // 혹은 'error' 대신 false로 설정하여 경고 끄기
            maxEntrypointSize: 512000,
            maxAssetSize: 512000
        }
    },
    devServer: {
        port: 3000,
        proxy: {
            '/wos': {
                target: 'http://localhost:8080',
                //target: 'https://10.141.221.38:8081/',
                ws: true,
                changeOrigin: true,
                onProxyReq: proxyReq => {
                    proxyReq.setHeader('x-mode', 'development');
                },
                cookieDomainRewrite: ''
            }
        },
        watchOptions: {
            aggregateTimeout: 200,
            poll: 1000
        },
        hot: true,
        public: 'http://localhost:3000/wos'
    },
    pages: {
        index: {
            entry: 'src/main.js',
            template: 'public/index.html',
            filename: 'index.html',
            title: "Pumkin"
        }
    },
    transpileDependencies: ['vuex-persist', 'vuetify'],
    productionSourceMap: false, // 나중에 false로
    publicPath: '/',
    outputDir: '../webapp/WEB-INF/static',
    indexPath: './html/index.html', // outputDir 경로 기준 ()
    assetsDir: './', //outputDir 경로 기준 (css, js, font 등)
    chainWebpack: config => {
        config.module.rules.delete('eslint');
    },
    css: {
        extract: {
            ignoreOrder: true, // 빌드 시 CSS 순서 충돌 경고를 무시합니다.
        }
    },
};
