<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $articles = [
            [
                'author' => 'Sombo Chay',
                'title' => 'A Morning at Angkor: Finding Stillness in the Stone',
                'date' => 'Oct 24, 2024',
                'read_time' => '5 min read',
                'category' => 'Culture',
                'description' => "Beyond the crowds and the iconic sunrise shots lies a world of quiet contemplation. Discover how to experience the ancient temples of Angkor in a way that connects you to their rich spiritual heritage and majestic architecture.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Y2HtLeteV-pUN7qM8ajaBLqIyAnYzGidfIHpcnIGSIJwF3pUJrJUja41CWDJGWR1BuI3_Zl_-n6ggt8EA230UEziLTntz7iiDPLxwsQfiULdLlhiLixO0cPw4Fsr_qMmqZms3NsCT4_qek1USjnptFEsgMWoaF1Q8qNq0e48jCU_if1Dd23DVHvcBP66xNyLg24UN1GEbQuXZDF3nEGbBipXjQ5I5VO7_tyudF6sI9B7zzg_l9az3s7VTFX4frC9waxkwS4UWIk',
                'featured' => true,
            ],
            [
                'author' => 'Sreymom Pich',
                'title' => '10 Must-Try Street Foods in Phnom Penh',
                'date' => 'Oct 20, 2024',
                'read_time' => '4 min read',
                'category' => 'Food',
                'description' => "From smoky sweet Bai Sach Chrouk to the delicate layers of authentic fish amok, explore the beautiful, high-energy soul of Cambodian culinary traditions right on the street corners.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvGncBlCIeP86quYEGBJqCjqu-LgoN8F-p9dT9sHmWKxsbxDhS2hqjQrxoG7G5lTqYRx6TxxVsYtlcNq09SUMboQ24PUf0plNahotYyayxLVo8WeqYHAUKwpBEJviYXycTQ5Jn47TplEYZ5dOto3wFrygMvf3fT6uiSgSgCljdFTp24KpiKKeH7rQyqYLzdpKPLIFNDr5ce01XmXVN5Da777TZvKsUtHwwSlGV5NCyRXno6OFBfGBMTtJ04G3wbB72Docymnvpy9g',
                'featured' => false,
            ],
            [
                'author' => 'Channa Vong',
                'title' => 'The Lost Temples of Koh Ker',
                'date' => 'Oct 15, 2024',
                'read_time' => '8 min read',
                'category' => 'Culture',
                'description' => "Venturing off the traditional tourist path to explore the enigmatic, seven-tiered pyramid of 10th-century capital Koh Ker standing tall amidst deep green jungle foliage.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JiNSOUuvK56zm78bIPP_GfvF04lZ0sEpBVBP0RIEypi1bOnP4t9jV5xB4C7dTr8AbHJ7AfBNsDG9tKreXiDQ6umSQ8LmYQ5YvvMbeUAnUsabp6mM0cx6G_S85TVEkoFv08eAv3ZFstFPXdpsVPYv8H40PeMVVY2Vhip1ZrBS9D2cjO4S1vCI50D83gNtFvtzUHYdrCzT3YjJEARS1q6dqYIbPjAETzjQoiXdckYJa1ZTD6NJshBbxveHf7sYUPakArQIDXUXq0Q',
                'featured' => false,
            ],
            [
                'author' => 'Dara Siem',
                'title' => 'How to Travel Sustainably in Cambodia',
                'date' => 'Oct 12, 2024',
                'read_time' => '6 min read',
                'category' => 'Sustainability',
                'description' => "Practical, inspiring tips for minimizing plastic use, supporting authentic local craft communities, and preserving the Kingdom of Wonder's fragile ecosystems during your journey.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNN2o_whCeuibRrYnmeU-_I5TH_pftodBNVPRLMVlYEY5nKEqTse34PuvBrOA0ZvRbAJFan-_rmR0P9I9ai_mjmUsHJvnKhy1_sZODH0nYzQ5qgffadTOqp99ctle9XOEjez6XHyYh7oWtpcjyKW-5LguAvsKIVQ3ey9x2kvastUWtFY8c8tkxEOxgWC__fk-WoqU9w7p1csaNHLlA_cn5Jt-G-iFWQid14EwN9CmE-jCHIpPaG9EjxzSH1TMPOXYipjjI6pCzUw0',
                'featured' => false,
            ],
            [
                'author' => 'Sophea Keo',
                'title' => 'The Art of Silk: A Village Tradition',
                'date' => 'Oct 08, 2024',
                'read_time' => '5 min read',
                'category' => 'Culture',
                'description' => "Exploring the timeless, generation-spanning craft of manual silk weaving on Koh Dach island set along the graceful waters of the Mekong river near Phnom Penh.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3u9tAkBWKYniSEOXzqJ0lwOn9iGKGb6h_RarZDJjzKw1WPkQvA8XieD0ZixDAFxHMX_1Yy-4jOs8NO5xXz7gJ1J-JBoKFAYOcdkuFdGx2bEgx9Twk-Jc_NqsKMbi5jSqo4t2dvEqjpSL2uaR5ko5LxAbUDEQCfaNd0aMRciJ1Ew0wj5EgrimBpTHJeWEZA9ozKFg-xyBd2gsGRD-xMc06dtXWTXsN9Y2oLzw63jXhuXdMkrzg3YhptFLigSoO1uNUX4HuboyInmk',
                'featured' => false,
            ],
            [
                'author' => 'James Taylor',
                'title' => 'Paradise Found: Island Hopping in the South',
                'date' => 'Oct 05, 2024',
                'read_time' => '7 min read',
                'category' => 'Travel Guides',
                'description' => "Our ultimate, curated guide to discovering the best untouched white sand beaches, clear oceans, and hidden coves of Koh Rong and beautiful Samloem island.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIsU1VkVw-FtsTiag86IGYVUsmYCazyw9TNH1UnfVsQKDL4CeqLWAaENaRTw6IjXNzgvASvA32DN3gOlgIOS7jPAxA2wABhYEOjL5vl29olyeGahbyVdy6tHKvimI6uapNvOl1a7tjUq8UNI6Rdw9A1qzRVNcd2_kDiARzUPlthA-rbHJHUvS0zzX30yP4xhWrQAfSXhMx4u7Mxd8Vrzd7xWdtnLF5VOKRXUOaeVW9r8nDKmcY42yYsXVRuf3R6eMv-NerovJjHbU',
                'featured' => false,
            ],
            [
                'author' => 'Vireak Chan',
                'title' => "Chasing Light: A Photographer's Diary",
                'date' => 'Oct 01, 2024',
                'read_time' => '6 min read',
                'category' => 'Photography',
                'description' => "Pro level technical tips, camera settings, and mapping secrets for photographing the golden hours, reflection ponds, and sacred architecture of Cambodia.",
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEgYSQvpoMOLz02qRhEHUjyjV2vgwH3t6ZM3LXn33fAKMX96x8BAc1tNrns_yuJ8GjxlEC2ABI6nfIp1Ns-7TSRA-aU-rPjNqwlh0dccJbGxfca9s4BAcsWUfoyZHX3GOFsJjvmevMX0Z-fHljpAWmuyKiUzPY46hRCnvu21ZRm14x2nSZhLCkxTvBfxPd_1S4AsCaxWUct-aSZu2BkR48o6mZEzt9hy3xTCqiezYpDzW1OroK0O032HNXhU5dlnmmLWKezylgKBI',
                'featured' => false,
            ],
        ];

        foreach ($articles as $article) {
            Article::create($article);
        }
    }
}
