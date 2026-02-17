-- Add Offline/Past Donations
INSERT INTO public.donations (amount, donor_name, status, payment_method, is_zakat) VALUES
(1000, 'Abdul karim', 'success', 'offline', false),
(100, 'Sameera Chauhan', 'success', 'offline', false),
(100, 'Al fahad khan', 'success', 'offline', false),
(2750, 'Mohammad karim Nagori', 'success', 'offline', false),
(200, 'Zaved', 'success', 'offline', false),
(500, 'Mohammad Hussain', 'success', 'offline', false),
(500, 'Mohammad aslam', 'success', 'offline', false),
(500, 'Musa Nagori', 'success', 'offline', false),
(500, 'Haider Ali', 'success', 'offline', false),
(200, 'Mohammad Arsahad', 'success', 'offline', false),
(200, 'Abdul zabbar', 'success', 'offline', false),
(2000, 'Mohd Dawood', 'success', 'offline', false),
(1000, 'Mohammad sohait', 'success', 'offline', false),
(2000, 'Arsad Ali', 'success', 'offline', false),
(1000, 'Mohammd Hussain', 'success', 'offline', false),
(500, 'Abdul kadir', 'success', 'offline', false),
(500, 'Ammir sohail', 'success', 'offline', false),
(50, 'liyakt Ali', 'success', 'offline', false),
(500, 'Azgar Ali', 'success', 'offline', false);

-- Remove Test Donation (Amount 100)
-- CAUTION: Only run this if you are sure. It deletes based on amount and name.
-- Replace 'Test User' with the actual name of the donor you want to remove.
-- If you want to remove ALL donations of 100 EXCEPT Sameera and Al fahad, use the ID.

-- Example: Delete by Name (Safest if you know the name)
DELETE FROM public.donations 
WHERE amount = 100 
AND donor_name NOT IN ('Sameera Chauhan', 'Al fahad khan'); 
-- Does this delete too much? It deletes ANY 100 rs donation that is NOT Sameera or Al fahad.
-- If the test donation has a specific name like 'Test' or 'Aditya', put it here:
-- DELETE FROM public.donations WHERE donor_name = 'Aditya'; 
