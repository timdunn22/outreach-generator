class Prospect < ApplicationRecord
  belongs_to :user
  has_many :generated_emails, dependent: :destroy

  validates :name, presence: true
  validates :company_name, presence: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }, allow_blank: true

  SCRAPE_STATUSES = %w[pending in_progress completed failed].freeze
  validates :scrape_status, inclusion: { in: SCRAPE_STATUSES }, allow_nil: true

  scope :needs_scraping, -> { where(scrape_status: [nil, 'pending']) }
  scope :scraped, -> { where(scrape_status: 'completed') }
end
