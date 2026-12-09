# SQL (Scaler)
order: 22
part: Day 102: Schema design - 2

## P: Design Netflix Schema - RT
level: medium
tags: book, scaler, sql
Users (email, password) create profiles (name, type KID or ADULT). Videos have a title, description and cast of actors. For each profile and video keep the status (COMPLETED or IN PROGRESS) and, if in progress, the last watch time.
### Solution
```text
user             profile   watch record                     video  actors
user(user_id PK, email UQ, password_hash)
profile(profile_id PK, user_id FK, name, type)  -- KID, ADULT
video(video_id PK, title, description)
actor(actor_id PK, name)
video_actor(video_id FK, actor_id FK, PK(video_id, actor_id))
watch(profile_id FK, video_id FK, status, last_watched_at,
PK(profile_id, video_id))                       -- COMPLETED, IN_PROGRESS
Relationships
• One user has many profiles.
• Videos and actors: many to many (video_actor).
• Profiles and videos: many to many with extra data (watch).
Indexes: profile(user_id), video_actor(actor_id), watch(profile_id, last_watched_at).
Points to say
1. Store a password hash, never the password.
2. "Continue watching" reads watch by profile, newest first.
```
**Other ways this can be asked**
- Add series, seasons and episodes.
- Add ratings and a watch list.

## P: Movies Schema Design - RT
level: medium
tags: book, scaler, sql
Each movie has a title, a year and exactly one director; many actors. Titles can repeat (remakes). Answer quickly: who acted in a given movie of a given year, and an actor's 10 most recent movies.
### Solution
```sql
SELECT a.name
FROM movie m
JOIN movie_actor ma ON ma.movie_id = m.movie_id
JOIN actor a ON a.actor_id = ma.actor_id
WHERE m.title = 'Fight Club' AND m.year = 1999;
-- 10 most recent movies of an actor
SELECT m.title, m.year
FROM actor a
JOIN movie_actor ma ON ma.actor_id = a.actor_id
JOIN movie m ON m.movie_id = ma.movie_id
WHERE a.name = 'George Clooney'
ORDER BY m.year DESC
LIMIT 10;
```
Points to say 1. The title is not unique, so use movie_id as the key.
2. Names are stored once and referred to by id.
**Other ways this can be asked**
- A movie may have several directors.
- Store the character each actor played.

## P: Employee Management System : Schema Design
level: medium
tags: book, scaler, sql
Manage employees (code, contact, joining date, status, employment type), departments with a manager, reporting lines and roles with history, locations, salary components, attendance and leave, assets, reviews, trainings, documents, exits, access groups and skills.
### Solution
```text
employee                          history tables              records (leave,
                            (dept, manager, role,             assets, reviews)
                                  location, pay)
employee(emp_id PK, emp_code UQ, name, email UQ, phone, joined_on,
status, employment_type, vendor_id FK NULL, department_id FK)
vendor(vendor_id PK, name)
department(department_id PK, name, cost_center, manager_id FK employee)
reporting_line(emp_id FK, manager_id FK, valid_from, valid_to)
role(role_id PK, name)
employee_role(emp_id FK, role_id FK, is_primary, valid_from, valid_to)
location(location_id PK, address, timezone)
employee_location(emp_id FK, location_id FK, valid_from, valid_to)
compensation(comp_id PK, emp_id FK, valid_from, valid_to)
comp_component(comp_id FK, component, amount)      -- BASIC, HRA, BONUS
attendance(emp_id FK, work_date, in_time, out_time, PK(emp_id, work_date))
leave_request(leave_id PK, emp_id FK, type, from_date, to_date,
                 status, approver_id FK)
asset(asset_id PK, type, serial_no UQ)
asset_issue(asset_id FK, emp_id FK, issued_on, returned_on)
review(review_id PK, cycle, emp_id FK, reviewer_id FK, rating, comments)
goal(goal_id PK, review_id FK, description)
training(training_id PK, name)
employee_training(emp_id FK, training_id FK, status, certificate_url)
document(doc_id PK, emp_id FK, type, storage_url, signed_on)
separation(emp_id PK FK, resigned_on, last_day, reason, fnf_status)
access_group(group_id PK, system_name)
employee_access(emp_id FK, group_id FK, valid_from, valid_to)
skill(skill_id PK, name)
employee_skill(emp_id FK, skill_id FK, level, years)
Relationships
• Self reference through reporting_line gives the organisation tree.
• Roles, skills, trainings and access groups: many to many.
• valid_to NULL means "current".
Indexes: employee(department_id), reporting_line(manager_id, valid_to),
attendance(work_date), leave_request(approver_id, status).
Points to say
1. Never overwrite history: close the old row and add a new one.
2. Restrict who can read salary and documents.
```
**Other ways this can be asked**
- Design a payroll system.
- Query all people under a manager (recursive CTE).

