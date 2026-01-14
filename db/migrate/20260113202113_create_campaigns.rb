class CreateCampaigns < ActiveRecord::Migration[8.1]
  def change
    create_table :campaigns do |t|
      t.string :name
      t.text :value_prop
      t.text :service_description
      t.string :tone
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
