class Api::V1::AuthController < ApplicationController
  def signup
    user = User.new(user_params)
    if user.save
      if user.role == 'doctor'
        Doctor.create!(user: user, specialization: params[:specialization] || 'General')
      end
      token = encode_token({ user_id: user.id, role: user.role })
      render json: { user: user.as_json(except: :password_digest), token: token }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def login
    user = User.find_by(email: params[:email])
    if user && user.authenticate(params[:password])
      token = encode_token({ user_id: user.id, role: user.role })
      render json: { user: user.as_json(except: :password_digest), token: token }, status: :ok
    else
      render json: { error: 'Invalid email or password' }, status: :unauthorized
    end
  end

  private

  def user_params
    params.permit(:forename, :surname, :email, :password, :role, :phone_number)
  end


end
