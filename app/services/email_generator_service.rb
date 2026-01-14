class EmailGeneratorService
  def self.generate(prospect:, campaign:, api_key:)
    new(prospect, campaign, api_key).generate
  end

  def initialize(prospect, campaign, api_key)
    @prospect = prospect
    @campaign = campaign
    @api_key = api_key
  end

  def generate
    client = Anthropic::Client.new(api_key: @api_key)

    prompt = build_prompt

    response = client.messages.create(
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }]
    )

    parse_response(response)
  end

  private

  def build_prompt
    scraped_info = if @prospect.scraped_data.present?
      <<~SCRAPED
        Company Website Information:
        - Title: #{@prospect.scraped_data['title']}
        - Description: #{@prospect.scraped_data['description']}
        - Key Headings: #{@prospect.scraped_data['headings']&.join(', ')}
        - About: #{@prospect.scraped_data['about_text']}
        - Services: #{@prospect.scraped_data['services']&.join(', ')}
      SCRAPED
    else
      "No website data available - use only the company name."
    end

    <<~PROMPT
      Generate 3 personalized cold outreach email variations for the following prospect and campaign.

      PROSPECT INFORMATION:
      - Name: #{@prospect.name}
      - Company: #{@prospect.company_name}
      - Email: #{@prospect.email}
      #{scraped_info}

      CAMPAIGN INFORMATION:
      - Service: #{@campaign.service_description}
      - Value Proposition: #{@campaign.value_prop}
      - Tone: #{@campaign.tone || 'professional'}

      REQUIREMENTS:
      1. Each email should have a different angle:
         - Email 1: Focus on a specific pain point you can solve
         - Email 2: Lead with social proof or results
         - Email 3: Direct value proposition with clear CTA

      2. Keep emails concise (under 150 words)
      3. Personalize based on the company information
      4. Include a clear call-to-action
      5. Use the specified tone throughout

      FORMAT YOUR RESPONSE EXACTLY LIKE THIS:
      ---EMAIL 1---
      SUBJECT: [Subject line here]
      BODY:
      [Email body here]

      ---EMAIL 2---
      SUBJECT: [Subject line here]
      BODY:
      [Email body here]

      ---EMAIL 3---
      SUBJECT: [Subject line here]
      BODY:
      [Email body here]
    PROMPT
  end

  def parse_response(response)
    text = response.content.first.text

    emails = []
    text.scan(/---EMAIL \d---\s*SUBJECT:\s*(.+?)\s*BODY:\s*(.+?)(?=---EMAIL|\z)/mi) do |match|
      emails << {
        subject: match[0].strip,
        body: match[1].strip
      }
    end

    raise 'Failed to parse email variations' if emails.empty?

    emails.first(3)
  end
end
