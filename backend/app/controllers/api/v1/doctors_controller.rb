class Api::V1::DoctorsController < ApplicationController
  def index
    doctors = Doctor.includes(:user).all
    render json: doctors.as_json(include: { user: { only: [:forename, :surname, :email] } })
  end

  def show
    doctor = Doctor.includes(:user).find(params[:id])
    render json: doctor.as_json(include: { user: { only: [:forename, :surname, :email] } })
  end
end
