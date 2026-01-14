class WebScraperService
  def self.scrape(url)
    new(url).scrape
  end

  def initialize(url)
    @url = normalize_url(url)
  end

  def scrape
    response = HTTParty.get(@url, {
      headers: {
        'User-Agent' => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      timeout: 10
    })

    return { error: 'Failed to fetch page' } unless response.success?

    doc = Nokogiri::HTML(response.body)

    {
      title: extract_title(doc),
      description: extract_description(doc),
      headings: extract_headings(doc),
      about_text: extract_about_text(doc),
      services: extract_services(doc),
      scraped_at: Time.current.iso8601
    }
  rescue StandardError => e
    { error: e.message }
  end

  private

  def normalize_url(url)
    url = "https://#{url}" unless url.start_with?('http')
    url
  end

  def extract_title(doc)
    doc.at('title')&.text&.strip
  end

  def extract_description(doc)
    meta_desc = doc.at('meta[name="description"]')&.[]('content')
    meta_og = doc.at('meta[property="og:description"]')&.[]('content')
    meta_desc || meta_og || ''
  end

  def extract_headings(doc)
    doc.css('h1, h2').first(5).map { |h| h.text.strip }.reject(&:empty?)
  end

  def extract_about_text(doc)
    about_section = doc.css('#about, .about, [class*="about"]').first
    return '' unless about_section

    about_section.text.gsub(/\s+/, ' ').strip.first(500)
  end

  def extract_services(doc)
    services_section = doc.css('#services, .services, [class*="service"]').first
    return [] unless services_section

    services_section.css('h3, h4, li').first(10).map { |el| el.text.strip }.reject(&:empty?)
  end
end
