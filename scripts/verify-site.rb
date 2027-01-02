require "cgi"
require_relative "recipe-quality"
require "json"
require "github-pages"

root = File.expand_path("..", __dir__)
site = Jekyll::Site.new(Jekyll.configuration("source" => root, "destination" => File.expand_path(ARGV.fetch(0, "_site"), root)))
site.read
# Assert the deployment path independently of relative_url so a configuration
# regression cannot make both the generated links and their expectations wrong.
abort "Incorrect GitHub Pages baseurl" unless site.config["baseurl"] == "/recipe-book"
recipes = site.collections.fetch("recipes").docs
abort "No recipes found" if recipes.empty?

read_output = lambda do |path|
  abort "Missing or empty output: #{path}" unless File.file?(path) && File.size?(path)
  File.read(path)
end

# Kramdown is already a Jekyll dependency; parse HTML to respect nested sections.
descendants = lambda do |node|
  [node] + node.children.flat_map { |child| descendants.call(child) }
end
text_of = lambda do |cell|
  next "" unless cell
  descendants.call(cell).map do |node|
    case node.type
    when :text then node.value
    when :entity then node.value.code_point.chr(Encoding::UTF_8)
    end
  end.join
end
string_fields = %w[url title_en title_ja genre]
array_fields = %w[ingredients_en ingredients_ja]
valid_field = lambda do |field, value|
  nonempty_string = ->(item) { item.is_a?(String) && item.match?(/[^[:space:]]/) }
  if array_fields.include?(field)
    value.is_a?(Array) && !value.empty? && value.all? { |item| nonempty_string.call(item) }
  else
    nonempty_string.call(value)
  end
end
titles = {}
expected_index = recipes.map do |recipe|
  RecipeQuality.validate(recipe.data, recipe.path).each { |msg| warn "Review #{recipe.path}: #{msg}" }
  abort "Unknown category: #{recipe.path}" unless site.data.fetch("genres").key?(recipe.data["genre"])
  %w[title_en title_ja].each do |field|
    title = recipe.data[field].to_s.strip.downcase
    warn "Possible duplicate recipe: #{recipe.path} and #{titles[title]}" if titles[title]
    titles[title] = recipe.path
  end
  entry = string_fields.to_h { |field| [field, recipe.data[field]] }
  ingredients = recipe.data.fetch("ingredients")
  ids = ingredients.map { |item| item.fetch("id") }
  abort "Invalid ingredient IDs: #{recipe.path}" unless ids.uniq == ids && ids.all? { |id| id.match?(/\A[a-z0-9-]+\z/) }
  %w[en ja].each do |lang|
    names = ingredients.map { |item| item.fetch("name_#{lang}") }
    entry["ingredients_#{lang}"] = (names + recipe.data.fetch("aliases_#{lang}", [])).uniq
  end
  entry["url"] = Liquid::Template.parse("{{ url | relative_url }}").render!(
    { "url" => recipe.url }, registers: { site: site })
  %w[title_en title_ja].each do |field|
    value = entry[field]
    entry[field] = recipe.data["title"] if value.nil? || value == false || value == ""
  end
  entry.each do |field, value|
    abort "Invalid source #{field}: #{recipe.path}" unless valid_field.call(field, value)
  end
  entry["recommended"] = recipe.data.fetch("recommended", false)
  abort "Invalid recommendation: #{recipe.path}" unless [true, false].include?(entry["recommended"])
  entry["prep"] = recipe.data.dig("timing", "prep_minutes")
  entry["added"] = recipe.data["added"]
  entry["photo"] = !recipe.data.fetch("photos", []).empty?
  entry
end
expected_by_url = expected_index.to_h { |entry| [entry.fetch("url"), entry] }
abort "Duplicate source recipe URLs" unless expected_by_url.length == recipes.length

