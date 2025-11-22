Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      post 'auth/login', to: 'auth#login'
      post 'auth/signup', to: 'auth#signup'

      resources :doctors, only: [:index, :show]
      resources :appointments, only: [:index, :create, :destroy, :update]
      resources :availabilities, only: [:index, :show, :create]
      
      get 'reports/summary', to: 'reports#summary'
    end
  end
end
