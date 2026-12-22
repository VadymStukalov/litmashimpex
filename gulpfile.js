const { src, dest, watch, parallel, series } = require("gulp");

const scss = require("gulp-sass")(require("sass"));
const concat = require("gulp-concat");
const browserSync = require("browser-sync").create();
const uglify = require("gulp-uglify-es").default;
const autoprefixer = require("gulp-autoprefixer");
const imagemin = require("gulp-imagemin");
const webp = require("gulp-webp");
const del = require("del");
const include = require("gulp-include");
const webpHTML = require("gulp-webp-html");
// const webpCss = require("gulp-webp-css");

function browsersync() {
  browserSync.init({
    server: {
      baseDir: "app/",
    },
  });
}

function cleanDist() {
  return del("dist");
}

function pages() {
  return src("app/pages/*.html")
    .pipe(
      include({
        includePaths: "app/components",
      })
    )
    .pipe(dest("app"))
    .pipe(browserSync.stream());
}

// function images() {
//   return src("app/images/**/*")
//     .pipe(webp({ quality: 85 }))
//     .pipe(dest("app/images"))
//     .pipe(src("app/images/**/*"))
//     .pipe(
//       imagemin([
//         imagemin.gifsicle({ interlaced: true }),
//         imagemin.mozjpeg({ quality: 85, progressive: true }),
//         imagemin.optipng({ optimizationLevel: 3 }),
//         imagemin.svgo({
//           plugins: [{ removeViewBox: true }, { cleanupIDs: false }],
//         }),
//       ])
//     )
//     .pipe(dest("dist/images"));
// }

function images() {
  return src("app/images/**/*").pipe(dest("dist/images"));
}

function scripts() {
  return src(["node_modules/jquery/dist/jquery.js", "app/js/main.js"])
    .pipe(concat("main.min.js"))
    .pipe(uglify())
    .pipe(dest("app/js"))
    .pipe(browserSync.stream());
}

function styles() {
  return src([
    "app/scss/style.scss",
    "node_modules/animate.css/animate.min.css",
  ])
    .pipe(scss({ outputStyle: "compressed" }))
    .pipe(concat("style.min.css"))
    .pipe(
      autoprefixer({
        overrideBrowserslist: ["last 10 version"],
        grid: true,
      })
    )
    .pipe(dest("app/css"))
    .pipe(browserSync.stream());
}

// function build() {
//   return src(
//     [
//       "app/css/style.min.css",
//       "app/fonts/**/*",
//       "app/js/main.min.js",
//       "app/**/*.html",
//     ],
//     { base: "app" }
//   ).pipe(dest("dist"));
// }

function build() {
  return src(
    [
      "app/css/style.min.css",
      "app/fonts/**/*",
      "app/js/main.min.js",
      "app/favicon.ico",
      "app/*.html",
      "app/ru/*.html",

      "!app/ind.html",
      "!app/page.html",
      "!app/ru/page.html",
      "!app/gpc.html",
      "!app/retina-1x2x.html",
      "!app/ru/furan_copy.html",
    ],
    { base: "app" }
  ).pipe(dest("dist"));
}

function copySitemap() {
  return src("sitemap.xml").pipe(dest("dist"));
}

function watching() {
  watch(["app/scss/**/*.scss"], styles);
  watch(["app/js/**/*.js", "!app/js/main.min.js"], scripts);
  watch(["app/components/*"], pages);
  watch(["app/*.html", "app/ru/*.html"]).on("change", browserSync.reload);
}

exports.styles = styles;
exports.pages = pages;
exports.watching = watching;
exports.browsersync = browsersync;
exports.scripts = scripts;
exports.images = images;
exports.cleanDist = cleanDist;

exports.build = series(
  cleanDist,
  parallel(styles, scripts),
  images,
  build,
  copySitemap
);
exports.default = parallel(styles, scripts, browsersync, pages, watching);
