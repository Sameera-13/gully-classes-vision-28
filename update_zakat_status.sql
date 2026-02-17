-- Update status to Zakat for all the specified donors
UPDATE public.donations
SET is_zakat = true
WHERE donor_name IN (
    'Azgar Ali',
    'Ammir sohail',
    'liyakt Ali',
    'Abdul karim',
    'Sameera Chauhan',
    'Al fahad khan',
    'Mohammad karim Nagori',
    'Zaved',
    'Mohammad Hussain',
    'Mohammad aslam',
    'Musa Nagori',
    'Haider Ali',
    'Mohammad Arsahad',
    'Abdul zabbar',
    'Mohd Dawood',
    'Mohammad sohait',
    'Arsad Ali',
    'Mohammd Hussain',
    'Abdul kadir',
    'AL FAHAD KHAN', 
    'Sahil Nakhwa'
);

-- If you forgot to insert Sahil Nakhwa (30,000), here is the INSERT for him too (just in case)
-- INSERT INTO public.donations (amount, donor_name, donor_email, status, payment_method, is_zakat)
-- VALUES (30000, 'Sahil Nakhwa', 'sahilnakhwa77@gmail.com', 'success', 'online', true)
-- ON CONFLICT DO NOTHING;
