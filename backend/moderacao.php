<?php
// moderacao.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

define('GEMINI_API_KEY', 'AQ.Ab8RN6IWrbSGeF6ylc_YxxDAsn8q92EucRuXBywWA5zOEJRlKA'); // https://aistudio.google.com/app/apikey
define('GEMINI_URL', 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' . GEMINI_API_KEY);

$body = json_decode(file_get_contents('php://input'), true);
if (!$body) {
    http_response_code(400);
    echo json_encode(['erro' => 'JSON inválido']);
    exit;
}

// --- Monta as partes da requisição ao Gemini ---
$parts = [];

// Instrução de sistema
$parts[] = [
    'text' => 'Você é um moderador de conteúdo para um app de comércios locais. 
    Analise os dados a seguir e responda APENAS com JSON no formato:
    {"aprovado": true/false, "motivo": "explicação curta em português"}
    
    Rejeite se houver: conteúdo racista, discriminatório, ofensivo, produtos ilegais 
    (drogas, armas sem licença, etc.), imagens impróprias, conteúdo adulto, 
    nomes/descrições enganosas ou claramente fraudulentas.
    Aprove comércios legítimos mesmo que incomuns.'
];

// Texto para moderar
if (!empty($body['texto'])) {
    $parts[] = ['text' => 'Dados do comércio: ' . $body['texto']];
}

// Imagens para moderar (base64)
if (!empty($body['imagens'])) {
    foreach ($body['imagens'] as $img) {
        // Formato: "data:image/jpeg;base64,/9j/..."
        if (preg_match('/^data:(image\/\w+);base64,(.+)$/', $img, $m)) {
            $parts[] = [
                'inline_data' => [
                    'mime_type' => $m[1],
                    'data'      => $m[2],
                ]
            ];
        }
    }
}

// --- Chama o Gemini ---
$payload = json_encode([
    'contents' => [['parts' => $parts]],
    'generationConfig' => [
        'temperature'     => 0.1,   // respostas mais determinísticas
        'maxOutputTokens' => 200,
    ]
]);

$ch = curl_init(GEMINI_URL);
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    CURLOPT_TIMEOUT        => 15,
]);
$resp  = curl_exec($ch);
$errno = curl_errno($ch);
curl_close($ch);

if ($errno) {
    http_response_code(502);
    echo json_encode(['erro' => 'Falha ao contatar IA de moderação']);
    exit;
}

$gemini = json_decode($resp, true);
$texto  = $gemini['candidates'][0]['content']['parts'][0]['text'] ?? '';

// Remove possíveis ```json ``` do Gemini
$texto = preg_replace('/```json|```/', '', $texto);
$resultado = json_decode(trim($texto), true);

if (!isset($resultado['aprovado'])) {
    // Se não conseguiu parsear, nega por segurança
    http_response_code(422);
    echo json_encode(['aprovado' => false, 'motivo' => 'Não foi possível analisar o conteúdo']);
    exit;
}

http_response_code($resultado['aprovado'] ? 200 : 422);
echo json_encode($resultado);