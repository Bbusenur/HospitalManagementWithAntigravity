# Users
patient = User.create!(
  forename: "Elif",
  surname: "Kaya",
  email: "hasta@test.com",
  password: "123456",
  role: "patient"
)

doctor1_user = User.create!(
  forename: "Ahmet",
  surname: "Yılmaz",
  email: "doktor@test.com",
  password: "123456",
  role: "doctor"
)

doctor2_user = User.create!(
  forename: "Ayşe",
  surname: "Demir",
  email: "doktor2@test.com",
  password: "123456",
  role: "doctor"
)

admin = User.create!(
  forename: "Admin",
  surname: "User",
  email: "admin@test.com",
  password: "123456",
  role: "admin"
)

# Doctors
doctor1 = Doctor.create!(
  user: doctor1_user,
  specialization: "Kardiyoloji"
)

doctor2 = Doctor.create!(
  user: doctor2_user,
  specialization: "Nöroloji"
)

puts "Seeding completed!"
