class AuthController < ApplicationController
  skip_before_action :authenticate_request, only: [:register, :login]

  def register
    user = User.new(user_params)

    if user.save
      token = encode_token({ user_id: user.id, exp: 24.hours.from_now.to_i })
      render json: { token: token, user: user_response(user) }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def login
    user = User.find_by(email: params[:email])

    if user&.authenticate(params[:password])
      token = encode_token({ user_id: user.id, exp: 24.hours.from_now.to_i })
      render json: { token: token, user: user_response(user) }
    else
      render json: { error: 'Invalid email or password' }, status: :unauthorized
    end
  end

  def me
    render json: { user: user_response(current_user) }
  end

  def update_api_key
    if current_user.update(claude_api_key: params[:claude_api_key])
      render json: { message: 'API key updated', has_api_key: current_user.claude_api_key.present? }
    else
      render json: { errors: current_user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def user_params
    params.permit(:email, :password, :password_confirmation)
  end

  def user_response(user)
    { id: user.id, email: user.email, has_api_key: user.claude_api_key.present? }
  end
end
