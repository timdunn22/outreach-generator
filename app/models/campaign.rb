class Campaign < ApplicationRecord
  belongs_to :user
  has_many :generated_emails, dependent: :destroy

  validates :name, presence: true
  validates :value_prop, presence: true
  validates :service_description, presence: true
  validates :tone, inclusion: { in: %w[professional friendly casual direct], allow_blank: true }
end
