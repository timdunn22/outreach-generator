FactoryBot.define do
  factory :prospect do
    sequence(:name) { |n| "Prospect #{n}" }
    sequence(:email) { |n| "prospect#{n}@company.com" }
    sequence(:company_name) { |n| "Company #{n}" }
    company_url { "https://example.com" }
    scrape_status { "pending" }
    association :user
  end
end
