class User < ApplicationRecord
  has_secure_password
  
  has_one :doctor, dependent: :destroy
  has_many :appointments, foreign_key: :patient_id, dependent: :destroy

  validates :email, presence: true, uniqueness: true
  validates :role, inclusion: { in: %w[patient doctor admin] }
  validates :forename, :surname, presence: true
end
