require_relative "../scripts/recipe-quality"

step = { "step_id" => "mix", "ingredients" => ["milk"], "en" => "Add [[milk.quantity]] ml milk.", "ja" => "牛乳[[milk.quantity]]mlを入れる。" }
source = { "added" => "2026-01-02", "steps" => [step], "ingredients" => [{ "id" => "milk" }] }
check = ->(fields) { RecipeQuality.validate(source.merge("steps" => [step.merge(fields)]), "example") }
abort "Unexpected warning" unless check.call({}).empty?
abort "False unit mismatch" unless check.call("en" => "Cut 1cm cubes", "ja" => "1cm角に切る").empty?
abort "Missing preparation warning" if RecipeQuality.validate(source.merge("steps" => []), "example").empty?
warnings = check.call("ingredients" => [], "en" => "Heat 30 ml to 100°C", "ja" => "90°Fまで温める")
["unscaled", "differing", "temperature", "without step"].each do |message|
  abort "Missing warning: #{message}" unless warnings.any? { |w| w.include?(message) }
end
[{ "timer_seconds" => 0 }, { "ingredients" => ["milk", "unknown"] }, { "ingredients" => [] }].each do |change|
  begin
    check.call(change)
    abort "Accepted invalid step: #{change}"
  rescue ArgumentError => error
    raise unless error.message.include?("example mix")
  end
end
list = source.merge("steps" => [], "ingredients_only" => true)
abort "Intentional ingredient list rejected" unless RecipeQuality.validate(list, "example").empty?
begin
  RecipeQuality.validate(list.merge("ingredients" => [{ "id" => "milk", "swap_en" => "Oat milk" }]), "example")
  abort "Accepted untranslated substitution"
rescue ArgumentError => error
  raise unless error.message.include?("Missing substitution translation")
end
puts "Recipe quality checks passed"
