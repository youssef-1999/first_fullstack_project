<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class GeminiService
{
    public function generateContent($prompt)
    {
        $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" . env('GEMINI_API_KEY');
        $response = Http::withHeaders([
            'Content-Type' => 'application/json'
        ])->post($url, [
            'contents' => [
                [
                    'parts' => [
                        ['text' => $prompt]   // ✅ استخدم prompt الحقيقي
                    ]
                ]
            ]
        ]);

        $data = $response->json();

        // ✅ تحقق إن الرد صحيح
        if (isset($data['candidates'][0]['content']['parts'][0]['text'])) {
            return $data['candidates'][0]['content']['parts'][0]['text'];
        }

        // ❌ لو فيه error رجّعه عشان تشوفه
        return 'API Error: ' . json_encode($data);
    }
}