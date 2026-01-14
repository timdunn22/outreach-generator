class CreateGeneratedEmails < ActiveRecord::Migration[8.1]
  def change
    create_table :generated_emails do |t|
      t.string :subject
      t.text :body
      t.integer :variation_number
      t.string :status
      t.references :prospect, null: false, foreign_key: true
      t.references :campaign, null: false, foreign_key: true

      t.timestamps
    end
  end
end
