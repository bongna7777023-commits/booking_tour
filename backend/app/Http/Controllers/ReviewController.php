<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index()
    {
        return response()->json(Review::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'avatar' => 'required|string',
            'text' => 'required|string',
            'rating' => 'required|numeric|min:0|max:5',
        ]);

        return response()->json(Review::create($validated), 201);
    }

    public function show(Review $review)
    {
        return response()->json($review);
    }

    public function update(Request $request, Review $review)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'country' => 'string|max:255',
            'avatar' => 'string',
            'text' => 'string',
            'rating' => 'numeric|min:0|max:5',
        ]);

        $review->update($validated);
        return response()->json($review);
    }

    public function destroy(Review $review)
    {
        $review->delete();
        return response()->json(null, 204);
    }
}
