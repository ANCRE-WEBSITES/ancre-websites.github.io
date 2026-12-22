source "https://rubygems.org"

# Même version de Jekyll et mêmes plugins que GitHub Pages
gem "github-pages", group: :jekyll_plugins

# Nécessaire pour « jekyll serve » avec Ruby 3 et plus
gem "webrick", "~> 1.8"

# Ces bibliothèques ne sont plus fournies d'office à partir de Ruby 3.4 :
# sans elles, « bundle exec jekyll serve » s'arrête avec « cannot load such file ».
# Elles sont sans effet sur les versions de Ruby plus anciennes.
gem "csv"
gem "base64"
gem "bigdecimal"
gem "logger"

# Windows : données de fuseaux horaires (sans effet sur Mac et Linux)
gem "tzinfo-data", platforms: %i[mingw x64_mingw mswin jruby]
