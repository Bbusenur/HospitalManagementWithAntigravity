class Api::V1::ReportsController < ApplicationController
  before_action :authorized

  def summary
    return render json: { error: 'Unauthorized' }, status: :unauthorized unless @user.role == 'admin'

    total_appointments = Appointment.count
    total_doctors = Doctor.count
    total_patients = User.where(role: 'patient').count

    render json: {
      total_appointments: total_appointments,
      total_doctors: total_doctors,
      total_patients: total_patients
    }
  end
end
