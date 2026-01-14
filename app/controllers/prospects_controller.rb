class ProspectsController < ApplicationController
  before_action :set_prospect, only: [:show, :update, :destroy, :scrape]

  def index
    prospects = current_user.prospects.order(created_at: :desc)
    render json: prospects.map { |p| prospect_response(p) }
  end

  def show
    render json: prospect_response(@prospect, include_emails: true)
  end

  def create
    prospect = current_user.prospects.new(prospect_params)
    prospect.scrape_status = 'pending'

    if prospect.save
      render json: prospect_response(prospect), status: :created
    else
      render json: { errors: prospect.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @prospect.update(prospect_params)
      render json: prospect_response(@prospect)
    else
      render json: { errors: @prospect.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @prospect.destroy
    head :no_content
  end

  def scrape
    if @prospect.company_url.blank?
      render json: { error: 'No company URL to scrape' }, status: :unprocessable_entity
      return
    end

    @prospect.update(scrape_status: 'in_progress')

    begin
      scraped_data = WebScraperService.scrape(@prospect.company_url)
      @prospect.update(scraped_data: scraped_data, scrape_status: 'completed')
      render json: prospect_response(@prospect)
    rescue StandardError => e
      @prospect.update(scrape_status: 'failed')
      render json: { error: "Scraping failed: #{e.message}" }, status: :unprocessable_entity
    end
  end

  def bulk_import
    csv_data = params[:prospects]
    return render json: { error: 'No prospects data provided' }, status: :bad_request if csv_data.blank?

    created = []
    errors = []

    csv_data.each_with_index do |prospect_data, index|
      prospect = current_user.prospects.new(
        name: prospect_data[:name],
        email: prospect_data[:email],
        company_name: prospect_data[:company_name],
        company_url: prospect_data[:company_url],
        scrape_status: 'pending'
      )

      if prospect.save
        created << prospect_response(prospect)
      else
        errors << { row: index + 1, errors: prospect.errors.full_messages }
      end
    end

    render json: { created: created, errors: errors }, status: errors.empty? ? :created : :multi_status
  end

  private

  def set_prospect
    @prospect = current_user.prospects.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Prospect not found' }, status: :not_found
  end

  def prospect_params
    params.permit(:name, :email, :company_name, :company_url)
  end

  def prospect_response(prospect, include_emails: false)
    response = {
      id: prospect.id,
      name: prospect.name,
      email: prospect.email,
      company_name: prospect.company_name,
      company_url: prospect.company_url,
      scrape_status: prospect.scrape_status,
      scraped_data: prospect.scraped_data,
      created_at: prospect.created_at
    }

    if include_emails
      response[:emails] = prospect.generated_emails.map do |e|
        {
          id: e.id,
          subject: e.subject,
          body: e.body,
          variation_number: e.variation_number,
          status: e.status,
          campaign_id: e.campaign_id
        }
      end
    end

    response
  end
end
