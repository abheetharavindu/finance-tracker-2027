<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Default Seed Data (replace with Cloud DB PDO connection when scaling)
$data = [
    'user' => [
        'name' => 'Abheetha Ravindu',
        'monthly_salary' => 138000.00,
        'cash_in_hand' => 85000.00,
        'fixed_expenses' => [
            ['title' => 'Loku Babage School Fees', 'amount' => 13500.00],
            ['title' => 'Family Loan (0% Interest)', 'amount' => 10000.00]
        ]
    ],
    'liabilities' => [
        [
            'id' => 1, 'type' => 'card', 'provider' => 'Commercial Bank',
            'item_name' => 'Visa Platinum Card', 'ticket_no' => '****1978',
            'principal' => 264641.00, 'limit' => 300000.00, 'monthly_rate' => 2.33,
            'start_date' => '2026-12-10', 'expire_date' => '2027-01-31'
        ],
        [
            'id' => 2, 'type' => 'pawn', 'provider' => 'Ranara Investment',
            'item_name' => 'Ladies Ring (2.0g)', 'ticket_no' => 'THA0027250',
            'principal' => 31720.00, 'limit' => null, 'monthly_rate' => 2.80,
            'start_date' => '2027-01-01', 'expire_date' => '2027-07-01'
        ],
        [
            'id' => 3, 'type' => 'pawn', 'provider' => 'Ranara Investment',
            'item_name' => 'Ear Stud w/ Stone (0.9g)', 'ticket_no' => 'THA027929',
            'principal' => 10000.00, 'limit' => null, 'monthly_rate' => 2.80,
            'start_date' => '2026-07-27', 'expire_date' => '2027-07-27'
        ],
        [
            'id' => 4, 'type' => 'pawn', 'provider' => 'Ranara Investment',
            'item_name' => 'Gents Ring (6.0g)', 'ticket_no' => 'THA0028687',
            'principal' => 130000.00, 'limit' => null, 'monthly_rate' => 2.40,
            'start_date' => '2026-10-31', 'expire_date' => '2027-04-30'
        ],
        [
            'id' => 5, 'type' => 'pawn', 'provider' => "People's Bank",
            'item_name' => 'Chain w/ Pendent (20.8g)', 'ticket_no' => '932-8038256',
            'principal' => 300000.00, 'limit' => null, 'monthly_rate' => 1.33,
            'start_date' => '2026-09-16', 'expire_date' => '2027-09-16'
        ],
        [
            'id' => 6, 'type' => 'pawn', 'provider' => "People's Bank",
            'item_name' => 'Bangle Out of Shape (12.4g)', 'ticket_no' => '932-8038306',
            'principal' => 173000.00, 'limit' => null, 'monthly_rate' => 1.33,
            'start_date' => '2026-09-22', 'expire_date' => '2027-09-22'
        ],
        [
            'id' => 7, 'type' => 'pawn', 'provider' => "People's Bank",
            'item_name' => 'Bangle Broken (12.0g)', 'ticket_no' => '932-8037833',
            'principal' => 230000.00, 'limit' => null, 'monthly_rate' => 1.25,
            'start_date' => '2026-07-06', 'expire_date' => '2027-07-06'
        ],
        [
            'id' => 8, 'type' => 'pawn', 'provider' => "People's Bank",
            'item_name' => 'Pendent Engraved (14.6g)', 'ticket_no' => '932-8037300',
            'principal' => 260000.00, 'limit' => null, 'monthly_rate' => 1.12,
            'start_date' => '2026-04-07', 'expire_date' => '2027-04-07'
        ],
        [
            'id' => 9, 'type' => 'pawn', 'provider' => "People's Bank",
            'item_name' => 'Chain Plain (20.8g)', 'ticket_no' => '932-8037301',
            'principal' => 232000.00, 'limit' => null, 'monthly_rate' => 1.12,
            'start_date' => '2026-04-07', 'expire_date' => '2027-04-07'
        ]
    ]
];

echo json_encode($data);
