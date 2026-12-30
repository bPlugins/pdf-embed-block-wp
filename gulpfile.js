const path = require("path");
const { Transform } = require("stream");
const gulp = require("gulp");
const gulpZip = require("gulp-zip").default;

const slug = "pdf-embed-block";

// Everything that goes into the installable plugin. Hidden files are left out.
const files = [
  "build/**/*",
  "includes/**/*",
  "languages/**/*",
  "vendor/**/*",
  "index.php",
  "readme.txt",
  "uninstall.php",
  "!**/*.map"
];

// WordPress expects all files inside one folder named after the plugin.
const intoPluginFolder = () =>
  new Transform({
    objectMode: true,
    transform(file, _, done) {
      file.path = path.join(file.base, slug, file.relative);
      done(null, file);
    }
  });

exports.zip = () =>
  gulp
    .src(files, { base: ".", nodir: true, encoding: false }) // gulp 5 breaks images without encoding: false
    .pipe(intoPluginFolder())
    .pipe(gulpZip(`${slug}.zip`))
    .pipe(gulp.dest("."));
