class Doctor < ApplicationRecord
  belongs_to :user
  has_many :appointments, dependent: :destroy
  has_many :availabilities, dependent: :destroy

  validates :specialization, presence: true
  
  delegate :forename, :surname, :email, to: :user
end
