<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;

class DestinationSeeder extends Seeder
{
    public function run(): void
    {
        $destinations = [
            [
                'name' => 'Siem Reap',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnofN8kGYo8cAhNafBIiBtWgXIomzJz4yaBisMhnystVUhSidRhkcwXez9KOBgJdhodtIVIqN29HhFin1qD_0gUTyMwlOn64Y00CPecePsCLYYKd8C-vLicESElvEVlBKrgscz_-MN7NkDpQn9OqfeEbkDccLif2XOkM0zuMuXoMFZXrVxzmxkfuBvqvEjt9mzyxldOWQfWm7-FcJkbtlJhc9ILmBIw-3GlM528bf6BjuGA-h2IlaK7oM8-k-LqNaVOF2qzn0ov_Y',
                'tour_count' => '24 Tours',
            ],
            [
                'name' => 'Phnom Penh',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4I2l-YCTcNjuS-cQaCegQIfhq-1R1wI0X_9_ON59kYD68Xhpcie557zyqEBw4basmV82bwb3Fqu1cXTs9GQ1jxfos5tDr4yR3GhvKYgXYQ6lHxbHxUeTZ_rfQ46vD_C8C7-4urGPXhN9GKvrTgwc_-VQ4RhGZC7HtOHmT-WfmCK8FKB2mB5OvPMbV2LbHV9R4p7e63evkDAxW5kXucTotMQysBgOkDTJCnSNOnWjqx9MITQJdolIqwnC5lTKsCuyzlEJhjDwDiVE',
                'tour_count' => '15 Tours',
            ],
            [
                'name' => 'Koh Rong',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmgBxNpSHx66bB0sfouZ9GAG3fu7eHeHvoKZxx-4p_IurtpTsXJORjg4NO3qCY2OOWqSt4QiKqEuW1sSvFDfMveyiOOo2JMp1lb749lsZY8c8u36pylxjnr26M43J6_T1QLFJHoYxNDicrxKvgPYn1SkwyC4d-15JIbN1jYrEX-iLkonMdIixcWItYObKwT2_2fI_g154bZthPaDjuc1-SUsy7pXZS1UyKd8LYidDZewcE7bujtp4sEg3v9-_OYTMCrUakEt21gMw',
                'tour_count' => '8 Tours',
            ],
            [
                'name' => 'Kampot',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4OWsbo_6I1f_J8v2vt_EBXFeBUD5bjbDbdQ-d6N8JLElKmoGXs9ZLcPZW2Ak8lebQpft9GRM5epJsiefNuVxVOfL23IFF2EnF4Y9W7Eu7Nf1guzy2WhLU9rRU4aJ9tYFRvzxSxtwRvVR5xmL6BJismmo7atOoen_gp6fPSSdzTmQ3hruBdcCOLB3bR_2Sg51TdQyx9HWnbyDRovTtZFevZDDNIm_TymkI5StIBrPCQdzji2GpJ2D5LYJsvL1RNujBFV4ZhjEx4HI',
                'tour_count' => '12 Tours',
            ],
            [
                'name' => 'Mondulkiri',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe03oma2O5QK2KKg7wLI65-bjk5j1W_fFSUatSr_5SBLKK62I0ozvNPhxU1UXXV4F6S0CifnKk-bhH-qEYpUkWZSWuBgKpGL6aVa95WSn7afEplrWzlZJezMsEEL4roD8PvnD3MDnaI5jZkQfGZ_51cpIiQu2lxzlJR1Bfe-Ox6j3zE-86jMHhbApo8yt-5cM6yMGBaDQLEXLoYF3t-7-nNUVufacnIf0r3aI5CEYdXkqNLvcTS_GOxgWrNA_6UIbaXrsduBvAQQw',
                'tour_count' => '6 Tours',
            ],
            [
                'name' => 'Battambang',
                'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaF__km3NT46qMawUzkVkkMQblxXn3FPs15X-4lRZhPtpeAg9rM3XBRWz7Fvd96USsJ3szMC_iHhJga4YYjsHgk-7BibLyzFjrxpThBhxpialcw4D9nZVIgkVNVRK2Z7uiwEEVZTw19-Ms1RLefEgvJsVh41nDdnDpnCDDd1g_JMAkhRgKaKUKG15km65zEdw8kwKSPlwGZmWSqmZEVX72II3VQxIurSxv5yOzCilTPNK8TXKX556YRKayWoGtmSU2TsMo_s0V8Ps',
                'tour_count' => '10 Tours',
            ],
        ];

        foreach ($destinations as $dest) {
            Destination::create($dest);
        }
    }
}
