class Api::V1::AvailabilitiesController < ApplicationController
  before_action :authorized, only: [:index, :create]

  def index
    if params[:doctor_id]
      availabilities = Availability.where(doctor_id: params[:doctor_id])
    elsif @user&.role == 'doctor' && @user.doctor
      # If logged in as doctor, show only their availabilities
      availabilities = Availability.where(doctor_id: @user.doctor.id)
    else
      availabilities = Availability.all
    end
    render json: availabilities
  end

  def create
    return render json: { error: 'Unauthorized' }, status: :unauthorized unless @user.role == 'doctor'

    availability = Availability.new(availability_params)
    availability.doctor = @user.doctor

    if availability.save
      render json: availability, status: :created
    else
      render json: { errors: availability.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def show
    availability = Availability.find(params[:id])
    render json: availability
  end

  private

  def availability_params
    params.require(:availability).permit(:available_date, :start_time, :end_time)
  end
end
