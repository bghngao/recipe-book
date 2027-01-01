require "date"

# Errors break cooking or discovery. Warnings require a human reading of the source.
module RecipeQuality
  module_function

  def validate(data, path)
    problems = []
    begin
      Date.iso8601(data.fetch("added", "").to_s)
    rescue Date::Error
      raise ArgumentError, "Invalid added date: #{path}"
    end
    data.fetch("timing", {}).each do |field, value|
      raise ArgumentError, "Invalid duration #{field}: #{path}" unless value.is_a?(Numeric) && value.positive? && value.finite?
    end
    steps = data.fetch("steps")
    data.fetch("ingredients").each do |row|
      next unless row.key?("swap_en") || row.key?("swap_ja")
      unless %w[swap_en swap_ja].all? { |key| row[key].is_a?(String) && !row[key].strip.empty? }
        raise ArgumentError, "Missing substitution translation: #{path} #{row['id']}"
      end
    end
    if data["ingredients_only"] == true
      raise ArgumentError, "Unexpected instructions: #{path}" unless steps.empty?
      return []
    end
    return ["No preparation instructions in source"] if steps.empty?

    ids = data.fetch("ingredients").map { |row| row.fetch("id") }
    used = []
    steps.each do |step|
      id = step.fetch("step_id")
      refs = step.fetch("ingredients", [])
      unless refs.is_a?(Array) && refs.uniq == refs && (refs - ids).empty?
        raise ArgumentError, "Invalid step ingredient references: #{path} #{id} #{refs.inspect}"
      end
      used.concat(refs)
      values = %w[en ja].map { |lang| step.fetch(lang) }
      values.each do |line|
        line.scan(/\[\[([^\].]+)\.(\w+)\]\]/).each do |item, field|
          next if item == "page"
          raise ArgumentError, "Unlinked step quantity: #{path} #{id} #{item}" unless refs.include?(item) && %w[quantity extra].include?(field)
        end
      end
      measurements = values.map do |line|
        text = line.unicode_normalize(:nfkc).downcase
        problems << "#{id} may contain an unscaled amount" if text.match?(/\d\s*(?:(?:kg|g|ml|cups?|tbsp|tsp)(?![a-z])(?!\s*(?:cups?|のカップ)))/i)
        text = text.gsub(/(\d)分目/) { "#{$1}0%" }
        text.scan(/\d+(?:\.\d+)?\s*(?:(?:kg|g|ml|cm)(?![a-z])|°[cf]|%)/i).map { |n| n.delete(" ") }
      end
      problems << "#{id} has differing measurements" unless measurements[0].sort == measurements[1].sort
      temps = values.flat_map { |line| line.unicode_normalize(:nfkc).scan(/(\d+)\s*°([CF])/i) }
      c, f = %w[C F].map { |unit| temps.filter_map { |n, u| n.to_i if u.upcase == unit }.uniq }
      if c.any? && f.any? && c.any? { |n| f.none? { |v| (n * 1.8 + 32 - v).abs <= 5 } }
        problems << "#{id} check temperature conversion"
      end
      if step.key?("timer_seconds") && !(step["timer_seconds"].is_a?(Integer) && step["timer_seconds"].positive?)
        raise ArgumentError, "Invalid timer: #{path} #{id}"
      end
    end
    missing = ids - used
    problems << "Ingredients without step references: #{missing.join(', ')}" unless missing.empty?
    problems.uniq
  end
end
