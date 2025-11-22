class Appointment < ApplicationRecord
  belongs_to :patient, class_name: 'User'
  belongs_to :doctor

  validates :appointment_date, presence: true
  validates :appointment_date, uniqueness: { scope: :doctor_id, message: "için bu saatte zaten bir randevu mevcut" }
  validates :status, inclusion: { in: %w[pending confirmed cancelled] }
end
