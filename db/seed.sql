-- Published price references and simulated seat allocations from the SlotDrop course demo.
insert into public.listings
 (id, studio, name, category, location, price_php, duration_minutes, seats_remaining)
values
 ('laro-mug','Laro Ceramics','Mug-making + painting','pottery','Katipunan, Quezon City',3000,180,4),
 ('laro-wheel','Laro Ceramics','Beginner’s wheel-throwing','pottery','Katipunan, Quezon City',3200,180,4),
 ('bumi-mug','Bumi & Ashe','Mug-making workshop','pottery','Cubao Expo, Quezon City',2650,120,4),
 ('bumi-freeform','Bumi & Ashe','Free Form Pottery + Paint','pottery','Cubao Expo, Quezon City',3200,180,4),
 ('amt-handbuilding','AMT Ceramics','Hand-Building — single session','pottery','Tandang Sora, Quezon City',2900,180,4),
 ('amt-wheel','AMT Ceramics','Wheel-Throwing Exploratory — single session','pottery','Tandang Sora, Quezon City',2900,180,1),
 ('sip-open','Sip & Gogh','Open Session — painting','painting','Century City, Makati',1400,180,0),
 ('tahanan-wheel','Tahanan Pottery Shop & Studio','Exploratory Wheel Workshop','pottery','Scout Tobias, Quezon City',2500,180,4)
on conflict (id) do nothing;
