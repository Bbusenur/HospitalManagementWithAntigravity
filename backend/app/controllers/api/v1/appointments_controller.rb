class Api::V1::AppointmentsController < ApplicationController
  before_action :authorized

  def index
    if @user.role == 'patient'
      appointments = Appointment.where(patient: @user).includes(:doctor)
    elsif @user.role == 'doctor'
      appointments = Appointment.where(doctor: @user.doctor).includes(:patient)
    else
      appointments = Appointment.all
    end
    render json: appointments, include: { doctor: { include: :user }, patient: {} }
  end

  def create
    appointment = Appointment.new(appointment_params)
    appointment.patient = @user if @user.role == 'patient'
    
    if appointment.save
      render json: appointment, status: :created
    else
      render json: { errors: appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    appointment = Appointment.find(params[:id])
    
    # Authorization check: only doctor can update appointment status
    unless @user.role == 'doctor' && appointment.doctor == @user.doctor
      return render json: { error: 'Unauthorized' }, status: :unauthorized
    end
    
    if appointment.update(appointment_params)
      render json: appointment
    else
      render json: { errors: appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    appointment = Appointment.find(params[:id])
    
    # Authorization check: only patient who created the appointment or admin can cancel
    unless @user.role == 'admin' || (appointment.patient == @user && @user.role == 'patient')
      return render json: { error: 'Unauthorized' }, status: :unauthorized
    end
    
    if appointment.destroy
      render json: { message: 'Appointment cancelled' }
    else
      render json: { error: 'Failed to cancel appointment' }, status: :unprocessable_entity
    end
  end

  private

  def appointment_params
    if params[:appointment]
      params.require(:appointment).permit(:doctor_id, :appointment_date, :status)
    else
      params.permit(:doctor_id, :appointment_date, :status)
    end
  end
end
