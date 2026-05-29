export interface Tour {
  id: string;
  name: string;
  image: string;
  type: 'Cultural' | 'Adventure' | 'Gastronomy' | 'History & Memorial';
  destination: string;
  price: number;
  duration: 'Half Day' | 'Full Day' | 'Multi-day' | '3-day';
  reviewsCount: number;
  rating: number;
  tag: string;
  description: string;
}

export interface Article {
  id: string;
  author: string;
  title: string;
  date: string;
  readTime: string;
  category: 'Travel Guides' | 'Culture' | 'Sustainability' | 'Photography' | 'Food';
  description: string;
  image: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  country: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Destination {
  name: string;
  image: string;
  count: string;
}

export const DESTINATIONS: Destination[] = [
  {
    name: 'Siem Reap',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnofN8kGYo8cAhNafBIiBtWgXIomzJz4yaBisMhnystVUhSidRhkcwXez9KOBgJdhodtIVIqN29HhFin1qD_0gUTyMwlOn64Y00CPecePsCLYYKd8C-vLicESElvEVlBKrgscz_-MN7NkDpQn9OqfeEbkDccLif2XOkM0zuMuXoMFZXrVxzmxkfuBvqvEjt9mzyxldOWQfWm7-FcJkbtlJhc9ILmBIw-3GlM528bf6BjuGA-h2IlaK7oM8-k-LqNaVOF2qzn0ov_Y',
    count: '24 Tours'
  },
  {
    name: 'Phnom Penh',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4I2l-YCTcNjuS-cQaCegQIfhq-1R1wI0X_9_ON59kYD68Xhpcie557zyqEBw4basmV82bwb3Fqu1cXTs9GQ1jxfos5tDr4yR3GhvKYgXYQ6lHxbHxUeTZ_rfQ46vD_C8C7-4urGPXhN9GKvrTgwc_-VQ4RhGZC7HtOHmT-WfmCK8FKB2mB5OvPMbV2LbHV9R4p7e63evkDAxW5kXucTotMQysBgOkDTJCnSNOnWjqx9MITQJdolIqwnC5lTKsCuyzlEJhjDwDiVE',
    count: '15 Tours'
  },
  {
    name: 'Koh Rong',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmgBxNpSHx66bB0sfouZ9GAG3fu7eHeHvoKZxx-4p_IurtpTsXJORjg4NO3qCY2OOWqSt4QiKqEuW1sSvFDfMveyiOOo2JMp1lb749lsZY8c8u36pylxjnr26M43J6_T1QLFJHoYxNDicrxKvgPYn1SkwyC4d-15JIbN1jYrEX-iLkonMdIixcWItYObKwT2_2fI_g154bZthPaDjuc1-SUsy7pXZS1UyKd8LYidDZewcE7bujtp4sEg3v9-_OYTMCrUakEt21gMw',
    count: '8 Tours'
  },
  {
    name: 'Kampot',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4OWsbo_6I1f_J8v2vt_EBXFeBUD5bjbDbdQ-d6N8JLElKmoGXs9ZLcPZW2Ak8lebQpft9GRM5epJsiefNuVxVOfL23IFF2EnF4Y9W7Eu7Nf1guzy2WhLU9rRU4aJ9tYFRvzxSxtwRvVR5xmL6BJismmo7atOoen_gp6fPSSdzTmQ3hruBdcCOLB3bR_2Sg51TdQyx9HWnbyDRovTtZFevZDDNIm_TymkI5StIBrPCQdzji2GpJ2D5LYJsvL1RNujBFV4ZhjEx4HI',
    count: '12 Tours'
  },
  {
    name: 'Mondulkiri',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe03oma2O5QK2KKg7wLI65-bjk5j1W_fFSUatSr_5SBLKK62I0ozvNPhxU1UXXV4F6S0CifnKk-bhH-qEYpUkWZSWuBgKpGL6aVa95WSn7afEplrWzlZJezMsEEL4roD8PvnD3MDnaI5jZkQfGZ_51cpIiQu2lxzlJR1Bfe-Ox6j3zE-86jMHhbApo8yt-5cM6yMGBaDQLEXLoYF3t-7-nNUVufacnIf0r3aI5CEYdXkqNLvcTS_GOxgWrNA_6UIbaXrsduBvAQQw',
    count: '6 Tours'
  },
  {
    name: 'Battambang',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaF__km3NT46qMawUzkVkkMQblxXn3FPs15X-4lRZhPtpeAg9rM3XBRWz7Fvd96USsJ3szMC_iHhJga4YYjsHgk-7BibLyzFjrxpThBhxpialcw4D9nZVIgkVNVRK2Z7uiwEEVZTw19-Ms1RLefEgvJsVh41nDdnDpnCDDd1g_JMAkhRgKaKUKG15km65zEdw8kwKSPlwGZmWSqmZEVX72II3VQxIurSxv5yOzCilTPNK8TXKX556YRKayWoGtmSU2TsMo_s0V8Ps',
    count: '10 Tours'
  },
  {
    name: 'Banteay Meanchey',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD47C_NZtpI9Dui_rrvxT5IBNDIWl53poOFlEAU3Ru1-klnbA1gPrRuo-RIlKZPozbk01J854GGagJFqQ9RiGYiyJE-ANwsySrOz1BZqGqZi36XimHbZnLmGnWbM0DKHBgV5kwYub2w6gMzmYvSF7qyfcgACRUNDQE5BLWnIG7j1S6Zsjjh40Gz3_51Kq_otpS6y8wHkV0Oi-OKDbNG2GOrgNanFh3WO7W9B_BoaF1IMuhb61b-r_KuxapLwztTTOZHCmgTJVkUpEU',
    count: '5 Tours'
  },
  {
    name: 'Kampong Cham',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0TAS6FTY35HhQ0zrFbGNEh9VwFFBvlrFxgU2js6Q7H0I-otb2QBP-HI5Z-9nfQvF5iBpVPp3Fcn_XQQ9e4Z6G8dH2Ar5XjNvsEPOS1BqyQh5SM65c5vQHiqk1x0sEq7vpm4O_jNqPSVQUBZk5Q7MAeYbPQSOEVO1WwH11MvPkhidklIypT-VGFB7SzLlRf1t5K5DZRP4HK15SJIN_QrkFDpmJc7ldbYzn0i3fTyJAMK9Fwx0nRPkmpkjnvqHxsLiAxPnK1fG2L4',
    count: '7 Tours'
  },
  {
    name: 'Kampong Chhnang',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHtI7suIPQ87FH4s8ACGeLxcdRRrKZ6-RA8UB6MpgGtPz5XHqEYEtwI96_-J6P54s5K-G_bIxLYj5S-OQqCJpCx3X85Yd0BqEFkCYqYh7R_weFG4YRWIXDLDCvY1m79Y9L9bnPki5B-EH7hRhK8n9tmCJ1Y2BkBpG6ogDR8yEqH6iFU4hQTDgtH2hmnIFqMBB9eLDoGVQh6GQiMF5P9Pxt9MF3WMjSx5lFyQbNIn14g1CqJkI0UWu_tV5_nwM9XZ4UixItcLUCxqQ',
    count: '4 Tours'
  },
  {
    name: 'Kampong Speu',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzI8x0nJ2B3oMq0xP8LgXAKSpNICR5zUk4ADBQnFJwO1KZB4x8SvRgDP5bX0Pxp4T_SfQqB-7AdGEQ5r_P8n-6PDKMBXKXL3dWP_aLxEP0_GQ7W1PpffKJXY-bt8iTOdqWABUMwYJ81qAo4Mek2t1GLBEHhRHf1PpLiGz7s5_rsuPn7yN4t4FCqigk5GWNgBn_W0QqQvq8POhiF1z9C9LDJmBp2CN5p8mrvhE6B7q_qV7YLLK1VUvBWrgFKZ2tQ_GQq2m2psvHqvI',
    count: '3 Tours'
  },
  {
    name: 'Kampong Thom',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAL4DQCzN7xWJ_NhY_0K1FDZ_kQB18wYbViqb3kM4UytYPF6uHV8Pzft0-7l9vJixnxFGF5BMzDNVE0FJ6Rz0rOGZ8nMMkQIK83qPTwfPy_JcWQ9qG-66J5vyFn5frdx5LmXX4Qr8_O6AmA9B9OQvEasIP1Y5R5C8UheUc1lYfoZCdT-CynoK7y2nNdakAo7jAlCTn7IsD2qLDj_J5bKqXFo2yQ3p4T1tRlQ1RzfFoVJ_cxqJPA8H5hbCce8Pr4NKqSRF8DN7Q',
    count: '5 Tours'
  },
  {
    name: 'Kandal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBW5w0Bg4k2nXWjUUvW5i9k3kTwX14I9axRsmB6ZQY5J8K1cc0lQOYD4K3W2v8BHqgCr5NHeGMJ1pwY_ucFI0B3ECvCWxMBRV15vLCBp_0lrBy0p8__xRfiQ5kl0o3e3kqM90J4G3tKwYDWSTUGmyx_yq0teFvF_RjGeX_C0j7I3TvnEAM2pd0dMdb6cHjQ6OBfGn5KQY8v1Svz9qlLpPk1H3KMi9Tq5WJqQnQHM_R0wqnw4IB2lDL2lJS0CQY4KSMhA51YNEpLwzM',
    count: '4 Tours'
  },
  {
    name: 'Kep',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2nS6EC2W7_X_R6L7qX2VNSH8GhtV68IOAeHqs0K_-2GHMiCQFpmNs6-q6kQqGfBEbRzQe3hGBYZ3zSLt3gPn4LFeVOsQ4tHq6Y9nXy3hJ6b3HMGQ8PYEfJfmhHz3vTPWPlUN3QoY2DIm0fOmpQGBU7l1bM-dGEqMEx6lP_dq6RJV2Q1hEUkFNIEfNnsaHRFdQ7ADfPEyMC8vFPbyH2khiM_TPYDJWqOjBMq3s1r26ZP0q0eXqgqLGRPpVPjfjY4SagHDvL6YIRkA',
    count: '6 Tours'
  },
  {
    name: 'Koh Kong',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNGjEu4td_jgRH3jPITq-WB0kRqp-YdWxyJQyS6TDYwW2oFivd6BcX4Q7B4nFH6gxJgKcxYBEkYMqexGkOVGs89Kig88jEqnlEIU-Ft6VhhVMfQqKEcFPAqSLqg_mL_QbTCR49CNZxSNlRL4d55eNWHCWqL6AhFw04SCAra2pbUQzqjPbRTstBy7BS6s2tI7aXzCsKLC8iLp72sn1Kq8m1C3qYeBmBFfWz0BWB0fqW9SkZKGBjGnfF-yz7SUq0WEk9sGGbP3F8-pE',
    count: '5 Tours'
  },
  {
    name: 'Kratié',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY59SKiBhzSUqYgYV5_0G8lgFQ2ON4oXnqid3DSAr5BPETp2Wrn0vC65TFJZ4tQ7Tv6ZJX1ys1TKDZIKWRPef8bQjRG3kCS_iSffAHmhQsAT8pBOFHJQGb-N-0tfBHkwWmM_ozFiNz8iMzi09IfNQk7MspHqR9KqJbWJZqMbEeqQ7X0tBPi50DPrNp6LpQrv04Ujb29v98Z9AazBvySpRRPPi7rA8v5d0sZ4axq1ou3jLGb3N4VQpD81O6SjhRip0ewkCXAHV7kTc',
    count: '4 Tours'
  },
  {
    name: 'Oddar Meanchey',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi75BiyUL98bKNk7VJ67ggV22cltOf7_OZBWJ6KVwTTE7fNLAjcLFlAWjo5nADgIqIL3BsGFFX9bQSAy1DNVCJFYsEydNdx6BrnsyVStMCD0gIXQZ3aAgf3GGEQIGIGbMJcdMYJY70ynfJq2WD9cnIQ6rtp4pqcKzAxa0CRV3PdEnZzH9lvyMkLxxRYBwLhiLZW6oRbBx7k2Kgn_DbL5DloQ94_AHxIF7FRYTkMTfwhgf2b0aPltRBbK_f2V4Sq2fAdu0L3tc33fQ',
    count: '3 Tours'
  },
  {
    name: 'Pailin',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD47C_NZtpI9Dui_rrvxT5IBNDIWl53poOFlEAU3Ru1-klnbA1gPrRuo-RIlKZPozbk01J854GGagJFqQ9RiGYiyJE-ANwsySrOz1BZqGqZi36XimHbZnLmGnWbM0DKHBgV5kwYub2w6gMzmYvSF7qyfcgACRUNDQE5BLWnIG7j1S6Zsjjh40Gz3_51Kq_otpS6y8wHkV0Oi-OKDbNG2GOrgNanFh3WO7W9B_BoaF1IMuhb61b-r_KuxapLwztTTOZHCmgTJVkUpEU',
    count: '3 Tours'
  },
  {
    name: 'Preah Sihanouk',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6RyCdU16eSskMbr3tOlyGqVlaZyzxR1FgLg1kngugmyBlO_kIUndze0slfckmEnCoov2NCtKemBDvkWFs4sNBVsja-yl0_kdSWrIq3qiqGdPuxjyqEKTvvKsk6Qd4aa51ORxzw_Q3NEN2y7UFzsoNff474BHD3hSshWFUH37m0H6jl9CtY57mKpJK-hRw4EE1jYsOQI7MYtZSTDYK4CODHkoFOaiUe6aYG5ynHoDjtBeFfzYY94JKhJM-bh0ySFfwXPKvj6msr9c',
    count: '10 Tours'
  },
  {
    name: 'Preah Vihear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JiNSOUuvK56zm78bIPP_GfvF04lZ0sEpBVBP0RIEypi1bOnP4t9jV5xB4C7dTr8AbHJ7AfBNsDG9tKreXiDQ6umSQ8LmYQ5YvvMbeUAnUsabp6mM0cx6G_S85TVEkoFv08eAv3ZFstFPXdpsVPYv8H40PeMVVY2Vhip1ZrBS9D2cjO4S1vCI50D83gNtFvtzUHYdrCzT3YjJEARS1q6dqYIbPjAETzjQoiXdckYJa1ZTD6NJshBbxveHf7sYUPakArQIDXUXq0Q',
    count: '5 Tours'
  },
  {
    name: 'Prey Veng',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQFQfdsKQ7rTfVK9cE5k1vB1kmMy1hr0zHHZQd09wEjmhS2hpE1_7iIK8dH6sCWq-1OYpYw5kHk4P44ATR7m2fPn_GeDvF3m1vGVgQeTnI2NUBfU2iAlO-Hl6I2OQNdsV7Y4UU-vMxRhWC1QjyJ8LxBojd4b3Q94kWlLffn0EiwIUC4tIf-3Gkq-ua_z3KBLkMt6Lq7qAhG4xJ5V1jq7Y4d4B29Y2ZMFEYfI-J2IalJID4hLf3HQ4DP8tCAdhrOZA56gKj-Gj8iM',
    count: '3 Tours'
  },
  {
    name: 'Pursat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXGk9bYylY9OZkllcZDLUIfRS98j1PZYstCBtHSdG8J1OrWhq3X4ccz-YCsOj4R-LX5xE8qBxHE52BmI0uKf3kC_zMNUAAmxXGVS0z2WUnxDNxpFcR5w8pXJAN4Cl1OKW09eFYl9-sPAI2kGIDLMOO7mlG7bGF8jYns4sY51i_j9UHC6FqZFoGsFM4GGdTfwF-Ga4BMFgJG6U_2vIrr5QxVHQ7DB0OcPyAAQCPy7Q0HVhAiQv83NQ5BW0B5tHLP0n_8e4IPZSzLjk',
    count: '4 Tours'
  },
  {
    name: 'Ratanakiri',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCjpV4OQltT7HMCZ9UtSJOsgI5X7amHLRzQ5oHjEGVfgKH46ZXbH5qHZ7CTENcOqM-gZxv58Wh5ZTEKwEEjBPnkAHRYRSNjW5r5V_wy4x-1dSAF_BQCvJkF9HwQ2NjyCzsChWYcGzMXVIBldGy73hFTyqxxWe2xw9dQKSrEmcHmsqtV9TZWWWw9r_LbSdAGW3LqB-M_3hb4gyx3-sRPqK3tQ2fz8cBzzQNX7l5b0aBtG1Buek0ONyB4-AhwR5_ILrfg82nSl2lWzE',
    count: '5 Tours'
  },
  {
    name: 'Stung Treng',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi75BiyUL98bKNk7VJ67ggV22cltOf7_OZBWJ6KVwTTE7fNLAjcLFlAWjo5nADgIqIL3BsGFFX9bQSAy1DNVCJFYsEydNdx6BrnsyVStMCD0gIXQZ3aAgf3GGEQIGIGbMJcdMYJY70ynfJq2WD9cnIQ6rtp4pqcKzAxa0CRV3PdEnZzH9lvyMkLxxRYBwLhiLZW6oRbBx7k2Kgn_DbL5DloQ94_AHxIF7FRYTkMTfwhgf2b0aPltRBbK_f2V4Sq2fAdu0L3tc33fQ',
    count: '3 Tours'
  },
  {
    name: 'Svay Rieng',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz2lK7PFJst3ppQbKMrOG0LQWvWGqBPIbx8BkIUSI2AjBOjCOUv4hM6dxm_LVfPm1lY1_uYxoRgJ7NHdp6z2-2WwNqB2SO3W2pnXhSnjBddO8_HU4s2YV59AnHH5bRslhVhtWQ6kztLyhcdksh3Yz85v-k9PqH4pz_2aN7f3R-vv2zltST1rE-GkQJrbLBY8fEir1t4LmIFcKfNquBmvSKxZvFnZ6hI6ZQhRYd7xtC3C4ld2c8PQp3GRkigIHeMT76zfgbfWzJNsw',
    count: '3 Tours'
  },
  {
    name: 'Takéo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHtI7suIPQ87FH4s8ACGeLxcdRRrKZ6-RA8UB6MpgGtPz5XHqEYEtwI96_-J6P54s5K-G_bIxLYj5S-OQqCJpCx3X85Yd0BqEFkCYqYh7R_weFG4YRWIXDLDCvY1m79Y9L9bnPki5B-EH7hRhK8n9tmCJ1Y2BkBpG6ogDR8yEqH6iFU4hQTDgtH2hmnIFqMBB9eLDoGVQh6GQiMF5P9Pxt9MF3WMjSx5lFyQbNIn14g1CqJkI0UWu_tV5_nwM9XZ4UixItcLUCxqQ',
    count: '4 Tours'
  },
  {
    name: 'Tboung Khmum',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0TAS6FTY35HhQ0zrFbGNEh9VwFFBvlrFxgU2js6Q7H0I-otb2QBP-HI5Z-9nfQvF5iBpVPp3Fcn_XQQ9e4Z6G8dH2Ar5XjNvsEPOS1BqyQh5SM65c5vQHiqk1x0sEq7vpm4O_jNqPSVQUBZk5Q7MAeYbPQSOEVO1WwH11MvPkhidklIypT-VGFB7SzLlRf1t5K5DZRP4HK15SJIN_QrkFDpmJc7ldbYzn0i3fTyJAMK9Fwx0nRPkmpkjnvqHxsLiAxPnK1fG2L4',
    count: '3 Tours'
  }
];

export const TOURS: Tour[] = [
  {
    id: 'banteay-meanchey-temple',
    name: 'Banteay Meanchey Border Heritage',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD47C_NZtpI9Dui_rrvxT5IBNDIWl53poOFlEAU3Ru1-klnbA1gPrRuo-RIlKZPozbk01J854GGagJFqQ9RiGYiyJE-ANwsySrOz1BZqGqZi36XimHbZnLmGnWbM0DKHBgV5kwYub2w6gMzmYvSF7qyfcgACRUNDQE5BLWnIG7j1S6Zsjjh40Gz3_51Kq_otpS6y8wHkV0Oi-OKDbNG2GOrgNanFh3WO7W9B_BoaF1IMuhb61b-r_KuxapLwztTTOZHCmgTJVkUpEU',
    type: 'Cultural',
    destination: 'Banteay Meanchey',
    price: 40.00,
    duration: 'Full Day',
    reviewsCount: 38,
    rating: 4.5,
    tag: 'Heritage Tour',
    description: 'Explore the fascinating border town of Poipet and visit the ancient temple ruins of Banteay Chhmar, a hidden gem of Khmer architecture.'
  },
  {
    id: 'kampong-cham-riverside',
    name: 'Kampong Cham Mekong Riverside',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0TAS6FTY35HhQ0zrFbGNEh9VwFFBvlrFxgU2js6Q7H0I-otb2QBP-HI5Z-9nfQvF5iBpVPp3Fcn_XQQ9e4Z6G8dH2Ar5XjNvsEPOS1BqyQh5SM65c5vQHiqk1x0sEq7vpm4O_jNqPSVQUBZk5Q7MAeYbPQSOEVO1WwH11MvPkhidklIypT-VGFB7SzLlRf1t5K5DZRP4HK15SJIN_QrkFDpmJc7ldbYzn0i3fTyJAMK9Fwx0nRPkmpkjnvqHxsLiAxPnK1fG2L4',
    type: 'Cultural',
    destination: 'Kampong Cham',
    price: 30.00,
    duration: 'Full Day',
    reviewsCount: 52,
    rating: 4.5,
    tag: 'River Journey',
    description: 'Cross the legendary bamboo bridge and visit Wat Nokor, a unique 11th-century temple built within a modern pagoda compound.'
  },
  {
    id: 'kep-crab-market',
    name: 'Kep Crab Market & Island Sunset',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2nS6EC2W7_X_R6L7qX2VNSH8GhtV68IOAeHqs0K_-2GHMiCQFpmNs6-q6kQqGfBEbRzQe3hGBYZ3zSLt3gPn4LFeVOsQ4tHq6Y9nXy3hJ6b3HMGQ8PYEfJfmhHz3vTPWPlUN3QoY2DIm0fOmpQGBU7l1bM-dGEqMEx6lP_dq6RJV2Q1hEUkFNIEfNnsaHRFdQ7ADfPEyMC8vFPbyH2khiM_TPYDJWqOjBMq3s1r26ZP0q0eXqgqLGRPpVPjfjY4SagHDvL6YIRkA',
    type: 'Gastronomy',
    destination: 'Kep',
    price: 35.00,
    duration: 'Half Day',
    reviewsCount: 73,
    rating: 5,
    tag: 'Food Tour',
    description: 'Taste the freshest Kep crab at the famous Crab Market, then take a boat to Rabbit Island for pristine beaches and a stunning sunset.'
  },
  {
    id: 'koh-kong-mangrove',
    name: 'Koh Kong Mangrove Kayaking',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNGjEu4td_jgRH3jPITq-WB0kRqp-YdWxyJQyS6TDYwW2oFivd6BcX4Q7B4nFH6gxJgKcxYBEkYMqexGkOVGs89Kig88jEqnlEIU-Ft6VhhVMfQqKEcFPAqSLqg_mL_QbTCR49CNZxSNlRL4d55eNWHCWqL6AhFw04SCAra2pbUQzqjPbRTstBy7BS6s2tI7aXzCsKLC8iLp72sn1Kq8m1C3qYeBmBFfWz0BWB0fqW9SkZKGBjGnfF-yz7SUq0WEk9sGGbP3F8-pE',
    type: 'Adventure',
    destination: 'Koh Kong',
    price: 55.00,
    duration: 'Full Day',
    reviewsCount: 44,
    rating: 5,
    tag: 'Eco-Adventure',
    description: 'Paddle through pristine mangrove forests and spot exotic wildlife in Koh Kong\'s stunning coastal ecosystem with expert local guides.'
  },
  {
    id: 'kratie-irrawaddy',
    name: 'Kratié Dolphin Discovery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY59SKiBhzSUqYgYV5_0G8lgFQ2ON4oXnqid3DSAr5BPETp2Wrn0vC65TFJZ4tQ7Tv6ZJX1ys1TKDZIKWRPef8bQjRG3kCS_iSffAHmhQsAT8pBOFHJQGb-N-0tfBHkwWmM_ozFiNz8iMzi09IfNQk7MspHqR9KqJbWJZqMbEeqQ7X0tBPi50DPrNp6LpQrv04Ujb29v98Z9AazBvySpRRPPi7rA8v5d0sZ4axq1ou3jLGb3N4VQpD81O6SjhRip0ewkCXAHV7kTc',
    type: 'Adventure',
    destination: 'Kratié',
    price: 45.00,
    duration: 'Full Day',
    reviewsCount: 61,
    rating: 5,
    tag: 'Wildlife Tour',
    description: 'Spot the rare Irrawaddy dolphins in the Mekong River, visit stunning hill-top temples, and explore the charming French colonial riverside town.'
  },
  {
    id: 'preah-vihear-temple',
    name: 'Preah Vihear Temple Expedition',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JiNSOUuvK56zm78bIPP_GfvF04lZ0sEpBVBP0RIEypi1bOnP4t9jV5xB4C7dTr8AbHJ7AfBNsDG9tKreXiDQ6umSQ8LmYQ5YvvMbeUAnUsabp6mM0cx6G_S85TVEkoFv08eAv3ZFstFPXdpsVPYv8H40PeMVVY2Vhip1ZrBS9D2cjO4S1vCI50D83gNtFvtzUHYdrCzT3YjJEARS1q6dqYIbPjAETzjQoiXdckYJa1ZTD6NJshBbxveHf7sYUPakArQIDXUXq0Q',
    type: 'History & Memorial',
    destination: 'Preah Vihear',
    price: 65.00,
    duration: 'Full Day',
    reviewsCount: 87,
    rating: 5,
    tag: 'UNESCO Site',
    description: 'Journey to the majestic Preah Vihear temple perched atop a 525-meter cliff, offering breathtaking views over Cambodia and Thailand.'
  },
  {
    id: 'ratanakiri-volcano',
    name: 'Ratanakiri Jungle & Volcano Lake',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCjpV4OQltT7HMCZ9UtSJOsgI5X7amHLRzQ5oHjEGVfgKH46ZXbH5qHZ7CTENcOqM-gZxv58Wh5ZTEKwEEjBPnkAHRYRSNjW5r5V_wy4x-1dSAF_BQCvJkF9HwQ2NjyCzsChWYcGzMXVIBldGy73hFTyqxxWe2xw9dQKSrEmcHmsqtV9TZWWWw9r_LbSdAGW3LqB-M_3hb4gyx3-sRPqK3tQ2fz8cBzzQNX7l5b0aBtG1Buek0ONyB4-AhwR5_ILrfg82nSl2lWzE',
    type: 'Adventure',
    destination: 'Ratanakiri',
    price: 75.00,
    duration: '3-day',
    reviewsCount: 29,
    rating: 4.5,
    tag: 'Nature Trek',
    description: 'Trek through dense jungle to the stunning Yeak Laom volcanic crater lake, visit indigenous minority villages, and explore remote waterfalls.'
  },
  {
    id: 'sihanoukville-beach',
    name: 'Sihanoukville Beach & Island Hopping',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6RyCdU16eSskMbr3tOlyGqVlaZyzxR1FgLg1kngugmyBlO_kIUndze0slfckmEnCoov2NCtKemBDvkWFs4sNBVsja-yl0_kdSWrIq3qiqGdPuxjyqEKTvvKsk6Qd4aa51ORxzw_Q3NEN2y7UFzsoNff474BHD3hSshWFUH37m0H6jl9CtY57mKpJK-hRw4EE1jYsOQI7MYtZSTDYK4CODHkoFOaiUe6aYG5ynHoDjtBeFfzYY94JKhJM-bh0ySFfwXPKvj6msr9c',
    type: 'Adventure',
    destination: 'Preah Sihanouk',
    price: 89.00,
    duration: 'Full Day',
    reviewsCount: 156,
    rating: 5,
    tag: 'Island Tour',
    description: 'Discover the pristine beaches of Sihanoukville and hop between tropical islands with crystal-clear waters for snorkeling and relaxation.'
  },
  {
    id: 'pursat-marbles',
    name: 'Pursat Marble Mountains & River Cruise',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXGk9bYylY9OZkllcZDLUIfRS98j1PZYstCBtHSdG8J1OrWhq3X4ccz-YCsOj4R-LX5xE8qBxHE52BmI0uKf3kC_zMNUAAmxXGVS0z2WUnxDNxpFcR5w8pXJAN4Cl1OKW09eFYl9-sPAI2kGIDLMOO7mlG7bGF8jYns4sY51i_j9UHC6FqZFoGsFM4GGdTfwF-Ga4BMFgJG6U_2vIrr5QxVHQ7DB0OcPyAAQCPy7Q0HVhAiQv83NQ5BW0B5tHLP0n_8e4IPZSzLjk',
    type: 'Cultural',
    destination: 'Pursat',
    price: 40.00,
    duration: 'Full Day',
    reviewsCount: 22,
    rating: 4.5,
    tag: 'Artisan Tour',
    description: 'Visit the famous marble carving workshops of Pursat, take a scenic river cruise on the Pursat River, and explore floating fishing villages.'
  },
  {
    id: 'takeo-heritage',
    name: 'Takéo Ancient City & Silk Weaving',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHtI7suIPQ87FH4s8ACGeLxcdRRrKZ6-RA8UB6MpgGtPz5XHqEYEtwI96_-J6P54s5K-G_bIxLYj5S-OQqCJpCx3X85Yd0BqEFkCYqYh7R_weFG4YRWIXDLDCvY1m79Y9L9bnPki5B-EH7hRhK8n9tmCJ1Y2BkBpG6ogDR8yEqH6iFU4hQTDgtH2hmnIFqMBB9eLDoGVQh6GQiMF5P9Pxt9MF3WMjSx5lFyQbNIn14g1CqJkI0UWu_tV5_nwM9XZ4UixItcLUCxqQ',
    type: 'Cultural',
    destination: 'Takéo',
    price: 35.00,
    duration: 'Full Day',
    reviewsCount: 34,
    rating: 4.5,
    tag: 'Heritage Tour',
    description: 'Explore the ancient pre-Angkorian capital of Angkor Borei, visit traditional silk weaving villages, and climb Phnom Da hilltop temple.'
  },
  {
    id: 'kampong-thom-sambor',
    name: 'Kampong Thom Sambor Prei Kuk',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAL4DQCzN7xWJ_NhY_0K1FDZ_kQB18wYbViqb3kM4UytYPF6uHV8Pzft0-7l9vJixnxFGF5BMzDNVE0FJ6Rz0rOGZ8nMMkQIK83qPTwfPy_JcWQ9qG-66J5vyFn5frdx5LmXX4Qr8_O6AmA9B9OQvEasIP1Y5R5C8UheUc1lYfoZCdT-CynoK7y2nNdakAo7jAlCTn7IsD2qLDj_J5bKqXFo2yQ3p4T1tRlQ1RzfFoVJ_cxqJPA8H5hbCce8Pr4NKqSRF8DN7Q',
    type: 'History & Memorial',
    destination: 'Kampong Thom',
    price: 50.00,
    duration: 'Full Day',
    reviewsCount: 41,
    rating: 4.5,
    tag: 'Ancient Temple',
    description: 'Discover Sambor Prei Kuk, the pre-Angkorian Chenla kingdom capital with over 100 ancient temples nestled in a lush forest setting.'
  },
  {
    id: 'stung-treng-mekong',
    name: 'Stung Treng Mekong Eco-Trek',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi75BiyUL98bKNk7VJ67ggV22cltOf7_OZBWJ6KVwTTE7fNLAjcLFlAWjo5nADgIqIL3BsGFFX9bQSAy1DNVCJFYsEydNdx6BrnsyVStMCD0gIXQZ3aAgf3GGEQIGIGbMJcdMYJY70ynfJq2WD9cnIQ6rtp4pqcKzAxa0CRV3PdEnZzH9lvyMkLxxRYBwLhiLZW6oRbBx7k2Kgn_DbL5DloQ94_AHxIF7FRYTkMTfwhgf2b0aPltRBbK_f2V4Sq2fAdu0L3tc33fQ',
    type: 'Adventure',
    destination: 'Stung Treng',
    price: 60.00,
    duration: '3-day',
    reviewsCount: 18,
    rating: 4.5,
    tag: 'Eco Trek',
    description: 'Trek through the remote Sesan and Sekong river confluence, spot rare Mekong giant catfish, and stay in indigenous hill-tribe eco-lodges.'
  },
  {
    id: 'kampong-speu-wine',
    name: 'Kampong Speu Wine & Highlands',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzI8x0nJ2B3oMq0xP8LgXAKSpNICR5zUk4ADBQnFJwO1KZB4x8SvRgDP5bX0Pxp4T_SfQqB-7AdGEQ5r_P8n-6PDKMBXKXL3dWP_aLxEP0_GQ7W1PpffKJXY-bt8iTOdqWABUMwYJ81qAo4Mek2t1GLBEHhRHf1PpLiGz7s5_rsuPn7yN4t4FCqigk5GWNgBn_W0QqQvq8POhiF1z9C9LDJmBp2CN5p8mrvhE6B7q_qV7YLLK1VUvBWrgFKZ2tQ_GQq2m2psvHqvI',
    type: 'Gastronomy',
    destination: 'Kampong Speu',
    price: 30.00,
    duration: 'Half Day',
    reviewsCount: 26,
    rating: 4,
    tag: 'Food & Wine',
    description: 'Tour the lush vineyards of Kampong Speu, taste Cambodia\'s famous wild wine, and enjoy a scenic countryside picnic in the highlands.'
  },
  {
    id: 'kandal-silk-island',
    name: 'Kandal Silk Island Cultural Tour',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBW5w0Bg4k2nXWjUUvW5i9k3kTwX14I9axRsmB6ZQY5J8K1cc0lQOYD4K3W2v8BHqgCr5NHeGMJ1pwY_ucFI0B3ECvCWxMBRV15vLCBp_0lrBy0p8__xRfiQ5kl0o3e3kqM90J4G3tKwYDWSTUGmyx_yq0teFvF_RjGeX_C0j7I3TvnEAM2pd0dMdb6cHjQ6OBfGn5KQY8v1Svz9qlLpPk1H3KMi9Tq5WJqQnQHM_R0wqnw4IB2lDL2lJS0CQY4KSMhA51YNEpLwzM',
    type: 'Cultural',
    destination: 'Kandal',
    price: 25.00,
    duration: 'Half Day',
    reviewsCount: 48,
    rating: 4.5,
    tag: 'Heritage Work',
    description: 'Cross the Mekong to Kandal province\'s famed silk weaving communities and witness the intricate process of traditional Khmer silk production.'
  },
  {
    id: 'kampong-chhnang-fishing',
    name: 'Kampong Chhnang Floating Village',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHtI7suIPQ87FH4s8ACGeLxcdRRrKZ6-RA8UB6MpgGtPz5XHqEYEtwI96_-J6P54s5K-G_bIxLYj5S-OQqCJpCx3X85Yd0BqEFkCYqYh7R_weFG4YRWIXDLDCvY1m79Y9L9bnPki5B-EH7hRhK8n9tmCJ1Y2BkBpG6ogDR8yEqH6iFU4hQTDgtH2hmnIFqMBB9eLDoGVQh6GQiMF5P9Pxt9MF3WMjSx5lFyQbNIn14g1CqJkI0UWu_tV5_nwM9XZ4UixItcLUCxqQ',
    type: 'Cultural',
    destination: 'Kampong Chhnang',
    price: 35.00,
    duration: 'Full Day',
    reviewsCount: 33,
    rating: 4.5,
    tag: 'River Life',
    description: 'Explore Cambodia\'s iconic floating villages, traditional pottery workshops, and stilt-house communities on the Tonle Sap river.'
  },
  {
    id: 'prey-veng-farm',
    name: 'Prey Veng Farm & Countryside Cycling',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQFQfdsKQ7rTfVK9cE5k1vB1kmMy1hr0zHHZQd09wEjmhS2hpE1_7iIK8dH6sCWq-1OYpYw5kHk4P44ATR7m2fPn_GeDvF3m1vGVgQeTnI2NUBfU2iAlO-Hl6I2OQNdsV7Y4UU-vMxRhWC1QjyJ8LxBojd4b3Q94kWlLffn0EiwIUC4tIf-3Gkq-ua_z3KBLkMt6Lq7qAhG4xJ5V1jq7Y4d4B29Y2ZMFEYfI-J2IalJID4hLf3HQ4DP8tCAdhrOZA56gKj-Gj8iM',
    type: 'Adventure',
    destination: 'Prey Veng',
    price: 25.00,
    duration: 'Half Day',
    reviewsCount: 19,
    rating: 4,
    tag: 'Cycling Tour',
    description: 'Cycle through the peaceful Prey Veng countryside, visit local rice farms and fruit orchards, and enjoy a home-cooked Khmer lunch with a farming family.'
  },
  {
    id: 'svay-rieng-border',
    name: 'Svay Rieng Cross-Border Discovery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz2lK7PFJst3ppQbKMrOG0LQWvWGqBPIbx8BkIUSI2AjBOjCOUv4hM6dxm_LVfPm1lY1_uYxoRgJ7NHdp6z2-2WwNqB2SO3W2pnXhSnjBddO8_HU4s2YV59AnHH5bRslhVhtWQ6kztLyhcdksh3Yz85v-k9PqH4pz_2aN7f3R-vv2zltST1rE-GkQJrbLBY8fEir1t4LmIFcKfNquBmvSKxZvFnZ6hI6ZQhRYd7xtC3C4ld2c8PQp3GRkigIHeMT76zfgbfWzJNsw',
    type: 'Cultural',
    destination: 'Svay Rieng',
    price: 30.00,
    duration: 'Full Day',
    reviewsCount: 15,
    rating: 4,
    tag: 'Border Culture',
    description: 'Discover the vibrant Bavet border market, visit ancient temple ruins, and experience the unique blend of Cambodian and Vietnamese culture in Svay Rieng.'
  },
  {
    id: 'pailin-gem-mine',
    name: 'Pailin Gem Mine & Waterfall Trek',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD47C_NZtpI9Dui_rrvxT5IBNDIWl53poOFlEAU3Ru1-klnbA1gPrRuo-RIlKZPozbk01J854GGagJFqQ9RiGYiyJE-ANwsySrOz1BZqGqZi36XimHbZnLmGnWbM0DKHBgV5kwYub2w6gMzmYvSF7qyfcgACRUNDQE5BLWnIG7j1S6Zsjjh40Gz3_51Kq_otpS6y8wHkV0Oi-OKDbNG2GOrgNanFh3WO7W9B_BoaF1IMuhb61b-r_KuxapLwztTTOZHCmgTJVkUpEU',
    type: 'Adventure',
    destination: 'Pailin',
    price: 50.00,
    duration: 'Full Day',
    reviewsCount: 12,
    rating: 4,
    tag: 'Gem Mining',
    description: 'Try your hand at gem mining in Pailin\'s famous sapphire and ruby mines, then trek through the jungle to stunning hidden waterfalls.'
  },
  {
    id: 'oddar-meanchey-samraong',
    name: 'Oddar Meanchey Eco-Community Trek',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi75BiyUL98bKNk7VJ67ggV22cltOf7_OZBWJ6KVwTTE7fNLAjcLFlAWjo5nADgIqIL3BsGFFX9bQSAy1DNVCJFYsEydNdx6BrnsyVStMCD0gIXQZ3aAgf3GGEQIGIGbMJcdMYJY70ynfJq2WD9cnIQ6rtp4pqcKzAxa0CRV3PdEnZzH9lvyMkLxxRYBwLhiLZW6oRbBx7k2Kgn_DbL5DloQ94_AHxIF7FRYTkMTfwhgf2b0aPltRBbK_f2V4Sq2fAdu0L3tc33fQ',
    type: 'Adventure',
    destination: 'Oddar Meanchey',
    price: 55.00,
    duration: 'Full Day',
    reviewsCount: 14,
    rating: 4,
    tag: 'Community Trek',
    description: 'Trek through Oddar Meanchey\'s reforestation projects, visit community-run eco-villages, and learn about sustainable land management practices.'
  },
  {
    id: 'tbong-khmum-silk',
    name: 'Tboung Khmum Rubber & Silk Road',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc0TAS6FTY35HhQ0zrFbGNEh9VwFFBvlrFxgU2js6Q7H0I-otb2QBP-HI5Z-9nfQvF5iBpVPp3Fcn_XQQ9e4Z6G8dH2Ar5XjNvsEPOS1BqyQh5SM65c5vQHiqk1x0sEq7vpm4O_jNqPSVQUBZk5Q7MAeYbPQSOEVO1WwH11MvPkhidklIypT-VGFB7SzLlRf1t5K5DZRP4HK15SJIN_QrkFDpmJc7ldbYzn0i3fTyJAMK9Fwx0nRPkmpkjnvqHxsLiAxPnK1fG2L4',
    type: 'Cultural',
    destination: 'Tboung Khmum',
    price: 30.00,
    duration: 'Full Day',
    reviewsCount: 21,
    rating: 4,
    tag: 'Heritage Walk',
    description: 'Explore the rubber plantations of Tboung Khmum, visit traditional silk weaving villages, and discover the pre-Angkorian temples of the region.'
  },
  {
    id: 'angkor-sunrise',
    name: 'Angkor Wat Sunrise Private Tour',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBf0JJwryV2BK7fFxuHa_vpUyzw6zlAVlg_6hrkmbixqwqyUaq4ZvJYsgxJuLcZRIjhOTCxM5x7GrQox5FrWJdzCj-ov48VkuC7DSIVeOJLEOmADiO3M7xFs9oLVdx_BYIa0R-orywQs-Bk6VH8SLi8TsZd9NkE2SNWhG2coC8vMxRGALkLVfGaOROl6vC5Nk7mjUw1SXZVgXN4ui5jQ6E4BvjYR2Tm5Xxvn51Uskhbl2e5l7GQrpguW4J0fshMxtsSzKZ-8fgmtc',
    type: 'History & Memorial',
    destination: 'Siem Reap',
    price: 45.00,
    duration: 'Full Day',
    reviewsCount: 120,
    rating: 5,
    tag: 'Private Tour',
    description: 'Witness the majesty of the sun rising over the largest religious monument in the world with an expert local guide. Escape the crowds and start with a perfect vista.'
  },
  {
    id: 'phnom-penh-history',
    name: 'Phnom Penh History & Killing Fields',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoLY0-T1JIl5IW7RtF4GojE8D5DwBlmmzzfluztIqY-cHUOFhnya8zWOapUUOpveFxJmnEvyZ5DliSEhPEMIhFdjmXFE4dx2Dvgd6FtOd_HPlLmr1KGldF7u8qdHOE7nKGj-MGZiRUUN5BgP0U_CoUOaezGWLL83wW4SxJVEgX3Dt-h2IMsZAkYhGji9sEReLdmvolyaCwKZ-tp4rjxwPcwvHNxoyFFuFqyOR8E-RXFM2ZwMGiiJyiZE1DI6R2Xst4uquwiGFTUfk',
    type: 'Cultural',
    destination: 'Phnom Penh',
    price: 35.00,
    duration: 'Full Day',
    reviewsCount: 85,
    rating: 4.5,
    tag: 'Private Tour',
    description: 'A deeply moving journey through Cambodia\'s complex past, visiting Tuol Sleng S-21 Genocide Museum and the Choeung Ek Killing Fields monument.'
  },
  {
    id: 'sihanoukville-escape',
    name: 'Sihanoukville & Koh Rong Island Escape',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6RyCdU16eSskMbr3tOlyGqVlaZyzxR1FgLg1kngugmyBlO_kIUndze0slfckmEnCoov2NCtKemBDvkWFs4sNBVsja-yl0_kdSWrIq3qiqGdPuxjyqEKTvvKsk6Qd4aa51ORxzw_Q3NEN2y7UFzsoNff474BHD3hSshWFUH37m0H6jl9CtY57mKpJK-hRw4EE1jYsOQI7MYtZSTDYK4CODHkoFOaiUe6aYG5ynHoDjtBeFfzYY94JKhJM-bh0ySFfwXPKvj6msr9c',
    type: 'Adventure',
    destination: 'Koh Rong',
    price: 199.00,
    duration: 'Multi-day',
    reviewsCount: 245,
    rating: 5,
    tag: 'Island Getaway',
    description: 'Escape to paradise. Crystal clear turquoise waters, majestic white sand beaches, and ultimate beach relaxation on Cambodia\'s spectacular southern coast.'
  },
  {
    id: 'cardamom-jungle',
    name: 'Cardamom Jungle Retreat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADWGqjrKgR8_kenff6HN2sJ4b3BiNYJmnvFqXykbNHniVGcFEaC4fDJ7XuYCN7wD3G01ADs8iY-d7Q-PPltJwWwHV1yn8MuaBhxaz1AYa8Hkcywwe3_HAYmEM5OWbJNt9qfBI3d807e0hh1-G41hHJ9n_ZmeI70wAiAWYhrHXSqJYmgUzHTmJ35t7TgZSdifwjlzvdvKH1xKwVmaRkz3IlvGapmcWbVS6dW-TRHMet0Ew4--HT1bnGy7CQ0kG3VDP1dkfgBpOQpe4',
    type: 'Adventure',
    destination: 'Kampot', // Map Kampot to forest exploration or Cardamoms
    price: 320.00,
    duration: '3-day',
    reviewsCount: 42,
    rating: 5,
    tag: 'Nature Tour',
    description: 'A 3-day immersive nature trek through Southeast Asia\'s largest remaining pristine rainforest. Experience wildlife viewing, custom boat rides and luxury eco-lodge stay.'
  },
  {
    id: 'nomads-street-food',
    name: 'Nomads Street Food Trail',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbLLuP9nqvu2lAEGugIvEa9P9nP7bqosmVaUYn4SVVYsRQmsFNWWZzgAdxPG4cUj0fIWN2_yTS52op7c0raTboT5z_igu8tBO4ZPo6hqGhnTk-SIbdWa4TY9zyyw6gbVwRSLRKQErFFFFMZpSSsIVujW-DjW0oSri8rgVaJ-D6IFK4nBOCLG7MF7SEb6Pm61xv6Y2WfBjTI6eZKgAbcSM4mEq0MC4vSrsZ9t6tCiiVt8lR_HRkwtx4O9af7adbkF3RTcvYSdEl8zY',
    type: 'Gastronomy',
    destination: 'Phnom Penh',
    price: 45.00,
    duration: 'Half Day',
    reviewsCount: 215,
    rating: 5,
    tag: 'Gastronomy',
    description: 'Eat like a local in Phnom Penh. Discover traditional hidden culinary gems and taste the very best \'Nom Banh Chok\' noodle bowls and skewers in the city.'
  },
  {
    id: 'hidden-bays-koh-rong',
    name: 'Hidden Bays of Koh Rong',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMvpakczw0Fij4eP0XZT8R0hCGzbpcQ1LFhC1sRVv2CQV5kr7KQt0fKb8CzD4Fui9aPRYYbzD7P4KvJYTTNW5bShlalptC9HnoaBWMsoB5Gn3oVG_QZs3z1nZtdZSKBx0tabiHdjkhLHXrN6ewfr3pIT9G0Bk_D6gp3FXQv0V3DgwuCkX3UC3X2fFrL0_NpH9xeB5nEVzUR9caL-kvaOcl4EVRjBFxB-BBGYHy5yvcNPEKEYQnWdWUlZ0cgogeGgxBAiKynS-RuRE',
    type: 'Adventure',
    destination: 'Koh Rong',
    price: 120.00,
    duration: 'Full Day',
    reviewsCount: 89,
    rating: 5,
    tag: 'Eco-Adventure',
    description: 'Sail to uninhabited pristine beaches and snorkel in breathtaking vibrant coral gardens. Complete boat tour with premium local gourmet lunch on board.'
  },
  {
    id: 'kampot-heritage',
    name: 'Kampot Heritage & Spice',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBufiDzJiFevAsA1BDOyN0c-2KNefK6UIS1oJNmI1HN0eanyMJiwdAsQbtcqcsTrbukAusZ8zdKALVQHEh_Zee1Ja4Eg1WOtNDiWPGVY538vpGGU8F_JDnKBDZOBqE_31gu4GpvNvzOdniw_-27HehmkIBWWLq8N3-u2Z1IwHoL93rAoYh3iq4CykHkXPF2vp1d22wbHxvwT-FlDT2gRSfDLcGYQtAEgmFPzGeRvsc47xodjfSWWMXFhMG8JWqdNv4vOiUaaLpx5p4',
    type: 'Cultural',
    destination: 'Kampot',
    price: 55.00,
    duration: 'Full Day',
    reviewsCount: 67,
    rating: 5,
    tag: 'Countryside Cycling',
    description: 'Discover the world\'s best organic black and white pepper farms and explore French colonial architecture in a slow-travel premium cycling tour across Kampot.'
  },
  {
    id: 'silk-island-artisans',
    name: 'Artisans of the Silk Island',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1mkxEwxWd-c1S540-XNGjcxzXNnmK508FwC-Ikog7OUITgGSLz1RFb0aoOz8CkV8v5mQk9NhvLAgBydUPupJ7skfMvnyd278S-fmRIClQF2qHaaY4_SXhDbzfEoCqBDvU39hAF_ugGG2mLu2Pv89wG8vsrlTHLMEPTbGbXPnpFmk1SprThuye4aQQlc4BrQt-cJzcXqxXeUvGI2-Gpcr7TMbmxBZeIKYR1LOx-1sfWkQKNpnDFY2sVGLuqt-tKbzRtkZhk749JYI',
    type: 'Cultural',
    destination: 'Phnom Penh', // Near PP
    price: 35.00,
    duration: 'Half Day',
    reviewsCount: 31,
    rating: 5,
    tag: 'Heritage Work',
    description: 'Visit legacy silk weaving communities on Koh Dach (Silk Island). Learn the generational, meticulous art of handmade silk production from cocoon to thread.'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'angkor-stillness',
    author: 'Sombo Chay',
    title: 'A Morning at Angkor: Finding Stillness in the Stone',
    date: 'Oct 24, 2024',
    readTime: '5 min read',
    category: 'Culture',
    description: 'Beyond the crowds and the iconic sunrise shots lies a world of quiet contemplation. Discover how to experience the ancient temples of Angkor in a way that connects you to their rich spiritual heritage and majestic architecture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Y2HtLeteV-pUN7qM8ajaBLqIyAnYzGidfIHpcnIGSIJwF3pUJrJUja41CWDJGWR1BuI3_Zl_-n6ggt8EA230UEziLTntz7iiDPLxwsQfiULdLlhiLixO0cPw4Fsr_qMmqZms3NsCT4_qek1USjnptFEsgMWoaF1Q8qNq0e48jCU_if1Dd23DVHvcBP66xNyLg24UN1GEbQuXZDF3nEGbBipXjQ5I5VO7_tyudF6sI9B7zzg_l9az3s7VTFX4frC9waxkwS4UWIk',
    featured: true
  },
  {
    id: 'street-foods',
    author: 'Sreymom Pich',
    title: '10 Must-Try Street Foods in Phnom Penh',
    date: 'Oct 20, 2024',
    readTime: '4 min read',
    category: 'Food',
    description: 'From smoky sweet Bai Sach Chrouk to the delicate layers of authentic fish amok, explore the beautiful, high-energy soul of Cambodian culinary traditions right on the street corners.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvGncBlCIeP86quYEGBJqCjqu-LgoN8F-p9dT9sHmWKxsbxDhS2hqjQrxoG7G5lTqYRx6TxxVsYtlcNq09SUMboQ24PUf0plNahotYyayxLVo8WeqYHAUKwpBEJviYXycTQ5Jn47TplEYZ5dOto3wFrygMvf3fT6uiSgSgCljdFTp24KpiKKeH7rQyqYLzdpKPLIFNDr5ce01XmXVN5Da777TZvKsUtHwwSlGV5NCyRXno6OFBfGBMTtJ04G3wbB72Docymnvpy9g',
    featured: false
  },
  {
    id: 'lost-temples-koh-ker',
    author: 'Channa Vong',
    title: 'The Lost Temples of Koh Ker',
    date: 'Oct 15, 2024',
    readTime: '8 min read',
    category: 'Culture',
    description: 'Venturing off the traditional tourist path to explore the enigmatic, seven-tiered pyramid of 10th-century capital Koh Ker standing tall amidst deep green jungle foliage.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JiNSOUuvK56zm78bIPP_GfvF04lZ0sEpBVBP0RIEypi1bOnP4t9jV5xB4C7dTr8AbHJ7AfBNsDG9tKreXiDQ6umSQ8LmYQ5YvvMbeUAnUsabp6mM0cx6G_S85TVEkoFv08eAv3ZFstFPXdpsVPYv8H40PeMVVY2Vhip1ZrBS9D2cjO4S1vCI50D83gNtFvtzUHYdrCzT3YjJEARS1q6dqYIbPjAETzjQoiXdckYJa1ZTD6NJshBbxveHf7sYUPakArQIDXUXq0Q',
    featured: false
  },
  {
    id: 'travel-sustainably',
    author: 'Dara Siem',
    title: 'How to Travel Sustainably in Cambodia',
    date: 'Oct 12, 2024',
    readTime: '6 min read',
    category: 'Sustainability',
    description: 'Practical, inspiring tips for minimizing plastic use, supporting authentic local craft communities, and preserving the Kingdom of Wonder\'s fragile ecosystems during your journey.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNN2o_whCeuibRrYnmeU-_I5TH_pftodBNVPRLMVlYEY5nKEqTse34PuvBrOA0ZvRbAJFan-_rmR0P9I9ai_mjmUsHJvnKhy1_sZODH0nYzQ5qgffadTOqp99ctle9XOEjez6XHyYh7oWtpcjyKW-5LguAvsKIVQ3ey9x2kvastUWtFY8c8tkxEOxgWC__fk-WoqU9w7p1csaNHLlA_cn5Jt-G-iFWQid14EwN9CmE-jCHIpPaG9EjxzSH1TMPOXYipjjI6pCzUw0',
    featured: false
  },
  {
    id: 'art-of-silk',
    author: 'Sophea Keo',
    title: 'The Art of Silk: A Village Tradition',
    date: 'Oct 08, 2024',
    readTime: '5 min read',
    category: 'Culture',
    description: 'Exploring the timeless, generation-spanning craft of manual silk weaving on Koh Dach island set along the graceful waters of the Mekong river near Phnom Penh.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3u9tAkBWKYniSEOXzqJ0lwOn9iGKGb6h_RarZDJjzKw1WPkQvA8XieD0ZixDAFxHMX_1Yy-4jOs8NO5xXz7gJ1J-JBoKFAYOcdkuFdGx2bEgx9Twk-Jc_NqsKMbi5jSqo4t2dvEqjpSL2uaR5ko5LxAbUDEQCfaNd0aMRciJ1Ew0wj5EgrimBpTHJeWEZA9ozKFg-xyBd2gsGRD-xMc06dtXWTXsN9Y2oLzw63jXhuXdMkrzg3YhptFLigSoO1uNUX4HuboyInmk',
    featured: false
  },
  {
    id: 'island-hopping-paradise',
    author: 'James Taylor',
    title: 'Paradise Found: Island Hopping in the South',
    date: 'Oct 05, 2024',
    readTime: '7 min read',
    category: 'Travel Guides',
    description: 'Our ultimate, curated guide to discovering the best untouched white sand beaches, clear oceans, and hidden coves of Koh Rong and beautiful Samloem island.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIsU1VkVw-FtsTiag86IGYVUsmYCazyw9TNH1UnfVsQKDL4CeqLWAaENaRTw6IjXNzgvASvA32DN3gOlgIOS7jPAxA2wABhYEOjL5vl29olyeGahbyVdy6tHKvimI6uapNvOl1a7tjUq8UNI6Rdw9A1qzRVNcd2_kDiARzUPlthA-rbHJHUvS0zzX30yP4xhWrQAfSXhMx4u7Mxd8Vrzd7xWdtnLF5VOKRXUOaeVW9r8nDKmcY42yYsXVRuf3R6eMv-NerovJjHbU',
    featured: false
  },
  {
    id: 'chasing-light-photography',
    author: 'Vireak Chan',
    title: 'Chasing Light: A Photographer\'s Diary',
    date: 'Oct 01, 2024',
    readTime: '6 min read',
    category: 'Photography',
    description: 'Pro level technical tips, camera settings, and mapping secrets for photographing the golden hours, reflection ponds, and sacred architecture of Cambodia.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEgYSQvpoMOLz02qRhEHUjyjV2vgwH3t6ZM3LXn33fAKMX96x8BAc1tNrns_yuJ8GjxlEC2ABI6nfIp1Ns-7TSRA-aU-rPjNqwlh0dccJbGxfca9s4BAcsWUfoyZHX3GOFsJjvmevMX0Z-fHljpAWmuyKiUzPY46hRCnvu21ZRm14x2nSZhLCkxTvBfxPd_1S4AsCaxWUct-aSZu2BkR48o6mZEzt9hy3xTCqiezYpDzW1OroK0O032HNXhU5dlnmmLWKezylgKBI',
    featured: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    name: 'Sarah M.',
    country: 'United Kingdom',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClWH-ZuracxQpDrvLMFCAhSpcYL_NHNmES1dyVWMYEct7gQhYGNTLV9mm6G7VKEZVt0Xlvg6lQJqLlIJG1E9XCl-VhoCxTgGmo7F8p-uAzPw9d6HJZj_yQyRyQjiA_7U9mm-HlZ3QeubSvOlxDByCgNuQnr1lfLFOwjgEsItlfmAUmu-zKNXDGm4ddJLkEU3RwlzHcA1OwD8Aije-UaVmQJGUqDsn9i8mwQkPV5aU_lSExjhPHzJop_UU7Zt0H8lJN2D573WUFUM4',
    text: '"The sunrise tour was life-changing. Our guide Sopheap spoke perfect English and shared stories of the temple we would have never known. Truly authentic!"',
    rating: 5
  },
  {
    id: 'review-2',
    name: 'James T.',
    country: 'USA',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRvVpiyKSgBHO3COyC1a2Xgb5JvxZCWol7eFsGf1UM_ifp2Nk0TqrqYDPgZ7AKJE50WQmJIeopxoO2C5X6PRFgkYlCwI4LjvtdfQWaYu0EMqOSz2aCUvmEmtd0WW-RwikWS5A5-uYcMGx_sx6S-sMp-SyK5oqQgBOOZlY9ISP1UblOSEPvAcfieypCKVTAe-W5t7cWPAQPYZC16m5MTgI6yCW0wGOclppuJcGf-AQEBeXxwCUnyfCnG1rAcUZNRZQ5eAIIx7cZi5I',
    text: '"KhmerJourney made our Koh Rong escape so easy. The transport was seamless and the hotel they recommended was breathtaking. Best holiday ever!"',
    rating: 5
  },
  {
    id: 'review-3',
    name: 'Linh N.',
    country: 'Vietnam',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPGAtREETlFhM8UG4oFUHC2QfOo8sU1Ez3GM6sznEvhsIzZR94HepZwhEqWIxfdYkaxxlFrDLvmvd-zNzT7M_9DpFvDem2iEoB3dcxW3uko7hSgQ6BiRdxb8Xh45YhQCkiSJUhV4RHitlnTqo7R5DQLgt7knHd3GHLcafsREKJZjft9ZAEj5x8UpR1_7nVI6AfvaPmnFZ2QqX2BbLNDiN3FRy-yFf4SVx1wvgD3aWmsg77T3UwsQ3T95LwhkwbuE_epzfqBlFIGBM',
    text: '"As a solo traveler, I felt so safe and well-cared for. The Food & Culture tour in Phnom Penh was the highlight of my trip. Highly recommend!"',
    rating: 5
  }
];