## P: IRCTC (Railway Booking)
level: medium
tags: book, scaler, sql
Stations, trains and routes with timings; dated train runs with added or cancelled days; coaches and seats; fares fixed at booking time; users book for passengers; CONFIRMED, RAC and waiting list positions; payments, refunds, charting and audit.
### Solution
```text
                 train and  run on    coach                       booking and
                    route   a date  and seat                       passenger
station(station_id PK, code UQ, name, city, state, lat, lon)
train(train_id PK, number UQ, name, operator, service_type)
route_stop(train_id FK, stop_no, station_id FK, arrives, departs,
day_offset, distance_km, PK(train_id, stop_no))
calendar_exception(train_id FK, run_date, kind)  -- ADDED, CANCELLED
train_run(run_id PK, train_id FK, run_date, status, charted_at,
UQ(train_id, run_date))
coach(coach_id PK, run_id FK, coach_type, sequence_no)
seat(seat_id PK, coach_id FK, seat_no, berth, quota)
fare_rule(rule_id PK, coach_type, quota, min_km, max_km, amount)
user(user_id PK, email UQ, phone)
booking(booking_id PK, pnr UQ, user_id FK, run_id FK, from_stop,
to_stop, boarding_stop, coach_type, quota, fare_snapshot, status)
passenger(passenger_id PK, booking_id FK, name, age, gender,
berth_pref, id_proof_type, status, queue_no)
allocation(passenger_id FK, seat_id FK, from_stop, to_stop)
payment(txn_id PK, booking_id FK, mode, status, amount)
refund(refund_id PK, txn_id FK, amount, charge, status)
audit_log(log_id PK, entity, entity_id, old_state, new_state, actor, at)
Relationships
• Train to train_run: one to many; run to coach to seat: one to many.
• Booking to passenger: one to many.
• A seat can be sold twice on one run if the journey parts do not overlap.
Indexes: route_stop(station_id), train_run(run_date), booking(user_id), booking(run_id,
status), allocation(seat_id).
Points to say
1. Allocate seats inside one transaction with row locks to avoid double booking.
2. Promote RAC and waiting list in queue order when someone cancels.
```
**Other ways this can be asked**
- Design bus or flight booking.
- Design movie ticket booking (BookMyShow).

