class User < ApplicationRecord
  has_secure_password

  has_many :campaigns, dependent: :destroy
  has_many :prospects, dependent: :destroy

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, length: { minimum: 6 }, if: :password_required?

  private

  def password_required?
    password_digest.nil? || password.present?
  end
end
