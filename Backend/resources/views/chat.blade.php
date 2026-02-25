<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Gemini Assistant</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-8">

<div class="max-w-2xl mx-auto bg-white shadow-xl rounded-lg p-6">
    
    <h1 class="text-2xl font-bold mb-4">
        AI Assistant (Gemini)
    </h1>

    <form action="{{ route('generate') }}" method="POST" class="space-y-4">
        @csrf

        <textarea
            name="prompt"
            rows="4"
            class="w-full p-3 border rounded"
            placeholder="Ask me anything..."
        >{{ old('prompt') }}</textarea>

        <button
            type="submit"
            class="bg-blue-600 text-white px-4 py-2 rounded"
        >
            Generate
        </button>
    </form>

    @if(session('response'))
        <div class="mt-6 p-4 bg-green-100 rounded">
            <strong class="text-green-800">Response:</strong>

            <p class="mt-2 whitespace-pre-line">
                {{ session('response') }}
            </p>
        </div>
    @endif

</div>

</body>
</html>