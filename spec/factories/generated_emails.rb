FactoryBot.define do
  factory :generated_email do
    subject { "Great opportunity for your business" }
    body { "Hi there, I wanted to reach out..." }
    variation_number { 1 }
    status { "draft" }
    association :prospect
    association :campaign
  end
end