## P: Design Email Campaign Schema - RT
level: medium
tags: book, scaler, sql
Companies manage connections and create email campaigns. A campaign sends several templates, each after a delay if there is no reply. A campaign can be stopped for everyone or some people. Templates are reusable. Later: group connections, campaigns and templates.
### Solution
```text
company          campaign       ordered steps    send per
                           (templates + delay)  connection
   company(company_id PK, name)
   connection(connection_id PK, company_id FK, name, email,
                       UQ(company_id, email))
   template(template_id PK, company_id FK, subject, body)
   campaign(campaign_id PK, company_id FK, name, status)
   campaign_step(campaign_id FK, step_no, template_id FK, wait_hours,
                             PK(campaign_id, step_no))
   enrollment(campaign_id FK, connection_id FK, status, next_step,
                       next_send_at, PK(campaign_id, connection_id))
   send_log(send_id PK, campaign_id FK, connection_id FK, step_no,
                   sent_at, replied_at)
   tag(tag_id PK, company_id FK, name)
   connection_tag(connection_id FK, tag_id FK)
Relationships
• Campaign and template: many to many through campaign_step.
• Campaign and connection: many to many through enrollment (STOPPED stops one
    person).
Indexes: enrollment(status, next_send_at), connection(company_id),
send_log(campaign_id, connection_id).
Points to say
1. A scheduler picks enrollments whose next_send_at has passed.
2. A reply changes the status to REPLIED so nothing more is sent.
```
**Other ways this can be asked**
- Design a notification system.
- Report open and reply rates per template.

## P: Food Delivery App : Schema Design Problem
level: medium
tags: book, scaler, sql
Customers with addresses; restaurants with menus, variants and add-ons; carts; orders from one restaurant with a status flow; delivery partners and assignments; payments and refunds; ratings, coupons, price history, taxes and delivery fees.
### Solution
```text
                 customer  cart  order and  delivery
                                  payment
   customer(customer_id PK, name, phone UQ, email)
   address(address_id PK, customer_id FK, label, line, pincode)
   restaurant(restaurant_id PK, name, gst_no, opens, closes)
   restaurant_cuisine(restaurant_id FK, cuisine)
   service_area(restaurant_id FK, pincode)
   category(category_id PK, restaurant_id FK, name)
   item(item_id PK, category_id FK, name, description, is_veg, available)
   item_price(item_id FK, price, valid_from, valid_to)
   variant(variant_id PK, item_id FK, name, price)
   addon(addon_id PK, item_id FK, name, price)
   cart(cart_id PK, customer_id FK, restaurant_id FK)
   cart_line(line_id PK, cart_id FK, item_id FK, variant_id, qty, note)
   cart_line_addon(line_id FK, addon_id FK)
   orders(order_id PK, customer_id FK, restaurant_id FK, address_snapshot,
                status, coupon_id, tax, delivery_fee, total, placed_at)
   order_line(line_id PK, order_id FK, item_id, name_snapshot,
                       unit_price, qty, tax_rate)
   order_status_log(order_id FK, status, reason, at)
   partner(partner_id PK, name, vehicle_type, kyc_status, active)
   assignment(order_id FK, partner_id FK, status, picked_at, dropped_at)
   payment(payment_id PK, order_id FK, mode, gateway, txn_id UQ, status)
   refund(refund_id PK, payment_id FK, amount, status)
   rating(rating_id PK, order_id FK, target, stars, comment)
   coupon(coupon_id PK, code UQ, type, value, valid_from, valid_to, max_uses)
   fee_rule(rule_id PK, area, from_time, to_time, fee)
Relationships
• Restaurant > category > item > variant and add-on: one to many.
• Order to order_line: one to many; order to payment: one to many (retries).
Indexes: orders(customer_id, placed_at), orders(restaurant_id, status),
assignment(partner_id, status), service_area(pincode).
Points to say
1. Snapshot price, name, tax and address in the order: menus change later.
2. Keep every status change in a log.
```
**Other ways this can be asked**
- Design grocery delivery.
- How to find nearby delivery partners.

