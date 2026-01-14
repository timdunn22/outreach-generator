class GeneratedEmail < ApplicationRecord
  belongs_to :prospect
  belongs_to :campaign

  validates :subject, presence: true
  validates :body, presence: true
  validates :variation_number, presence: true, numericality: { only_integer: true, in: 1..3 }

  STATUSES = %w[draft sent replied].freeze
  validates :status, inclusion: { in: STATUSES }, allow_nil: true

  scope :drafts, -> { where(status: 'draft') }
end
