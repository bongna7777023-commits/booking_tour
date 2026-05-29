<?php

namespace Database\Seeders;

use App\Models\Review;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $reviews = [
            [
                'name' => 'Sarah M.',
                'country' => 'United Kingdom',
                'avatar' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuClWH-ZuracxQpDrvLMFCAhSpcYL_NHNmES1dyVWMYEct7gQhYGNTLV9mm6G7VKEZVt0Xlvg6lQJqLlIJG1E9XCl-VhoCxTgGmo7F8p-uAzPw9d6HJZj_yQyRyQjiA_7U9mm-HlZ3QeubSvOlxDByCgNuQnr1lfLFOwjgEsItlfmAUmu-zKNXDGm4ddJLkEU3RwlzHcA1OwD8Aije-UaVmQJGUqDsn9i8mwQkPV5aU_lSExjhPHzJop_UU7Zt0H8lJN2D573WUFUM4',
                'text' => '"The sunrise tour was life-changing. Our guide Sopheap spoke perfect English and shared stories of the temple we would have never known. Truly authentic!"',
                'rating' => 5,
            ],
            [
                'name' => 'James T.',
                'country' => 'USA',
                'avatar' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRvVpiyKSgBHO3COyC1a2Xgb5JvxZCWol7eFsGf1UM_ifp2Nk0TqrqYDPgZ7AKJE50WQmJIeopxoO2C5X6PRFgkYlCwI4LjvtdfQWaYu0EMqOSz2aCUvmEmtd0WW-RwikWS5A5-uYcMGx_sx6S-sMp-SyK5oqQgBOOZlY9ISP1UblOSEPvAcfieypCKVTAe-W5t7cWPAQPYZC16m5MTgI6yCW0wGOclppuJcGf-AQEBeXxwCUnyfCnG1rAcUZNRZQ5eAIIx7cZi5I',
                'text' => '"KhmerJourney made our Koh Rong escape so easy. The transport was seamless and the hotel they recommended was breathtaking. Best holiday ever!"',
                'rating' => 5,
            ],
            [
                'name' => 'Linh N.',
                'country' => 'Vietnam',
                'avatar' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPGAtREETlFhM8UG4oFUHC2QfOo8sU1Ez3GM6sznEvhsIzZR94HepZwhEqWIxfdYkaxxlFrDLvmvd-zNzT7M_9DpFvDem2iEoB3dcxW3uko7hSgQ6BiRdxb8Xh45YhQCkiSJUhV4RHitlnTqo7R5DQLgt7knHd3GHLcafsREKJZjft9ZAEj5x8UpR1_7nVI6AfvaPmnFZ2QqX2BbLNDiN3FRy-yFf4SVx1wvgD3aWmsg77T3UwsQ3T95LwhkwbuE_epzfqBlFIGBM',
                'text' => '"As a solo traveler, I felt so safe and well-cared for. The Food & Culture tour in Phnom Penh was the highlight of my trip. Highly recommend!"',
                'rating' => 5,
            ],
        ];

        foreach ($reviews as $review) {
            Review::create($review);
        }
    }
}
