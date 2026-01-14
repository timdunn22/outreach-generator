# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_01_13_202122) do
  create_table "campaigns", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "name"
    t.text "service_description"
    t.string "tone"
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.text "value_prop"
    t.index ["user_id"], name: "index_campaigns_on_user_id"
  end

  create_table "generated_emails", force: :cascade do |t|
    t.text "body"
    t.integer "campaign_id", null: false
    t.datetime "created_at", null: false
    t.integer "prospect_id", null: false
    t.string "status"
    t.string "subject"
    t.datetime "updated_at", null: false
    t.integer "variation_number"
    t.index ["campaign_id"], name: "index_generated_emails_on_campaign_id"
    t.index ["prospect_id"], name: "index_generated_emails_on_prospect_id"
  end

  create_table "prospects", force: :cascade do |t|
    t.string "company_name"
    t.string "company_url"
    t.datetime "created_at", null: false
    t.string "email"
    t.string "name"
    t.string "scrape_status"
    t.json "scraped_data"
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["user_id"], name: "index_prospects_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "claude_api_key"
    t.datetime "created_at", null: false
    t.string "email"
    t.string "password_digest"
    t.datetime "updated_at", null: false
  end

  add_foreign_key "campaigns", "users"
  add_foreign_key "generated_emails", "campaigns"
  add_foreign_key "generated_emails", "prospects"
  add_foreign_key "prospects", "users"
end
