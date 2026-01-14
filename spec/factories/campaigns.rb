FactoryBot.define do
  factory :campaign do
    sequence(:name) { |n| "Campaign #{n}" }
    value_prop { "We help businesses grow" }
    service_description { "Digital marketing services" }
    tone { "professional" }
    association :user
  end
end
