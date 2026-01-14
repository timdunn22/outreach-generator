class CreateProspects < ActiveRecord::Migration[8.1]
  def change
    create_table :prospects do |t|
      t.string :name
      t.string :email
      t.string :company_name
      t.string :company_url
      t.json :scraped_data
      t.string :scrape_status
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
