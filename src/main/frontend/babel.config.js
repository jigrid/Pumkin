module.exports = {
  presets: [
    ['@vue/app', {
      polyfills: [
        'es6.promise',
        'es6.symbol',
        'es7.object.entries',
      ],
      browserlist: [
        "> 1%",
        "last 2 versions",
        "not ie <= 8",
      ]
    }]
  ]
}