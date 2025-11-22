class Availability < ApplicationRecord
  belongs_to :doctor

  validates :available_date, :start_time, :end_time, presence: true
end
