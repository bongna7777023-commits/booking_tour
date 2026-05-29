<?php

namespace Database\Seeders;

use App\Models\Tour;
use Illuminate\Database\Seeder;

class TourSeeder extends Seeder
{
    public function run(): void
    {
        $tours = [
            [
                'name' => 'Angkor Wat Sunrise Private Tour',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBf0JJwryV2BK7fFxuHa_vpUyzw6zlAVlg_6hrkmbixqwqyUaq4ZvJYsgxJuLcZRIjhOTCxM5x7GrQox5FrWJdzCj-ov48VkuC7DSIVeOJLEOmADiO3M7xFs9oLVdx_BYIa0R-orywQs-Bk6VH8SLi8TsZd9NkE2SNWhG2coC8vMxRGALkLVfGaOROl6vC5Nk7mjUw1SXZVgXN4ui5jQ6E4BvjYR2Tm5Xxvn51Uskhbl2e5l7GQrpguW4J0fshMxtsSzKZ-8fgmtc',
                'type' => 'History & Memorial',
                'destination' => 'Siem Reap',
                'price' => 45.00,
                'duration' => 'Full Day',
                'reviews_count' => 120,
                'rating' => 5,
                'tag' => 'Private Tour',
                'description' => 'Witness the majesty of the sun rising over the largest religious monument in the world with an expert local guide. Escape the crowds and start with a perfect vista.',
            ],
            [
                'name' => 'Phnom Penh History & Killing Fields',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoLY0-T1JIl5IW7RtF4GojE8D5DwBlmmzzfluztIqY-cHUOFhnya8zWOapUUOpveFxJmnEvyZ5DliSEhPEMIhFdjmXFE4dx2Dvgd6FtOd_HPlLmr1KGldF7u8qdHOE7nKGj-MGZiRUUN5BgP0U_CoUOaezGWLL83wW4SxJVEgX3Dt-h2IMsZAkYhGji9sEReLdmvolyaCwKZ-tp4rjxwPcwvHNxoyFFuFqyOR8E-RXFM2ZwMGiiJyiZE1DI6R2Xst4uquwiGFTUfk',
                'type' => 'Cultural',
                'destination' => 'Phnom Penh',
                'price' => 35.00,
                'duration' => 'Full Day',
                'reviews_count' => 85,
                'rating' => 4.5,
                'tag' => 'Private Tour',
                'description' => "A deeply moving journey through Cambodia's complex past, visiting Tuol Sleng S-21 Genocide Museum and the Choeung Ek Killing Fields monument.",
            ],
            [
                'name' => 'Sihanoukville & Koh Rong Island Escape',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6RyCdU16eSskMbr3tOlyGqVlaZyzxR1FgLg1kngugmyBlO_kIUndze0slfckmEnCoov2NCtKemBDvkWFs4sNBVsja-yl0_kdSWrIq3qiqGdPuxjyqEKTvvKsk6Qd4aa51ORxzw_Q3NEN2y7UFzsoNff474BHD3hSshWFUH37m0H6jl9CtY57mKpJK-hRw4EE1jYsOQI7MYtZSTDYK4CODHkoFOaiUe6aYG5ynHoDjtBeFfzYY94JKhJM-bh0ySFfwXPKvj6msr9c',
                'type' => 'Adventure',
                'destination' => 'Koh Rong',
                'price' => 199.00,
                'duration' => 'Multi-day',
                'reviews_count' => 245,
                'rating' => 5,
                'tag' => 'Island Getaway',
                'description' => "Escape to paradise. Crystal clear turquoise waters, majestic white sand beaches, and ultimate beach relaxation on Cambodia's spectacular southern coast.",
            ],
            [
                'name' => 'Cardamom Jungle Retreat',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuADWGqjrKgR8_kenff6HN2sJ4b3BiNYJmnvFqXykbNHniVGcFEaC4fDJ7XuYCN7wD3G01ADs8iY-d7Q-PPltJwWwHV1yn8MuaBhxaz1AYa8Hkcywwe3_HAYmEM5OWbJNt9qfBI3d807e0hh1-G41hHJ9n_ZmeI70wAiAWYhrHXSqJYmgUzHTmJ35t7TgZSdifwjlzvdvKH1xKwVmaRkz3IlvGapmcWbVS6dW-TRHMet0Ew4--HT1bnGy7CQ0kG3VDP1dkfgBpOQpe4',
                'type' => 'Adventure',
                'destination' => 'Kampot',
                'price' => 320.00,
                'duration' => '3-day',
                'reviews_count' => 42,
                'rating' => 5,
                'tag' => 'Nature Tour',
                'description' => "A 3-day immersive nature trek through Southeast Asia's largest remaining pristine rainforest. Experience wildlife viewing, custom boat rides and luxury eco-lodge stay.",
            ],
            [
                'name' => 'Nomads Street Food Trail',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbLLuP9nqvu2lAEGugIvEa9P9nP7bqosmVaUYn4SVVYsRQmsFNWWZzgAdxPG4cUj0fIWN2_yTS52op7c0raTboT5z_igu8tBO4ZPo6hqGhnTk-SIbdWa4TY9zyyw6gbVwRSLRKQErFFFFMZpSSsIVujW-DjW0oSri8rgVaJ-D6IFK4nBOCLG7MF7SEb6Pm61xv6Y2WfBjTI6eZKgAbcSM4mEq0MC4vSrsZ9t6tCiiVt8lR_HRkwtx4O9af7adbkF3RTcvYSdEl8zY',
                'type' => 'Gastronomy',
                'destination' => 'Phnom Penh',
                'price' => 45.00,
                'duration' => 'Half Day',
                'reviews_count' => 215,
                'rating' => 5,
                'tag' => 'Gastronomy',
                'description' => "Eat like a local in Phnom Penh. Discover traditional hidden culinary gems and taste the very best 'Nom Banh Chok' noodle bowls and skewers in the city.",
            ],
            [
                'name' => 'Hidden Bays of Koh Rong',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMvpakczw0Fij4eP0XZT8R0hCGzbpcQ1LFhC1sRVv2CQV5kr7KQt0fKb8CzD4Fui9aPRYYbzD7P4KvJYTTNW5bShlalptC9HnoaBWMsoB5Gn3oVG_QZs3z1nZtdZSKBx0tabiHdjkhLHXrN6ewfr3pIT9G0Bk_D6gp3FXQv0V3DgwuCkX3UC3X2fFrL0_NpH9xeB5nEVzUR9caL-kvaOcl4EVRjBFxB-BBGYHy5yvcNPEKEYQnWdWUlZ0cgogeGgxBAiKynS-RuRE',
                'type' => 'Adventure',
                'destination' => 'Koh Rong',
                'price' => 120.00,
                'duration' => 'Full Day',
                'reviews_count' => 89,
                'rating' => 5,
                'tag' => 'Eco-Adventure',
                'description' => 'Sail to uninhabited pristine beaches and snorkel in breathtaking vibrant coral gardens. Complete boat tour with premium local gourmet lunch on board.',
            ],
            [
                'name' => 'Kampot Heritage & Spice',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBufiDzJiFevAsA1BDOyN0c-2KNefK6UIS1oJNmI1HN0eanyMJiwdAsQbtcqcsTrbukAusZ8zdKALVQHEh_Zee1Ja4Eg1WOtNDiWPGVY538vpGGU8F_JDnKBDZOBqE_31gu4GpvNvzOdniw_-27HehmkIBWWLq8N3-u2Z1IwHoL93rAoYh3iq4CykHkXPF2vp1d22wbHxvwT-FlDT2gRSfDLcGYQtAEgmFPzGeRvsc47xodjfSWWMXFhMG8JWqdNv4vOiUaaLpx5p4',
                'type' => 'Cultural',
                'destination' => 'Kampot',
                'price' => 55.00,
                'duration' => 'Full Day',
                'reviews_count' => 67,
                'rating' => 5,
                'tag' => 'Countryside Cycling',
                'description' => "Discover the world's best organic black and white pepper farms and explore French colonial architecture in a slow-travel premium cycling tour across Kampot.",
            ],
            [
                'name' => 'Artisans of the Silk Island',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1mkxEwxWd-c1S540-XNGjcxzXNnmK508FwC-Ikog7OUITgGSLz1RFb0aoOz8CkV8v5mQk9NhvLAgBydUPupJ7skfMvnyd278S-fmRIClQF2qHaaY4_SXhDbzfEoCqBDvU39hAF_ugGG2mLu2Pv89wG8vsrlTHLMEPTbGbXPnpFmk1SprThuye4aQQlc4BrQt-cJzcXqxXeUvGI2-Gpcr7TMbmxBZeIKYR1LOx-1sfWkQKNpnDFY2sVGLuqt-tKbzRtkZhk749JYI',
                'type' => 'Cultural',
                'destination' => 'Phnom Penh',
                'price' => 35.00,
                'duration' => 'Half Day',
                'reviews_count' => 31,
                'rating' => 5,
                'tag' => 'Heritage Work',
                'description' => 'Visit legacy silk weaving communities on Koh Dach (Silk Island). Learn the generational, meticulous art of handmade silk production from cocoon to thread.',
            ],
        ];

        foreach ($tours as $tour) {
            Tour::create($tour);
        }
    }
}
