class GeneratedEmailsController < ApplicationController
  before_action :set_prospect
  before_action :set_email, only: [:show, :update, :destroy]

  def index
    emails = @prospect.generated_emails.order(created_at: :desc)
    render json: emails.map { |e| email_response(e) }
  end

  def show
    render json: email_response(@email)
  end

  def generate
    campaign = current_user.campaigns.find(params[:campaign_id])

    unless current_user.claude_api_key.present?
      return render json: { error: 'Please set your Claude API key first' }, status: :unprocessable_entity
    end

    begin
      emails = EmailGeneratorService.generate(
        prospect: @prospect,
        campaign: campaign,
        api_key: current_user.claude_api_key
      )

      saved_emails = emails.map.with_index(1) do |email_data, index|
        GeneratedEmail.create!(
          prospect: @prospect,
          campaign: campaign,
          subject: email_data[:subject],
          body: email_data[:body],
          variation_number: index,
          status: 'draft'
        )
      end

      render json: saved_emails.map { |e| email_response(e) }, status: :created
    rescue StandardError => e
      render json: { error: "Email generation failed: #{e.message}" }, status: :unprocessable_entity
    end
  end

  def update
    if @email.update(email_params)
      render json: email_response(@email)
    else
      render json: { errors: @email.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @email.destroy
    head :no_content
  end

  private

  def set_prospect
    @prospect = current_user.prospects.find(params[:prospect_id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Prospect not found' }, status: :not_found
  end

  def set_email
    @email = @prospect.generated_emails.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Email not found' }, status: :not_found
  end

  def email_params
    params.permit(:subject, :body, :status)
  end

  def email_response(email)
    {
      id: email.id,
      prospect_id: email.prospect_id,
      campaign_id: email.campaign_id,
      subject: email.subject,
      body: email.body,
      variation_number: email.variation_number,
      status: email.status,
      created_at: email.created_at
    }
  end
end
