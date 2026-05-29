<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use Illuminate\Http\Request;

class TourController extends Controller
{
    public function index(Request $request)
    {
        $query = Tour::query();

        if ($request->filled('destination')) {
            $query->where('destination', $request->destination);
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('description', 'like', "%{$request->search}%");
            });
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'required|string',
            'type' => 'required|string',
            'destination' => 'required|string',
            'price' => 'required|numeric',
            'duration' => 'required|string',
            'reviews_count' => 'integer',
            'rating' => 'numeric',
            'tag' => 'required|string',
            'description' => 'required|string',
        ]);

        return response()->json(Tour::create($validated), 201);
    }

    public function show(Tour $tour)
    {
        return response()->json($tour);
    }

    public function update(Request $request, Tour $tour)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'image' => 'string',
            'type' => 'string',
            'destination' => 'string',
            'price' => 'numeric',
            'duration' => 'string',
            'reviews_count' => 'integer',
            'rating' => 'numeric',
            'tag' => 'string',
            'description' => 'string',
        ]);

        $tour->update($validated);
        return response()->json($tour);
    }

    public function destroy(Tour $tour)
    {
        $tour->delete();
        return response()->json(null, 204);
    }
}
