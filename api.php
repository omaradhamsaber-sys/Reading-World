<?php
// Account, persistence and server-side authorization | Assigned: Fares Mohamed Abdo
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
session_set_cookie_params(['httponly'=>true,'samesite'=>'Strict','secure'=>!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off']); session_start();
function output($data,$status=200){http_response_code($status);echo json_encode($data,JSON_UNESCAPED_UNICODE);exit;}
try{$db=new PDO('mysql:host=127.0.0.1;dbname=reading_world;charset=utf8mb4',getenv('RW_DB_USER')?:'root',getenv('RW_DB_PASSWORD')?:'', [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);}catch(Throwable $e){output(['error'=>'Database unavailable. Import schema.sql and configure credentials.'],503);}
function query($sql,$args=[]){global $db;$s=$db->prepare($sql);$s->execute($args);return $s;}
function fav($id){return $id?array_map('intval',query('SELECT book_id FROM favorites WHERE user_id=?',[$id])->fetchAll(PDO::FETCH_COLUMN)):[];}
function reviews(){return query('SELECT r.id,r.book_id,r.rating,r.comment,u.name FROM reviews r JOIN users u ON u.id=r.user_id ORDER BY r.id DESC LIMIT 200')->fetchAll(PDO::FETCH_ASSOC);}
function auth(){if(empty($_SESSION['user']))output(['error'=>'Sign in first'],401);return $_SESSION['user']['id'];}
function isAdmin($id){if(!$id)return false;try{return (bool)query('SELECT user_id FROM admins WHERE user_id=?',[$id])->fetchColumn();}catch(PDOException $e){return false;}}
$a=$_GET['action']??'state';$d=json_decode(file_get_contents('php://input'),true)??[];$u=$_SESSION['user']??null;
try{if($a==='state'){output(['user'=>$u,'favorites'=>fav($u['id']??null),'reviews'=>reviews(),'admin'=>isAdmin($u['id']??null)]);}if($_SERVER['REQUEST_METHOD']!=='POST')output(['error'=>'POST required'],405);if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)output(['error'=>'JSON required'],415);
if($a==='register'||$a==='login'){$email=trim((string)($d['email']??''));$pass=(string)($d['password']??'');if(!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($email)>190||strlen($pass)<8||strlen($pass)>72)output(['error'=>'Valid email and 8–72 byte password required'],400);if($a==='register'){$name=trim((string)($d['name']??''));if(!$name||strlen($name)>80)output(['error'=>'Enter a valid name'],400);try{query('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)',[$name,$email,password_hash($pass,PASSWORD_DEFAULT)]);}catch(PDOException $e){if($e->getCode()==='23000')output(['error'=>'Email already registered'],409);throw $e;}}$row=query('SELECT id,name,password_hash FROM users WHERE email=?',[$email])->fetch(PDO::FETCH_ASSOC);if(!$row||!password_verify($pass,$row['password_hash']))output(['error'=>'Invalid credentials'],401);session_regenerate_id(true);$u=['id'=>(int)$row['id'],'name'=>$row['name']];$_SESSION['user']=$u;output(['user'=>$u,'favorites'=>fav($u['id'])]);}
if($a==='logout'){$_SESSION=[];session_destroy();output(['ok'=>true]);}$id=auth();
if(in_array($a,['admin_stats','admin_delete_review'],true)){
 if(!isAdmin($id))output(['error'=>'Administrator access required'],403);
 if($a==='admin_delete_review'){
  $rid=filter_var($d['review_id']??null,FILTER_VALIDATE_INT);
  if(!$rid||$rid<1)output(['error'=>'Invalid review'],400);
  query('DELETE FROM reviews WHERE id=?',[$rid]);
 }
 output(['users'=>(int)query('SELECT COUNT(*) FROM users')->fetchColumn(),'favorites'=>(int)query('SELECT COUNT(*) FROM favorites')->fetchColumn(),'review_count'=>(int)query('SELECT COUNT(*) FROM reviews')->fetchColumn(),'reviews'=>reviews()]);
}
$book=filter_var($d['book_id']??null,FILTER_VALIDATE_INT);if(!$book||$book<1||$book>48)output(['error'=>'Invalid book'],400);if($a==='favorite'){if(in_array($book,fav($id),true))query('DELETE FROM favorites WHERE user_id=? AND book_id=?',[$id,$book]);else query('INSERT INTO favorites(user_id,book_id) VALUES(?,?)',[$id,$book]);output(['favorites'=>fav($id)]);}if($a==='review'){$rating=filter_var($d['rating']??null,FILTER_VALIDATE_INT);$comment=trim((string)($d['comment']??''));if(!$rating||$rating<1||$rating>5||!$comment||strlen($comment)>500)output(['error'=>'Invalid rating or comment'],400);query('INSERT INTO reviews(user_id,book_id,rating,comment) VALUES(?,?,?,?)',[$id,$book,$rating,$comment]);output(['reviews'=>reviews()]);}output(['error'=>'Unknown action'],404);}catch(Throwable $e){output(['error'=>'Server error'],500);}