pages = [File.join(site.dest, "index.html")] + recipes.map { |recipe| recipe.destination(site.dest) }
bodies = {}
pages.each do |path|
  html = read_output.call(path)
  abort "Unrendered Liquid in #{path}" if html.match?(/\{%|\{\{/)
  nodes = descendants.call(Kramdown::Document.new(html, input: "html").root)
  if path != pages.first
    factors = nodes.select { |n| n.value == "input" && n.attr["name"] == "scale" }
    script = nodes.find { |n| n.value == "script" && n.attr["src"] == "/recipe-book/assets/js/recipe-scaling.js" }
    multiplier = nodes.find { |n| n.value == "input" && n.attr["id"] == "scale-value" }
    unless multiplier && multiplier.attr.values_at("type", "min", "step") == %w[number 0.5 0.5]
      abort "Invalid recipe multiplier input in #{path}"
    end
    unless script && factors.map { |n| n.attr["value"] } == %w[0.5 1 2 3]
      abort "Missing recipe scaling controls or script in #{path}"
    end
  end
  stylesheets = nodes.select do |node|
    node.type == :html_element && node.value == "link" &&
      node.attr.fetch("rel", "").split.include?("stylesheet") &&
      node.attr["href"] == "/recipe-book/assets/css/style.css"
  end
  abort "Missing or duplicate site stylesheet in #{path}" unless stylesheets.length == 1
  read_output.call(File.join(site.dest, "assets/css/style.css"))
  containers = nodes.select do |node|
    node.type == :html_element && node.value == "main" &&
      node.attr.fetch("class", "").split.include?("page-container")
  end
  abort "Missing or duplicate page layout in #{path}" unless containers.length == 1
  bodies[path] = containers.first
  if path == pages.first
    %w[en ja].each do |language|
      section = nodes.find { |node| node.attr["data-lang"] == language && node.attr["class"] == "lang" }
      groups = descendants.call(section).select { |node| node.attr["data-genre"] }
      expected = expected_index.group_by { |item| item.fetch("genre") }
      picks = expected_index.select { |item| item["recommended"] }
      expected["picks"] = picks unless picks.empty?
      abort "Incorrect homepage groups: #{language}" unless groups.map { |g| g.attr["data-genre"] }.sort == expected.keys.sort
      groups.each do |group|
        genre = group.attr["data-genre"]
        links = descendants.call(group).filter_map { |node| node.attr["href"] }
        urls = expected.fetch(genre).map { |item| item.fetch("url") }
        abort "Incorrect homepage links: #{language} #{genre}" unless links.sort == urls.sort
      end
    end
  end
  unless nodes.count { |n| n.value == "body" && n.attr["data-index"] == "/recipe-book/assets/recipes.json" } == 1
    abort "Missing or duplicate search index in #{path}"
  end
end

path = File.join(site.dest, "assets/recipes.json")
begin
  index = JSON.parse(read_output.call(path))
rescue JSON::ParserError
  abort "Invalid search index JSON in #{path}"
end
abort "Invalid search index array in #{path}" unless index.is_a?(Array)
abort "Incomplete recipe search index in #{path}" unless index.length == expected_index.length
seen_urls = []
index.each do |entry|
  abort "Invalid search index entry in #{path}" unless entry.is_a?(Hash)
  (string_fields + array_fields).each do |field|
    abort "Missing search index #{field} in #{path}" unless entry.key?(field)
    abort "Invalid search index #{field} in #{path}" unless valid_field.call(field, entry[field])
  end
  expected = expected_by_url[entry["url"]]
  abort "Mismatched search index url in #{path}" unless expected
  abort "Duplicate search index url in #{path}" if seen_urls.include?(entry["url"])
  seen_urls << entry["url"]
  expected.each do |field, value|
    abort "Mismatched search index #{field} for #{entry['url']} in #{path}" unless entry.key?(field) && entry[field] == value
  end
end
recipes.each do |recipe|
  photos = recipe.data.fetch("photos", [])
  abort "Invalid photo list: #{recipe.path}" unless photos.is_a?(Array)
  sources = photos.map do |photo|
    unless photo.is_a?(Hash) && photo["file"].is_a?(String) &&
           photo["file"].match?(/\A[a-zA-Z0-9][a-zA-Z0-9_-]*\.(?:webp|jpe?g|png|avif)\z/i)
      abort "Invalid photo filename: #{recipe.path}"
    end
    %w[alt_en alt_ja].each do |key|
      abort "Missing #{key}: #{recipe.path}" unless valid_field.call(key, photo[key])
    end
    folder = "assets/images/recipes/#{File.basename(recipe.url)}"
    { "thumb" => 60, "display" => 200, "file" => 500 }.each do |key, limit|
      next unless photo[key]
      name = photo[key]
      abort "Invalid photo filename" unless name.match?(/\A[a-zA-Z0-9_-]+\.(?:webp|jpe?g|png|avif)\z/i)
      image = File.join(site.dest, folder, name)
      read_output.call(image)
      abort "Oversized photo: #{image}" if File.size(image) > limit * 1024
    end
    file = "#{folder}/#{photo.fetch("file")}"
    read_output.call(File.join(site.dest, file))
    "/recipe-book/#{file}"
  end
  abort "Duplicate photo: #{recipe.path}" unless sources.uniq == sources
  body = bodies.fetch(recipe.destination(site.dest))

  %w[en ja].each do |language|
    sections = descendants.call(body).select do |node|
      node.type == :html_element && node.attr.fetch("class", "").split.include?("lang") &&
        node.attr["data-lang"] == language
    end
    abort "Missing #{language} recipe content: #{recipe.path}" if sections.empty?
    abort "Duplicate #{language} recipe content: #{recipe.path}" unless sections.length == 1
    nonempty = sections.all? do |section|
      descendants.call(section).any? do |node|
        text = case node.type
               when :text, :codespan, :codeblock then node.value.to_s
               when :entity then node.value.code_point.chr(Encoding::UTF_8)
               else ""
               end
        text.match?(/[^[:space:]]/)
      end
    end
    abort "Empty #{language} recipe content: #{recipe.path}" unless nonempty
    nodes = descendants.call(sections.first)
    galleries = nodes.select { |node| node.attr["class"] == "recipe-photos" }
    unless galleries.size == (photos.empty? ? 0 : 1)
      abort "Unexpected photo section: #{recipe.path} #{language}"
    end
    unless photos.empty?
      gallery = descendants.call(galleries.first)
      links = gallery.select { |node| node.attr["class"] == "photo-link" }
      cover = gallery.find { |node| node.type == :img || node.value == "img" }
      nav = gallery.count { |node| node.attr["class"] == "photo-nav" }
      descriptions = photos.map { |photo| photo.fetch("alt_#{language}") }
      unless links.map { |node| node.attr["href"] } == sources &&
             links.map { |node| CGI.unescapeHTML(node.attr["data-alt"].to_s) } == descriptions &&
             cover && cover.attr["src"] == sources.first.sub(%r{[^/]+$}, photos.first["display"] || photos.first["file"]) &&
             CGI.unescapeHTML(cover.attr["alt"].to_s) == descriptions.first &&
             nav == (photos.size > 1 ? 1 : 0)
        abort "Incorrect photo gallery: #{recipe.path} #{language}"
      end
    end
    steps = recipe.data.fetch("steps")
    ids = steps.map { |step| step.fetch("step_id") }
    rendered = nodes.select { |node| node.attr["data-step"] }
    unless ids.uniq == ids && ids.all? { |id| id.match?(/\A[a-z][a-z0-9-]*\z/) } &&
           ids == rendered.map { |node| node.attr["data-step"] }
      abort "Invalid or mismatched step IDs: #{recipe.path} #{language}"
    end
    steps.zip(rendered).each do |step, node|
      unless node.attr["data-items"].to_s.split == step.fetch("ingredients", [])
        abort "Mismatched step ingredients: #{recipe.path}"
      end
      expected = step.fetch(language).gsub(/\[\[([^\]]+)\]\]/) do
        source, field, sub = Regexp.last_match(1).split(".")
        item = source == "page" ? recipe.data : recipe.data["ingredients"].find { |i| i["id"] == source }
        value = item.fetch(field)
        (sub ? value.fetch(sub) : value).to_s
      end
      unless !expected.strip.empty? && text_of.call(node).strip == expected
        abort "Incorrect step content: #{recipe.path} #{step['step_id']} #{language}"
      end
    end
    quantities = nodes.select { |node| node.attr.key?("data-qty") }
    quantities.each do |node|
      value = node.attr["data-qty"]
      unless value.match?(%r{\A(?:[¼½¾⅛⅜⅝⅞]|[1-9]\d*/[1-9]\d*|\d+(?:\.\d+)?)\z}) &&
             node.children.map(&:value).join == value
        abort "Invalid rendered quantity: #{recipe.path}"
      end
    end
    rows = nodes.select { |node| node.attr["class"] == "ingredient-quantity" }
    items = recipe.data.fetch("ingredients")
    unless rows.map { |row| row.attr["data-ingredient"] } == items.map { |item| item["id"] }
      abort "Mismatched ingredient rows: #{recipe.path}"
    end
    rows.zip(items).each do |row, item|
      cells = descendants.call(row)
      name = cells.find { |node| node.attr["class"] == "column-left-ingredient" }
      amount = cells.find { |node| node.attr["class"] == "column-right-amount" }
      pattern = item["amount_#{language}"] || (item["quantity"] ? "{qty}#{item['unit']}" : "")
      if language == "en" && item["unit_en"]
        unit = item["quantity"].to_f > 1 ? item.fetch("plural_en") : item["unit_en"]
        pattern = "{qty} #{unit}"
      end
      values = { "{qty}" => item["quantity"], "{extra}" => item["extra"] }
      expected = pattern.scan(/\{[^}]+\}/).map { |key| values.fetch(key).to_s }
      if item["quantity"] && expected.empty?
        abort "Missing scalable quantity: #{recipe.path} #{item['id']} #{language}"
      end
      actual = cells.filter_map { |node| node.attr["data-qty"] }
      unless text_of.call(name) == item["name_#{language}"] && actual == expected &&
             text_of.call(amount) == pattern.gsub(/\{[^}]+\}/, values)
        abort "Mismatched ingredient content: #{recipe.path} #{item['id']} #{language}"
      end
    end
  end
end

assets = %w[assets/css/style.css assets/js/recipe-core.js assets/js/cook.js assets/js/appearance.js assets/js/lang-toggle.js assets/js/recipe-search.js assets/js/recipe-tools.js assets/js/recipe-scaling.js assets/js/recipe-photos.js assets/js/recipe-submission.js assets/images/temp.png robots.txt]
assets.each do |asset|
  output = File.join(site.dest, asset)
  read_output.call(output)
  abort "Asset differs from source: #{asset}" unless File.binread(output) == File.binread(File.join(root, asset))
end
puts "Verified #{recipes.length} recipe pages, homepage, shared search index, and #{assets.length} assets."