## P: E-commerce
level: medium
tags: book, scaler, sql
Customers and sellers; products with variants (SKUs) and categories; stock per warehouse; price history and promotions; carts, orders, payments, shipments, returns, reviews, wishlists, recommendations and tax.
### Solution
```text
                 product  cart and  shipment  return
                 and SKU    order
   customer(customer_id PK, email UQ, phone)
   address(address_id PK, customer_id FK, line, pincode)
   payment_method(method_id PK, customer_id FK, type, token, is_default)
   seller(seller_id PK, name, kyc_status, bank_ref, policy)
   category(category_id PK, parent_id FK category, name)
   product(product_id PK, seller_id FK, category_id FK, title, brand, status)
   sku(sku_id PK, product_id FK, size, colour, barcode UQ)
   warehouse(warehouse_id PK, city)
   inventory(sku_id FK, warehouse_id FK, qty, reserved, reorder_at,
                     PK(sku_id, warehouse_id))
   price(sku_id FK, base, sale, tax_class, valid_from, valid_to)
   promotion(promo_id PK, type, value, valid_from, valid_to)
   cart(cart_id PK, customer_id FK)
   cart_line(cart_id FK, sku_id FK, qty, unit_price, promo_id)
   orders(order_id PK, customer_id FK, ship_address_snapshot, tax, total,
                status, placed_at)
   order_line(line_id PK, order_id FK, sku_id FK, qty, unit_price, tax)
   payment(txn_id PK, order_id FK, gateway, method, status)
   shipment(shipment_id PK, order_id FK, warehouse_id FK, carrier,
                   tracking_no, status)
   shipment_line(shipment_id FK, line_id FK, qty)
   return_request(rma_id PK, line_id FK, reason, item_condition,
                              decision, refund_amount)
   review(review_id PK, product_id FK, customer_id FK, stars, moderation)
   wishlist(customer_id FK, sku_id FK)
   recommendation(customer_id FK, product_id FK, rank_no)
Relationships
• Category refers to itself (hierarchy).
• SKU and warehouse: many to many (inventory).
• One order can split into several shipments.
Indexes: product(category_id, status), orders(customer_id, placed_at),
inventory(warehouse_id), shipment(tracking_no).
Points to say
1. Reserve stock in a transaction so it is not oversold.
2. Product attributes that vary can go in a key and value table or JSON.
```
**Other ways this can be asked**
- Design only the inventory system.
- Design the order status flow.

## P: Reward Point System
level: medium
tags: book, scaler, sql
Members earn points from partners by rules and redeem them for catalogue items. An append-only ledger holds every credit and debit. Points expire; tiers, fraud review, disputes, settlements, family pooling and audits are needed.
### Solution
```text
                 partner  ledger  redeem   balance
                  event   credit  (debit)
   member(member_id PK, name, email UQ, phone, status)
   partner(partner_id PK, name, api_key_hash, settlement_info)
   partner_tag(partner_id FK, tag)
   earn_rule(rule_id PK, partner_id FK, ratio, daily_cap, min_spend,
                     category, valid_from, valid_to)
   partner_event(partner_id FK, external_id, amount, at,
                             PK(partner_id, external_id))
   ledger(entry_id PK, member_id FK, partner_id FK, points, rate,
                source_type, source_id, expires_at, reverses_entry_id, at)
   catalog_item(item_id PK, sku, point_price, stock, valid_from, valid_to)
   redemption(redemption_id PK, member_id FK, item_id FK, points, cash, status)
   tier(tier_id PK, name, min_points)
   member_tier(member_id FK, tier_id FK, valid_from, valid_to)
   fraud_case(case_id PK, member_id FK, reason, status)
   dispute(dispute_id PK, entry_id FK, status, outcome)
   settlement(settlement_id PK, partner_id FK, period, points, amount, status)
   family_link(pool_id, member_id FK)
   audit_log(log_id PK, entity, entity_id, change, actor, at)
Relationships
• Member to ledger: one to many.
• A correction is a new reversing entry, never an update.
Indexes: ledger(member_id, expires_at), ledger(partner_id, at), redemption(member_id).
Points to say
1. The unique (partner_id, external_id) stops duplicate credits.
2. Balance = unexpired credits minus debits; a cached balance can be rebuilt from the
    ledger.
3. Spend the points that expire first.
```
**Other ways this can be asked**
- Design a wallet.
- Design a double entry accounting ledger.
