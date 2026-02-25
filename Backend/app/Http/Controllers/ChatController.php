<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\GeminiService;

class ChatController extends Controller
{
    public function index()
    {
        return view('chat');
    }
    public function generate(Request $request, GeminiService $gemini)

{
    $prompt = $request->input(key: 'prompt');

    $response = $gemini->generateContent(prompt: $prompt);

    return back()->with([
        'response' => $response,
        'prompt'   => $prompt
    ]);
}
}
