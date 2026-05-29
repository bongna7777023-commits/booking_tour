<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index()
    {
        return response()->json(Destination::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'required|string',
            'tour_count' => 'required|string',
        ]);

        return response()->json(Destination::create($validated), 201);
    }

    public function show(Destination $destination)
    {
        return response()->json($destination);
    }

    public function update(Request $request, Destination $destination)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'image' => 'string',
            'tour_count' => 'string',
        ]);

        $destination->update($validated);
        return response()->json($destination);
    }

    public function destroy(Destination $destination)
    {
        $destination->delete();
        return response()->json(null, 204);
    }
}
