Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  # Auth routes
  post '/auth/register', to: 'auth#register'
  post '/auth/login', to: 'auth#login'
  get '/auth/me', to: 'auth#me'
  put '/auth/api_key', to: 'auth#update_api_key'

  # Campaigns
  resources :campaigns

  # Prospects
  resources :prospects do
    post 'scrape', on: :member
    post 'bulk_import', on: :collection

    resources :emails, controller: 'generated_emails', only: [:index, :show, :update, :destroy] do
      post 'generate', on: :collection
    end
  end
end
