class CampaignsController < ApplicationController
  before_action :set_campaign, only: [:show, :update, :destroy]

  def index
    campaigns = current_user.campaigns.order(created_at: :desc)
    render json: campaigns.map { |c| campaign_response(c) }
  end

  def show
    render json: campaign_response(@campaign, include_stats: true)
  end

  def create
    campaign = current_user.campaigns.new(campaign_params)

    if campaign.save
      render json: campaign_response(campaign), status: :created
    else
      render json: { errors: campaign.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @campaign.update(campaign_params)
      render json: campaign_response(@campaign)
    else
      render json: { errors: @campaign.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @campaign.destroy
    head :no_content
  end

  private

  def set_campaign
    @campaign = current_user.campaigns.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Campaign not found' }, status: :not_found
  end

  def campaign_params
    params.permit(:name, :value_prop, :service_description, :tone)
  end

  def campaign_response(campaign, include_stats: false)
    response = {
      id: campaign.id,
      name: campaign.name,
      value_prop: campaign.value_prop,
      service_description: campaign.service_description,
      tone: campaign.tone,
      created_at: campaign.created_at
    }

    if include_stats
      response[:emails_generated] = campaign.generated_emails.count
      response[:emails_by_status] = campaign.generated_emails.group(:status).count
    end

    response
  end
end
