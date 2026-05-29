<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $query = Article::query();

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        if ($request->boolean('featured')) {
            $query->where('featured', true);
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'author' => 'required|string|max:255',
            'title' => 'required|string|max:255',
            'date' => 'required|string',
            'read_time' => 'required|string',
            'category' => 'required|string',
            'description' => 'required|string',
            'image' => 'required|string',
            'featured' => 'boolean',
        ]);

        return response()->json(Article::create($validated), 201);
    }

    public function show(Article $article)
    {
        return response()->json($article);
    }

    public function update(Request $request, Article $article)
    {
        $validated = $request->validate([
            'author' => 'string|max:255',
            'title' => 'string|max:255',
            'date' => 'string',
            'read_time' => 'string',
            'category' => 'string',
            'description' => 'string',
            'image' => 'string',
            'featured' => 'boolean',
        ]);

        $article->update($validated);
        return response()->json($article);
    }

    public function destroy(Article $article)
    {
        $article->delete();
        return response()->json(null, 204);
    }
}
