<?php
// Local XAMPP Gemini proxy. API key is stored outside htdocs and never returned.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function rw_out(int $status, array $data): void { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE); exit; }
if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1','::1'], true)) rw_out(403,['ok'=>false,'error'=>'local_only']);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') rw_out(405,['ok'=>false,'error'=>'post_required']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !preg_match('~^https?://(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$~D', $origin)) rw_out(403,['ok'=>false,'error'=>'origin']);
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) rw_out(415,['ok'=>false,'error'=>'json_required']);
$raw = file_get_contents('php://input', false, null, 0, 8193);
if ($raw === false || strlen($raw)>8192) rw_out(413,['ok'=>false,'error'=>'too_large']);
$body = json_decode($raw,true);
$msg = is_array($body) && is_string($body['message'] ?? null) ? trim($body['message']) : '';
if ($msg === '' || strlen($msg)>2400) rw_out(400,['ok'=>false,'error'=>'invalid_message']);
$key = trim((string)getenv('GEMINI_API_KEY'));
if ($key === '') { $keyPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'reading-world-gemini.key'; if (is_readable($keyPath)) $key = trim((string)file_get_contents($keyPath)); }
if ($key === '' || !function_exists('curl_init')) rw_out(503,['ok'=>false,'error'=>'gemini_not_configured']);
// Separate session from site authentication; local demo throttling, not production rate limiting.
session_name('RWCHATSESSID'); session_start();
$now=time(); $times=array_values(array_filter($_SESSION['rw_chat_times'] ?? [],static fn($t)=>is_int($t)&&$t>$now-60));
if (count($times)>=8) {session_write_close();rw_out(429,['ok'=>false,'error'=>'local_rate_limit']);}
$times[]=$now; $_SESSION['rw_chat_times']=$times; session_write_close();
$model = trim((string)getenv('RW_GEMINI_MODEL')) ?: 'gemini-3.5-flash';
if (!preg_match('/^gemini-[a-zA-Z0-9.\-]+$/D',$model)) rw_out(503,['ok'=>false,'error'=>'invalid_model']);
$catalog = file_get_contents(__DIR__.'/rw-chat-catalog.json');
if ($catalog===false) rw_out(503,['ok'=>false,'error'=>'catalog_missing']);
$system = 'You are BE THE LIGHT, the AI Support assistant (Reading World AI), for Reading World (Project 10). The assistant was integrated by Omar Adham Saber, also known as POP, with AI assistance. Answer in the user language, concisely. Prefer books from the curated catalog; distinguish external knowledge, never invent local book availability or claim to read full copyrighted books. Recommend by interest, mood and level; original system uses weights 5,4,3 and excludes motivation. Do not ask for personal secrets or pretend to access user accounts. The local engine is rule-based, not a trained LLM. This online reply uses Gemini. Catalog data: '.$catalog;
$payload=['systemInstruction'=>['parts'=>[['text'=>$system]]],'contents'=>[['role'=>'user','parts'=>[['text'=>$msg]]]],'generationConfig'=>['maxOutputTokens'=>700,'temperature'=>0.5]];
$ch=curl_init('https://generativelanguage.googleapis.com/v1beta/models/'.rawurlencode($model).':generateContent');
curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_HTTPHEADER=>['Content-Type: application/json','x-goog-api-key: '.$key],CURLOPT_POSTFIELDS=>json_encode($payload,JSON_UNESCAPED_UNICODE),CURLOPT_RETURNTRANSFER=>true,CURLOPT_CONNECTTIMEOUT=>4,CURLOPT_TIMEOUT=>13,CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2]);
$result=curl_exec($ch);$http=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE);curl_close($ch);
if ($result===false||$http<200||$http>=300) rw_out(503,['ok'=>false,'error'=>'gemini_unavailable','upstream_status'=>$http]);
$decoded=json_decode($result,true); $parts=$decoded['candidates'][0]['content']['parts']??[]; $texts=[];
foreach($parts as $part) if(empty($part['thought']) && isset($part['text']) && is_string($part['text'])) $texts[]=$part['text'];
$reply=trim(implode("\n",$texts));if($reply==='')rw_out(503,['ok'=>false,'error'=>'empty_reply']);
rw_out(200,['ok'=>true,'reply'=>$reply,'model'=>$model]);
